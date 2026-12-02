(()=>{var bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jc=0,Pl=1,$c=2;var mr=1,jc=2,vs=3,Sn=0,Lt=1,mn=2,Li=0,_s=1,Il=2,Ll=3,Nl=4,Qc=5;var Ni=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,au=202,ou=203,Fl=204,Bl=205,lu=206,hu=207,cu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,da=0,fa=1,pa=2,os=3,ma=4,ga=5,ba=6,va=7,Va=0,bu=1,vu=2,In=0,Ul=1,Ol=2,Gl=3,Vl=4,Hl=5,Wl=6,gr=7;var Xl=300,Fi=301,ys=302,Ha=303,Wa=304,ls=1e3,Cn=1001,_a=1002,Dt=1003,_u=1004;var br=1005;var It=1006,Xa=1007;var Mn=1008;var Jt=1009,ql=1010,Kl=1011,xs=1012,qa=1013,An=1014,gn=1015,Tn=1016,Ka=1017,Za=1018,Bi=1020,Zl=35902,Yl=35899,Jl=1021,$l=1022,sn=1023,Yn=1026,jn=1027,Ya=1028,Ja=1029,vi=1030,$a=1031;var ja=1033,vr=33776,_r=33777,yr=33778,xr=33779,Qa=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,wr=37490,lo=37491,ho=37808,co=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,bo=37815,vo=37816,_o=37817,yo=37818,xo=37819,wo=37820,So=37821,Mo=36492,Ao=36494,To=36495,Eo=36283,ko=36284,Sr=36285,Ro=36286;var Xs=2300,ya=2301,ca=2302,Sl=2303,Ml=2400,Al=2401,Tl=2402;var yu=3200;var Mr=0,xu=1,Qn="",Xt="srgb",qs="srgb-linear",Ks="linear",Qe="srgb";var ua=7680;var wu=519,Su=512,Mu=513,Au=514,jl=515,Tu=516,Eu=517,Ql=518,eh=519,ku=35044;var th="300 es",un=2e3,hs=2001;function Kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=Zs("canvas");return i.style.display="block",i}var yc={},cs=null;function nh(...i){let e="THREE."+i.shift();cs?cs("log",e,...i):console.log(e,...i)}function Cu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=Cu(i);let e="THREE."+i.shift();if(cs)cs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=Cu(i);let e="THREE."+i.shift();if(cs)cs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ci(...i){let e=i.join(" ");e in yc||(yc[e]=!0,De(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zu={[da]:da,[pa]:ba,[ma]:ma,[os]:ga,[fa]:fa,[ba]:pa,[va]:va,[ga]:os},xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xc=1234567,Hs=Math.PI/180,us=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function Yf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jf(i,e,t){return i!==e?(t-i)/(e-i):0}function Ws(i,e,t){return(1-t)*i+t*e}function $f(i,e,t,n){return Ws(i,e,1-Math.exp(-t*n))}function jf(i,e=1){return e-Math.abs(ih(i,e*2)-e)}function Qf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ep(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function np(i,e){return i+Math.random()*(e-i)}function ip(i){return i*(.5-Math.random())}function sp(i){i!==void 0&&(xc=i);let e=xc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rp(i){return i*Hs}function ap(i){return i*us}function op(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),c=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),b=a((n-e)/2);switch(s){case"XYX":i.set(o*c,l*d,l*u,o*h);break;case"YZY":i.set(l*u,o*c,l*d,o*h);break;case"ZXZ":i.set(l*d,l*u,o*c,o*h);break;case"XZX":i.set(o*c,l*b,l*f,o*h);break;case"YXY":i.set(l*f,o*c,l*b,o*h);break;case"ZYZ":i.set(l*b,l*f,o*c,o*h);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(i,e){if(e.constructor===Float32Array)return i;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Iu(i,e){if(e.constructor===Float32Array)return i;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ss={DEG2RAD:Hs,RAD2DEG:us,generateUUID:ws,clamp:He,euclideanModulo:ih,mapLinear:Yf,inverseLerp:Jf,lerp:Ws,damp:$f,pingpong:jf,smoothstep:Qf,smootherstep:ep,randInt:tp,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:rp,radToDeg:ap,isPowerOfTwo:op,ceilPowerOfTwo:lp,floorPowerOfTwo:sh,setQuaternionFromProperEuler:hp,normalize:Iu,denormalize:Pu},ch=class ch{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var Re=ch,Vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],b=r[a+2],y=r[a+3];if(d!==y||l!==u||h!==f||c!==b){let m=l*u+h*f+c*b+d*y;m<0&&(u=-u,f=-f,b=-b,y=-y,m=-m);let p=1-o;if(m<.9995){let S=Math.acos(m),k=Math.sin(S);p=Math.sin(p*S)/k,o=Math.sin(o*S)/k,l=l*p+u*o,h=h*p+f*o,c=c*p+b*o,d=d*p+y*o}else{l=l*p+u*o,h=h*p+f*o,c=c*p+b*o,d=d*p+y*o;let S=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=S,h*=S,c*=S,d*=S}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],u=r[a+1],f=r[a+2],b=r[a+3];return e[t]=o*b+c*d+l*f-h*u,e[t+1]=l*b+c*u+h*d-o*f,e[t+2]=h*b+c*f+o*u-l*d,e[t+3]=c*b-o*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),b=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*f*b,this._y=h*f*d-u*c*b,this._z=h*c*b+u*f*d,this._w=h*c*d-u*f*b;break;case"YXZ":this._x=u*c*d+h*f*b,this._y=h*f*d-u*c*b,this._z=h*c*b-u*f*d,this._w=h*c*d+u*f*b;break;case"ZXY":this._x=u*c*d-h*f*b,this._y=h*f*d+u*c*b,this._z=h*c*b+u*f*d,this._w=h*c*d-u*f*b;break;case"ZYX":this._x=u*c*d-h*f*b,this._y=h*f*d+u*c*b,this._z=h*c*b-u*f*d,this._w=h*c*d+u*f*b;break;case"YZX":this._x=u*c*d+h*f*b,this._y=h*f*d+u*c*b,this._z=h*c*b-u*f*d,this._w=h*c*d-u*f*b;break;case"XZY":this._x=u*c*d-h*f*b,this._y=h*f*d-u*c*b,this._z=h*c*b+u*f*d,this._w=h*c*d+u*f*b;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uh=class uh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),c=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;var I=uh,il=new I,wc=new Vt,dh=class dh{constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],b=n[8],y=s[0],m=s[3],p=s[6],S=s[1],k=s[4],M=s[7],T=s[2],A=s[5],g=s[8];return r[0]=a*y+o*S+l*T,r[3]=a*m+o*k+l*A,r[6]=a*p+o*M+l*g,r[1]=h*y+c*S+d*T,r[4]=h*m+c*k+d*A,r[7]=h*p+c*M+d*g,r[2]=u*y+f*S+b*T,r[5]=u*m+f*k+b*A,r[8]=u*p+f*M+b*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*a-o*h,u=o*l-c*r,f=h*r-a*l,b=t*d+n*u+s*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/b;return e[0]=d*y,e[1]=(s*h-c*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(c*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(e,t)),this}rotate(e){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dh.prototype.isMatrix3=!0;var Ie=dh,sl=new Ie,Sc=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qe&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:e,whitePoint:n,transfer:Ks,toXYZ:Sc,fromXYZ:Mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:Sc,fromXYZ:Mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var Ze=cp();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=Zs("canvas")),qi.width=e.width,qi.height=e.height;let s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},up=0,ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var dp=0,al=new I,Yt=class i extends xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=It,a=Mn,o=sn,l=Jt,h=i.DEFAULT_ANISOTROPY,c=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ws(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Xl;Yt.DEFAULT_ANISOTROPY=1;var fh=class fh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],b=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-y)<.01&&Math.abs(b-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+y)<.1&&Math.abs(b+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(h+1)/2,M=(f+1)/2,T=(p+1)/2,A=(c+u)/4,g=(d+y)/4,x=(b+m)/4;return k>M&&k>T?k<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(k),s=A/n,r=g/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=x/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-b)*(m-b)+(d-y)*(d-y)+(u-c)*(u-c));return Math.abs(S)<.001&&(S=1),this.x=(m-b)/S,this.y=(d-y)/S,this.z=(u-c)/S,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;var at=fh,wa=class extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends wa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ys=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ga=class Ga{constructor(e,t,n,s,r,a,o,l,h,c,d,u,f,b,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,c,d,u,f,b,y,m)}set(e,t,n,s,r,a,o,l,h,c,d,u,f,b,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=b,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*c,f=a*d,b=o*c,y=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+b*h,t[5]=u-y*h,t[9]=-o*l,t[2]=y-u*h,t[6]=b+f*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*c,f=l*d,b=h*c,y=h*d;t[0]=u+y*o,t[4]=b*o-f,t[8]=a*h,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=f*o-b,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*c,f=l*d,b=h*c,y=h*d;t[0]=u-y*o,t[4]=-a*d,t[8]=b+f*o,t[1]=f+b*o,t[5]=a*c,t[9]=y-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*c,f=a*d,b=o*c,y=o*d;t[0]=l*c,t[4]=b*h-f,t[8]=u*h+y,t[1]=l*d,t[5]=y*h+u,t[9]=f*h-b,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*h,b=o*l,y=o*h;t[0]=l*c,t[4]=y-u*d,t[8]=b*d+f,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*d+b,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*h,b=o*l,y=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+y,t[5]=a*c,t[9]=f*d-b,t[2]=b*d-f,t[6]=o*c,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fp,e,pp)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ri.crossVectors(n,Qt),ri.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ri.crossVectors(n,Qt)),ri.normalize(),Gr.crossVectors(Qt,ri),s[0]=ri.x,s[4]=Gr.x,s[8]=Qt.x,s[1]=ri.y,s[5]=Gr.y,s[9]=Qt.y,s[2]=ri.z,s[6]=Gr.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],b=n[2],y=n[6],m=n[10],p=n[14],S=n[3],k=n[7],M=n[11],T=n[15],A=s[0],g=s[4],x=s[8],U=s[12],z=s[1],L=s[5],O=s[9],q=s[13],R=s[2],W=s[6],H=s[10],V=s[14],ie=s[3],K=s[7],Q=s[11],te=s[15];return r[0]=a*A+o*z+l*R+h*ie,r[4]=a*g+o*L+l*W+h*K,r[8]=a*x+o*O+l*H+h*Q,r[12]=a*U+o*q+l*V+h*te,r[1]=c*A+d*z+u*R+f*ie,r[5]=c*g+d*L+u*W+f*K,r[9]=c*x+d*O+u*H+f*Q,r[13]=c*U+d*q+u*V+f*te,r[2]=b*A+y*z+m*R+p*ie,r[6]=b*g+y*L+m*W+p*K,r[10]=b*x+y*O+m*H+p*Q,r[14]=b*U+y*q+m*V+p*te,r[3]=S*A+k*z+M*R+T*ie,r[7]=S*g+k*L+M*W+T*K,r[11]=S*x+k*O+M*H+T*Q,r[15]=S*U+k*q+M*V+T*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],b=e[3],y=e[7],m=e[11],p=e[15],S=l*f-h*u,k=o*f-h*d,M=o*u-l*d,T=a*f-h*c,A=a*u-l*c,g=a*d-o*c;return t*(y*S-m*k+p*M)-n*(b*S-m*T+p*A)+s*(b*k-y*T+p*g)-r*(b*M-y*A+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],b=e[12],y=e[13],m=e[14],p=e[15],S=t*o-n*a,k=t*l-s*a,M=t*h-r*a,T=n*l-s*o,A=n*h-r*o,g=s*h-r*l,x=c*y-d*b,U=c*m-u*b,z=c*p-f*b,L=d*m-u*y,O=d*p-f*y,q=u*p-f*m,R=S*q-k*O+M*L+T*z-A*U+g*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/R;return e[0]=(o*q-l*O+h*L)*W,e[1]=(s*O-n*q-r*L)*W,e[2]=(y*g-m*A+p*T)*W,e[3]=(u*A-d*g-f*T)*W,e[4]=(l*z-a*q-h*U)*W,e[5]=(t*q-s*z+r*U)*W,e[6]=(m*M-b*g-p*k)*W,e[7]=(c*g-u*M+f*k)*W,e[8]=(a*O-o*z+h*x)*W,e[9]=(n*z-t*O-r*x)*W,e[10]=(b*A-y*M+p*S)*W,e[11]=(d*M-c*A-f*S)*W,e[12]=(o*U-a*L-l*x)*W,e[13]=(t*L-n*U+s*x)*W,e[14]=(y*k-b*T-m*S)*W,e[15]=(c*T-d*k+u*S)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,d=o+o,u=r*h,f=r*c,b=r*d,y=a*c,m=a*d,p=o*d,S=l*h,k=l*c,M=l*d,T=n.x,A=n.y,g=n.z;return s[0]=(1-(y+p))*T,s[1]=(f+M)*T,s[2]=(b-k)*T,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(u+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(b+k)*g,s[9]=(m-S)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);let h=1/a,c=1/o,d=1/l;return vn.elements[0]*=h,vn.elements[1]*=h,vn.elements[2]*=h,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=un,l=!1){let h=this.elements,c=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),b,y;if(l)b=r/(a-r),y=a*r/(a-r);else if(o===un)b=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===hs)b=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=un,l=!1){let h=this.elements,c=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),b,y;if(l)b=1/(a-r),y=a/(a-r);else if(o===un)b=-2/(a-r),y=-(a+r)/(a-r);else if(o===hs)b=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=b,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ga.prototype.isMatrix4=!0;var nt=Ga,Ki=new I,vn=new nt,fp=new I(0,0,0),pp=new I(1,1,1),ri=new I,Gr=new I,Qt=new I,Ac=new nt,Tc=new Vt,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-He(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mp=0,Ec=new I,Zi=new Vt,Vn=new nt,Vr=new I,Fs=new I,gp=new I,bp=new Vt,kc=new I(1,0,0),Rc=new I(0,1,0),Cc=new I(0,0,1),Dc={type:"added"},vp={type:"removed"},Yi={type:"childadded",child:null},ol={type:"childremoved",child:null},St=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Dn,n=new Vt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ie}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(Rc,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return Ec.copy(e).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(Rc,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Fs,Vr,this.up):Vn.lookAt(Vr,Fs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vp),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),b.length>0&&(n.nodes=b)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new I(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(h,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,b=.005;h.inputState.pinching&&u>f+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=ih(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ll(a,r,e+1/3),this.g=ll(a,r,e),this.b=ll(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Ze.workingToColorSpace(Ot.copy(this),e),Math.round(He(Ot.r*255,0,255))*65536+Math.round(He(Ot.g*255,0,255))*256+Math.round(He(Ot.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Xt){Ze.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Hr);let n=Ws(ai.h,Hr.h,t),s=Ws(ai.s,Hr.s,t),r=Ws(ai.l,Hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ce;Ce.NAMES=Lu;var Di=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new I,Hn=new I,hl=new I,Wn=new I,Ji=new I,$i=new I,zc=new I,cl=new I,ul=new I,dl=new I,fl=new at,pl=new at,ml=new at,ci=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Hn.subVectors(n,t),hl.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(Hn),l=_n.dot(hl),h=Hn.dot(Hn),c=Hn.dot(hl),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,b=(a*c-o*l)*u;return r.set(1-f-b,b,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(e,t),pl.fromBufferAttribute(e,n),ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Hn.subVectors(e,t),_n.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),_n.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ji.subVectors(s,n),$i.subVectors(r,n),cl.subVectors(e,n);let l=Ji.dot(cl),h=$i.dot(cl);if(l<=0&&h<=0)return t.copy(n);ul.subVectors(e,s);let c=Ji.dot(ul),d=$i.dot(ul);if(c>=0&&d<=c)return t.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(n).addScaledVector(Ji,a);dl.subVectors(e,r);let f=Ji.dot(dl),b=$i.dot(dl);if(b>=0&&f<=b)return t.copy(r);let y=f*h-l*b;if(y<=0&&h>=0&&b<=0)return o=h/(h-b),t.copy(n).addScaledVector($i,o);let m=c*b-f*d;if(m<=0&&d-c>=0&&f-b>=0)return zc.subVectors(r,s),o=(d-c)/(d-c+(f-b)),t.copy(s).addScaledVector(zc,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Ji,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Xr.subVectors(this.max,Bs),ji.subVectors(e.a,Bs),Qi.subVectors(e.b,Bs),es.subVectors(e.c,Bs),oi.subVectors(Qi,ji),li.subVectors(es,Qi),Ti.subVectors(ji,es);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ti.z,Ti.y,oi.z,0,-oi.x,li.z,0,-li.x,Ti.z,0,-Ti.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ti.y,Ti.x,0];return!gl(t,ji,Qi,es,Xr)||(t=[1,0,0,0,1,0,0,0,1],!gl(t,ji,Qi,es,Xr))?!1:(qr.crossVectors(oi,li),t=[qr.x,qr.y,qr.z],gl(t,ji,Qi,es,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new I,new I,new I,new I,new I,new I,new I,new I],yn=new I,Wr=new zn,ji=new I,Qi=new I,es=new I,oi=new I,li=new I,Ti=new I,Bs=new I,Xr=new I,qr=new I,Ei=new I;function gl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=e.dot(Ei),h=t.dot(Ei),c=n.dot(Ei);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var vt=new I,Kr=new Re,yp=0,_t=class extends xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var Js=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $s=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},xp=new zn,Us=new I,bl=new I,Jn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(bl)),this.expandByPoint(Us.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wp=0,cn=new nt,vl=new St,ts=new I,en=new zn,Os=new zn,Ct=new I,fn=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?$s:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(en.min,Os.min),en.expandByPoint(Ct),Ct.addVectors(en.max,Os.max),en.expandByPoint(Ct)):(en.expandByPoint(Os.min),en.expandByPoint(Os.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ct.fromBufferAttribute(o,h),l&&(ts.fromBufferAttribute(e,h),Ct.add(ts)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new I,l[U]=new I;let c=new I,d=new I,u=new I,f=new Re,b=new Re,y=new Re,m=new I,p=new I;function S(U,z,L){h[U]=h[z]=h[L]=1,c.fromBufferAttribute(n,U),d.fromBufferAttribute(n,z),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,U),b.fromBufferAttribute(r,z),y.fromBufferAttribute(r,L),d.sub(c),u.sub(c),b.sub(f),y.sub(f);let O=1/(b.x*y.y-y.x*b.y);isFinite(O)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-b.y).multiplyScalar(O),p.copy(u).multiplyScalar(b.x).addScaledVector(d,-y.x).multiplyScalar(O),o[U].add(m),o[z].add(m),o[L].add(m),l[U].add(p),l[z].add(p),l[L].add(p))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let U=0,z=k.length;U<z;++U){let L=k[U],O=L.start,q=L.count;for(let R=O,W=O+q;R<W;R+=3)S(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new I,T=new I,A=new I,g=new I;function x(U){A.fromBufferAttribute(s,U),g.copy(A);let z=o[U];M.copy(z),M.sub(A.multiplyScalar(A.dot(z))).normalize(),T.crossVectors(g,z);let O=T.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,O)}for(let U=0,z=n.count;U<z;++U)h[U]&&x(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,h=new I,c=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let b=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,b=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*c;for(let p=0;p<c;p++)u[b++]=h[f++]}return new _t(u,c,d)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _l=new I,Sp=new I,Mp=new Ie,qt=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_l.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mp.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ap=0,Pn=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=_s,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Bl,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qn=new I,yl=new I,Zr=new I,Yr=new I,ui=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yl.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Yr.copy(this.origin).sub(yl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Yr.dot(this.direction),l=-Yr.dot(Zr),h=Yr.lengthSq(),c=Math.abs(1-a*a),d,u,f,b;if(c>0)if(d=a*l-o,u=a*o-l,b=r*c,d>=0)if(u>=-b)if(u<=b){let y=1/c;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-b?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=b?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yl).addScaledVector(Zr,u),f}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,b=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,S=n.y-a.y,k=n.z-a.z,M=Math.abs(l),T=Math.abs(h),A=Math.abs(c),g,x,U,z,L,O,q,R,W,H,V,ie;if(M>=T&&M>=A?(U=l,O=d,W=b,ie=p,l>=0?(g=h,x=c,z=u,L=f,q=y,R=m,H=S,V=k):(g=c,x=h,z=f,L=u,q=m,R=y,H=k,V=S)):T>=A?(U=h,O=u,W=y,ie=S,h>=0?(g=c,x=l,z=f,L=d,q=m,R=b,H=k,V=p):(g=l,x=c,z=d,L=f,q=b,R=m,H=p,V=k)):(U=c,O=f,W=m,ie=k,c>=0?(g=l,x=h,z=d,L=u,q=b,R=y,H=p,V=S):(g=h,x=l,z=u,L=d,q=y,R=b,H=S,V=p)),U===0)return null;let K=g/U,Q=x/U,te=1/U,Se=z-K*O,Ne=L-Q*O,J=q-K*W,ge=R-Q*W,ye=H-K*ie,Ee=V-Q*ie,be=ye*ge-Ee*J,Be=Se*Ee-Ne*ye,gt=J*Ne-ge*Se;if(s){if(be<0||Be<0||gt<0)return null}else if((be<0||Be<0||gt<0)&&(be>0||Be>0||gt>0))return null;let ze=be+Be+gt;if(ze===0)return null;let et=te*(be*O+Be*W+gt*ie);return(ze>0?et<0:et>0)?null:this.at(et/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ma=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pc=new nt,ki=new ui,Jr=new Jn,Ic=new I,$r=new I,jr=new I,Qr=new I,xl=new I,ea=new I,Lc=new I,ta=new I,pt=class extends St{constructor(e=new fn,t=new Ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(xl.fromBufferAttribute(d,e),a?ea.addScaledVector(xl,c):ea.addScaledVector(xl.sub(t),c))}t.add(ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Jr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Jr,Ic)===null||ki.origin.distanceToSquared(Ic)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,y=u.length;b<y;b++){let m=u[b],p=a[m.materialIndex],S=Math.max(m.start,f.start),k=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,T=k;M<T;M+=3){let A=o.getX(M),g=o.getX(M+1),x=o.getX(M+2);s=na(this,p,e,n,h,c,d,A,g,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=b,p=y;m<p;m+=3){let S=o.getX(m),k=o.getX(m+1),M=o.getX(m+2);s=na(this,a,e,n,h,c,d,S,k,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let b=0,y=u.length;b<y;b++){let m=u[b],p=a[m.materialIndex],S=Math.max(m.start,f.start),k=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,T=k;M<T;M+=3){let A=M,g=M+1,x=M+2;s=na(this,p,e,n,h,c,d,A,g,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let b=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=b,p=y;m<p;m+=3){let S=m,k=m+1,M=m+2;s=na(this,a,e,n,h,c,d,S,k,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tp(i,e,t,n,s,r,a,o){let l;if(e.side===Lt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Sn,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ta);return h<t.near||h>t.far?null:{distance:h,point:ta.clone(),object:i}}function na(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,$r),i.getVertexPosition(l,jr),i.getVertexPosition(h,Qr);let c=Tp(i,e,t,n,$r,jr,Qr,Lc);if(c){let d=new I;ci.getBarycoord(Lc,$r,jr,Qr,d),s&&(c.uv=ci.getInterpolatedAttribute(s,o,l,h,d,new Re)),r&&(c.uv1=ci.getInterpolatedAttribute(r,o,l,h,d,new Re)),a&&(c.normal=ci.getInterpolatedAttribute(a,o,l,h,d,new I),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new I,materialIndex:0};ci.getNormal($r,jr,Qr,u.normal),c.face=u,c.barycoord=d}return c}var zi=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,h=Dt,c=Dt,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ns=new nt,Nc=new nt,ia=[],Fc=new zn,Ep=new nt,Gs=new pt,Vs=new Jn,Qs=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Fc.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Vs.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Nc.multiplyMatrices(n,ns),Gs.matrixWorld=Nc,Gs.raycast(e,ia);for(let a=0,o=ia.length;a<o;a++){let l=ia[a];l.instanceId=r,l.object=this,t.push(l)}ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zi(new Float32Array(s*this.count),s,this.count,Ya,gn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ri=new Jn,kp=new Re(.5,.5),sa=new I,di=class{constructor(e=new qt,t=new qt,n=new qt,s=new qt,r=new qt,a=new qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],f=r[7],b=r[8],y=r[9],m=r[10],p=r[11],S=r[12],k=r[13],M=r[14],T=r[15];if(s[0].setComponents(h-a,f-c,p-b,T-S).normalize(),s[1].setComponents(h+a,f+c,p+b,T+S).normalize(),s[2].setComponents(h+o,f+d,p+y,T+k).normalize(),s[3].setComponents(h-o,f-d,p-y,T-k).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(h-l,f-u,p-m,T-M).normalize();else if(s[4].setComponents(h-l,f-u,p-m,T-M).normalize(),t===un)s[5].setComponents(h+l,f+u,p+m,T+M).normalize();else if(t===hs)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=kp.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bc=new nt,Aa=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(Bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ta=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uc=new nt,El=new ui,ra=new Jn,aa=new I,er=class extends St{constructor(e=new fn,t=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;Uc.copy(s).invert(),El.copy(e.ray).applyMatrix4(Uc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let b=u,y=f;b<y;b++){let m=h.getX(b);aa.fromBufferAttribute(d,m),Oc(aa,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let b=u,y=f;b<y;b++)aa.fromBufferAttribute(d,b),Oc(aa,b,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oc(i,e,t,n,s,r,a){let o=El.distanceSqToPoint(i);if(o<t){let l=new I;El.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var tr=class extends Yt{constructor(e=[],t=Fi,n,s,r,a,o,l,h,c){super(e,t,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var $n=class extends Yt{constructor(e,t,n=An,s,r,a,o=Dt,l=Dt,h,c=Yn,d=1){if(c!==Yn&&c!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nr=class extends $n{constructor(e,t=An,n=Fi,s,r,a=Dt,o=Dt,l,h=Yn){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,s,r,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class i extends fn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;b("z","y","x",-1,-1,n,t,e,a,r,0),b("z","y","x",1,-1,n,t,-e,a,r,1),b("x","z","y",1,1,e,n,t,s,a,2),b("x","z","y",1,-1,e,n,-t,s,a,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dn(h,3)),this.setAttribute("normal",new dn(c,3)),this.setAttribute("uv",new dn(d,2));function b(y,m,p,S,k,M,T,A,g,x,U){let z=M/g,L=T/x,O=M/2,q=T/2,R=A/2,W=g+1,H=x+1,V=0,ie=0,K=new I;for(let Q=0;Q<H;Q++){let te=Q*L-q;for(let Se=0;Se<W;Se++){let Ne=Se*z-O;K[y]=Ne*S,K[m]=te*k,K[p]=R,h.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[p]=A>0?1:-1,c.push(K.x,K.y,K.z),d.push(Se/g),d.push(1-Q/x),V+=1}}for(let Q=0;Q<x;Q++)for(let te=0;te<g;te++){let Se=u+te+W*Q,Ne=u+te+W*(Q+1),J=u+(te+1)+W*(Q+1),ge=u+(te+1)+W*Q;l.push(Se,Ne,ge),l.push(Ne,J,ge),ie+=6}o.addGroup(f,ie,U),f+=ie,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var sr=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=e/o,u=t/l,f=[],b=[],y=[],m=[];for(let p=0;p<c;p++){let S=p*u-a;for(let k=0;k<h;k++){let M=k*d-r;b.push(M,-S,0),y.push(0,0,1),m.push(k/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let k=S+h*p,M=S+h*(p+1),T=S+1+h*(p+1),A=S+1+h*p;f.push(k,M,A),f.push(M,T,A)}this.setIndex(f),this.setAttribute("position",new dn(b,3)),this.setAttribute("normal",new dn(y,3)),this.setAttribute("uv",new dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ui(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gc(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=Ui(i[t]);for(let s in n)e[s]=n[s]}return e}function Gc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Nu={clone:Ui,merge:Ht},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rr=class extends Pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ar=class extends Pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mr,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Va,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ka=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ra=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=e,o=2*t-n;break;case Tl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=e,l=2*n-t;break;case Tl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,b=(n-t)/(s-t),y=b*b,m=y*b,p=-u*m+2*u*y-u*b,S=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*b+1,k=(-1-f)*m+(1.5+f)*y+.5*b,M=f*m-f*y;for(let T=0;T!==o;++T)r[T]=p*a[c+T]+S*a[h+T]+k*a[l+T]+M*a[d+T];return r}},Da=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(n-t)/(s-t),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},za=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let b=(n-t)/(s-t),y=1-b;for(let m=0;m!==o;++m)r[m]=a[h+m]*y+a[l+m]*b;return r}let u=o*2,f=e-1;for(let b=0;b!==o;++b){let y=a[h+b],m=a[l+b],p=f*u+b*2,S=d[p],k=d[p+1],M=e*u+b*2,T=c[M],A=c[M+1],g=Pp(n,t,S,T,s);r[b]=Fu(g,y,k,A,m)}return r}};function Fu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function zp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Fu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:is(e.settings.inTangents,Array),outTangents:is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(Vc(this.settings.inTangents,e),Vc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(Hc(this.settings.inTangents,e),Hc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Pe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Zf(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Pe("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let b=0;b!==n;++b){let y=t[d+b];if(y!==t[u+b]||y!==t[f+b]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ya;var mi=class extends nn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Xs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var La=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="number";var Na=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)Vt.slerpFlat(r,0,a,h-o,a,h,l);return r}},or=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends nn{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Xs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],b=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new Ba,Ua=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lr=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wl=new nt,Wc=new I,Xc=new I,hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},la=new I,ha=new Vt,Rn=new I,cr=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ha,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ha,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(la,ha,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ha,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hi=new I,qc=new Re,Kc=new Re,Gt=class extends cr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Kc),t.subVectors(Kc,qc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var kl=class extends hr{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},ur=class extends ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dr=class extends cr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends hr{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Rl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ss=-90,rs=1,gs=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Gt(ss,rs,e,t);r.layers=this.layers,this.add(r);let a=new Gt(ss,rs,e,t);a.layers=this.layers,this.add(a);let o=new Gt(ss,rs,e,t);o.layers=this.layers,this.add(o);let l=new Gt(ss,rs,e,t);l.layers=this.layers,this.add(l);let h=new Gt(ss,rs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},Oa=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",Ip=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",Lp="[^"+oh.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",lh),Fp=/(WCOD+)?/.source.replace("WCOD",Lp),Bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Op=new RegExp("^"+Np+Fp+Bp+Up+"$"),Gp=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ip,"")}static parseTrackName(e){let t=Op.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Cl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iy=new Float32Array(1);var Zc=new nt,fr=class{constructor(e,t,n=0,s=1/0){this.ray=new ui(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zc),this}intersectObject(e,t=!0,n=[]){return Dl(e,this,n,t),n.sort(Yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dl(e[s],this,n,t);return n.sort(Yc),n}};function Yc(i,e){return i.distance-e.distance}function Dl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Dl(r[a],e,t,!0)}}var bs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ph=class ph{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ph.prototype.isMatrix2=!0;var zl=ph;var pr=class extends xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hh(i,e,t,n){let s=Vp(n);switch(t){case Jl:return i*e;case Ya:return i*e/s.components*s.byteLength;case Ja:return i*e/s.components*s.byteLength;case vi:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case sn:return i*e*4/s.components*s.byteLength;case ja:return i*e*4/s.components*s.byteLength;case vr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case wr:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mo:case Ao:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sr:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vp(i){switch(i){case Jt:case ql:return{byteLength:1,components:1};case xs:case Kl:case Tn:return{byteLength:2,components:1};case Ka:case Za:return{byteLength:2,components:4};case An:case qa:case gn:return{byteLength:4,components:1};case Zl:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ad(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wp(i){let e=new WeakMap;function t(o,l){let h=o.array,c=o.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((f,b)=>f.start-b.start);let u=0;for(let f=1;f<d.length;f++){let b=d[u],y=d[f];y.start<=b.start+b.count+1?b.count=Math.max(b.count,y.start+y.count-b.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,b=d.length;f<b;f++){let y=d[f];i.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eg=`#if defined( USE_POINTS_UV )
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
#endif`,tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,b0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Kp,alphamap_pars_fragment:Zp,alphatest_fragment:Yp,alphatest_pars_fragment:Jp,aomap_fragment:$p,aomap_pars_fragment:jp,batching_pars_vertex:Qp,batching_vertex:em,begin_vertex:tm,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:lm,clipping_planes_vertex:hm,color_fragment:cm,color_pars_fragment:um,color_pars_vertex:dm,color_vertex:fm,common:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:bm,emissivemap_fragment:vm,emissivemap_pars_fragment:_m,colorspace_fragment:ym,colorspace_pars_fragment:xm,envmap_fragment:wm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Mm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Nm,envmap_vertex:Tm,fog_vertex:Em,fog_pars_vertex:km,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:zm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Lm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Bm,lights_phong_fragment:Um,lights_phong_pars_fragment:Om,lights_physical_fragment:Gm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Hm,lights_fragment_maps:Wm,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Jm,map_fragment:$m,map_pars_fragment:jm,map_particle_fragment:Qm,map_particle_pars_fragment:eg,metalnessmap_fragment:tg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:ag,morphtarget_vertex:og,normal_fragment_begin:lg,normal_fragment_maps:hg,normal_pars_fragment:cg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:bg,opaque_fragment:vg,packing:_g,premultiplied_alpha_fragment:yg,project_vertex:xg,dithering_fragment:wg,dithering_pars_fragment:Sg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Eg,shadowmap_vertex:kg,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Dg,skinning_vertex:zg,skinnormal_vertex:Pg,specularmap_fragment:Ig,specularmap_pars_fragment:Lg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Fg,transmission_fragment:Bg,transmission_pars_fragment:Ug,uv_pars_fragment:Og,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Hg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Kg,cube_vert:Zg,cube_frag:Yg,depth_vert:Jg,depth_frag:$g,distance_vert:jg,distance_frag:Qg,equirect_vert:e0,equirect_frag:t0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:l0,meshmatcap_frag:h0,meshnormal_vert:c0,meshnormal_frag:u0,meshphong_vert:d0,meshphong_frag:f0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:b0,points_vert:v0,points_frag:_0,shadow_vert:y0,shadow_frag:x0,sprite_vert:w0,sprite_frag:S0},me={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Nn={basic:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Ht([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Ht([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Ht([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Ht([me.points,me.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Ht([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Ht([me.common,me.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Ht([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Ht([me.sprite,me.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Ht([me.common,me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Ht([me.lights,me.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Nn.physical={uniforms:Ht([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Co={r:0,b:0,g:0},M0=new nt,od=new Ie;od.set(-1,0,0,0,1,0,0,0,1);function A0(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,h,c=null,d=0,u=null;function f(S){let k=S.isScene===!0?S.background:null;if(k&&k.isTexture){let M=S.backgroundBlurriness>0;k=e.get(k,M)}return k}function b(S){let k=!1,M=f(S);M===null?m(a,o):M&&M.isColor&&(m(M,1),k=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||k)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,k){let M=f(k);M&&M.isCubeTexture?(h===void 0&&(h=new pt(new fi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ui(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(k.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(od),h.material.toneMapped=Ze.getTransfer(M.colorSpace)!==Qe,(c!==M||d!==M.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=M,d=M.version,u=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pt(new sr(2,2),new pn({name:"BackgroundMaterial",uniforms:Ui(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(M.colorSpace)!==Qe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,k){S.getRGB(Co,ah(i)),t.buffers.color.setClear(Co.r,Co.g,Co.b,k,r)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,k=1){a.set(S),o=k,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:b,addToRenderList:y,dispose:p}}function T0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,O,q,R,W){let H=!1,V=d(L,R,q,O);r!==V&&(r=V,h(r.object)),H=f(L,R,q,W),H&&b(L,R,q,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(L,O,q,R),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function c(L){return i.deleteVertexArray(L)}function d(L,O,q,R){let W=R.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let V=L.isInstancedMesh===!0?L.id:0,ie=H[V];ie===void 0&&(ie={},H[V]=ie);let K=ie[q.id];K===void 0&&(K={},ie[q.id]=K);let Q=K[W];return Q===void 0&&(Q=u(l()),K[W]=Q),Q}function u(L){let O=[],q=[],R=[];for(let W=0;W<t;W++)O[W]=0,q[W]=0,R[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,O,q,R){let W=r.attributes,H=O.attributes,V=0,ie=q.getAttributes();for(let K in ie)if(ie[K].location>=0){let te=W[K],Se=H[K];if(Se===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Se=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Se=L.instanceColor)),te===void 0||te.attribute!==Se||Se&&te.data!==Se.data)return!0;V++}return r.attributesNum!==V||r.index!==R}function b(L,O,q,R){let W={},H=O.attributes,V=0,ie=q.getAttributes();for(let K in ie)if(ie[K].location>=0){let te=H[K];te===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let Se={};Se.attribute=te,te&&te.data&&(Se.data=te.data),W[K]=Se,V++}r.attributes=W,r.attributesNum=V,r.index=R}function y(){let L=r.newAttributes;for(let O=0,q=L.length;O<q;O++)L[O]=0}function m(L){p(L,0)}function p(L,O){let q=r.newAttributes,R=r.enabledAttributes,W=r.attributeDivisors;q[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),W[L]!==O&&(i.vertexAttribDivisor(L,O),W[L]=O)}function S(){let L=r.newAttributes,O=r.enabledAttributes;for(let q=0,R=O.length;q<R;q++)O[q]!==L[q]&&(i.disableVertexAttribArray(q),O[q]=0)}function k(L,O,q,R,W,H,V){V===!0?i.vertexAttribIPointer(L,O,q,W,H):i.vertexAttribPointer(L,O,q,R,W,H)}function M(L,O,q,R){y();let W=R.attributes,H=q.getAttributes(),V=O.defaultAttributeValues;for(let ie in H){let K=H[ie];if(K.location>=0){let Q=W[ie];if(Q===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let te=Q.normalized,Se=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;let J=Ne.buffer,ge=Ne.type,ye=Ne.bytesPerElement,Ee=ge===i.INT||ge===i.UNSIGNED_INT||Q.gpuType===qa;if(Q.isInterleavedBufferAttribute){let be=Q.data,Be=be.isInterleavedBuffer===!0?be.stride:be.itemSize,gt=Q.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ze=0;ze<K.locationSize;ze++)p(K.location+ze,be.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ze=0;ze<K.locationSize;ze++)m(K.location+ze);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ze=0;ze<K.locationSize;ze++)k(K.location+ze,Se/K.locationSize,ge,te,Be*ye,(gt+Se/K.locationSize*ze)*ye,Ee)}else{if(Q.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)p(K.location+be,Q.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let be=0;be<K.locationSize;be++)m(K.location+be);i.bindBuffer(i.ARRAY_BUFFER,J);for(let be=0;be<K.locationSize;be++)k(K.location+be,Se/K.locationSize,ge,te,Se*ye,Se/K.locationSize*be*ye,Ee)}}else if(V!==void 0){let te=V[ie];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(K.location,te);break;case 3:i.vertexAttrib3fv(K.location,te);break;case 4:i.vertexAttrib4fv(K.location,te);break;default:i.vertexAttrib1fv(K.location,te)}}}}S()}function T(){U();for(let L in n){let O=n[L];for(let q in O){let R=O[q];for(let W in R){let H=R[W];for(let V in H)c(H[V].object),delete H[V];delete R[W]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let q in O){let R=O[q];for(let W in R){let H=R[W];for(let V in H)c(H[V].object),delete H[V];delete R[W]}}delete n[L.id]}function g(L){for(let O in n){let q=n[O];for(let R in q){let W=q[R];if(W[L.id]===void 0)continue;let H=W[L.id];for(let V in H)c(H[V].object),delete H[V];delete W[L.id]}}}function x(L){for(let O in n){let q=n[O],R=L.isInstancedMesh===!0?L.id:0,W=q[R];if(W!==void 0){for(let H in W){let V=W[H];for(let ie in V)c(V[ie].object),delete V[ie];delete W[H]}delete q[R],Object.keys(q).length===0&&delete n[O]}}}function U(){z(),a=!0,r!==s&&(r=s,h(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function E0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),t.update(h,n,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==sn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let x=g===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Jt&&g!==gn&&!x&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(De("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),k=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:b,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:k,maxFragmentUniforms:M,maxSamples:T,samples:A}}function R0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new qt,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){let b=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||b===null||b.length===0||r&&!m)r?c(null):h();else{let S=r?0:n,k=S*4,M=p.clippingState||null;l.value=M,M=c(b,u,k,f);for(let T=0;T!==k;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,u,f,b){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,b!==!0||m===null){let p=f+y*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let k=0,M=f;k!==y;++k,M+=4)a.copy(d[k]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Er=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Li});r.uniforms.tEquirect.value=t;let a=new pt(s,r),o=t.minFilter;return t.minFilter===Mn&&(t.minFilter=It),new gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uu=256,C0=3,D0=20,ld=256,hd=16,z0=3,P0=new I,I0=new Ce,As=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new pt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=P0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,b=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(I0));let m=new gs(n,s,c);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=b,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uu,sh(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===ys?this._setSize(e.image.length===0?Uu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ou(e,!1,!1),n=Math.log2(e)-C0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ou(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fi||e.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=N0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-z0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ou(i,e,t){return new Er(i,{minFilter:Mn,generateMipmaps:e,type:Tn,colorSpace:qs,depthBuffer:t})}function kr(i,e,t){return new pn({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:Lt,blending:Li,depthTest:!1,depthWrite:!1})}function L0(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function N0(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function F0(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D0}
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
	`)}function Gu(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function B0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ha||f===Wa)if(e.has(u)){let b=e.get(u).texture;return o(b,u.mapping)}else{let b=u.image;if(b&&b.height>0){let y=new Er(b.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",h),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,b=f===Ha||f===Wa,y=f===Fi||f===ys;if(b||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new As(i)),m=b?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return b&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new As(i)),m=b?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function o(u,f){return f===Ha?u.mapping=Fi:f===Wa&&(u.mapping=ys),u}function l(u){let f=0,b=6;for(let y=0;y<b;y++)u[y]!==void 0&&f++;return f===b}function h(u){let f=u.target;f.removeEventListener("dispose",h);let b=e.get(f);b!==void 0&&(e.delete(f),b.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let b=t.get(f);b!==void 0&&(t.delete(f),b.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function U0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ci("WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function o(b){l(b.target)}function l(b){b.index!==null&&e.remove(b.index);for(let m in b.attributes)e.remove(b.attributes[m]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let y=r.get(b);y&&(e.remove(y),r.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function h(b,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function c(b){let y=b.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(b){let y=b.index,m=b.attributes.position,p=0;if(m===void 0)return;let S=y!==null?y.array.length:m.array.length/3-1,k=m.count>=65535?$s:Js,M=new k(Math.ceil(S/3)*6,1),T=M.array;if(y!==null){let g=y.array;p=y.version;for(let x=0,U=0;x<S;x+=3){let z=g[x+0],L=g[x+1],O=g[x+2];T[U++]=z,T[U++]=L,T[U++]=L,T[U++]=O,T[U++]=O,T[U++]=z}}else{p=m.version;for(let g=0,x=0;g<S;g+=3){let U=g+0,z=g+1,L=g+2;T[x++]=U,T[x++]=z,T[x++]=z,T[x++]=L,T[x++]=L,T[x++]=U}}M.version=p;let A=r.get(b);A&&e.remove(A),r.set(b,M)}function u(b){let y=r.get(b);if(y){let m=b.index;m!==null&&y.version<m.version&&d(b)}else d(b);return r.get(b)}function f(){for(let b in s){let y=s[b].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function G0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function h(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function c(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function V0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function H0(i,e,t){let n=new WeakMap,s=new at;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==d){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],k=0;f===!0&&(k=1),b===!0&&(k=2),y===!0&&(k=3);let M=o.attributes.position.count*k,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*T*4*d),g=new Ys(A,M,T,d);g.type=gn,g.needsUpdate=!0;let x=k*4;for(let z=0;z<d;z++){let L=m[z],O=p[z],q=S[z],R=M*T*4*z;for(let W=0;W<L.count;W++){let H=W*x;f===!0&&(s.fromBufferAttribute(L,W),A[R+H+0]=s.x,A[R+H+1]=s.y,A[R+H+2]=s.z,A[R+H+3]=0),b===!0&&(s.fromBufferAttribute(O,W),A[R+H+4]=s.x,A[R+H+5]=s.y,A[R+H+6]=s.z,A[R+H+7]=0),y===!0&&(s.fromBufferAttribute(q,W),A[R+H+8]=s.x,A[R+H+9]=s.y,A[R+H+10]=s.z,A[R+H+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Re(M,T)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let b=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function W0(i,e,t,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,d=h.geometry,u=e.get(h,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}var X0={[Ul]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Gl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[gr]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function q0(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new fn;c.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new dn([0,2,0,0,2,0],2));let d=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(c,d),f=new dr(-1,1,1,-1,0,1),b=null,y=null,m=!1,p,S=null,k=[],M=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let g=0;g<k.length;g++){let x=k[g];x.setSize&&x.setSize(T,A)}},this.setEffects=function(T){k=T,M=k.length>0&&k[0].isRenderPass===!0;let A=a.width,g=a.height;k.length>0&&o===null&&(o=new tn(A,g,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(A,g,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&k.some(U=>U.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&h===null&&(h=new $n(A,g),r===!0&&(h.format=jn,h.type=Bi)),a.dispose(),a.depthTexture=x?h:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let U=0;U<k.length;U++){let z=k[U];z.setSize&&z.setSize(A,g),x&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(h)}},this.begin=function(T,A){if(m||T.toneMapping===In&&k.length===0)return!1;if(S=A,A!==null){let g=A.width,x=A.height;(a.width!==g||a.height!==x)&&this.setSize(g,x)}return M===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=In,!0},this.hasRenderPass=function(){return M},this.end=function(T,A){T.toneMapping=p,m=!0;let g=a,x=o;for(let U=0;U<k.length;U++){let z=k[U];z.enabled!==!1&&(z.render(T,x,g,A),z.needsSwap!==!1&&(g=x,x=x===o?l:o))}if(b!==T.outputColorSpace||y!==T.toneMapping){b=T.outputColorSpace,y=T.toneMapping,d.defines={},Ze.getTransfer(b)===Qe&&(d.defines.SRGB_TRANSFER="");let U=X0[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,T.setRenderTarget(S),T.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var cd=new Yt,ud=new $n(1,1),dd=new nr(1),fd=new Ys,pd=new Sa,md=new tr,Hu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Ku=new Float32Array(4);function Ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Po(i,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Mt(t,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),At(t,n)}}function j0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Mt(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),At(t,n)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Mt(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),At(t,n)}}function eb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Io(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function lb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Io(ud):r=cd,t.setTexture2D(e||r,s)}function hb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function cb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Io(dd):r=md,t.setTextureCube(e||r,s)}function ub(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function db(i){switch(i){case 5126:return K0;case 35664:return Z0;case 35665:return Y0;case 35666:return J0;case 35674:return $0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return eb;case 35667:case 35671:return tb;case 35668:case 35672:return nb;case 35669:case 35673:return ib;case 5125:return sb;case 36294:return rb;case 36295:return ab;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return lb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return ub}}function fb(i,e){i.uniform1fv(this.addr,e)}function pb(i,e){let t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function mb(i,e){let t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function gb(i,e){let t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function bb(i,e){let t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vb(i,e){let t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _b(i,e){let t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yb(i,e){i.uniform1iv(this.addr,e)}function xb(i,e){i.uniform2iv(this.addr,e)}function wb(i,e){i.uniform3iv(this.addr,e)}function Sb(i,e){i.uniform4iv(this.addr,e)}function Mb(i,e){i.uniform1uiv(this.addr,e)}function Ab(i,e){i.uniform2uiv(this.addr,e)}function Tb(i,e){i.uniform3uiv(this.addr,e)}function Eb(i,e){i.uniform4uiv(this.addr,e)}function kb(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Io(ud):a=cd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Rb(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function Cb(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Io(dd):a=md;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Db(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);Mt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fd,r[a])}function zb(i){switch(i){case 5126:return fb;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return bb;case 35675:return vb;case 35676:return _b;case 5124:case 35670:return yb;case 35667:case 35671:return xb;case 35668:case 35672:return wb;case 35669:case 35673:return Sb;case 5125:return Mb;case 36294:return Ab;case 36295:return Tb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Db}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=db(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zb(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Zu(i,e){i.seq.push(e),i.map[e.id]=e}function Pb(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),a=mh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Zu(t,h===void 0?new bh(o,i,e):new vh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new _h(o),Zu(t,d)),t=d}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Pb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ib=37297,Lb=0;function Nb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ju=new Ie;function Fb(i){Ze._getMatrix(Ju,Ze.workingColorSpace,i);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Ks:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Nb(i.getShaderSource(e),o)}else return r}function Bb(i,e){let t=Fb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ub={[Ul]:"Linear",[Ol]:"Reinhard",[Gl]:"Cineon",[Vl]:"ACESFilmic",[Wl]:"AgX",[gr]:"Neutral",[Hl]:"Custom"};function Ob(i,e){let t=Ub[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new I;function Gb(){Ze.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function Hb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Tr(i){return i!==""}function ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(Xb,qb)}function qb(i,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(t)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(Kb,Zb)}function Zb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Yb={[mr]:"SHADOWMAP_TYPE_PCF",[vs]:"SHADOWMAP_TYPE_VSM"};function Jb(i){return Yb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $b={[ys]:"ENVMAP_MODE_REFRACTION"};function jb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$b[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qb={[Va]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qb[i.combine]||"ENVMAP_BLENDING_NONE"}function tv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jb(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=jb(t),d=ev(t),u=Vb(t),f=Hb(r),b=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Tr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Tr).join(`
`),m.length>0&&(m+=`
`)):(y=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),m=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Ge.tonemapping_pars_fragment:"",t.toneMapping!==In?Ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Bb("linearToOutputTexel",t.outputColorSpace),Gb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),a=yh(a),a=ju(a,t),a=Qu(a,t),o=yh(o),o=ju(o,t),o=Qu(o,t),a=ed(a),o=ed(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+y+a,k=p+m+o,M=Yu(s,s.VERTEX_SHADER,S),T=Yu(s,s.FRAGMENT_SHADER,k);s.attachShader(b,M),s.attachShader(b,T),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(z){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(b)||"",O=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(T)||"",R=L.trim(),W=O.trim(),H=q.trim(),V=!0,ie=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,M,T);else{let K=$u(s,M,"vertex"),Q=$u(s,T,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+R+`
`+K+`
`+Q)}else R!==""?De("WebGLProgram: Program Info Log:",R):(W===""||H==="")&&(ie=!1);ie&&(z.diagnostics={runnable:V,programLog:R,vertexShader:{log:W,prefix:y},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(T),g=new Ms(s,b),x=Wb(s,b)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(b,Ib)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=T,this}var nv=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}};function iv(i){return i===vi||i===wr||i===Sr}function sv(i,e,t,n,s,r){let a=new fs,o=new xh,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function b(g,x,U,z,L,O){let q=z.fog,R=L.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?z.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||W,H),ie=u[g.type],K=n.precision;g.precision!==null&&(K=n.getMaxPrecision(g.precision),K!==g.precision&&De("WebGLProgram.getParameters:",g.precision,"not supported, using",K,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,te=Q!==void 0?Q.length:0,Se=0;R.morphAttributes.position!==void 0&&(Se=1),R.morphAttributes.normal!==void 0&&(Se=2),R.morphAttributes.color!==void 0&&(Se=3);let Ne,J,ge,ye;if(ie){let pe=Nn[ie];Ne=pe.vertexShader,J=pe.fragmentShader}else{Ne=g.vertexShader,J=g.fragmentShader;let pe=o.getVertexShaderStage(g),tt=o.getFragmentShaderStage(g);o.update(g,pe,tt),ge=pe.id,ye=tt.id}let Ee=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Be=L.isInstancedMesh===!0,gt=L.isBatchedMesh===!0,ze=!!g.map,et=!!g.matcap,it=!!V,Xe=it&&V.isPMREMTexture===!0,zt=!!g.aoMap,xt=!!g.lightMap,Zt=!!g.bumpMap&&g.wireframe===!1,dt=!!g.normalMap,kn=!!g.displacementMap,Et=!!g.emissiveMap,an=!!g.metalnessMap,on=!!g.roughnessMap,ln=g.anisotropy>0,P=g.clearcoat>0,hn=g.diffuseRoughness>0,ct=g.dispersion>0,ut=g.retroreflectivity>0,fe=g.iridescence>0,wt=g.sheen>0,ke=g.transmission>0,Le=ln&&!!g.anisotropyMap,w=P&&!!g.clearcoatMap,v=P&&!!g.clearcoatNormalMap,F=P&&!!g.clearcoatRoughnessMap,ne=hn&&!!g.diffuseRoughnessMap,j=fe&&!!g.iridescenceMap,ae=fe&&!!g.iridescenceThicknessMap,ue=wt&&!!g.sheenColorMap,Z=wt&&!!g.sheenRoughnessMap,Y=!!g.specularMap,le=!!g.specularColorMap,E=!!g.specularIntensityMap,$=ke&&!!g.transmissionMap,X=ke&&!!g.thicknessMap,he=!!g.gradientMap,re=!!g.alphaMap,oe=g.alphaTest>0,Ae=!!g.alphaHash,Oe=!!g.extensions,se=In;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(se=i.toneMapping);let Te=Xe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ue={shaderID:ie,shaderType:g.type,shaderName:g.name,vertexShader:Ne,fragmentShader:J,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:K,batching:gt,batchingColor:gt&&L._colorsTexture!==null,instancing:Be,instancingColor:Be&&L.instanceColor!==null,instancingMorph:Be&&L.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ze,matcap:et,envMap:it,envMapMode:it&&V.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Te.length-1:null,envMapSize:Xe?Te[0].width:null,aoMap:zt,lightMap:xt,bumpMap:Zt,normalMap:dt,displacementMap:kn,emissiveMap:Et,normalMapObjectSpace:dt&&g.normalMapType===xu,normalMapTangentSpace:dt&&g.normalMapType===Mr,packedNormalMap:dt&&g.normalMapType===Mr&&iv(g.normalMap.format),metalnessMap:an,roughnessMap:on,anisotropy:ln,anisotropyMap:Le,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:hn,diffuseRoughnessMap:ne,dispersion:ct,retroreflection:ut,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:ae,sheen:wt,sheenColorMap:ue,sheenRoughnessMap:Z,specularMap:Y,specularColorMap:le,specularIntensityMap:E,transmission:ke,transmissionMap:$,thicknessMap:X,gradientMap:he,opaque:g.transparent===!1&&g.blending===_s&&g.alphaToCoverage===!1,alphaMap:re,alphaTest:oe,alphaHash:Ae,combine:g.combine,mapUv:ze&&f(g.map.channel),aoMapUv:zt&&f(g.aoMap.channel),lightMapUv:xt&&f(g.lightMap.channel),bumpMapUv:Zt&&f(g.bumpMap.channel),normalMapUv:dt&&f(g.normalMap.channel),displacementMapUv:kn&&f(g.displacementMap.channel),emissiveMapUv:Et&&f(g.emissiveMap.channel),metalnessMapUv:an&&f(g.metalnessMap.channel),roughnessMapUv:on&&f(g.roughnessMap.channel),anisotropyMapUv:Le&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(g.sheenRoughnessMap.channel),specularMapUv:Y&&f(g.specularMap.channel),specularColorMapUv:le&&f(g.specularColorMap.channel),specularIntensityMapUv:E&&f(g.specularIntensityMap.channel),transmissionMapUv:$&&f(g.transmissionMap.channel),thicknessMapUv:X&&f(g.thicknessMap.channel),alphaMapUv:re&&f(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(dt||ln),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(ze||re),fog:!!q,useFog:g.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Se,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:O.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:ze&&g.map.isVideoTexture===!0&&Ze.getTransfer(g.map.colorSpace)===Qe,decodeVideoTextureEmissive:Et&&g.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(g.emissiveMap.colorSpace)===Qe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===Lt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function y(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)x.push(U),x.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(m(x,g),p(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function m(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function p(g,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){let x=u[g.type],U;if(x){let z=Nn[x];U=Nu.clone(z.uniforms)}else U=g.uniforms;return U}function k(g,x){let U=c.get(x);return U!==void 0?++U.usedTimes:(U=new tv(i,x,g,s),h.push(U),c.set(x,U)),U}function M(g){if(--g.usedTimes===0){let x=h.indexOf(g);h[x]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function A(){o.dispose()}return{getParameters:b,getProgramCacheKey:y,getUniforms:S,acquireProgram:k,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:A}}function rv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function av(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,b,y,m,p){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:b,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=b,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=m,S.group=p),e++,S}function l(u,f,b,y,m,p,S){S.reversedDepth===!0&&(m=-m);let k=o(u,f,b,y,m,p);b.transmission>0?n.push(k):b.transparent===!0?s.push(k):t.push(k)}function h(u,f,b,y,m,p){let S=o(u,f,b,y,m,p);b.transmission>0?n.unshift(S):b.transparent===!0?s.unshift(S):t.unshift(S)}function c(u,f){t.length>1&&t.sort(u||av),n.length>1&&n.sort(f||nd),s.length>1&&s.sort(f||nd)}function d(){for(let u=e,f=i.length;u<f;u++){let b=i[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function ov(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cv=0;function uv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dv(i){let e=new lv,t=hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new I);let s=new I,r=new nt,a=new nt;function o(h){let c=0,d=0,u=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,b=0,y=0,m=0,p=0,S=0,k=0,M=0,T=0,A=0,g=0,x=0,U=0,z=0;h.sort(uv);for(let O=0,q=h.length;O<q;O++){let R=h[O],W=R.color,H=R.intensity,V=R.distance,ie=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===vi?ie=R.shadow.map.texture:ie=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)c+=W.r*H,d+=W.g*H,u+=W.b*H;else if(R.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(R.sh.coefficients[K],H);z++}else if(R.isSunLight){let K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[b]=te,n.sunShadowMap[b]=ie;let Se=Q.getViewportCount();for(let Ne=0;Ne<Se;Ne++)n.sunShadowMatrix[y+Ne]=Q.getMatrix(Ne),n.sunShadowCascade[y+Ne]=Q._cascadeData[Ne];y+=Se,b++}n.sun[f]=K,f++}else if(R.isDirectionalLight){let K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=R.shadow.matrix,T++}n.directional[m]=K,m++}else if(R.isSpotLight){let K=e.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(W).multiplyScalar(H),K.distance=V,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,n.spot[S]=K;let Q=R.shadow;if(R.map&&(n.spotLightMap[x]=R.map,x++,Q.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[S]=Q.matrix,R.castShadow){let te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[S]=te,n.spotShadowMap[S]=ie,g++}S++}else if(R.isRectAreaLight){let K=e.get(R);K.color.copy(W).multiplyScalar(H),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),n.rectArea[k]=K,k++}else if(R.isPointLight){let K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){let Q=R.shadow,te=t.get(R);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=R.shadow.matrix,A++}n.point[p]=K,p++}else if(R.isHemisphereLight){let K=e.get(R);K.skyColor.copy(R.color).multiplyScalar(H),K.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[M]=K,M++}}k>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==S||L.rectAreaLength!==k||L.hemiLength!==M||L.numSunShadows!==b||L.numDirectionalShadows!==T||L.numPointShadows!==A||L.numSpotShadows!==g||L.numSpotMaps!==x||L.numLightProbes!==z)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=k,n.point.length=p,n.hemi.length=M,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+x-U,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=z,L.sunLength=f,L.directionalLength=m,L.pointLength=p,L.spotLength=S,L.rectAreaLength=k,L.hemiLength=M,L.numSunShadows=b,L.numDirectionalShadows=T,L.numPointShadows=A,L.numSpotShadows=g,L.numSpotMaps=x,L.numLightProbes=z,n.version=cv++)}function l(h,c){let d=0,u=0,f=0,b=0,y=0,m=0,p=c.matrixWorldInverse;for(let S=0,k=h.length;S<k;S++){let M=h[S];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isSpotLight){let T=n.spot[b];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),b++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function sd(i){let e=new dv(i),t=[],n=[],s=[];function r(d){c.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function fv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sd(i),e.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],bv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],rd=new nt,Ar=new I,gh=new I;function vv(i,e,t){let n=new di,s=new Re,r=new Re,a=new at,o=new ka,l=new Ra,h={},c=t.maxTextureSize,d={[Sn]:Lt,[Lt]:Sn,[mn]:mn},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let b=new fn;b.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let p=this.type;this.render=function(A,g,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===jc&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let U=i.getRenderTarget(),z=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Li),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=p!==this.type;q&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(W=>W.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,W=A.length;R<W;R++){let H=A[R],V=H.shadow;if(V===void 0){De("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();s.multiply(ie),r.copy(V.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=K,V.map===null||q===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vs){if(H.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new tn(s.x,s.y,{format:vi,type:Tn,minFilter:It,magFilter:It,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new $n(s.x,s.y,gn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=Yn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Dt,V.map.depthTexture.magFilter=Dt}else H.isPointLight?(V.map=new Er(s.x),V.map.depthTexture=new nr(s.x,An)):(V.map=new tn(s.x,s.y),V.map.depthTexture=new $n(s.x,s.y,An)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=Yn,this.type===mr?(V.map.depthTexture.compareFunction=K?Ql:jl,V.map.depthTexture.minFilter=It,V.map.depthTexture.magFilter=It):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Dt,V.map.depthTexture.magFilter=Dt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,x);let te=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:x.layers;for(let Se=0;Se<Q;Se++){let Ne=V.getCamera(Se);if(H.isPointLight){let J=V.camera,ge=V.matrix,ye=H.distance||J.far;ye!==J.far&&(J.far=ye,J.updateProjectionMatrix()),Ar.setFromMatrixPosition(H.matrixWorld),J.position.copy(Ar),gh.copy(J.position),gh.add(gv[Se]),J.up.copy(bv[Se]),J.lookAt(gh),J.updateMatrixWorld(),ge.makeTranslation(-Ar.x,-Ar.y,-Ar.z),rd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(rd,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Se),i.clear();else{Se===0&&(i.setRenderTarget(V.map),i.clear());let J=V.getViewport(Se);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=V.getFrustum(Se),M(g,x,Ne,H,te,this.type)}V.isPointLightShadow!==!0&&this.type===vs&&S(V,x),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,z,L)};function S(A,g){let x=e.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new tn(s.x,s.y,{format:vi,type:Tn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,x,u,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,x,f,y,null)}function k(A,g,x,U){let z=null,L=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)z=L;else if(z=x.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=z.uuid,q=g.uuid,R=h[O];R===void 0&&(R={},h[O]=R);let W=R[q];W===void 0&&(W=z.clone(),R[q]=W,g.addEventListener("dispose",T)),z=W}if(z.visible=g.visible,z.wireframe=g.wireframe,U===vs?z.side=g.shadowSide!==null?g.shadowSide:g.side:z.side=g.shadowSide!==null?g.shadowSide:d[g.side],z.alphaMap=g.alphaMap,z.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,z.map=g.map,z.clipShadows=g.clipShadows,z.clippingPlanes=g.clippingPlanes,z.clipIntersection=g.clipIntersection,z.displacementMap=g.displacementMap,z.displacementScale=g.displacementScale,z.displacementBias=g.displacementBias,z.wireframeLinewidth=g.wireframeLinewidth,z.linewidth=g.linewidth,x.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let O=i.properties.get(z);O.light=x}return z}function M(A,g,x,U,z,L){if(A.visible===!1)return;if(A.layers.test(z)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===vs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let R=e.update(A),W=A.material;if(Array.isArray(W)){let H=R.groups;for(let V=0,ie=H.length;V<ie;V++){let K=H[V],Q=W[K.materialIndex];if(Q&&Q.visible){let te=k(A,Q,U,L);A.onBeforeShadow(i,A,g,x,R,te,K),i.renderBufferDirect(x,null,R,te,A,K),A.onAfterShadow(i,A,g,x,R,te,K)}}}else if(W.visible){let H=k(A,W,U,L);A.onBeforeShadow(i,A,g,x,R,H,null),i.renderBufferDirect(x,null,R,H,A,null),A.onAfterShadow(i,A,g,x,R,H,null)}}let q=A.children;for(let R=0,W=q.length;R<W;R++)M(q[R],g,x,U,z,L)}function T(A){A.target.removeEventListener("dispose",T);for(let x in h){let U=h[x],z=A.target.uuid;z in U&&(U[z].dispose(),delete U[z])}}}function _v(i,e){function t(){let E=!1,$=new at,X=null,he=new at(0,0,0,0);return{setMask:function(re){X!==re&&!E&&(i.colorMask(re,re,re,re),X=re)},setLocked:function(re){E=re},setClear:function(re,oe,Ae,Oe,se){se===!0&&(re*=Oe,oe*=Oe,Ae*=Oe),$.set(re,oe,Ae,Oe),he.equals($)===!1&&(i.clearColor(re,oe,Ae,Oe),he.copy($))},reset:function(){E=!1,X=null,he.set(-1,0,0,0)}}}function n(){let E=!1,$=!1,X=null,he=null,re=null;return{setReversed:function(oe){if($!==oe){let Ae=e.get("EXT_clip_control");oe?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),$=oe;let Oe=re;re=null,this.setClear(Oe)}},getReversed:function(){return $},setTest:function(oe){oe?be(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(oe){X!==oe&&!E&&(i.depthMask(oe),X=oe)},setFunc:function(oe){if($&&(oe=zu[oe]),he!==oe){switch(oe){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case ba:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=oe}},setLocked:function(oe){E=oe},setClear:function(oe){re!==oe&&(re=oe,$&&(oe=1-oe),i.clearDepth(oe))},reset:function(){E=!1,X=null,he=null,re=null,$=!1}}}function s(){let E=!1,$=null,X=null,he=null,re=null,oe=null,Ae=null,Oe=null,se=null;return{setTest:function(Te){E||(Te?be(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(Te){$!==Te&&!E&&(i.stencilMask(Te),$=Te)},setFunc:function(Te,Ue,pe){(X!==Te||he!==Ue||re!==pe)&&(i.stencilFunc(Te,Ue,pe),X=Te,he=Ue,re=pe)},setOp:function(Te,Ue,pe){(oe!==Te||Ae!==Ue||Oe!==pe)&&(i.stencilOp(Te,Ue,pe),oe=Te,Ae=Ue,Oe=pe)},setLocked:function(Te){E=Te},setClear:function(Te){se!==Te&&(i.clearStencil(Te),se=Te)},reset:function(){E=!1,$=null,X=null,he=null,re=null,oe=null,Ae=null,Oe=null,se=null}}}let r=new t,a=new n,o=new s,l={},h=new WeakMap,c={},d={},u={},f=new WeakMap,b=[],y=null,m=!1,p=null,S=null,k=null,M=null,T=null,A=null,g=null,x=new Ce(0,0,0),U=0,z=!1,L=null,O=null,q=null,R=null,W=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ie=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(K)[1]),V=ie>=1):K.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),V=ie>=2);let Q=null,te={},Se=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),J=new at().fromArray(Se),ge=new at().fromArray(Ne);function ye(E,$,X,he){let re=new Uint8Array(4),oe=i.createTexture();i.bindTexture(E,oe),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<X;Ae++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D($+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return oe}let Ee={};Ee[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(os),Zt(!1),dt(Pl),be(i.CULL_FACE),zt(Li);function be(E){c[E]!==!0&&(i.enable(E),c[E]=!0)}function Be(E){c[E]!==!1&&(i.disable(E),c[E]=!1)}function gt(E,$){return u[E]!==$?(i.bindFramebuffer(E,$),u[E]=$,E===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),E===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function ze(E,$){let X=b,he=!1;if(E){X=f.get($),X===void 0&&(X=[],f.set($,X));let re=E.textures;if(X.length!==re.length||X[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ae=re.length;oe<Ae;oe++)X[oe]=i.COLOR_ATTACHMENT0+oe;X.length=re.length,he=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,he=!0);he&&i.drawBuffers(X)}function et(E){return y!==E?(i.useProgram(E),y=E,!0):!1}let it={[Ni]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};it[nu]=i.MIN,it[iu]=i.MAX;let Xe={[su]:i.ZERO,[ru]:i.ONE,[au]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(E,$,X,he,re,oe,Ae,Oe,se,Te){if(E===Li){m===!0&&(Be(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),E!==Qc){if(E!==p||Te!==z){if((S!==Ni||T!==Ni)&&(i.blendEquation(i.FUNC_ADD),S=Ni,T=Ni),Te)switch(E){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",E);break}else switch(E){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",E);break}k=null,M=null,A=null,g=null,x.set(0,0,0),U=0,p=E,z=Te}return}re=re||$,oe=oe||X,Ae=Ae||he,($!==S||re!==T)&&(i.blendEquationSeparate(it[$],it[re]),S=$,T=re),(X!==k||he!==M||oe!==A||Ae!==g)&&(i.blendFuncSeparate(Xe[X],Xe[he],Xe[oe],Xe[Ae]),k=X,M=he,A=oe,g=Ae),(Oe.equals(x)===!1||se!==U)&&(i.blendColor(Oe.r,Oe.g,Oe.b,se),x.copy(Oe),U=se),p=E,z=!1}function xt(E,$){E.side===mn?Be(i.CULL_FACE):be(i.CULL_FACE);let X=E.side===Lt;$&&(X=!X),Zt(X),E.blending===_s&&E.transparent===!1?zt(Li):zt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let he=E.stencilWrite;o.setTest(he),he&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Et(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(E){L!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),L=E)}function dt(E){E!==Jc?(be(i.CULL_FACE),E!==O&&(E===Pl?i.cullFace(i.BACK):E===$c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),O=E}function kn(E){E!==q&&(V&&i.lineWidth(E),q=E)}function Et(E,$,X){E?(be(i.POLYGON_OFFSET_FILL),(R!==$||W!==X)&&(R=$,W=X,a.getReversed()&&($=-$,X=-X),i.polygonOffset($,X))):Be(i.POLYGON_OFFSET_FILL)}function an(E){E?be(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function on(E){E===void 0&&(E=i.TEXTURE0+H-1),Q!==E&&(i.activeTexture(E),Q=E)}function ln(E,$,X){X===void 0&&(Q===null?X=i.TEXTURE0+H-1:X=Q);let he=te[X];he===void 0&&(he={type:void 0,texture:void 0},te[X]=he),(he.type!==E||he.texture!==$)&&(Q!==X&&(i.activeTexture(X),Q=X),i.bindTexture(E,$||Ee[E]),he.type=E,he.texture=$)}function P(){let E=te[Q];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function hn(){try{i.compressedTexImage2D(...arguments)}catch(E){Pe("WebGLState:",E)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(E){Pe("WebGLState:",E)}}function ut(){try{i.texSubImage2D(...arguments)}catch(E){Pe("WebGLState:",E)}}function fe(){try{i.texSubImage3D(...arguments)}catch(E){Pe("WebGLState:",E)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Pe("WebGLState:",E)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Pe("WebGLState:",E)}}function Le(){try{i.texStorage2D(...arguments)}catch(E){Pe("WebGLState:",E)}}function w(){try{i.texStorage3D(...arguments)}catch(E){Pe("WebGLState:",E)}}function v(){try{i.texImage2D(...arguments)}catch(E){Pe("WebGLState:",E)}}function F(){try{i.texImage3D(...arguments)}catch(E){Pe("WebGLState:",E)}}function ne(E){return d[E]!==void 0?d[E]:i.getParameter(E)}function j(E,$){d[E]!==$&&(i.pixelStorei(E,$),d[E]=$)}function ae(E){J.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),J.copy(E))}function ue(E){ge.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),ge.copy(E))}function Z(E,$){let X=h.get($);X===void 0&&(X=new WeakMap,h.set($,X));let he=X.get(E);he===void 0&&(he=i.getUniformBlockIndex($,E.name),i.uniformBlockBinding($,he,he),X.set(E,he))}function Y(E,$,X){let re=h.get($).get(E);l[re]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,X),l[re]=X)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},Q=null,te={},u={},l={},f=new WeakMap,b=[],y=null,m=!1,p=null,S=null,k=null,M=null,T=null,A=null,g=null,x=new Ce(0,0,0),U=0,z=!1,L=null,O=null,q=null,R=null,W=null,J.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:Be,bindFramebuffer:gt,drawBuffers:ze,useProgram:et,setBlending:zt,setMaterial:xt,setFlipSided:Zt,setCullFace:dt,setLineWidth:kn,setPolygonOffset:Et,setScissorTest:an,activeTexture:on,bindTexture:ln,unbindTexture:P,compressedTexImage2D:hn,compressedTexImage3D:ct,texImage2D:v,texImage3D:F,pixelStorei:j,getParameter:ne,updateUBOMapping:Z,uniformBlockBinding:Y,texStorage2D:Le,texStorage3D:w,texSubImage2D:ut,texSubImage3D:fe,compressedTexSubImage2D:wt,compressedTexSubImage3D:ke,scissor:ae,viewport:ue,reset:le}}function yv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Re,c=new WeakMap,d=new Set,u,f=new WeakMap,b=new Set,y=new FinalizationRegistry(w=>b.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return m?new OffscreenCanvas(w,v):Zs("canvas")}function S(w,v,F){let ne=1,j=Le(w);if((j.width>F||j.height>F)&&(ne=F/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ae=Math.floor(ne*j.width),ue=Math.floor(ne*j.height);u===void 0&&(u=p(ae,ue));let Z=v?p(ae,ue):u;return Z.width=ae,Z.height=ue,Z.getContext("2d").drawImage(w,0,0,ae,ue),De("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ae+"x"+ue+")."),Z}else return"data"in w&&De("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function k(w){return w.generateMipmaps}function M(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,v,F,ne,j,ae=!1){if(w!==null){if(i[w]!==void 0)return i[w];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(F===i.FLOAT&&(Z=i.R32F),F===i.HALF_FLOAT&&(Z=i.R16F),F===i.UNSIGNED_BYTE&&(Z=i.R8),F===i.UNSIGNED_SHORT&&ue&&(Z=ue.R16_EXT),F===i.SHORT&&ue&&(Z=ue.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.R8UI),F===i.UNSIGNED_SHORT&&(Z=i.R16UI),F===i.UNSIGNED_INT&&(Z=i.R32UI),F===i.BYTE&&(Z=i.R8I),F===i.SHORT&&(Z=i.R16I),F===i.INT&&(Z=i.R32I)),v===i.RG&&(F===i.FLOAT&&(Z=i.RG32F),F===i.HALF_FLOAT&&(Z=i.RG16F),F===i.UNSIGNED_BYTE&&(Z=i.RG8),F===i.UNSIGNED_SHORT&&ue&&(Z=ue.RG16_EXT),F===i.SHORT&&ue&&(Z=ue.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RG8UI),F===i.UNSIGNED_SHORT&&(Z=i.RG16UI),F===i.UNSIGNED_INT&&(Z=i.RG32UI),F===i.BYTE&&(Z=i.RG8I),F===i.SHORT&&(Z=i.RG16I),F===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),F===i.UNSIGNED_INT&&(Z=i.RGB32UI),F===i.BYTE&&(Z=i.RGB8I),F===i.SHORT&&(Z=i.RGB16I),F===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),F===i.UNSIGNED_INT&&(Z=i.RGBA32UI),F===i.BYTE&&(Z=i.RGBA8I),F===i.SHORT&&(Z=i.RGBA16I),F===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&ue&&(Z=ue.RGB16_EXT),F===i.SHORT&&ue&&(Z=ue.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let Y=ae?Ks:Ze.getTransfer(j);F===i.FLOAT&&(Z=i.RGBA32F),F===i.HALF_FLOAT&&(Z=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Z=Y===Qe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ue&&(Z=ue.RGBA16_EXT),F===i.SHORT&&ue&&(Z=ue.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(w,v){let F;return w?v===null||v===An||v===Bi?F=i.DEPTH24_STENCIL8:v===gn?F=i.DEPTH32F_STENCIL8:v===xs&&(F=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===An||v===Bi?F=i.DEPTH_COMPONENT24:v===gn?F=i.DEPTH_COMPONENT32F:v===xs&&(F=i.DEPTH_COMPONENT16),F}function x(w,v){return k(w)===!0||w.isFramebufferTexture&&w.minFilter!==Dt&&w.minFilter!==It?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function U(w){let v=new WeakRef(w);n.get(w).__ref=v,b.add(v),y.register(w,v,v)}function z(w){let v=n.get(w).__ref;v!==void 0&&(b.delete(v),y.unregister(v))}function L(w){q(w.target)}function O(w){R(w.target)}function q(w){w.removeEventListener("dispose",L),z(w),H(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&d.delete(w)}function R(w){w.removeEventListener("dispose",O),z(w),ie(w)}function W(){for(let w of b){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):q(v))}b.clear(),d.clear()}function H(w){let v=n.get(w);if(v.__webglInit===void 0)return;let F=w.source,ne=f.get(F);if(ne){let j=ne[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(w),Object.keys(ne).length===0&&f.delete(F)}n.remove(w)}function V(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let F=w.source,ne=f.get(F);delete ne[v.__cacheKey],a.memory.textures--}function ie(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&q(F),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ae=0;ae<v.__webglFramebuffer[j].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[j][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ne=w.textures;for(let j=0,ae=ne.length;j<ae;j++){let ue=n.get(ne[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(ne[j])}n.remove(w)}let K=0;function Q(){K=0}function te(){return K}function Se(w){K=w}function Ne(){let w=K;return w>=s.maxTextures&&De("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,w}function J(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ge(w,v){let F=n.get(w);if(w.isVideoTexture&&wt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let ne=w.image;if(ne===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(F,w,v);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function ye(w,v){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){xt(F,w,v);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function Ee(w,v){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){xt(F,w,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function be(w,v){let F=n.get(w);if(w.version>0&&F.__version!==w.version){Zt(F,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let Be={[ls]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},gt={[Dt]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},ze={[Su]:i.NEVER,[eh]:i.ALWAYS,[Mu]:i.LESS,[jl]:i.LEQUAL,[Au]:i.EQUAL,[Ql]:i.GEQUAL,[Tu]:i.GREATER,[Eu]:i.NOTEQUAL};function et(w,v){if(v.type===gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===It||v.magFilter===Xa||v.magFilter===br||v.magFilter===Mn||v.minFilter===It||v.minFilter===Xa||v.minFilter===br||v.minFilter===Mn)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Be[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Be[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Be[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,gt[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,gt[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ze[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Dt||v.minFilter!==br&&v.minFilter!==Mn||v.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function it(w,v){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",L),U(v));let ne=v.source,j=f.get(ne);j===void 0&&(j={},f.set(ne,j));let ae=J(v);if(ae!==w.__cacheKey){j[ae]===void 0&&(j[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[ae].usedTimes++;let ue=j[w.__cacheKey];ue!==void 0&&(j[w.__cacheKey].usedTimes--,ue.usedTimes===0&&V(v)),w.__cacheKey=ae,w.__webglTexture=j[ae].texture}return F}function Xe(w,v,F){return Math.floor(Math.floor(w/F)/v)}function zt(w,v,F,ne){let ae=w.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,ne,v.data);else{ae.sort((E,$)=>E.start-$.start);let ue=0;for(let E=1;E<ae.length;E++){let $=ae[ue],X=ae[E],he=$.start+$.count,re=Xe(X.start,v.width,4),oe=Xe($.start,v.width,4);X.start<=he+1&&re===oe&&Xe(X.start+X.count-1,v.width,4)===re?$.count=Math.max($.count,X.start+X.count-$.start):(++ue,ae[ue]=X)}ae.length=ue+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let E=0,$=ae.length;E<$;E++){let X=ae[E],he=Math.floor(X.start/4),re=Math.ceil(X.count/4),oe=he%v.width,Ae=Math.floor(he/v.width),Oe=re,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,oe,Ae,Oe,se,F,ne,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function xt(w,v,F){let ne=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ne=i.TEXTURE_3D);let j=it(w,v),ae=v.source;t.bindTexture(ne,w.__webglTexture,i.TEXTURE0+F);let ue=n.get(ae);if(ae.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let se=Ze.getPrimaries(Ze.workingColorSpace),Te=v.colorSpace===Qn?null:Ze.getPrimaries(v.colorSpace),Ue=v.colorSpace===Qn||se===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=S(v.image,!1,s.maxTextureSize);Y=ke(v,Y);let le=r.convert(v.format,v.colorSpace),E=r.convert(v.type),$=A(v.internalFormat,le,E,v.normalized,v.colorSpace,v.isVideoTexture);et(ne,v);let X,he=v.mipmaps,re=v.isVideoTexture!==!0,oe=ue.__version===void 0||j===!0,Ae=ae.dataReady,Oe=x(v,Y);if(v.isDepthTexture)$=g(v.format===jn,v.type),oe&&(re?t.texStorage2D(i.TEXTURE_2D,1,$,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,$,Y.width,Y.height,0,le,E,null));else if(v.isDataTexture)if(he.length>0){re&&oe&&t.texStorage2D(i.TEXTURE_2D,Oe,$,he[0].width,he[0].height);for(let se=0,Te=he.length;se<Te;se++)X=he[se],re?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,X.width,X.height,le,E,X.data):t.texImage2D(i.TEXTURE_2D,se,$,X.width,X.height,0,le,E,X.data);v.generateMipmaps=!1}else re?(oe&&t.texStorage2D(i.TEXTURE_2D,Oe,$,Y.width,Y.height),Ae&&zt(v,Y,le,E)):t.texImage2D(i.TEXTURE_2D,0,$,Y.width,Y.height,0,le,E,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){re&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,$,he[0].width,he[0].height,Y.depth);for(let se=0,Te=he.length;se<Te;se++)if(X=he[se],v.format!==sn)if(le!==null)if(re){if(Ae)if(v.layerUpdates.size>0){let Ue=hh(X.width,X.height,v.format,v.type);for(let pe of v.layerUpdates){let tt=X.data.subarray(pe*Ue/X.data.BYTES_PER_ELEMENT,(pe+1)*Ue/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,pe,X.width,X.height,1,le,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,X.width,X.height,Y.depth,le,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,$,X.width,X.height,Y.depth,0,X.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,X.width,X.height,Y.depth,le,E,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,$,X.width,X.height,Y.depth,0,le,E,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{re&&oe&&t.texStorage2D(i.TEXTURE_2D,Oe,$,he[0].width,he[0].height);for(let se=0,Te=he.length;se<Te;se++)X=he[se],v.format!==sn?le!==null?re?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,X.width,X.height,le,X.data):t.compressedTexImage2D(i.TEXTURE_2D,se,$,X.width,X.height,0,X.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,X.width,X.height,le,E,X.data):t.texImage2D(i.TEXTURE_2D,se,$,X.width,X.height,0,le,E,X.data)}else if(v.isDataArrayTexture)if(re){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,$,Y.width,Y.height,Y.depth),Ae)if(v.layerUpdates.size>0){let se=hh(Y.width,Y.height,v.format,v.type);for(let Te of v.layerUpdates){let Ue=Y.data.subarray(Te*se/Y.data.BYTES_PER_ELEMENT,(Te+1)*se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,Y.width,Y.height,1,le,E,Ue)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,le,E,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Y.width,Y.height,Y.depth,0,le,E,Y.data);else if(v.isData3DTexture)re?(oe&&t.texStorage3D(i.TEXTURE_3D,Oe,$,Y.width,Y.height,Y.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,le,E,Y.data)):t.texImage3D(i.TEXTURE_3D,0,$,Y.width,Y.height,Y.depth,0,le,E,Y.data);else if(v.isFramebufferTexture){if(oe)if(re)t.texStorage2D(i.TEXTURE_2D,Oe,$,Y.width,Y.height);else{let se=Y.width,Te=Y.height;for(let Ue=0;Ue<Oe;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,$,se,Te,0,le,E,null),se>>=1,Te>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Y.parentNode!==se){se.appendChild(Y),d.add(v),se.onpaint=Te=>{let Ue=Te.changedElements;for(let pe of d)Ue.includes(pe.image)&&(pe.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{let Ue=i.RGBA,pe=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ue,pe,tt,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(re&&oe){let se=Le(he[0]);t.texStorage2D(i.TEXTURE_2D,Oe,$,se.width,se.height)}for(let se=0,Te=he.length;se<Te;se++)X=he[se],re?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,le,E,X):t.texImage2D(i.TEXTURE_2D,se,$,le,E,X);v.generateMipmaps=!1}else if(re){if(oe){let se=Le(Y);t.texStorage2D(i.TEXTURE_2D,Oe,$,se.width,se.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,E,Y)}else t.texImage2D(i.TEXTURE_2D,0,$,le,E,Y);k(v)&&v.mipmapsAutoUpdate===!0&&M(ne),ue.__version=ae.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Zt(w,v,F){if(v.image.length!==6)return;let ne=it(w,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let ae=n.get(j);if(j.version!==ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+F);let ue=Ze.getPrimaries(Ze.workingColorSpace),Z=v.colorSpace===Qn?null:Ze.getPrimaries(v.colorSpace),Y=v.colorSpace===Qn||ue===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let le=v.isCompressedTexture||v.image[0].isCompressedTexture,E=v.image[0]&&v.image[0].isDataTexture,$=[];for(let pe=0;pe<6;pe++)!le&&!E?$[pe]=S(v.image[pe],!0,s.maxCubemapSize):$[pe]=E?v.image[pe].image:v.image[pe],$[pe]=ke(v,$[pe]);let X=$[0],he=r.convert(v.format,v.colorSpace),re=r.convert(v.type),oe=A(v.internalFormat,he,re,v.normalized,v.colorSpace),Ae=v.isVideoTexture!==!0,Oe=ae.__version===void 0||ne===!0,se=j.dataReady,Te=x(v,X);et(i.TEXTURE_CUBE_MAP,v);let Ue;if(v.isDepthTexture){if(oe=g(v.format===jn,v.type),Oe)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,X.width,X.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,oe,X.width,X.height,0,he,re,null)}else if(le){Ae&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,oe,X.width,X.height);for(let pe=0;pe<6;pe++){Ue=$[pe].mipmaps;for(let tt=0;tt<Ue.length;tt++){let kt=Ue[tt];v.format!==sn?he!==null?Ae?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,0,0,kt.width,kt.height,he,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,oe,kt.width,kt.height,0,kt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,0,0,kt.width,kt.height,he,re,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt,oe,kt.width,kt.height,0,he,re,kt.data)}}}else{if(Ue=v.mipmaps,Ae&&Oe){Ue.length>0&&Te++;let pe=Le($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,oe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(E){Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,$[pe].width,$[pe].height,he,re,$[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,oe,$[pe].width,$[pe].height,0,he,re,$[pe].data);for(let tt=0;tt<Ue.length;tt++){let ii=Ue[tt].image[pe].image;Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,0,0,ii.width,ii.height,he,re,ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,oe,ii.width,ii.height,0,he,re,ii.data)}}else{Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,he,re,$[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,oe,he,re,$[pe]);for(let tt=0;tt<Ue.length;tt++){let kt=Ue[tt];Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,0,0,he,re,kt.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,tt+1,oe,he,re,kt.image[pe])}}}k(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ae.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function dt(w,v,F,ne,j,ae){let ue=r.convert(F.format,F.colorSpace),Z=r.convert(F.type),Y=A(F.internalFormat,ue,Z,F.normalized,F.colorSpace),le=n.get(v),E=n.get(F);if(E.__renderTarget=v,!le.__hasExternalTextures){let $=Math.max(1,v.width>>ae),X=Math.max(1,v.height>>ae);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ae,Y,$,X,v.depth,0,ue,Z,null):t.texImage2D(j,ae,Y,$,X,0,ue,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),fe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,E.__webglTexture,0,ut(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,E.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(w,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let ne=v.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,ae=g(v.stencilBuffer,j),ue=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),ae,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,w)}else{let ne=v.textures;for(let j=0;j<ne.length;j++){let ae=ne[j],ue=r.convert(ae.format,ae.colorSpace),Z=r.convert(ae.type),Y=A(ae.internalFormat,ue,Z,ae.normalized,ae.colorSpace);fe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(v),Y,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(w,v,F){let ne=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let ae=ne?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||ae.width!==v.width||ae.height!==v.height)&&(ae.width=v.width,ae.height=v.height,v.depthTexture.needsUpdate=!0),ne?be(v.depthTexture,0):ge(v.depthTexture,0);let ue=j.__webglTexture,Z=ut(v),Y=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,le=v.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Yn)fe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Y,ue,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,le,Y,ue,0);else if(v.depthTexture.format===jn)fe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Y,ue,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,le,Y,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(w){let v=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let ne=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ne){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=ne}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let ne=0;ne<6;ne++)Et(v.__webglFramebuffer[ne],w,ne);else w.texture.mipmaps.length>0?Et(v.__webglFramebuffer[0],w,0):Et(v.__webglFramebuffer,w,0);else if(F){v.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ne]),v.__webglDepthbuffer[ne]===void 0)v.__webglDepthbuffer[ne]=i.createRenderbuffer(),kn(v.__webglDepthbuffer[ne],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),kn(v.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(w,v,F){let ne=n.get(w);v!==void 0&&dt(ne.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&an(w)}function ln(w){let v=w.texture,F=n.get(w),ne=n.get(v);w.addEventListener("dispose",O),U(w);let j=w.textures,ae=w.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=v.version,a.memory.textures++),ae){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let Y=0;Y<v.mipmaps.length;Y++)F.__webglFramebuffer[Z][Y]=i.createFramebuffer()}else F.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)F.__webglFramebuffer[Z]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Z=0,Y=j.length;Z<Y;Z++){let le=n.get(j[Z]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&fe(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let Y=j[Z];F.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let le=r.convert(Y.format,Y.colorSpace),E=r.convert(Y.type),$=A(Y.internalFormat,le,E,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),X=ut(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),kn(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),et(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)dt(F.__webglFramebuffer[Z][Y],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Y);else dt(F.__webglFramebuffer[Z],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);k(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Z=0,Y=j.length;Z<Y;Z++){let le=j[Z],E=n.get(le),$=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,E.__webglTexture),et($,le),dt(F.__webglFramebuffer,w,le,i.COLOR_ATTACHMENT0+Z,$,0),k(le)&&M($)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),et(Z,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)dt(F.__webglFramebuffer[Y],w,v,i.COLOR_ATTACHMENT0,Z,Y);else dt(F.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,Z,0);k(v)?M(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&an(w)}function P(w){let v=w.textures;for(let F=0,ne=v.length;F<ne;F++){let j=v[F];if(k(j)&&j.mipmapsAutoUpdate===!0){let ae=T(w),ue=n.get(j).__webglTexture;t.bindTexture(ae,ue),M(ae),t.unbindTexture()}}}let hn=[];function ct(w){if(w.samples>0){if(fe(w)===!1){let v=w.textures,F=w.width,ne=w.height,j=i.COLOR_BUFFER_BIT,ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(w),Z=v.length>1;if(Z)for(let le=0;le<v.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let le=0;le<v.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let E=n.get(v[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,F,ne,0,0,F,ne,j,i.NEAREST),l===!0&&(hn.length=0,hn.push(i.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&hn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let le=0;le<v.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ue.__webglColorRenderbuffer[le]);let E=n.get(v[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,E,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ut(w){return Math.min(s.maxSamples,w.samples)}function fe(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function wt(w){let v=a.render.frame;c.get(w)!==v&&(c.set(w,v),w.update())}function ke(w,v){let F=w.colorSpace,ne=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==qs&&F!==Qn&&(Ze.getTransfer(F)===Qe?(ne!==sn||j!==Jt)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",F)),v}function Le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=Ne,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=Se,this.setTexture2D=ge,this.setTexture2DArray=ye,this.setTexture3D=Ee,this.setTextureCube=be,this.rebindTextures=on,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=fe,this.dispose=W}function xv(i,e){function t(n,s=Qn){let r,a=Ze.getTransfer(s);if(n===Jt)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ql)return i.BYTE;if(n===Kl)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===$l)return i.RGB;if(n===sn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===vr||n===_r||n===yr||n===xr)if(a===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===wr||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===co||n===uo||n===fo||n===po||n===mo||n===go||n===bo||n===vo||n===_o||n===yo||n===xo||n===wo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===Ao||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===ko||n===Sr||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:wv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends xn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,b=null,y=typeof XRWebGLBinding<"u",m=new Sh,p={},S=t.getContextAttributes(),k=null,M=null,T=[],A=[],g=new Re,x=null,U=null,z=new Gt;z.viewport=new at;let L=new Gt;L.viewport=new at;let O=[z,L],q=new Oa,R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=T[J];return ge===void 0&&(ge=new ps,T[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=T[J];return ge===void 0&&(ge=new ps,T[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=T[J];return ge===void 0&&(ge=new ps,T[J]=ge),ge.getHandSpace()};function H(J){let ge=A.indexOf(J.inputSource);if(ge===-1)return;let ye=T[ge];ye!==void 0&&(ye.update(J.inputSource,J.frame,h||a),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ie);for(let J=0;J<T.length;J++){let ge=A[J];ge!==null&&(A[J]=null,T[J].disconnect(ge))}R=null,W=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(k),f=null,u=null,d=null,s=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(g.width,g.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(k=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ee=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=S.stencil?jn:Yn,Ee=S.stencil?Bi:An);let Be={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new tn(u.textureWidth,u.textureHeight,{format:sn,type:Jt,depthTexture:new $n(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ye={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new tn(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(J){for(let ge=0;ge<J.removed.length;ge++){let ye=J.removed[ge],Ee=A.indexOf(ye);Ee>=0&&(A[Ee]=null,T[Ee].disconnect(ye))}for(let ge=0;ge<J.added.length;ge++){let ye=J.added[ge],Ee=A.indexOf(ye);if(Ee===-1){for(let Be=0;Be<T.length;Be++)if(Be>=A.length){A.push(ye),Ee=Be;break}else if(A[Be]===null){A[Be]=ye,Ee=Be;break}if(Ee===-1)break}let be=T[Ee];be&&be.connect(ye)}}function K(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ge=J.near,ye=J.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),q.near=L.near=z.near=ge,q.far=L.far=z.far=ye,(R!==q.near||W!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),R=q.near,W=q.far),q.layers.mask=J.layers.mask|6,z.layers.mask=q.layers.mask&-5,L.layers.mask=q.layers.mask&-3;let Ee=J.parent,be=q.cameras;K(q,Ee);for(let Be=0;Be<be.length;Be++)K(be[Be],Ee);q.projectionMatrix.copy(z.projectionMatrix),q.projectionMatrixInverse.copy(z.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,q,Ee)};function Q(J,ge,ye){ye===null?J.matrix.copy(ge.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(ge.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ge.projectionMatrix),J.projectionMatrixInverse.copy(ge.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=us*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(J){return p[J]};let te=null;function Se(J,ge){if(c=ge.getViewerPose(h||a),b=ge,c!==null){let ye=c.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ee=!1;ye.length!==q.cameras.length&&(q.cameras.length=0,Ee=!0);for(let ze=0;ze<ye.length;ze++){let et=ye[ze],it=null;if(f!==null)it=f.getViewport(et);else{let zt=d.getViewSubImage(u,et);it=zt.viewport,ze===0&&(e.setRenderTargetTextures(M,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(M))}let Xe=O[ze];Xe===void 0&&(Xe=new Gt,Xe.layers.enable(ze),Xe.viewport=new at,O[ze]=Xe),Xe.matrix.fromArray(et.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(et.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(it.x,it.y,it.width,it.height),ze===0&&(q.matrix.copy(Xe.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ee===!0&&q.cameras.push(Xe)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ze=d.getDepthInformation(ye[0]);ze&&ze.isValid&&ze.texture&&m.init(ze,s.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<ye.length;ze++){let et=ye[ze].camera;if(et){let it=p[et];it||(it=new ir,p[et]=it);let Xe=d.getCameraImage(et);it.sourceTexture=Xe}}}}for(let ye=0;ye<T.length;ye++){let Ee=A[ye],be=T[ye];Ee!==null&&be!==void 0&&be.update(Ee,ge,h||a)}te&&te(J,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),b=null}let Ne=new ad;Ne.setAnimationLoop(Se),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},Mv=new nt,gd=new Ie;gd.set(-1,0,0,0,1,0,0,0,1);function Av(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ah(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,k,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),b(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,k):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Lt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Lt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),k=S.envMap,M=S.envMapRotation;k&&(m.envMap.value=k,m.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(M)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,k){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=k*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tv(i,e,t,n){let s={},r={};function a(S,k){let M=k.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,k){let M=s[S.id];M===void 0&&(b(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",m));let T=k.program;n.updateUBOMapping(S,T);let A=e.render.frame;r[S.id]!==A&&(h(S),r[S.id]=A)}function l(S){let k=i.createBuffer(),M=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),k}function h(S){let k=s[S.id],M=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,k);for(let A=0,g=M.length;A<g;A++){let x=M[A];if(Array.isArray(x))for(let U=0,z=x.length;U<z;U++)c(x[U],A,U,T);else c(x,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(S,k,M,T){if(u(S,k,M,T)===!0){let A=S.__offset,g=S.value;if(Array.isArray(g)){let x=0;for(let U=0;U<g.length;U++){let z=g[U],L=y(z,!0);d(z,S.__data,x),x+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,S.__data)}}function d(S,k,M){typeof S=="number"||typeof S=="boolean"?k[M]=S:S.isMatrix3?(k[M]=S.elements[0],k[M+1]=S.elements[1],k[M+2]=S.elements[2],k[M+3]=0,k[M+4]=S.elements[3],k[M+5]=S.elements[4],k[M+6]=S.elements[5],k[M+7]=0,k[M+8]=S.elements[6],k[M+9]=S.elements[7],k[M+10]=S.elements[8],k[M+11]=0):ArrayBuffer.isView(S)?k.set(S.subarray(0,k.length-M),M):S.toArray(k,M)}function u(S,k,M,T){let A=S.value,g=k+"_"+M;if(Array.isArray(A)){T[g]===void 0&&(T[g]=[]);let x=T[g],U=!1;for(let z=0;z<A.length;z++)f(A[z],x,z)===!0&&(U=!0);return U}return f(A,T,g)}function f(S,k,M){if(k[M]===void 0)return typeof S=="number"||typeof S=="boolean"?k[M]=S:ArrayBuffer.isView(S)?k[M]=S.slice():k[M]=S.clone(),!0;{let T=k[M];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return k[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function b(S){let k=S.uniforms,M=0,T=16;for(let g=0,x=k.length;g<x;g++){let U=Array.isArray(k[g])?k[g]:[k[g]];for(let z=0,L=U.length;z<L;z++){let O=U[z],q=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(k[g])||Array.isArray(O.value),W=M;for(let V=0,ie=q.length;V<ie;V++){let K=q[V],Q=y(K,R),te=M%T,Se=te%Q.boundary,Ne=te+Se;M+=Se,Ne!==0&&T-Ne<Q.storage&&(M+=T-Ne),V===0&&(W=M),M+=Q.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let A=M%T;return A>0&&(M+=T-A),S.__size=M,S.__cache={},this}function y(S,k){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):De("WebGLRenderer: Unsupported uniform value type.",S),k===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){let k=S.target;k.removeEventListener("dispose",m),i.deleteBuffer(s[k.id]),delete s[k.id],delete r[k.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function kv(){return Ln===null&&(Ln=new zi(Ev,16,16,vi,Tn),Ln.name="DFG_LUT",Ln.minFilter=It,Ln.magFilter=It,Ln.wrapS=Cn,Ln.wrapT=Cn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var zo=class{constructor(e={}){let{canvas:t=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Jt}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let y=f,m=new Set([ja,$a,Ja]),p=new Set([Jt,An,xs,Bi,Ka,Za]),S=new Uint32Array(4),k=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,A=null,g=[],x=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,L=!1,O=null,q=null,R=null,W=null;this._outputColorSpace=Xt;let H=0,V=0,ie=null,K=-1,Q=null,te=new at,Se=new at,Ne=null,J=new Ce(0),ge=0,ye=t.width,Ee=t.height,be=1,Be=null,gt=null,ze=new at(0,0,ye,Ee),et=new at(0,0,ye,Ee),it=!1,Xe=new di,zt=new Aa,xt=!1,Zt=!1,dt=new nt,kn=new I,Et=new at,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function ln(){return ie===null?be:1}let P=n;function hn(_,D){return t.getContext(_,D)}let ct,ut,fe,wt,ke,Le,w,v,F,ne,j,ae,ue,Z,Y,le,E,$,X,he,re,oe,Ae;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){let D="webgl2";if(P=hn(D,_),P===null)throw hn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(_){throw t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Pe("WebGLRenderer: "+_.message),_}function Oe(){ct=new U0(P),ct.init(),re=new xv(P,ct),ut=new k0(P,ct,e,re),fe=new _v(P,ct),ut.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),q=P.createFramebuffer(),R=P.createFramebuffer(),W=P.createFramebuffer(),wt=new V0(P),ke=new rv,Le=new yv(P,ct,fe,ke,ut,re,wt),w=new B0(z),v=new Wp(P),oe=new T0(P,v),F=new O0(P,v,wt,oe),ne=new W0(P,F,v,oe,wt),$=new H0(P,ut,Le),Y=new R0(ke),j=new sv(z,w,ct,ut,oe,Y),ae=new Av(z,ke),ue=new ov,Z=new fv(ct),E=new A0(z,w,fe,ne,b,l),le=new vv(z,ne,ut),Ae=new Tv(P,wt,ut,fe),X=new E0(P,ct,wt),he=new G0(P,ct,wt),wt.programs=j.programs,z.capabilities=ut,z.extensions=ct,z.properties=ke,z.renderLists=ue,z.shadowMap=le,z.state=fe,z.info=wt}y!==Jt&&(U=new q0(y,t.width,t.height,o,s,r));let se=new Mh(z,P);this.xr=se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=ct.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ct.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(_){_!==void 0&&(be=_,this.setSize(ye,Ee,!1))},this.getSize=function(_){return _.set(ye,Ee)},this.setSize=function(_,D,G=!0){if(se.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=_,Ee=D,t.width=Math.floor(_*be),t.height=Math.floor(D*be),G===!0&&(t.style.width=_+"px",t.style.height=D+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(ye*be,Ee*be).floor()},this.setDrawingBufferSize=function(_,D,G){ye=_,Ee=D,be=G,t.width=Math.floor(_*G),t.height=Math.floor(D*G),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(y===Jt){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(te)},this.getViewport=function(_){return _.copy(ze)},this.setViewport=function(_,D,G,N){_.isVector4?ze.set(_.x,_.y,_.z,_.w):ze.set(_,D,G,N),fe.viewport(te.copy(ze).multiplyScalar(ln()).round())},this.getScissor=function(_){return _.copy(et)},this.setScissor=function(_,D,G,N){_.isVector4?et.set(_.x,_.y,_.z,_.w):et.set(_,D,G,N),fe.scissor(Se.copy(et).multiplyScalar(ln()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(_){fe.setScissorTest(it=_)},this.setOpaqueSort=function(_){Be=_},this.setTransparentSort=function(_){gt=_},this.getClearColor=function(_){return _.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,G=!0){let N=0;if(_){let B=!1;if(ie!==null){let de=ie.texture.format;B=m.has(de)}if(B){let de=ie.texture.type,_e=p.has(de),ce=E.getClearColor(),ve=E.getClearAlpha(),Me=ce.r,Fe=ce.g,qe=ce.b;_e?(S[0]=Me,S[1]=Fe,S[2]=qe,S[3]=ve,P.clearBufferuiv(P.COLOR,0,S)):(k[0]=Me,k[1]=Fe,k[2]=qe,k[3]=ve,P.clearBufferiv(P.COLOR,0,k))}else N|=P.COLOR_BUFFER_BIT}D&&(N|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(N|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&P.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),O=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),E.dispose(),ue.dispose(),Z.dispose(),Le.dispose(),ke.dispose(),w.dispose(),ne.dispose(),F.dispose(),oe.dispose(),Ae.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",cc),se.removeEventListener("sessionend",uc),Si.stop()};function Te(_){_.preventDefault(),nh("WebGLRenderer: Context Lost."),L=!0}function Ue(){nh("WebGLRenderer: Context Restored."),L=!1;let _=wt.autoReset,D=le.enabled,G=le.autoUpdate,N=le.needsUpdate,B=le.type;Oe(),wt.autoReset=_,le.enabled=D,le.autoUpdate=G,le.needsUpdate=N,le.type=B}function pe(_){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function tt(_){let D=_.target;D.removeEventListener("dispose",tt),kt(D)}function kt(_){ii(_),ke.remove(_)}function ii(_){let D=ke.get(_).programs;D!==void 0&&(D.forEach(function(G){j.releaseProgram(G)}),_.isShaderMaterial&&j.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,G,N,B,de){D===null&&(D=an);let _e=B.isMesh&&B.matrixWorld.determinantAffine()<0,ce=Wf(_,D,G,N,B);fe.setMaterial(N,_e);let ve=G.index,Me=1;if(N.wireframe===!0){if(ve=F.getWireframeAttribute(G),ve===void 0)return;Me=2}let Fe=G.drawRange,qe=G.attributes.position,xe=Fe.start*Me,Ke=(Fe.start+Fe.count)*Me;de!==null&&(xe=Math.max(xe,de.start*Me),Ke=Math.min(Ke,(de.start+de.count)*Me)),ve!==null?(xe=Math.max(xe,0),Ke=Math.min(Ke,ve.count)):qe!=null&&(xe=Math.max(xe,0),Ke=Math.min(Ke,qe.count));let bt=Ke-xe;if(bt<0||bt===1/0)return;oe.setup(B,N,ce,G,ve);let rt,st=X;if(ve!==null&&(rt=v.get(ve),st=he,st.setIndex(rt)),B.isMesh)N.wireframe===!0?(fe.setLineWidth(N.wireframeLinewidth*ln()),st.setMode(P.LINES)):st.setMode(P.TRIANGLES);else if(B.isLine){let Ft=N.linewidth;Ft===void 0&&(Ft=1),fe.setLineWidth(Ft*ln()),B.isLineSegments?st.setMode(P.LINES):B.isLineLoop?st.setMode(P.LINE_LOOP):st.setMode(P.LINE_STRIP)}else B.isPoints?st.setMode(P.POINTS):B.isSprite&&st.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))st.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ft=B._multiDrawStarts,we=B._multiDrawCounts,Wt=B._multiDrawCount,$e=ve?v.get(ve).bytesPerElement:1,Mi=ke.get(N).currentProgram.getUniforms();for(let Bt=0;Bt<Wt;Bt++)Mi.setValue(P,"_gl_DrawID",Bt),st.render(Ft[Bt]/$e,we[Bt])}else if(B.isInstancedMesh)st.renderInstances(xe,bt,B.count);else if(G.isInstancedBufferGeometry){let Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,Ft);st.renderInstances(xe,bt,we)}else st.render(xe,bt)};function hc(_,D,G,N){O!==null&&_.isNodeMaterial&&O.setObject(N,_),xt===!0&&Y.setState(_,G,!1),_.transparent===!0&&_.side===mn&&_.forceSinglePass===!1?(_.side=Lt,_.needsUpdate=!0,Ns(_,D,N),_.side=Sn,_.needsUpdate=!0,Ns(_,D,N),_.side=mn):Ns(_,D,N)}this.compile=function(_,D,G=null){G===null&&(G=_),O!==null&&O.renderStart(_,D,G),A=Z.get(G),A.init(D),x.push(A),G.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),_!==G&&_.traverseVisible(function(B){B.isLight&&B.layers.test(D.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),Zt=this.localClippingEnabled,xt=Y.init(this.clippingPlanes,Zt),xt===!0&&Y.setGlobalState(this.clippingPlanes,D),O!==null&&le.render(A.state.shadowsArray,G,D);let N=new Set;return _.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let de=B.material;if(de)if(Array.isArray(de))for(let _e=0;_e<de.length;_e++){let ce=de[_e];hc(ce,G,D,B),N.add(ce)}else hc(de,G,D,B),N.add(de)}),A=x.pop(),O!==null&&O.renderEnd(),N},this.compileAsync=function(_,D,G=null){let N=this.compile(_,D,G);return new Promise(B=>{function de(){if(N.forEach(function(_e){let ve=ke.get(_e).currentProgram;(ve===void 0||ve.isReady())&&N.delete(_e)}),N.size===0){B(_);return}setTimeout(de,10)}ct.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let tl=null;function Vf(_){tl&&tl(_)}function cc(){Si.stop()}function uc(){Si.start()}let Si=new ad;Si.setAnimationLoop(Vf),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(_){tl=_,se.setAnimationLoop(_),_===null?Si.stop():Si.start()},se.addEventListener("sessionstart",cc),se.addEventListener("sessionend",uc),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(_,D);let G=se.enabled===!0&&se.isPresenting===!0,N=U!==null&&(ie===null||G)&&U.begin(z,ie);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(D),D=se.getCamera()),_.isScene===!0&&_.onBeforeRender(z,_,D,ie),A=Z.get(_,x.length),A.init(D),A.state.textureUnits=Le.getTextureUnits(),x.push(A),dt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?zt.setFromArrayCamera(D):Xe.setFromProjectionMatrix(dt,un,D.reversedDepth),Zt=this.localClippingEnabled,xt=Y.init(this.clippingPlanes,Zt),T=ue.get(_,g.length),T.init(),g.push(T),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let _e=z.xr.getDepthSensingMesh();_e!==null&&nl(_e,D,-1/0,z.sortObjects)}nl(_,D,0,z.sortObjects),T.finish(),O!==null&&O.updateLights(A.state.lightsArray),z.sortObjects===!0&&T.sort(Be,gt),on=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,on&&E.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),xt===!0&&Y.beginShadows();let B=A.state.shadowsArray;if(le.render(B,_,D),xt===!0&&Y.endShadows(),(N&&U.hasRenderPass())===!1){let _e=T.opaque,ce=T.transmissive;if(A.setupLights(),D.isArrayCamera){let ve=D.cameras;if(ce.length>0)for(let Me=0,Fe=ve.length;Me<Fe;Me++){let qe=ve[Me];fc(_e,ce,_,qe)}on&&E.render(_);for(let Me=0,Fe=ve.length;Me<Fe;Me++){let qe=ve[Me];dc(T,_,qe,qe.viewport)}}else ce.length>0&&fc(_e,ce,_,D),on&&E.render(_),dc(T,_,D)}ie!==null&&V===0&&(Le.updateMultisampleRenderTarget(ie),Le.updateRenderTargetMipmap(ie)),N&&U.end(z),_.isScene===!0&&_.onAfterRender(z,_,D),oe.resetDefaultState(),K=-1,Q=null,x.pop(),x.length>0?(A=x[x.length-1],Le.setTextureUnits(A.state.textureUnits),xt===!0&&Y.setGlobalState(z.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,O!==null&&O.renderEnd()};function nl(_,D,G,N){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)A.pushLight(_),_.castShadow&&A.pushShadow(_);else if(_.isSprite){let _e=D.isArrayCamera?zt:Xe;if(!_.frustumCulled||_.intersectsFrustum(_e)){N&&Et.setFromMatrixPosition(_.matrixWorld).applyMatrix4(dt);let ce=ne.update(_),ve=_.material;ve.visible&&T.push(_,ce,ve,G,Et.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let _e=D.isArrayCamera?zt:Xe;if(!_.frustumCulled||_.intersectsFrustum(_e)){let ce=ne.update(_),ve=_.material;if(N&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Et.copy(_.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Et.copy(ce.boundingSphere.center)),Et.applyMatrix4(_.matrixWorld).applyMatrix4(dt)),Array.isArray(ve)){let Me=ce.groups;for(let Fe=0,qe=Me.length;Fe<qe;Fe++){let xe=Me[Fe],Ke=ve[xe.materialIndex];Ke&&Ke.visible&&T.push(_,ce,Ke,G,Et.z,xe,D)}}else ve.visible&&T.push(_,ce,ve,G,Et.z,null,D)}}}let de=_.children;for(let _e=0,ce=de.length;_e<ce;_e++)nl(de[_e],D,G,N)}function dc(_,D,G,N){let{opaque:B,transmissive:de,transparent:_e}=_;A.setupLightsView(G),xt===!0&&Y.setGlobalState(z.clippingPlanes,G),N&&fe.viewport(te.copy(N)),B.length>0&&Ur(B,D,G),de.length>0&&Ur(de,D,G),_e.length>0&&Ur(_e,D,G),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function fc(_,D,G,N){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[N.id]===void 0){let xe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[N.id]=new tn(1,1,{generateMipmaps:!0,type:xe?Tn:Jt,minFilter:Mn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let de=A.state.transmissionRenderTarget[N.id],_e=N.viewport||te;de.setSize(_e.z*z.transmissionResolutionScale,_e.w*z.transmissionResolutionScale);let ce=z.getRenderTarget(),ve=z.getActiveCubeFace(),Me=z.getActiveMipmapLevel();z.setRenderTarget(de),z.getClearColor(J),ge=z.getClearAlpha(),ge<1&&z.setClearColor(16777215,.5),z.clear(),on&&E.render(G);let Fe=z.toneMapping;z.toneMapping=In;let qe=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),A.setupLightsView(N),xt===!0&&Y.setGlobalState(z.clippingPlanes,N),Ur(_,G,N),Le.updateMultisampleRenderTarget(de),Le.updateRenderTargetMipmap(de),ct.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ke=0,bt=D.length;Ke<bt;Ke++){let rt=D[Ke],{object:st,geometry:Ft,material:we,group:Wt}=rt;if(we.side===mn&&st.layers.test(N.layers)){let $e=we.side;we.side=Lt,we.needsUpdate=!0,pc(st,G,N,Ft,we,Wt),we.side=$e,we.needsUpdate=!0,xe=!0}}xe===!0&&(Le.updateMultisampleRenderTarget(de),Le.updateRenderTargetMipmap(de))}z.setRenderTarget(ce,ve,Me),z.setClearColor(J,ge),qe!==void 0&&(N.viewport=qe),z.toneMapping=Fe}function Ur(_,D,G){let N=D.isScene===!0?D.overrideMaterial:null;for(let B=0,de=_.length;B<de;B++){let _e=_[B],{object:ce,geometry:ve,group:Me}=_e,Fe=_e.material;Fe.allowOverride===!0&&N!==null&&(Fe=N),ce.layers.test(G.layers)&&pc(ce,D,G,ve,Fe,Me)}}function pc(_,D,G,N,B,de){O!==null&&B.isNodeMaterial&&O.setObject(_,B),_.onBeforeRender(z,D,G,N,B,de),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),B.onBeforeRender(z,D,G,N,_,de),B.transparent===!0&&B.side===mn&&B.forceSinglePass===!1?(B.side=Lt,B.needsUpdate=!0,z.renderBufferDirect(G,D,N,B,_,de),B.side=Sn,B.needsUpdate=!0,z.renderBufferDirect(G,D,N,B,_,de),B.side=mn):z.renderBufferDirect(G,D,N,B,_,de),_.onAfterRender(z,D,G,N,B,de)}function mc(_){let D=0;for(let G of _)G.texture!==null&&D++;return D}function Ns(_,D,G){D.isScene!==!0&&(D=an);let N=ke.get(_),B=A.state.lights,de=A.state.shadowsArray,_e=B.state.version,ce=j.getParameters(_,B.state,de,D,G,A.state.lightProbeGridArray),ve=j.getProgramCacheKey(ce),Me=N.programs;N.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,N.fog=D.fog;let Fe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;N.envMap=w.get(_.envMap||N.environment,Fe),N.envMapRotation=N.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Me===void 0&&(_.addEventListener("dispose",tt),Me=new Map,N.programs=Me,N.programVariants=new Map);let qe=Me.get(ve);if(qe!==void 0){if(N.currentProgram===qe&&N.lightsStateVersion===_e)return bc(_,ce),qe}else ce.uniforms=j.getUniforms(_),O!==null&&_.isNodeMaterial&&O.build(_,G,ce),_.onBeforeCompile(ce,z),qe=j.acquireProgram(ce,ve),Me.set(ve,qe),N.uniforms=ce.uniforms;let xe=N.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(xe.clippingPlanes=Y.uniform),bc(_,ce),N.needsLights=qf(_),N.lightsStateVersion=_e,N.needsLights&&(xe.ambientLightColor.value=B.state.ambient,xe.lightProbe.value=B.state.probe,xe.sunLights.value=B.state.sun,xe.sunLightShadows.value=B.state.sunShadow,xe.directionalLights.value=B.state.directional,xe.directionalLightShadows.value=B.state.directionalShadow,xe.spotLights.value=B.state.spot,xe.spotLightShadows.value=B.state.spotShadow,xe.rectAreaLights.value=B.state.rectArea,xe.ltc_1.value=B.state.rectAreaLTC1,xe.ltc_2.value=B.state.rectAreaLTC2,xe.pointLights.value=B.state.point,xe.pointLightShadows.value=B.state.pointShadow,xe.hemisphereLights.value=B.state.hemi,xe.sunShadowMatrix.value=B.state.sunShadowMatrix,xe.sunShadowCascade.value=B.state.sunShadowCascade,xe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,xe.spotLightMatrix.value=B.state.spotLightMatrix,xe.spotLightMap.value=B.state.spotLightMap,xe.pointShadowMatrix.value=B.state.pointShadowMatrix),N.numLightProbeGrids=mc(A.state.lightProbeGridArray),N.currentProgram=qe,N.uniformsList=null,qe}function Hf(_,D,G,N,B){let de=ke.get(_),_e=de.currentProgram.id+","+N+","+B,ce=de.programVariants.get(_e);return ce===void 0?(ce=Ns(_,D,G),de.programVariants.set(_e,ce)):(de.currentProgram=ce,de.uniformsList=null,de.outputColorSpace=N,de.toneMapping=B),ce}function gc(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=Ms.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function bc(_,D){let G=ke.get(_);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Wf(_,D,G,N,B){D.isScene!==!0&&(D=an),Le.resetTextureUnits();let de=D.fog,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?D.environment:null,ce=ie===null?z.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ze.workingColorSpace,ve=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Me=w.get(N.envMap||_e,ve),Fe=N.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qe=!!G.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),xe=!!G.morphAttributes.position,Ke=!!G.morphAttributes.normal,bt=!!G.morphAttributes.color,rt=In;N.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(rt=z.toneMapping);let st=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ft=st!==void 0?st.length:0,we=ke.get(N),Wt=A.state.lights;if(xt===!0&&(Zt===!0||_!==Q)){let ft=_===Q&&N.id===K;Y.setState(N,_,ft)}let $e=!1,Mi=!1;N.version===we.__version?we.needsLights&&we.lightsStateVersion!==Wt.state.version||B.isBatchedMesh&&we.batching===!1||!B.isBatchedMesh&&we.batching===!0||B.isBatchedMesh&&we.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&we.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&we.instancing===!1||!B.isInstancedMesh&&we.instancing===!0||B.isSkinnedMesh&&we.skinning===!1||!B.isSkinnedMesh&&we.skinning===!0||B.isInstancedMesh&&we.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&we.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&we.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&we.instancingMorph===!1&&B.morphTexture!==null||we.envMap!==Me||N.fog===!0&&we.fog!==de||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Y.numPlanes||we.numIntersection!==Y.numIntersection)||we.vertexAlphas!==Fe||we.vertexTangents!==qe||we.morphTargets!==xe||we.morphNormals!==Ke||we.morphColors!==bt||we.morphTargetsCount!==Ft||we.numLightProbeGrids!==mc(A.state.lightProbeGridArray)?$e=!0:(we.outputColorSpace!==ce||we.toneMapping!==rt)&&(Mi=!0):($e=!0,we.__version=N.version);let Bt=we.currentProgram;($e===!0||Mi===!0)&&(Bt=Mi===!0?Hf(N,D,B,ce,rt):Ns(N,D,B),O&&N.isNodeMaterial&&O.onUpdateProgram(N,Bt,we));let Or=!1,si=!1,Ai=!1,Ye=Bt.getUniforms(),Pt=we.uniforms;if(fe.useProgram(Bt.program)&&(Or=!0,si=!0,Ai=!0),N.id!==K&&(K=N.id,si=!0),Or||Q!==_){fe.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Ye.setValue(P,"projectionMatrix",_.projectionMatrix),Ye.setValue(P,"viewMatrix",_.matrixWorldInverse);let Rt=Ye.map.cameraPosition;Rt!==void 0&&Rt.setValue(P,kn.setFromMatrixPosition(_.matrixWorld)),ut.logarithmicDepthBuffer&&Ye.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Ye.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),Q!==_&&(Q=_,si=!0,Ai=!0)}if(we.needsLights&&(Wt.state.sunShadowMap.length>0&&Ye.setValue(P,"sunShadowMap",Wt.state.sunShadowMap,Le),Wt.state.directionalShadowMap.length>0&&Ye.setValue(P,"directionalShadowMap",Wt.state.directionalShadowMap,Le),Wt.state.spotShadowMap.length>0&&Ye.setValue(P,"spotShadowMap",Wt.state.spotShadowMap,Le),Wt.state.pointShadowMap.length>0&&Ye.setValue(P,"pointShadowMap",Wt.state.pointShadowMap,Le)),B.isSkinnedMesh){Ye.setOptional(P,B,"bindMatrix"),Ye.setOptional(P,B,"bindMatrixInverse");let ft=B.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),Ye.setValue(P,"boneTexture",ft.boneTexture,Le))}B.isBatchedMesh&&(Ye.setOptional(P,B,"batchingTexture"),Ye.setValue(P,"batchingTexture",B._matricesTexture,Le),Ye.setOptional(P,B,"batchingIdTexture"),Ye.setValue(P,"batchingIdTexture",B._indirectTexture,Le),Ye.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Ye.setValue(P,"batchingColorTexture",B._colorsTexture,Le));let bn=G.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&$.update(B,G,Bt),(si||we.receiveShadow!==B.receiveShadow)&&(we.receiveShadow=B.receiveShadow,Ye.setValue(P,"receiveShadow",B.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&D.environment!==null&&(Pt.envMapIntensity.value=D.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=kv()),si){if(Ye.setValue(P,"toneMappingExposure",z.toneMappingExposure),we.needsLights&&Xf(Pt,Ai),de&&N.fog===!0&&ae.refreshFogUniforms(Pt,de),ae.refreshMaterialUniforms(Pt,N,be,Ee,A.state.transmissionRenderTarget[_.id]),we.needsLights&&we.numLightProbeGrids>0){let ft=M,Rt=0;for(let Gn of A.state.lightProbeGridArray)Gn.texture!==null&&(ft.textures[Rt]=Gn.texture,ft.min[Rt]=Gn.boundingBox.min,ft.max[Rt]=Gn.boundingBox.max,ft.resolution[Rt]=Gn.resolution,Rt++);for(let Gn in ft)ft[Gn].length=Rt;Pt.probesSH.value=ft.textures,Pt.probesMin.value=ft.min,Pt.probesMax.value=ft.max,Pt.probesResolution.value=ft.resolution}Ms.upload(P,gc(we),Pt,Le)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Ms.upload(P,gc(we),Pt,Le),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Ye.setValue(P,"center",B.center),Ye.setValue(P,"modelViewMatrix",B.modelViewMatrix),Ye.setValue(P,"normalMatrix",B.normalMatrix),Ye.setValue(P,"modelMatrix",B.matrixWorld),N.uniformsGroups!==void 0){let ft=N.uniformsGroups;for(let Rt=0,Gn=ft.length;Rt<Gn;Rt++){let _c=ft[Rt];Ae.update(_c,Bt),Ae.bind(_c,Bt)}}return Bt}function Xf(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function qf(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(_,D,G){let N=ke.get(_);N.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),ke.get(_.texture).__webglTexture=D,ke.get(_.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:G,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let G=ke.get(_);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,G=0){ie=_,H=D,V=G;let N=null,B=!1,de=!1;if(_){let ce=ke.get(_);if(ce.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(P.FRAMEBUFFER,ce.__webglFramebuffer),te.copy(_.viewport),Se.copy(_.scissor),Ne=_.scissorTest,fe.viewport(te),fe.scissor(Se),fe.setScissorTest(Ne),K=-1;return}else if(ce.__webglFramebuffer===void 0)Le.setupRenderTarget(_);else if(ce.__hasExternalTextures)Le.rebindTextures(_,ke.get(_.texture).__webglTexture,ke.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Fe=_.depthTexture;if(ce.__boundDepthTexture!==Fe){if(Fe!==null&&ke.has(Fe)&&(_.width!==Fe.image.width||_.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(_)}}let ve=_.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);let Me=ke.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Me[D])?N=Me[D][G]:N=Me[D],B=!0):_.samples>0&&Le.useMultisampledRTT(_)===!1?N=ke.get(_).__webglMultisampledFramebuffer:Array.isArray(Me)?N=Me[G]:N=Me,te.copy(_.viewport),Se.copy(_.scissor),Ne=_.scissorTest}else te.copy(ze).multiplyScalar(be).floor(),Se.copy(et).multiplyScalar(be).floor(),Ne=it;if(G!==0&&(N=q),fe.bindFramebuffer(P.FRAMEBUFFER,N)&&fe.drawBuffers(_,N),fe.viewport(te),fe.scissor(Se),fe.setScissorTest(Ne),B){let ce=ke.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,ce.__webglTexture,G)}else if(de){let ce=D;for(let ve=0;ve<_.textures.length;ve++){let Me=ke.get(_.textures[ve]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ve,Me.__webglTexture,G,ce)}}else if(_!==null&&G!==0){let ce=ke.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ce.__webglTexture,G)}K=-1};function vc(_){let D=ke.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=ut.textureFormatReadable(_.format),D.__typeReadable=ut.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,G,N,B,de,_e,ce=0){if(!(_&&_.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=ke.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e],Array.isArray(ve)&&(ve=ve[0])),ve){fe.bindFramebuffer(P.FRAMEBUFFER,ve);try{let Me=_.textures[ce],Fe=Me.format,qe=Me.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce);let xe=vc(Me);if(xe.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-N&&G>=0&&G<=_.height-B&&P.readPixels(D,G,N,B,re.convert(Fe),re.convert(qe),de)}finally{let Me=ie!==null?ke.get(ie).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(_,D,G,N,B,de,_e,ce=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ke.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&_e!==void 0&&(ve=ve[_e],Array.isArray(ve)&&(ve=ve[0])),ve)if(D>=0&&D<=_.width-N&&G>=0&&G<=_.height-B){fe.bindFramebuffer(P.FRAMEBUFFER,ve);let Me=_.textures[ce],Fe=Me.format,qe=Me.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ce);let xe=vc(Me);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,de.byteLength,P.STREAM_READ),P.readPixels(D,G,N,B,re.convert(Fe),re.convert(qe),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let bt=ie!==null?ke.get(ie).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,bt);let rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Du(P,rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,de),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ke),P.deleteSync(rt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,G=0){let N=Math.pow(2,-G),B=Math.floor(_.image.width*N),de=Math.floor(_.image.height*N),_e=D!==null?D.x:0,ce=D!==null?D.y:0;Le.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,_e,ce,B,de),fe.unbindTexture()},this.copyTextureToTexture=function(_,D,G=null,N=null,B=0,de=0){let _e,ce,ve,Me,Fe,qe,xe,Ke,bt,rt=_.isCompressedTexture?_.mipmaps[de]:_.image;if(G!==null)_e=G.max.x-G.min.x,ce=G.max.y-G.min.y,ve=G.isBox3?G.max.z-G.min.z:1,Me=G.min.x,Fe=G.min.y,qe=G.isBox3?G.min.z:0;else{let Ye=Math.pow(2,-B);_e=Math.floor(rt.width*Ye),ce=Math.floor(rt.height*Ye),_.isDataArrayTexture?ve=rt.depth:_.isData3DTexture?ve=Math.floor(rt.depth*Ye):ve=1,Me=0,Fe=0,qe=0}N!==null?(xe=N.x,Ke=N.y,bt=N.z):(xe=0,Ke=0,bt=0);let st=re.convert(D.format),Ft=re.convert(D.type),we;D.isData3DTexture?(Le.setTexture3D(D,0),we=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Le.setTexture2DArray(D,0),we=P.TEXTURE_2D_ARRAY):(Le.setTexture2D(D,0),we=P.TEXTURE_2D),fe.activeTexture(P.TEXTURE0),fe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),fe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),fe.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let Wt=fe.getParameter(P.UNPACK_ROW_LENGTH),$e=fe.getParameter(P.UNPACK_IMAGE_HEIGHT),Mi=fe.getParameter(P.UNPACK_SKIP_PIXELS),Bt=fe.getParameter(P.UNPACK_SKIP_ROWS),Or=fe.getParameter(P.UNPACK_SKIP_IMAGES);fe.pixelStorei(P.UNPACK_ROW_LENGTH,rt.width),fe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rt.height),fe.pixelStorei(P.UNPACK_SKIP_PIXELS,Me),fe.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),fe.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);let si=_.isDataArrayTexture||_.isData3DTexture,Ai=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let Ye=ke.get(_),Pt=ke.get(D),bn=ke.get(Ye.__renderTarget),ft=ke.get(Pt.__renderTarget);fe.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Rt=0;Rt<ve;Rt++)si&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.get(_).__webglTexture,B,qe+Rt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.get(D).__webglTexture,de,bt+Rt)),P.blitFramebuffer(Me,Fe,Me+_e,Fe+ce,xe,Ke,xe+_e,Ke+ce,P.DEPTH_BUFFER_BIT,P.NEAREST);fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||_.isRenderTargetTexture||ke.has(_)){let Ye=ke.get(_),Pt=ke.get(D);fe.bindFramebuffer(P.READ_FRAMEBUFFER,R),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let bn=0;bn<ve;bn++)si?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ye.__webglTexture,B,qe+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ye.__webglTexture,B),Ai?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,de,bt+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,de),B!==0?P.blitFramebuffer(Me,Fe,Me+_e,Fe+ce,xe,Ke,xe+_e,Ke+ce,P.COLOR_BUFFER_BIT,P.NEAREST):Ai?P.copyTexSubImage3D(we,de,xe,Ke,bt+bn,Me,Fe,_e,ce):P.copyTexSubImage2D(we,de,xe,Ke,Me,Fe,_e,ce);fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ai?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(we,de,xe,Ke,bt,_e,ce,ve,st,Ft,rt.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(we,de,xe,Ke,bt,_e,ce,ve,st,rt.data):P.texSubImage3D(we,de,xe,Ke,bt,_e,ce,ve,st,Ft,rt):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,de,xe,Ke,_e,ce,st,Ft,rt.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,de,xe,Ke,rt.width,rt.height,st,rt.data):P.texSubImage2D(P.TEXTURE_2D,de,xe,Ke,_e,ce,st,Ft,rt);fe.pixelStorei(P.UNPACK_ROW_LENGTH,Wt),fe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$e),fe.pixelStorei(P.UNPACK_SKIP_PIXELS,Mi),fe.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),fe.pixelStorei(P.UNPACK_SKIP_IMAGES,Or),de===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(we),fe.unbindTexture()},this.initRenderTarget=function(_){ke.get(_).__webglFramebuffer===void 0&&Le.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Le.setTextureCube(_,0):_.isData3DTexture?Le.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Le.setTexture2DArray(_,0):Le.setTexture2D(_,0),fe.unbindTexture()},this.resetState=function(){H=0,V=0,ie=null,fe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function bd(i){let e=window.VL3D_MODELLE&&window.VL3D_MODELLE[i];if(!e)throw new Error("Modell \u201E"+i+"\u201C fehlt");let t=atob(e.daten),n=t.length,s=new Uint8Array(n);for(let a=0;a<n;a++)s[a]=t.charCodeAt(a);e.daten=null;let r={};for(let a of e.kopf.teile){let o=f=>s.buffer.slice(a[f][0],a[f][0]+a[f][1]),l=new Uint16Array(o("pos")),h=new Float32Array(a.punkte*3);for(let f=0;f<a.punkte;f++)for(let b=0;b<3;b++)h[f*3+b]=a.min[b]+l[f*3+b]/65535*a.groesse[b];let c=new fn;c.setAttribute("position",new _t(h,3)),c.setAttribute("aAo",new _t(new Uint8Array(o("ao")),1,!0));let d=a.reg?new Uint8Array(o("reg")):new Uint8Array(a.punkte);c.setAttribute("aReg",new _t(d,1,!1)),c.setIndex(new _t(a.index32?new Uint32Array(o("idx")):new Uint16Array(o("idx")),1)),c.computeVertexNormals(),c.computeBoundingSphere(),c.computeBoundingBox();let u=[];if(a.regionen){let f=a.regionen.map(()=>[0,0,0,0]);for(let b=0;b<a.punkte;b++){let y=f[d[b]];y&&(y[0]+=h[b*3],y[1]+=h[b*3+1],y[2]+=h[b*3+2],y[3]++)}for(let b of f)u.push(b[3]?[b[0]/b[3],b[1]/b[3],b[2]/b[3]]:[0,0,0])}r[a.name]={geometrie:c,regionen:a.regionen||null,mitten:u,info:a}}return{kopf:e.kopf,teile:r}}function vd(i,e,t,n){let s=n||12345,r=()=>(s=s*1664525+1013904223>>>0)/4294967296,a=i.attributes.position,o=i.attributes.normal,l=i.attributes.aAo,h=i.attributes.aReg,c=i.index.array,d=[],u=new I,f=new I,b=new I,y=0;for(let T=0;T<c.length;T+=3){let A=c[T],g=c[T+1],x=c[T+2];if((l.getX(A)+l.getX(g)+l.getX(x))/3<t)continue;u.fromBufferAttribute(a,A),f.fromBufferAttribute(a,g),b.fromBufferAttribute(a,x);let U=f.clone().sub(u).cross(b.clone().sub(u)).length()/2;y+=U,d.push(T,y)}let m=new Float32Array(e*3),p=new Float32Array(e*3),S=new Float32Array(e),k=new Float32Array(e);for(let T=0;T<e;T++){let A=r()*y,g=0,x=d.length/2-1;for(;g<x;){let H=g+x>>1;d[H*2+1]<A?g=H+1:x=H}let U=d[g*2],z=c[U],L=c[U+1],O=c[U+2],q=r(),R=r();q+R>1&&(q=1-q,R=1-R);let W=1-q-R;for(let H=0;H<3;H++)m[T*3+H]=a.array[z*3+H]*W+a.array[L*3+H]*q+a.array[O*3+H]*R,p[T*3+H]=o.array[z*3+H]*W+o.array[L*3+H]*q+o.array[O*3+H]*R;S[T]=h.getX(z),k[T]=r()}let M=new fn;return M.setAttribute("position",new _t(m,3)),M.setAttribute("normal",new _t(p,3)),M.setAttribute("aReg",new _t(S,1)),M.setAttribute("aZufall",new _t(k,1)),M}var Nt=24,Oi=14,Fn=null;function Rv(){if(Fn)return Fn;let i=64,e=new Uint8Array(i*i*4),t=20261202;for(let n=0;n<e.length;n++)t=t*1664525+1013904223>>>0,e[n]=t>>>24;return Fn=new zi(e,i,i,sn),Fn.wrapS=Fn.wrapT=ls,Fn.magFilter=It,Fn.minFilter=Mn,Fn.generateMipmaps=!0,Fn.needsUpdate=!0,Fn}function Bn(i={}){let e=i.fein!==!1,t=new rr({color:new Ce(i.farbe||"#e2b3a2"),roughness:i.rauheit??.46,metalness:0,clearcoat:i.lack??.4,clearcoatRoughness:.38,envMapIntensity:i.umgebung??.6}),n={uSchaden:{value:new Float32Array(Nt)},uGlut:{value:new Float32Array(Nt)},uWeg:{value:new Float32Array(Nt)},uHub:{value:new Float32Array(Nt)},uMitte:{value:Array.from({length:Nt},()=>new I)},uRuck:{value:Array.from({length:Nt},()=>new I)},uTon:{value:Array.from({length:Nt},()=>new Ce("#ffffff"))},uTonAn:{value:0},uSchwund:{value:i.schwund??.017},uKrank:{value:new Ce(i.krank||"#7b6f7a")},uTal:{value:new Ce(i.tal||"#6b3a36")},uAoKraft:{value:i.aoKraft??1},uGlutFarbe:{value:new Ce(i.glut||"#3fd79b")},uPuls:{value:0},uGlutKraft:{value:i.glutKraft??1},uGlas:{value:0},uGlasKraft:{value:i.glasKraft??1},uSchnitt:{value:0},uSchnittFarbe:{value:new Ce(i.schnitt||"#e9cfc4")},uHerd:{value:Array.from({length:Oi},()=>new at(0,0,0,0))},uHerdAn:{value:new Float32Array(Oi)},uBlass:{value:0},uKorn:{value:i.korn??1},uRausch:{value:Rv()}};t.userData.u=n;let s=new Float32Array(Nt*4),r={value:s};return t.onBeforeRender=()=>{let a=n.uSchaden.value,o=n.uGlut.value,l=n.uWeg.value,h=n.uHub.value;for(let c=0;c<Nt;c++)s[c*4]=a[c],s[c*4+1]=o[c],s[c*4+2]=l[c],s[c*4+3]=h[c]},t.onBeforeCompile=a=>{let{uSchaden:o,uGlut:l,uWeg:h,uHub:c,...d}=n;Object.assign(a.uniforms,d,{uReg:r}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aAo;
attribute float aReg;
uniform vec4 uReg[${Nt}]; // x Schaden, y Glut, z Weg, w Hub
uniform vec3 uMitte[${Nt}];
uniform vec3 uRuck[${Nt}];
uniform vec3 uTon[${Nt}];
uniform float uSchwund;
varying float vAo;
varying float vSchaden;
varying float vGlut;
varying float vWeg;
varying vec3 vTon;
varying vec3 vOrt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
int r = int(aReg + 0.5);
vec4 rg = uReg[r];
vSchaden = rg.x;
vGlut = rg.y;
vWeg = rg.z;
vTon = uTon[r];
vAo = aAo;
vOrt = transformed;
transformed -= objectNormal * (vSchaden * uSchwund);
transformed += (transformed - uMitte[r]) * rg.w + uRuck[r];`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vAo;
varying float vSchaden;
varying float vGlut;
varying float vWeg;
varying vec3 vTon;
varying vec3 vOrt;
uniform vec3 uKrank;
uniform vec3 uTal;
uniform float uAoKraft;
uniform vec3 uGlutFarbe;
uniform float uPuls;
uniform float uGlutKraft;
uniform float uGlas;
uniform float uGlasKraft;
uniform float uSchnitt;
uniform vec3 uSchnittFarbe;
uniform float uTonAn;
uniform float uBlass;
uniform vec4 uHerd[${Oi}];
uniform float uHerdAn[${Oi}];
uniform float uKorn;
uniform sampler2D uRausch;`).replace("#include <color_fragment>",`#include <color_fragment>
if (vWeg > 0.5) discard;
// Glas: die Zwischenw\xE4nde der Windungen gar nicht erst berechnen (sonst viele unsichtbare Lagen je Bildpunkt)
if (uGlas > 0.5 && vAo < 0.3 && vGlut < 0.01 && vSchaden < 0.01) discard;
float aoW = mix(1.0, pow(clamp(vAo, 0.0, 1.0), 1.9), uAoKraft);
vec3 kornA = texture2D(uRausch, vOrt.xy * 0.9 + vOrt.z * 0.37).rgb; // grobe Flecken
vec3 kornB = texture2D(uRausch, vOrt.zy * 6.0 + vOrt.x * 2.3).rgb;  // feine K\xF6rnung
float fleck = kornA.r * 0.6 + kornB.g * 0.4;
diffuseColor.rgb *= 1.0 + (fleck - 0.5) * 0.2 * uKorn;
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.04, 0.90, 0.88), smoothstep(0.5, 0.85, kornA.b) * 0.35 * uKorn);
diffuseColor.rgb = mix(diffuseColor.rgb, vTon, uTonAn);
float schad = clamp(vSchaden, 0.0, 1.0);
diffuseColor.rgb = mix(diffuseColor.rgb, uKrank, smoothstep(0.0, 0.85, schad) * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.33))) * 1.12, uBlass * (1.0 - clamp(vGlut * 4.0, 0.0, 1.0)));
float herd = 0.0;
float saum = 0.0;
for (int i = 0; i < ${Oi}; i++) {
  if (uHerdAn[i] <= 0.001) continue;
  float d = distance(vOrt, uHerd[i].xyz);
  float rr = uHerd[i].w;
  herd = max(herd, (1.0 - smoothstep(rr * 0.70, rr, d)) * uHerdAn[i]);
  saum = max(saum, (1.0 - smoothstep(rr, rr * 1.30, d)) * uHerdAn[i]);
}
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.30, 0.24), clamp(saum - herd, 0.0, 1.0) * 0.55);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.11, 0.13), herd * 0.93);
vec3 grundFarbe = diffuseColor.rgb;
diffuseColor.rgb *= mix(vec3(1.0), mix(uTal, vec3(1.0), smoothstep(0.0, 0.85, aoW)), 1.0 - 0.75 * uGlas);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(1.0, roughnessFactor, smoothstep(0.1, 0.7, aoW));
roughnessFactor = clamp(roughnessFactor + (kornB.b - 0.5) * 0.24 * uKorn, 0.08, 1.0);
roughnessFactor = mix(roughnessFactor, 0.95, max(herd, schad * 0.5));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + (kornB - 0.5) * 0.2 * uKorn);
if (uGlas > 0.001) {
  float rand = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 1.7);
  float frei = smoothstep(0.30, 0.62, vAo); // nur die freie Au\xDFenfl\xE4che z\xE4hlt, die Zwischenw\xE4nde der Windungen nicht
  float deck = min(1.0, mix(0.035, 0.5, rand) * frei * uGlasKraft);
  deck = max(deck, max(vGlut * 0.78, max(schad * 0.72 * max(frei, 0.25), max(herd, saum * 0.5))));
  diffuseColor.a *= mix(1.0, deck, uGlas);
}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uGlutFarbe * vGlut * (0.42 + 0.38 * uPuls) * uGlutKraft;`).replace("#include <opaque_fragment>",`outgoingLight *= mix(mix(0.36, 1.0, smoothstep(0.0, 0.7, aoW)), 1.0, uGlas);
outgoingLight = mix(outgoingLight, vec3(0.085, 0.05, 0.065), herd * 0.88);
if (uSchnitt > 0.5 && !gl_FrontFacing) outgoingLight = mix(uSchnittFarbe, grundFarbe, 0.6) * 0.92;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"gewebe-"+(e?"f":"g"),t}function _d(i,e){let t=i.userData.u;t.uGlas.value=e?1:0,i.transparent=!!e,i.depthWrite=!e,i.side=Sn,i.needsUpdate=!0}function Ah(i,e){let t=i.userData.u;t.uSchnitt.value=e?1:0,i.clippingPlanes=e?[e]:[],i.side=e?mn:Sn,i.needsUpdate=!0}function yd(i,e){return new pn({uniforms:{uStand:{value:0},uFarbe:{value:new Ce(i)},uGroesse:{value:e},uSchaden:{value:new Float32Array(Nt)},uVerzug:{value:new Float32Array(Nt)},uSchwund:{value:.02},uPixel:{value:1}},vertexShader:`
attribute float aReg;
attribute float aZufall;
uniform float uStand;
uniform float uGroesse;
uniform float uSchaden[${Nt}];
uniform float uVerzug[${Nt}];
uniform float uSchwund;
uniform float uPixel;
varying float vDa;
void main() {
  int r = int(aReg + 0.5);
  vec3 p = position + normal * (0.006 - uSchaden[r] * uSchwund);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float schwelle = uVerzug[r] + aZufall * (1.0 - uVerzug[r]);
  vDa = smoothstep(schwelle, schwelle + 0.06, uStand);
  float sicht = step(0.0, dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
  gl_PointSize = uGroesse * uPixel * vDa * sicht * (0.7 + 0.6 * aZufall) / max(0.2, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
uniform vec3 uFarbe;
varying float vDa;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  if (d > 0.5 || vDa < 0.01) discard;
  float kern = smoothstep(0.5, 0.15, d);
  gl_FragColor = vec4(uFarbe * (0.75 + 0.45 * kern), kern * 0.95);
  #include <colorspace_fragment>
}`,transparent:!0,depthWrite:!1})}var No=Array.isArray(window.VL3D_SPRACHEN)&&window.VL3D_SPRACHEN.length?window.VL3D_SPRACHEN:["de"];function Cv(){let i=null;try{i=new URLSearchParams(location.search).get("lang")}catch{i=null}return i||(i=window.VL3D_SPRACHE||(No.length>1?String(navigator.language||"").slice(0,2):"")),No.includes(i)?i:No[0]}var Gi=Cv(),xd=No;document.documentElement.lang=Gi;var wd={},Sd=[];function Md(i,e,t){i===Gi&&(wd=e||{},Sd=t||[])}var Es=window.VL3D_TEXTE_SAMMELN?{alle:new Set,ohne:new Set}:null;Es&&(window.VL3D_GESEHEN=Es);function ht(i){if(typeof i!="string"||!i||(Es&&Es.alle.add(i),Gi==="de"))return i;let e=wd[i];if(e!=null)return e;for(let[t,n]of Sd)if(t.test(i))return i.replace(t,n);return Es&&Es.ohne.add(i),i}function _i(i,e){if(e==null)return i;if(Array.isArray(i))return i.map((t,n)=>_i(t,Array.isArray(e)?e[n]:void 0));if(i&&typeof i=="object"){if(typeof e!="object")return i;let t={...i};for(let n of Object.keys(e))t[n]=n in i?_i(i[n],e[n]):e[n];return t}return typeof e=="string"&&typeof i=="string"?e:i}function Ad(i){let e=new URL(location.href);e.searchParams.set("lang",i),location.replace(e.href)}var Td={type:"change"},Eh={type:"start"},kd={type:"end"},Fo=new ui,Ed=new qt,Dv=Math.cos(70*Ss.DEG2RAD),Tt=new I,$t=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Th=1e-6,Bo=class extends pr{constructor(e,t=null){super(e,t),this.state=je.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bi.ROTATE,MIDDLE:bi.DOLLY,RIGHT:bi.PAN},this.touches={ONE:wn.ROTATE,TWO:wn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Vt,this._lastTargetPosition=new I,this._quat=new Vt().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bs,this._sphericalDelta=new bs,this._scale=1,this._panOffset=new I,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new I,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Pv.bind(this),this._onPointerDown=zv.bind(this),this._onPointerUp=Iv.bind(this),this._onContextMenu=Gv.bind(this),this._onMouseWheel=Fv.bind(this),this._onKeyDown=Bv.bind(this),this._onTouchStart=Uv.bind(this),this._onTouchMove=Ov.bind(this),this._onMouseDown=Lv.bind(this),this._onMouseMove=Nv.bind(this),this._interceptControlDown=Vv.bind(this),this._interceptControlUp=Hv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Td),this.update(),this.state=je.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$t:n>Math.PI&&(n-=$t),s<-Math.PI?s+=$t:s>Math.PI&&(s-=$t),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Tt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new I(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fo.origin.copy(this.object.position),Fo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fo.direction))<Dv?this.object.lookAt(this.target):(Ed.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fo.intersectPlane(Ed,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Th||this._lastTargetPosition.distanceToSquared(this.target)>Th?(this.dispatchEvent(Td),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$t/60*this.autoRotateSpeed*e:$t/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Tt.copy(s).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function zv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Pv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Iv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kd),this.state=je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Lv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=je.DOLLY;break;case bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=je.ROTATE}break;case bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Eh)}function Nv(i){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Fv(i){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(i.preventDefault(),this.dispatchEvent(Eh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kd))}function Bv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Uv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case wn.ROTATE:if(this.enableRotate===!1){this.state=je.NONE;break}this._handleTouchStartRotate(i),this.state=je.TOUCH_ROTATE;break;case wn.PAN:if(this.enablePan===!1){this.state=je.NONE;break}this._handleTouchStartPan(i),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case wn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=je.TOUCH_DOLLY_PAN;break;case wn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Eh)}function Ov(i){switch(this._trackPointer(i),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=je.NONE}}function Gv(i){this.enabled!==!1&&i.preventDefault()}function Vv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Uo=class extends Di{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new fi;e.deleteAttribute("uv");let t=new Pi({side:Lt}),n=new Pi,s=new ur(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Qs(e,n,6),o=new St;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new pt(e,ks(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new pt(e,ks(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let c=new pt(e,ks(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);let d=new pt(e,ks(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new pt(e,ks(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new pt(e,ks(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ks(i){return new ar({color:0,emissive:16777215,emissiveIntensity:i})}var Wv=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Oo=class{constructor(e,t={}){this.huelle=e,this.radius=t.radius||1,this.radiusHoch=t.radiusHoch||this.radius,this.mitte=new I(...t.mitte||[0,0,0]),this.tippbar=[],this.hoerer={tipp:[],bild:[],bewegt:[]},this.laeuft=new Set,this.fahrt=null,this.brauchtBild=!0,this.zeit=0;let n=this.renderer=new zo({antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setClearColor(0,0),n.outputColorSpace=Xt,n.toneMapping=gr,n.toneMappingExposure=t.belichtung||.98,n.localClippingEnabled=!0,this.pixel=Math.min(window.devicePixelRatio||1,t.maxPixel||2),n.setPixelRatio(this.pixel),e.appendChild(n.domElement),n.domElement.style.touchAction="none",n.domElement.setAttribute("aria-label",ht(t.beschreibung||"3D-Modell. Mit dem Finger drehen, mit zwei Fingern zoomen und verschieben.")),n.domElement.setAttribute("role","img"),this.szene=new Di;let s=new As(n);this.szene.environment=s.fromScene(new Uo,.04).texture,s.dispose(),this.kamera=new Gt(t.blickwinkel||30,1,this.radius*.02,this.radius*60),this.szene.add(this.kamera);let r=new Ii(16773606,2);r.position.set(-1.5,1.7,.9),this.kamera.add(r);let a=new Ii(14280447,.5);a.position.set(1.6,-.4,.5),this.kamera.add(a);let o=new Ii(16777215,.7);o.position.set(.4,1.2,-1.6),this.kamera.add(o),this.szene.add(new lr(16777215,8220521,.22)),this.wurzel=new Kn,this.szene.add(this.wurzel);let l=this.steuerung=new Bo(this.kamera,n.domElement);l.enableDamping=!0,l.dampingFactor=.09,l.rotateSpeed=.85,l.zoomSpeed=.9,l.panSpeed=.8,l.screenSpacePanning=!0,l.minDistance=this.radius*(t.nah||.25),l.maxDistance=this.radius*(t.fern||9),l.touches={ONE:wn.ROTATE,TWO:wn.DOLLY_PAN},l.target.copy(this.mitte),l.addEventListener("change",()=>{this.brauchtBild=!0}),l.addEventListener("start",()=>{this.fahrt=null,l.autoRotate&&(l.autoRotate=!1,this.laeuft.delete("drehen")),this.hoerer.bewegt.forEach(c=>c())}),this._antippen(),this.groesse(),this.ansicht(t.start||[1,.18,.55],0),new ResizeObserver(()=>this.groesse()).observe(e),this._uhr=performance.now();let h=c=>{this._raf=requestAnimationFrame(h);let d=Math.min(.1,(c-this._uhr)/1e3);this._uhr=c,this.zeit+=d,this._fahren(d),l.update()||this.brauchtBild||this.laeuft.size?(this.hoerer.bild.forEach(f=>f(d,this.zeit)),n.render(this.szene,this.kamera),this.brauchtBild=!1,this._tempo(d)):this._lauf=0};this._raf=requestAnimationFrame(h)}_tempo(e){if(this.zeit<4||e>.15){this._lauf=0;return}if(this._lauf=(this._lauf||0)+1,this._summe=this._lauf===1?e:this._summe+e,this._lauf<40)return;let t=this._summe/this._lauf;this._lauf=0,this._langsam=t>.03?(this._langsam||0)+1:0,this._langsam>=2&&this.pixel>1&&(this._langsam=0,this.pixel=Math.max(1,this.pixel-.5),this.renderer.setPixelRatio(this.pixel),this.groesse(),this.hoerer.pixel&&this.hoerer.pixel.forEach(n=>n(this.pixel)))}bei(e,t){return(this.hoerer[e]=this.hoerer[e]||[]).push(t),this}bild(){this.brauchtBild=!0}dreheSanft(e){this.steuerung.autoRotate=e,this.steuerung.autoRotateSpeed=.9,e?this.laeuft.add("drehen"):this.laeuft.delete("drehen"),this.bild()}groesse(){let e=this.huelle.clientWidth,t=this.huelle.clientHeight;if(!e||!t)return;this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width=e+"px",this.renderer.domElement.style.height=t+"px";let n=this._passung;if(this.kamera.aspect=e/t,this.kamera.updateProjectionMatrix(),this._passung=this.abstandFuer(this.radius,this.radiusHoch),n&&this.steuerung&&!this.fahrt){let s=this.kamera.position.clone().sub(this.steuerung.target);this.kamera.position.copy(s.multiplyScalar(this._passung/n).add(this.steuerung.target))}else n&&this.fahrt&&(this.fahrt.zuAbst*=this._passung/n);(this.hoerer.groesse||[]).forEach(s=>s(e,t)),this.bild()}abstandFuer(e,t){let n=Ss.degToRad(this.kamera.fov)/2,s=Math.atan(Math.tan(n)*this.kamera.aspect);return Math.max(e/Math.sin(s),(t||e)/Math.sin(n))*1.06}ansicht(e,t=.9,n=null,s=null){let r=n?new I(...n):this.mitte.clone(),a=this.abstandFuer(s||this.radius,s||this.radiusHoch),o=new I(...e).normalize().multiplyScalar(a).add(r);if(!t){this.kamera.position.copy(o),this.steuerung.target.copy(r),this.steuerung.update(),this.bild();return}let l=this.steuerung.target.clone(),h=this.kamera.position.clone().sub(l),c=h.length();this.fahrt={t:0,dauer:t,vonZiel:l,zuZiel:r,vonRicht:h.normalize(),zuRicht:o.clone().sub(r).normalize(),vonAbst:c,zuAbst:a},this.laeuft.add("fahrt")}_fahren(e){let t=this.fahrt;if(!t){this.laeuft.delete("fahrt");return}t.t=Math.min(1,t.t+e/t.dauer);let n=Wv(t.t),s=t.vonZiel.clone().lerp(t.zuZiel,n),r=new Vt,a=new Vt().setFromUnitVectors(t.vonRicht,t.zuRicht),o=t.vonRicht.clone().applyQuaternion(r.slerp(a,n)),l=t.vonAbst+(t.zuAbst-t.vonAbst)*n;this.kamera.position.copy(o.multiplyScalar(l).add(s)),this.steuerung.target.copy(s),t.t>=1&&(this.fahrt=null,this.laeuft.delete("fahrt")),this.bild()}zoom(e){let t=this.steuerung,n=this.kamera.position.clone().sub(t.target),s=Ss.clamp(n.length()*e,t.minDistance,t.maxDistance);this.kamera.position.copy(n.setLength(s).add(t.target)),this.bild()}_antippen(){let e=this.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{t={x:n.clientX,y:n.clientY,t:performance.now()}}),e.addEventListener("pointerup",n=>{if(!t)return;let s=Math.hypot(n.clientX-t.x,n.clientY-t.y),r=performance.now()-t.t;if(t=null,s>7||r>600)return;let a=this.treffer(n.clientX,n.clientY);this.hoerer.tipp.forEach(o=>o(a))})}treffer(e,t){let n=this.renderer.domElement.getBoundingClientRect(),s=new Re((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),r=new fr;r.setFromCamera(s,this.kamera);let a=this.tippbar.filter(l=>l.visible&&!l.userData.tippAus),o=r.intersectObjects(a,!1);for(let l of o){let h=l.object;if((h.material.clippingPlanes||[]).some(u=>u.distanceToPoint(l.point)<0))continue;let d=h.geometry.attributes.aReg?h.geometry.attributes.aReg.getX(l.face.a):0;if(!(h.material.userData.u&&h.material.userData.u.uWeg.value[d]>.5))return{mesh:h,region:d,punkt:l.point.clone()}}return null}aufSchirm(e){let t=(e.isVector3?e.clone():new I(...e)).project(this.kamera);return{x:(t.x*.5+.5)*this.huelle.clientWidth,y:(-t.y*.5+.5)*this.huelle.clientHeight,vorn:t.z<1}}};var Rd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
</svg>
`;var Cd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
</svg>
`;var Dd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/>
</svg>
`;var zd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"/>
</svg>
`;var Pd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>
</svg>
`;var Id=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/>
</svg>
`;var Ld=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/>
</svg>
`;var Nd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/>
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
</svg>
`;var Fd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m7.848 8.25 1.536.887M7.848 8.25a3 3 0 1 1-5.196-3 3 3 0 0 1 5.196 3Zm1.536.887a2.165 2.165 0 0 1 1.083 1.839c.005.351.054.695.14 1.024M9.384 9.137l2.077 1.199M7.848 15.75l1.536-.887m-1.536.887a3 3 0 1 1-5.196 3 3 3 0 0 1 5.196-3Zm1.536-.887a2.165 2.165 0 0 0 1.083-1.838c.005-.352.054-.695.14-1.025m-1.223 2.863 2.077-1.199m0-3.328a4.323 4.323 0 0 1 2.068-1.379l5.325-1.628a4.5 4.5 0 0 1 2.48-.044l.803.215-7.794 4.5m-2.882-1.664A4.33 4.33 0 0 0 10.607 12m3.736 0 7.794 4.5-.802.215a4.5 4.5 0 0 1-2.48-.043l-5.326-1.629a4.324 4.324 0 0 1-2.068-1.379M14.343 12l-2.882 1.664"/>
</svg>
`;var Bd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/>
</svg>
`;var Ud=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-2.25-1.313M21 7.5v2.25m0-2.25-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3 2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75 2.25-1.313M12 21.75V19.5m0 2.25-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25"/>
</svg>
`;var Od=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/>
</svg>
`;var Gd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
</svg>
`;var Vd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/>
</svg>
`;var Hd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/>
</svg>
`;var Wd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
</svg>
`;var Xd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z"/>
</svg>
`;var qd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"/>
</svg>
`;var Kd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"/>
</svg>
`;var Zd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21 16.811c0 .864-.933 1.406-1.683.977l-7.108-4.061a1.125 1.125 0 0 1 0-1.954l7.108-4.061A1.125 1.125 0 0 1 21 8.689v8.122ZM11.25 16.811c0 .864-.933 1.406-1.683.977l-7.108-4.061a1.125 1.125 0 0 1 0-1.954l7.108-4.061a1.125 1.125 0 0 1 1.683.977v8.122Z"/>
</svg>
`;var Yd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>
</svg>
`;var Jd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/>
</svg>
`;var $d=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
</svg>
`;var jd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/>
</svg>
`;var Qd=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M10.05 4.575a1.575 1.575 0 1 0-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 0 1 3.15 0v1.5m-3.15 0 .075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 0 1 3.15 0V15M6.9 7.575a1.575 1.575 0 1 0-3.15 0v8.175a6.75 6.75 0 0 0 6.75 6.75h2.018a5.25 5.25 0 0 0 3.712-1.538l1.732-1.732a5.25 5.25 0 0 0 1.538-3.712l.003-2.024a.668.668 0 0 1 .198-.471 1.575 1.575 0 1 0-2.228-2.228 3.818 3.818 0 0 0-1.12 2.687M6.9 7.575V12m6.27 4.318A4.49 4.49 0 0 1 16.35 15m.002 0h-.002"/>
</svg>
`;var ef=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"/>
</svg>
`;var tf=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/>
</svg>
`;var nf=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>
</svg>
`;var sf=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 3.75H6A2.25 2.25 0 0 0 3.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0 1 20.25 6v1.5m0 9V18A2.25 2.25 0 0 1 18 20.25h-1.5m-9 0H6A2.25 2.25 0 0 1 3.75 18v-1.5M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
</svg>
`;var rf=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M6 6.878V6a2.25 2.25 0 0 1 2.25-2.25h7.5A2.25 2.25 0 0 1 18 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 0 0 4.5 9v.878m13.5-3A2.25 2.25 0 0 1 19.5 9v.878m0 0a2.246 2.246 0 0 0-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0 1 21 12v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6c0-.98.626-1.813 1.5-2.122"/>
</svg>
`;var af=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59"/>
</svg>
`;var of=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/>
</svg>
`;var lf=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"/>
</svg>
`;var hf=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"/>
</svg>
`;var cf=`<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true" data-slot="icon">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 0 1 9 14.437V9.564Z"/>
</svg>
`;var T_={play:Rd,pause:Cd,zurueck:Dd,frage:zd,buch:Pd,sonne:Id,mond:Ld,auge:Nd,schere:Fd,wuerfel:Bd,glas:Ud,hoch:Od,runter:Gd,links:Vd,rechts:Hd,zu:Wd,karte:Xd,info:qd,farben:Kd,anfang:Zd,liste:Yd,hut:Jd,uhr:$d,herz:jd,hand:Qd,lampe:ef,warn:tf,haken:nf,sucher:sf,stapel:rf,finger:af,lupe:of,blitz:lf,laut:hf,stopp:cf};function Ve(i){let e=document.createElement("span");return e.className="ic",e.setAttribute("aria-hidden","true"),e.innerHTML=T_[i]||"",e}var E_=new Set(["aria-label","title","alt","placeholder"]);function C(i,e,...t){let[n,...s]=i.split("."),r=document.createElement(n||"div");s.length&&(r.className=s.join(" ")),e&&(typeof e!="object"||e.nodeType||Array.isArray(e))&&(t.unshift(e),e=null);for(let[a,o]of Object.entries(e||{}))o==null||o===!1||(a.startsWith("on")?r.addEventListener(a.slice(2),o):a==="text"?r.textContent=ht(o):r.setAttribute(a,o===!0?"":E_.has(a)?ht(o):o));for(let a of t.flat(3))a==null||a===!1||r.appendChild(typeof a=="object"?a:document.createTextNode(ht(String(a))));return r}function yt(i,...e){return i.replaceChildren(...e.flat(3).filter(t=>t!=null&&t!==!1).map(t=>typeof t=="string"?ht(t):t)),i}function Kt(i,e,t,n,s){return C("button.kn"+(i?"."+i.split(" ").join("."):""),{type:"button","aria-label":e,title:e,onclick:s},t?Ve(t):null,n?C("span.kn-text",{text:n}):null)}var Go={krankheit:{was:"Was ist das?",wie:"Wie entsteht es?",warum:"Warum schadet es?",erkennen:"Woran erkenne ich es?",betreuung:"F\xFCr die Betreuung"},bereich:{was:"Wo und was?",wie:"Wie arbeitet er?",warum:"Wenn er ausf\xE4llt",erkennen:"Woran erkenne ich es?",betreuung:"F\xFCr die Betreuung"},forschung:{was:"Was man fr\xFCher versucht hat",wie:"Was es heute gibt",warum:"Woran geforscht wird: Tau und Coburg",erkennen:"Was noch offen ist",betreuung:"F\xFCr die Betreuung"}},k_={was:"info",wie:"lupe",warum:"blitz",erkennen:"auge",betreuung:"hand"};function uf(i,e){return ht(e==="zahlen"?"In Zahlen":(Go[i]||Go.krankheit)[e])}function kh(i,e,t={}){let n=Go[e]||Go.krankheit;return["was","wie","warum","erkennen","betreuung"].filter(s=>i[s]).map(s=>C("section.abs"+(s==="betreuung"?".abs-betreuung":""),{"data-feld":s,"data-eintrag":t.eintrag},C("h3",{},Ve(k_[s]),C("span",{text:n[s]}),t.knopf?t.knopf(s):null),Array.isArray(i[s])?C("ul",{},i[s].map(r=>C("li",{text:r}))):C("p",{text:i[s]})))}function Rh(i){return!i||!i.length?null:C("section.abs.abs-quellen",{},C("h3",{},Ve("buch"),"Quellen"),C("ul",{},i.map(e=>C("li",{},e.u?C("a",{href:e.u,target:"_blank",rel:"noopener noreferrer",text:e.t}):C("span",{text:e.t}),e.von?C("span.quelle-von",{text:" \xB7 "+e.von}):null))))}function df(i){let[e,...t]=i,n=C("table.vgl-tabelle",{},C("thead",{},C("tr",{},e.map(r=>C("th",{text:r})))),C("tbody",{},t.map(r=>C("tr",{},r.map((a,o)=>C(o?"td":"th",{text:a})))))),s=C("div.vgl-karten",{},e.slice(1).map((r,a)=>C("div.vgl-karte",{},C("h4",{text:r}),C("dl",{},t.map(o=>[C("dt",{text:o[0]}),C("dd",{text:o[a+1]})])))));return C("div.vgl",{},n,s)}function ff(i){let e=window.parent!==window,t=!1,n=()=>{e&&window.parent.postMessage({typ:"vl-deck",bereit:!0,folie:1,gesamt:1,fertig:t},"*")},s=r=>typeof r=="string"&&/^(#[0-9a-fA-F]{6}|rgba?\([\d.,\s%]+\))$/.test(r.trim())?r.trim():null;return window.addEventListener("message",r=>{let a=r.data;if(!a||a.typ!=="vl-host")return;let o=a.theme,l=document.documentElement.style;o&&typeof o=="object"&&([["akzent","--vl-akzent"],["grund","--vl-grund"],["flaeche","--vl-flaeche"],["tinte","--vl-tinte"]].forEach(([h,c])=>{let d=s(o[h]);d?l.setProperty(c,d):l.removeProperty(c)}),typeof o.dunkel=="boolean"&&i(o.dunkel?"nacht":"tag")),n()}),n(),{imRahmen:e,fertigMelden(){t||(t=!0,n())}}}function Rr(i,e){let t=()=>{s.remove(),document.removeEventListener("keydown",n)},n=r=>{r.key==="Escape"&&t()},s=C("div.fenster-grund",{onclick:r=>{r.target===s&&t()}},C("div.fenster",{role:"dialog","aria-modal":"true","aria-label":i},C("header",{},C("h2",{text:i}),Kt("rund","Schlie\xDFen","zu",null,t)),C("div.fenster-inhalt",{},e)));return document.body.appendChild(s),document.addEventListener("keydown",n),s.querySelector("button").focus(),t}var R_="http://www.w3.org/2000/svg",Rs=(i,e)=>{let t=document.createElementNS(R_,i);for(let n in e)t.setAttribute(n,e[n]);return t};function Ho(i,e){if(!i||!i.length)return 0;if(e<=i[0][0])return i[0][1];for(let t=1;t<i.length;t++)if(e<=i[t][0]){let[n,s]=i[t-1],[r,a]=i[t];return r===n?a:s+(a-s)*(e-n)/(r-n)}return i[i.length-1][1]}var Vo=class{constructor(e){this.beiZeit=e,this.m=0,this.spielt=!1,this.tempo=1,this.wurzel=C("section.zeit",{"aria-label":"Zeitraffer"}),this.kStart=Kt("rund kn-haupt","Zeitraffer abspielen","play",null,()=>this.umschalten()),this.kAnfang=Kt("rund","Zum Anfang","anfang",null,()=>{this.stopp(),this.setze(this.achse.von,!0)}),this.kTempo=C("button.kn.kn-tempo",{type:"button","aria-label":"Tempo",title:"Tempo",onclick:()=>this.tempoWeiter()},"1\xD7"),this.eGross=C("b.zeit-gross"),this.eKlein=C("span.zeit-klein"),this.ePhase=C("div.zeit-phase",{"aria-live":"polite"}),this.eBahn=C("div.zeit-bahn"),this.regler=C("input.zeit-regler",{type:"range",min:0,max:1e3,step:1,value:0,"aria-label":"Zeitpunkt im Verlauf",oninput:()=>{this.stopp(),this.setze(this.zuMonat(this.regler.value/1e3),!0)}}),this.eMarken=C("div.zeit-marken"),this.wurzel.append(C("div.zeit-kopf",{},this.kStart,this.kAnfang,C("div.zeit-stand",{},this.eGross,this.eKlein),this.kTempo),this.ePhase,C("div.zeit-spur",{},this.eBahn,this.regler),this.eMarken),this._tick=this._tick.bind(this)}lade(e){this.stopp(),this.v=e,this.achse=e.achse,this.still=e.achse.von<0?e.achse.stillAnteil??.24:0,this._zeichne(),this._gezeigt={},this.setze(e.achse.start??e.achse.von,!0)}zuMonat(e){let{von:t,bis:n}=this.achse;return this.still?e<this.still?t+e/this.still*(0-t):(e-this.still)/(1-this.still)*n:t+e*(n-t)}zuLage(e){let{von:t,bis:n}=this.achse;return this.still?e<0?(e-t)/(0-t)*this.still:this.still+e/n*(1-this.still):(e-t)/(n-t)}_zeichne(){let{von:e,bis:t}=this.achse,n=this.v;yt(this.eBahn);let s=1e3,r=100,a=Rs("svg",{viewBox:`0 0 ${s} ${r}`,preserveAspectRatio:"none",class:"zeit-bild","aria-hidden":"true"});for(let c of n.phasen){let d=this.zuLage(Math.max(e,c.von))*s,u=this.zuLage(Math.min(t,c.bis))*s;a.appendChild(Rs("rect",{x:d,y:0,width:Math.max(0,u-d),height:r,class:"zeit-fl ton-"+(c.ton||1)}))}if(n.kurve){let d=`M0 ${r}`;for(let u=0;u<=160;u++){let f=u/160;d+=` L${(f*s).toFixed(1)} ${(r-Ho(n.kurve,this.zuMonat(f))*(r-8)-4).toFixed(1)}`}a.appendChild(Rs("path",{d:d+` L${s} ${r} Z`,class:"zeit-kurve-fl"})),a.appendChild(Rs("path",{d:d.replace(`M0 ${r} L`,"M"),class:"zeit-kurve","vector-effect":"non-scaling-stroke"}))}for(let c of n.ereignisse||[]){let d=this.zuLage(c.monat)*s;a.appendChild(Rs("line",{x1:d,x2:d,y1:0,y2:r,class:"zeit-ereignis","vector-effect":"non-scaling-stroke"}))}this.zeiger=Rs("line",{x1:0,x2:0,y1:0,y2:r,class:"zeit-zeiger","vector-effect":"non-scaling-stroke"}),a.appendChild(this.zeiger),this.eBahn.appendChild(a),yt(this.eMarken);let o=(c,d,u)=>this.eMarken.appendChild(C("span.zeit-marke"+(u||""),{style:`left:${(this.zuLage(c)*100).toFixed(2)}%`,text:d}));e<0?(this.still>=.2&&o(e,-e>=24?`${Math.round(-e/12)} J. vorher`:`${-e} Mon. vorher`,".links"),o(0,"Beginn",this.still>=.2?".null":".null.links")):o(0,"Beginn",".links.null");let l=Math.floor(t/12),h=l>6?2:1;for(let c=h;c<=l;c+=h)o(c*12,c===l?`Jahr ${c}`:String(c),c===l?".rechts":"");l<1&&o(t,`Monat ${t}`,".rechts")}setze(e,t){let{von:n,bis:s}=this.achse;this.m=Math.max(n,Math.min(s,e));let r=this.zuLage(this.m),a=this._gezeigt,o=Math.round(r*1e3);a.lage!==o&&(a.lage=o,this.regler.value=o,this.zeiger.setAttribute("x1",o),this.zeiger.setAttribute("x2",o));let l=Math.round(this.m),h=this.v.achse.bezug||"dem Beginn";if(a.mm!==l)if(l<0){let u=-l/12;this.eGross.textContent=ht(u>=2?`${Math.round(u)} Jahre vorher`:-l===1?"1 Monat vorher":`${-l} Monate vorher`),this.eKlein.textContent=ht("vor "+h)}else{let u=Math.max(1,Math.min(Math.ceil((l+1)/12),Math.ceil(s/12)));this.eGross.textContent=ht(`Monat ${l}`),this.eKlein.textContent=ht(`Jahr ${u} nach ${h}`)}a.mm=l;let c=this.phase(),d=null;for(let u of this.v.ereignisse||[])u.monat<=this.m&&this.m-u.monat<(u.dauer||4)&&(d=u);(a.phase!==c||a.ereignis!==d)&&(a.phase=c,a.ereignis=d,yt(this.ePhase,d?C("em.zeit-jetzt",{},Ve("blitz"),d.name):null,C("b",{text:c?c.name:""}),c&&c.kurz?C("span",{text:c.kurz}):null),this.ePhase.className="zeit-phase ton-"+(c&&c.ton||1)),this.beiZeit(this.m,c,t)}phase(){return this.v.phasen.find(e=>this.m>=e.von&&this.m<e.bis)||this.v.phasen[this.v.phasen.length-1]}umschalten(){this.spielt?this.stopp():this.start()}start(){this.m>=this.achse.bis-.01&&this.setze(this.achse.von,!1),this.spielt=!0,yt(this.kStart,Ve("pause")),this.kStart.setAttribute("aria-label",ht("Zeitraffer anhalten")),this._zeit=performance.now(),this._raf=requestAnimationFrame(this._tick),this.beiStart&&this.beiStart()}stopp(){this.spielt&&(this.spielt=!1,cancelAnimationFrame(this._raf),yt(this.kStart,Ve("play")),this.kStart.setAttribute("aria-label",ht("Zeitraffer abspielen")),this.beiStopp&&this.beiStopp())}tempoWeiter(){this.tempo=this.tempo===1?2:this.tempo===2?.5:1,this.kTempo.textContent=(this.tempo===.5?"\xBD":this.tempo)+"\xD7"}_tick(e){if(!this.spielt)return;let t=Math.min(.1,(e-this._zeit)/1e3);this._zeit=e;let n=Math.min(1,this.zuLage(this.m)+t/(this.v.achse.sekunden||36)*this.tempo);if(this.setze(this.zuMonat(n),!1),n>=1){this.stopp(),this.beiEnde&&this.beiEnde();return}this._raf=requestAnimationFrame(this._tick)}};var pf={stimme:"Stephan (ElevenLabs)",modell:"eleven_multilingual_v2",stuecke:{"g:vergleich_formen:was":{id:"0783cca759926e",s:24.7},"g:vergleich_formen:wie":{id:"45ca9cdbc0e0f9",s:33.8},"g:vergleich_formen:warum":{id:"f7c1826507fe0d",s:50.8},"g:vergleich_formen:erkennen":{id:"e3f68610899575",s:24.5},"g:vergleich_formen:betreuung":{id:"44b5fd41ef4874",s:22.4},"g:vergleich_formen:zahlen":{id:"e17f4f75708763",s:24.9},"g:mischform:was":{id:"566bfa22b8782a",s:28.3},"g:mischform:wie":{id:"6c9a91ab664ec9",s:28.3},"g:mischform:warum":{id:"aefd9da558ab17",s:52.9},"g:mischform:erkennen":{id:"972bfe63981117",s:19.6},"g:mischform:betreuung":{id:"e01a54cd684cbc",s:21.9},"g:mischform:zahlen":{id:"0791396e6ddb6e",s:25.4},"g:gruppe_neuro:was":{id:"b664e7748f9910",s:34.9},"g:gruppe_neuro:wie":{id:"99699421c0352b",s:50.6},"g:gruppe_neuro:warum":{id:"ecd12c44feab21",s:41.9},"g:gruppe_neuro:erkennen":{id:"06ff7e37b4ed80",s:20.3},"g:gruppe_neuro:betreuung":{id:"ec758dd7a68b94",s:17.6},"g:gruppe_neuro:zahlen":{id:"1f14d32889fe45",s:12.4},"g:alzheimer:was":{id:"9ca226b212d371",s:21.1},"g:alzheimer:wie":{id:"60e4ee9e43fb08",s:53.4},"g:alzheimer:warum":{id:"cb27583aa9735c",s:25.1},"g:alzheimer:erkennen":{id:"6b8101e703e93e",s:23.7},"g:alzheimer:betreuung":{id:"74b8d70bdc8584",s:19.6},"g:alzheimer:zahlen":{id:"6f9c153b969425",s:24.2},"g:ftd_verhalten:was":{id:"2794b40971d0aa",s:36},"g:ftd_verhalten:wie":{id:"bd87b9cfb71778",s:38.1},"g:ftd_verhalten:warum":{id:"775263cc7b1b9b",s:43.8},"g:ftd_verhalten:erkennen":{id:"bd2665b74fd54c",s:25.6},"g:ftd_verhalten:betreuung":{id:"c4072b745bcdfa",s:39.4},"g:ftd_verhalten:zahlen":{id:"61ca55f01dc6c9",s:16.8},"g:ftd_sprache:was":{id:"8d8e7d272951c0",s:27},"g:ftd_sprache:wie":{id:"b001d448eaac65",s:27.6},"g:ftd_sprache:warum":{id:"f4dc807826a4bf",s:24.7},"g:ftd_sprache:erkennen":{id:"48375b176a2499",s:19.9},"g:ftd_sprache:betreuung":{id:"23e41f0731197f",s:17.6},"g:ftd_sprache:zahlen":{id:"438630a1fde3fa",s:11.8},"g:lewy:was":{id:"0fc19e83253e6b",s:22},"g:lewy:wie":{id:"9dcbe0f2659669",s:22.7},"g:lewy:warum":{id:"dd38115d563547",s:25.6},"g:lewy:erkennen":{id:"0ad37f8cec1635",s:20.1},"g:lewy:betreuung":{id:"2be5f16d2d029a",s:17.7},"g:lewy:zahlen":{id:"32ea1609687ddb",s:16},"g:stadium_leicht:was":{id:"1ef926c64f3d1b",s:23.3},"g:stadium_leicht:wie":{id:"34a18a588cc50a",s:37.5},"g:stadium_leicht:warum":{id:"24a5532ebd4443",s:28.3},"g:stadium_leicht:erkennen":{id:"2175f28be90adb",s:16},"g:stadium_leicht:betreuung":{id:"353c05d63b5624",s:20.2},"g:stadium_leicht:zahlen":{id:"0cfab2751562d3",s:5.6},"g:stadium_mittel:was":{id:"12dbd229f76877",s:29.1},"g:stadium_mittel:wie":{id:"ece02fd13d135e",s:27.7},"g:stadium_mittel:warum":{id:"6ce4ede22c1d32",s:22},"g:stadium_mittel:erkennen":{id:"b28afcafaa58fd",s:15.8},"g:stadium_mittel:betreuung":{id:"483d603a9f8848",s:18.4},"g:stadium_mittel:zahlen":{id:"0cfab2751562d3",s:5.6},"g:stadium_schwer:was":{id:"ce9f6db25172e4",s:23.3},"g:stadium_schwer:wie":{id:"03f49f7888dcf4",s:35.3},"g:stadium_schwer:warum":{id:"1a95134071b1a1",s:18.7},"g:stadium_schwer:erkennen":{id:"f479f78f026793",s:14.7},"g:stadium_schwer:betreuung":{id:"7606aae7dda079",s:19.4},"g:stadium_schwer:zahlen":{id:"2416cc2a49d603",s:10.7},"g:gruppe_vask:was":{id:"aac8bf62f729ab",s:28.2},"g:gruppe_vask:wie":{id:"9959d43f24000b",s:36},"g:gruppe_vask:warum":{id:"ad3f97b2e0c879",s:22.6},"g:gruppe_vask:erkennen":{id:"d9de7faf71d533",s:18.9},"g:gruppe_vask:betreuung":{id:"400d873ab27585",s:20.4},"g:gruppe_vask:zahlen":{id:"63036db61e1c17",s:9},"g:schlaganfall:was":{id:"32edc87e634d1b",s:22.2},"g:schlaganfall:wie":{id:"d849fe9738f20a",s:20.2},"g:schlaganfall:warum":{id:"a5ff0a561a888d",s:21.1},"g:schlaganfall:erkennen":{id:"b7eccbce479abd",s:15.6},"g:schlaganfall:betreuung":{id:"910ef338c632b3",s:19.3},"g:schlaganfall:zahlen":{id:"c8e1de359d18b8",s:10.7},"g:multiinfarkt:was":{id:"b59f342d387958",s:21.1},"g:multiinfarkt:wie":{id:"625a9c09f6bbbb",s:24.1},"g:multiinfarkt:warum":{id:"d2e5e0019e0ec1",s:15},"g:multiinfarkt:erkennen":{id:"3f0d1a9ebc1f72",s:17.6},"g:multiinfarkt:betreuung":{id:"2833526612f48e",s:19.1},"g:multiinfarkt:zahlen":{id:"c8e1de359d18b8",s:10.7},"g:binswanger:was":{id:"b39b606ab0eaf3",s:21.9},"g:binswanger:wie":{id:"06daa3a30a146d",s:23},"g:binswanger:warum":{id:"264101308bb3ba",s:20.9},"g:binswanger:erkennen":{id:"ee940d176ef9bd",s:12.7},"g:binswanger:betreuung":{id:"89c4f8d7400210",s:20.7},"g:binswanger:zahlen":{id:"c8e1de359d18b8",s:10.7},"g:gruppe_sek:was":{id:"d2f2db6f2110ec",s:31.4},"g:gruppe_sek:wie":{id:"e5093a11f9093b",s:21.8},"g:gruppe_sek:warum":{id:"6bde039fefb8c5",s:20.1},"g:gruppe_sek:erkennen":{id:"692eef0cc19ae2",s:19},"g:gruppe_sek:betreuung":{id:"b8ed349816900b",s:16.5},"g:gruppe_sek:zahlen":{id:"398fca7e551713",s:10.7},"g:korsakow:was":{id:"7fff7c89bd8e63",s:26.6},"g:korsakow:wie":{id:"99a72feef6d1f5",s:34.1},"g:korsakow:warum":{id:"8c63f31cd3597d",s:31.5},"g:korsakow:erkennen":{id:"52f55da8ad94df",s:15.8},"g:korsakow:betreuung":{id:"0f17054f3c53e2",s:23.4},"g:korsakow:zahlen":{id:"dcde82432fccde",s:13.8},"g:forschung:was":{id:"88c82a87c0e361",s:37.8},"g:forschung:wie":{id:"819aeb6b5f30ff",s:38.5},"g:forschung:warum":{id:"7203ef06f15222",s:62.8},"g:forschung:erkennen":{id:"3a1c7ea764cdf4",s:59.7},"g:forschung:betreuung":{id:"d722fa26e9a1f4",s:29.8},"ge:vergleich_formen:was":{id:"22a01c652e564a",s:21.5},"ge:vergleich_formen:wie":{id:"f187ca0964f8b3",s:33.7},"ge:vergleich_formen:warum":{id:"43ed9acd08e843",s:52.8},"ge:vergleich_formen:erkennen":{id:"e9d9aa3c438b33",s:27.1},"ge:vergleich_formen:betreuung":{id:"0fb08359b2c73b",s:22.4},"ge:vergleich_formen:zahlen":{id:"fa071ca1b76d99",s:25.4},"ge:mischform:was":{id:"5092fb07ab8589",s:27.4},"ge:mischform:wie":{id:"b1c2d0c74f15c1",s:30.2},"ge:mischform:warum":{id:"255a23cdf0243d",s:55.4},"ge:mischform:erkennen":{id:"0a7deef1df7c6b",s:20.1},"ge:mischform:betreuung":{id:"53029f354ecfe3",s:21.4},"ge:mischform:zahlen":{id:"7e3c8e28ca5ecf",s:25.1},"ge:gruppe_neuro:was":{id:"5ed7f56d7d68c0",s:33.8},"ge:gruppe_neuro:wie":{id:"131b73732da8d7",s:45.7},"ge:gruppe_neuro:warum":{id:"16554bd4ffafa7",s:38.8},"ge:gruppe_neuro:erkennen":{id:"61c81db24ed516",s:20.2},"ge:gruppe_neuro:betreuung":{id:"fcedc2e2657d26",s:18.6},"ge:gruppe_neuro:zahlen":{id:"17b12e32e377fb",s:11.9},"ge:alzheimer:was":{id:"77f1c3e3d8fded",s:21.3},"ge:alzheimer:wie":{id:"3097103259e6af",s:54.1},"ge:alzheimer:warum":{id:"910b7c92244652",s:25.1},"ge:alzheimer:erkennen":{id:"f938ac46745528",s:22.9},"ge:alzheimer:betreuung":{id:"5675e0f034b69a",s:19.6},"ge:alzheimer:zahlen":{id:"94a002c1081c99",s:26.5},"ge:ftd_verhalten:was":{id:"87f8762ca726a0",s:31.9},"ge:ftd_verhalten:wie":{id:"2e821054a6076b",s:32.7},"ge:ftd_verhalten:warum":{id:"5e16686064ff89",s:45.4},"ge:ftd_verhalten:erkennen":{id:"dad5b5fb634629",s:26.9},"ge:ftd_verhalten:betreuung":{id:"d728eb8e8bf0dc",s:40.5},"ge:ftd_verhalten:zahlen":{id:"16d9df9b177f56",s:18.1},"ge:ftd_sprache:was":{id:"6c14ceb781ccb4",s:27.4},"ge:ftd_sprache:wie":{id:"7c03f8e729fd6f",s:28.8},"ge:ftd_sprache:warum":{id:"20845ab7ded64a",s:22.9},"ge:ftd_sprache:erkennen":{id:"84cb612e340773",s:18.4},"ge:ftd_sprache:betreuung":{id:"89da9a7eaac2ce",s:17.2},"ge:ftd_sprache:zahlen":{id:"7a1fed84fd63d1",s:11.1},"ge:lewy:was":{id:"464daf66d0817f",s:22.2},"ge:lewy:wie":{id:"cb5c1ce50d4f8a",s:22.2},"ge:lewy:warum":{id:"4956a556e975d9",s:25.4},"ge:lewy:erkennen":{id:"ce957082f7a976",s:19.4},"ge:lewy:betreuung":{id:"bce7b96e51bf73",s:19.4},"ge:lewy:zahlen":{id:"5c5ddea6edb9d3",s:15.3},"ge:stadium_leicht:was":{id:"820befe350fde1",s:24.6},"ge:stadium_leicht:wie":{id:"ec0cf4c79446c0",s:39.8},"ge:stadium_leicht:warum":{id:"5d721cec90b7b5",s:28.8},"ge:stadium_leicht:erkennen":{id:"a260f96b364984",s:16.9},"ge:stadium_leicht:betreuung":{id:"ef345a2369abd1",s:21.8},"ge:stadium_leicht:zahlen":{id:"5553d8faed69c9",s:5.1},"ge:stadium_mittel:was":{id:"a1485ba9770522",s:26.4},"ge:stadium_mittel:wie":{id:"06bf7a3deaaa15",s:28.1},"ge:stadium_mittel:warum":{id:"09f6e916a920ed",s:21.6},"ge:stadium_mittel:erkennen":{id:"df05af35b2e027",s:17.5},"ge:stadium_mittel:betreuung":{id:"a96aa4c05f5055",s:20.1},"ge:stadium_mittel:zahlen":{id:"5553d8faed69c9",s:5.1},"ge:stadium_schwer:was":{id:"54e632fdb92054",s:23.8},"ge:stadium_schwer:wie":{id:"dec920e806942c",s:32},"ge:stadium_schwer:warum":{id:"60b49d60f1b237",s:18.6},"ge:stadium_schwer:erkennen":{id:"0dca5e982008b9",s:14.7},"ge:stadium_schwer:betreuung":{id:"adf82fcc378fab",s:22.9},"ge:stadium_schwer:zahlen":{id:"d30f6bb4422115",s:9.6},"ge:gruppe_vask:was":{id:"a9f3111f84c6a7",s:30.6},"ge:gruppe_vask:wie":{id:"40329bb8009254",s:36.1},"ge:gruppe_vask:warum":{id:"0bf8a2ea3c986a",s:21.4},"ge:gruppe_vask:erkennen":{id:"25952a374e79ee",s:16.2},"ge:gruppe_vask:betreuung":{id:"d5f89321b0546b",s:27.3},"ge:gruppe_vask:zahlen":{id:"c2ae1215b13a36",s:9.2},"ge:schlaganfall:was":{id:"5dffff604afb29",s:21.3},"ge:schlaganfall:wie":{id:"0e61a42c2e7059",s:19.5},"ge:schlaganfall:warum":{id:"8379d075df9b98",s:21.9},"ge:schlaganfall:erkennen":{id:"a4b9f66cf70cc7",s:15.9},"ge:schlaganfall:betreuung":{id:"09f81693979273",s:23.6},"ge:schlaganfall:zahlen":{id:"bae4b335639e57",s:9.9},"ge:multiinfarkt:was":{id:"5243137bb1f782",s:18.9},"ge:multiinfarkt:wie":{id:"0795cc883d6857",s:21.1},"ge:multiinfarkt:warum":{id:"0a8d10f6788acd",s:16.2},"ge:multiinfarkt:erkennen":{id:"b6cb74b479728e",s:18.7},"ge:multiinfarkt:betreuung":{id:"59084b6ed34b70",s:20.3},"ge:multiinfarkt:zahlen":{id:"bae4b335639e57",s:9.9},"ge:binswanger:was":{id:"a7deac196ee28d",s:21.1},"ge:binswanger:wie":{id:"0fb25dc762101b",s:22.9},"ge:binswanger:warum":{id:"61ee218e8b0abd",s:22.4},"ge:binswanger:erkennen":{id:"5d70e3ca44fcee",s:10.7},"ge:binswanger:betreuung":{id:"fddfaf1a5b4bf6",s:20.2},"ge:binswanger:zahlen":{id:"bae4b335639e57",s:9.9},"ge:gruppe_sek:was":{id:"e5bb00e17fd5fb",s:33},"ge:gruppe_sek:wie":{id:"3ff8fcab03af77",s:21.6},"ge:gruppe_sek:warum":{id:"6158a9553746c2",s:20.4},"ge:gruppe_sek:erkennen":{id:"11ac0256b6d64a",s:19.8},"ge:gruppe_sek:betreuung":{id:"65ff52d221a61e",s:17.9},"ge:gruppe_sek:zahlen":{id:"b2694c895d4ede",s:10.3},"ge:korsakow:was":{id:"cc2ad68297ed2d",s:24.8},"ge:korsakow:wie":{id:"eee1da06bdf3e6",s:33.1},"ge:korsakow:warum":{id:"f292050649339b",s:33.4},"ge:korsakow:erkennen":{id:"efd41061e6342e",s:15.7},"ge:korsakow:betreuung":{id:"9639451e7fe558",s:22},"ge:korsakow:zahlen":{id:"45d10cdb124a11",s:13.3},"ge:forschung:was":{id:"7589c26656d7ca",s:41.5},"ge:forschung:wie":{id:"37cb7f52b812e4",s:36},"ge:forschung:warum":{id:"137688c6a51264",s:59},"ge:forschung:erkennen":{id:"565f9e1351c42d",s:55.6},"ge:forschung:betreuung":{id:"b9a3ee75d5fd1b",s:29.2}}};var D_=i=>window.VL3D_TON&&window.VL3D_TON[i]?"data:audio/mp4;base64,"+window.VL3D_TON[i]:"ton/"+i+".mp4";function z_(i){let e=Math.round(i);return Math.floor(e/60)+":"+String(e%60).padStart(2,"0")+" "+ht("Min.")}var Wo=class{constructor(e,t){this.werk=e,this.beiWechsel=t||(()=>{}),this.reihe=[],this.i=-1,this.laeuft=!1,this.fehler=!1,this.audio=typeof Audio=="function"?new Audio:null,this.audio&&(this.audio.preload="auto",this.audio.addEventListener("ended",()=>{this.i>=0&&this._starte(this.i+1)}),this.audio.addEventListener("error",()=>{this.i>=0&&this._scheitert()}))}get kann(){return!!this.audio}stueck(e,t){return pf.stuecke[this.werk+":"+e+":"+t]||null}gibt(e,t){return!!this.stueck(e,t)}sekunden(e){return e.reduce((t,n)=>t+((this.stueck(n.eintrag,n.feld)||{}).s||0),0)}get jetzt(){return this.i>=0?this.reihe[this.i]:null}spiele(e,t){this.reihe=e.filter(n=>this.gibt(n.eintrag,n.feld)),this.fehler=!1,this._starte(Math.max(0,t||0))}_starte(e){if(!this.audio||e>=this.reihe.length)return this.stopp(!0);this.i=e,this.laeuft=!0;let t=this.reihe[e];this.audio.src=D_(this.stueck(t.eintrag,t.feld).id);let n=this.audio.play();n&&n.catch&&n.catch(s=>{s&&s.name!=="AbortError"&&this.reihe[this.i]===t&&this._scheitert()}),this.beiWechsel("stueck")}umschalten(){if(this.jetzt){if(this.laeuft)this.audio.pause();else{let e=this.audio.play();e&&e.catch&&e.catch(()=>{})}this.laeuft=!this.laeuft,this.beiWechsel("pause")}}stopp(e){let t=this.i>=0;this.i=-1,this.reihe=[],this.laeuft=!1,this.audio&&this.audio.pause(),t&&this.beiWechsel(e?"ende":"stopp")}_scheitert(){this.i=-1,this.reihe=[],this.laeuft=!1,this.fehler=!0,this.beiWechsel("fehler")}};function Ch(i,e,t,n){let s=e.filter(a=>i.gibt(a.eintrag,a.feld));if(!i.kann||!s.length)return null;let r=C("div.ton",{role:"group","aria-label":"Vorlesen"});return r.mal=()=>{let a=i.jetzt,o=a?s.findIndex(l=>l.eintrag===a.eintrag&&l.feld===a.feld):-1;if(r.classList.toggle("ton-an",o>=0),o<0){yt(r,C("button.kn.kn-ton",{type:"button",onclick:t},Ve("laut"),C("span",{text:n||"Vorlesen"})),i.fehler?C("span.ton-text.ton-fehler",{text:"Der Ton l\xE4sst sich gerade nicht abspielen."}):C("span.ton-text",{text:z_(i.sekunden(s))+" \xB7 "+ht("KI-Stimme von Stephan")}));return}yt(r,C("button.kn.kn-ton",{type:"button",onclick:()=>i.umschalten()},Ve(i.laeuft?"pause":"play"),C("span",{text:i.laeuft?"Pause":"Weiter"})),Kt("rund","Vorlesen beenden","stopp",null,()=>i.stopp()),C("span.ton-text",{"aria-live":"polite",text:ht("Teil")+" "+(o+1)+" "+ht("von")+" "+s.length+(s[o].titel?": "+s[o].titel:"")}))},r.mal(),r}function mf(){let i=window.VL3D_MARKE;if(!i||!Array.isArray(i.logos)||!i.logos.length)return{ecke:null,laden:null};let e=(s,r)=>i.logos.map(a=>{let o=C("img."+s,{src:a.bild,alt:a.name,style:"--mass:"+(a.mass||1)});return r&&a.link?C("a.marke-link",{href:a.link,target:"_blank",rel:"noopener noreferrer"},o):o}),t=(s,r)=>C("a",{href:s,target:"_blank",rel:"noopener noreferrer"},document.createTextNode(r));function n(){Rr("\xDCber dieses Werkzeug",[C("div.marke-reihe",{},e("marke-logo-gross",!0)),C("p",{},C("b",{},"Erstellt von"),document.createTextNode(" "+(i.urheber||""))),C("p",{text:"Dieses Werkzeug ist frei nutzbar. Alzheimer-Gesellschaften und andere gemeinn\xFCtzige Organisationen d\xFCrfen es kostenlos einsetzen und die Logos durch ihr eigenes ersetzen."}),C("p",{text:"Bitte nenne den Urheber, im Werkzeug oder in deinem Quellenverzeichnis: Stephan F\xF6rster, Aubisoka."}),i.kontakt?C("p",{},"Anpassungen gegen ein faires Honorar, zum Beispiel weitere Sprachen, eigene Inhalte oder dein Design:",document.createTextNode(" "),t("mailto:"+i.kontakt,i.kontakt)):null,C("h3",{text:"Lizenz"}),C("p.klein",{text:"Texte, Ton und 3D-Modell: Creative Commons Namensnennung, Weitergabe unter gleichen Bedingungen 4.0 (CC BY-SA 4.0). Programmcode: MIT-Lizenz. Die Logos geh\xF6ren Aubisoka und sind nicht Teil der freien Lizenz."}),i.quelle?C("p.klein",{},"Quelltext und Download:",document.createTextNode(" "),t(i.quelle,i.quelle.replace("https://",""))):null,C("p.klein",{text:"Die Stimme ist eine KI-Stimme, erzeugt aus der Stimme von Stephan F\xF6rster. Das Werkzeug ersetzt keine \xE4rztliche Beratung."})])}return{ecke:C("button.marke-ecke",{type:"button","aria-label":"\xDCber dieses Werkzeug",title:"\xDCber dieses Werkzeug",onclick:n},e("marke-logo",!1)),laden:C("div.marke-laden",{},e("marke-logo-gross",!1)),zeige:n}}var gf={regionen:[{id:"stirnlappen",name:"Stirnlappen",kurz:"Denken, Planen, Pers\xF6nlichkeit",bild:"hirn_stirnlappen",farbe:"#4f8bff",text:{was:"Der Stirnlappen (Frontallappen) liegt hinter der Stirn, vor der Zentralfurche. Hier sitzt das, was wir \u201EVernunft\u201C nennen: planen, abw\xE4gen, Impulse bremsen, Entscheidungen treffen, sich in andere hineinversetzen.",wie:"Ganz hinten im Stirnlappen liegt die Bewegungsrinde: Sie steuert alle Bewegungen der jeweils anderen K\xF6rperseite (MSD Manual). Links im hinteren, unteren Stirnlappen sitzt das Broca-Areal, das Zentrum f\xFCr das Sprechen; f\xE4llt es aus, wird die Sprache m\xFChsam und abgehackt (MSD Manual).",warum:"F\xE4llt der Stirnlappen aus, ver\xE4ndert sich der Mensch, nicht sein Ged\xE4chtnis: Enthemmung, Gleichg\xFCltigkeit, Taktlosigkeit, fehlende Einsicht. Das ist der Kern der Frontotemporalen Demenz und wird von Angeh\xF6rigen oft als \u201ECharakterfehler\u201C missverstanden.",erkennen:["Entscheidungen fallen schwer, Aufgaben werden nicht mehr zu Ende gebracht","Enthemmtes oder distanzloses Verhalten, das fr\xFCher nicht da war","Wenig Antrieb, wenig Mitgef\xFChl"],betreuung:["Struktur von au\xDFen geben: feste Abl\xE4ufe, eine Sache nach der anderen","Verhalten als Symptom sehen, nicht als Absicht; Angeh\xF6rige entlasten","Keine Diskussionen \xFCber Einsicht f\xFChren, die Person kann sie nicht liefern"]},quellen:[{t:"Brain Tour, Part 1: The Cortex",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 11: Frontotemporale Demenz",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"}]},{id:"scheitellappen",name:"Scheitellappen",kurz:"F\xFChlen, Raum, Rechnen",bild:"hirn_scheitellappen",farbe:"#3fcf8e",text:{was:"Der Scheitellappen (Parietallappen) liegt oben hinter dem Stirnlappen. Hier kommen die Meldungen der Haut an: Ber\xFChrung, Druck, W\xE4rme, Schmerz, Lage der Glieder. Und hier entsteht der Raumsinn: wo ist links, wo ist oben, wie weit ist die Tasse entfernt.",wie:"Die F\xFChlrinde ganz vorn im Scheitellappen nimmt die Meldungen des K\xF6rpers an und erkennt daran Form, Oberfl\xE4che und Gewicht eines Gegenstands (MSD Manual). Weiter hinten verrechnet der Lappen Sehen, F\xFChlen und Bewegung zu einem Bild des Raums; auch Rechnen, Schreiben und Lesen und die Unterscheidung von rechts und links brauchen ihn (MSD Manual, Alzheimer Forschung Initiative).",warum:"Bei der Alzheimer-Krankheit erreichen die Ablagerungen den Scheitellappen fr\xFCh nach dem Schl\xE4fenlappen. Folge: Orientierung geht verloren, Wege werden nicht mehr gefunden, das Ankleiden ger\xE4t durcheinander, Rechnen und Geldgesch\xE4fte fallen schwer (DAlzG).",erkennen:["Verlaufen in bekannter Umgebung, Schwierigkeiten mit Treppen und Abst\xE4nden","Kleidung falsch herum, Besteck wird nicht mehr richtig benutzt","Zahlen, Uhr und Geld machen M\xFChe"],betreuung:["Wege markieren, T\xFCren beschriften, Stolperfallen weg","Kleidung in Reihenfolge hinlegen, Handgriffe vormachen statt erkl\xE4ren","Zahlen abnehmen: Geld, Uhr, Dosierungen"]},quellen:[{t:"Brain Tour, Part 1: The Cortex",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."}]},{id:"schlaefenlappen",name:"Schl\xE4fenlappen",kurz:"H\xF6ren, Sprache verstehen, Ged\xE4chtnis",bild:"hirn_schlaefenlappen",farbe:"#ffd166",text:{was:"Der Schl\xE4fenlappen (Temporallappen) liegt seitlich, hinter den Schl\xE4fen, etwa auf H\xF6he der Ohren. Er verarbeitet Geh\xF6rtes, versteht Sprache (meist links) und erkennt Ger\xE4usche und Bilder. Sein mittlerer, innen liegender Teil ist der Ged\xE4chtnisbereich; dort liegt der Hippocampus (DAlzG, Alzheimer Forschung Initiative).",wie:"Der Schl\xE4fenlappen ist f\xFCr H\xF6ren, Sprachverst\xE4ndnis und Ged\xE4chtnis zust\xE4ndig (MSD Manual). Links liegt das Wernicke-Areal f\xFCr das Sprachverstehen; ist es gesch\xE4digt, wird Gesagtes nicht mehr verstanden (MSD Manual). Der Hippocampus im mittleren Schl\xE4fenlappen ist an der Speicherung von Erinnerungen und ihrem Abruf beteiligt (MSD Manual).",warum:"Hier beginnt die Alzheimer-Krankheit: Tau-Klumpen entstehen zuerst im mittleren Schl\xE4fenlappen, dem Ged\xE4chtnisbereich. Deshalb ist das Neue-Merken das erste, was verloren geht, lange bevor alte Erinnerungen verblassen.",erkennen:["Dieselbe Frage mehrmals in einer Stunde, Termine und Gespr\xE4che sind weg","W\xF6rter fehlen, Gesagtes wird nicht mehr richtig verstanden","Bekannte Gesichter werden nicht mehr zugeordnet"],betreuung:["Nicht abfragen (\u201EWei\xDFt du noch?\u201C), sondern erz\xE4hlen und ankn\xFCpfen","Kurze S\xE4tze, ein Gedanke pro Satz, Blickkontakt, Geduld beim Antworten","Alte Erinnerungen tragen lange: Fotos, Musik, Ger\xFCche von fr\xFCher"]},quellen:[{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Brain Tour, Part 2: Earliest Stages",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."}]},{id:"hinterhauptslappen",name:"Hinterhauptslappen",kurz:"Sehen",bild:"hirn_hinterhauptslappen",farbe:"#b07cff",text:{was:"Der Hinterhauptslappen (Okzipitallappen) liegt ganz hinten. Er ist die Sehrinde: alles, was die Augen aufnehmen, wird erst hier zu einem Bild. Die Augen sehen nicht, das Gehirn sieht.",wie:"Der Hinterhauptslappen verarbeitet und deutet, was die Augen liefern, und speichert Seh-Erinnerungen (MSD Manual). Was etwas ist und wo es ist, erkennen benachbarte Bereiche in Scheitel- und Schl\xE4fenlappen.",warum:"Bei der Lewy-K\xF6rperchen-Demenz ist die Sehverarbeitung fr\xFCh gest\xF6rt: Betroffene sehen Menschen oder Tiere, die nicht da sind, oft sehr lebendig und detailliert. Sind beide Seiten gesch\xE4digt, ist der Mensch blind, obwohl die Augen gesund sind (MSD Manual). Wird eine Seite des Raums \xFCbersehen (Neglect), liegt der Schaden meist im Scheitellappen (MSD Manual).",erkennen:["Sieht Personen oder Tiere im Zimmer, die nicht da sind (typisch Lewy)","\xDCbersieht Dinge auf einer Seite, l\xE4sst die halbe Mahlzeit stehen (Neglect, meist Scheitellappen)","Erkennt Gegenst\xE4nde nicht mehr, obwohl die Augen gesund sind"],betreuung:["Halluzinationen nicht ausreden, nicht best\xE4tigen; ruhig und einf\xFChlsam bleiben, irritierende Gegenst\xE4nde entfernen (DAlzG)","Bei Neglect: Wichtiges auf die beachtete Seite stellen, Teller drehen","Augenarzt und Neurologe unterscheiden lassen: Auge oder Gehirn"]},quellen:[{t:"Brain Tour, Part 1: The Cortex",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 14: Lewy-K\xF6rperchen-Demenz",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14_lewy-koerperchen-demenz_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"}]},{id:"hippocampus",name:"Hippocampus",kurz:"Neues merken",bild:"hirn_hippocampus",farbe:"#ff7a3c",text:{was:"Der Hippocampus (\u201ESeepferdchen\u201C) liegt tief innen im Schl\xE4fenlappen, einer je Seite. Er geh\xF6rt zum limbischen System und ist an der Speicherung von Erinnerungen und ihrem Abruf beteiligt (MSD Manual); f\xFCr die Bildung des Langzeitged\xE4chtnisses spielt er eine wichtige Rolle (Alzheimer Forschung Initiative).",wie:"Das limbische System, zu dem der Hippocampus geh\xF6rt, verbindet Ged\xE4chtnis, Lernen und Gef\xFChl (Alzheimer Forschung Initiative, MSD Manual). Deshalb bleibt oft die Stimmung eines Erlebnisses erhalten, wenn sein Inhalt schon weg ist. Alte Erinnerungen bleiben lange erhalten, w\xE4hrend Neues nicht mehr gespeichert wird (DAlzG).",warum:"Bei der Alzheimer-Krankheit ist als Erstes der mittlere Schl\xE4fenlappen betroffen (DAlzG), und der Hippocampus geh\xF6rt zu den ersten Bereichen, die die Krankheit bef\xE4llt (Alzheimer Forschung Initiative): Neues bleibt nicht mehr h\xE4ngen, Altes bleibt lange erhalten. Beim Korsakow-Syndrom (Vitamin-B1-Mangel) sterben Zellen in den Ged\xE4chtnisstrukturen des Zwischenhirns, Mammillark\xF6rper und Thalamus (MSD Manual), mit derselben Folge.",erkennen:["Das Fr\xFChst\xFCck ist vergessen, die Kindheit ist da","L\xFCcken werden mit erfundenen Geschichten gef\xFCllt (Konfabulieren, typisch Korsakow)","Wiederholte Fragen, verlegte Dinge, Beschuldigungen (\u201Egestohlen\u201C)"],betreuung:["Erinnerungshilfen au\xDFen: Tafel, Kalender, Fotos mit Namen, feste Pl\xE4tze","Auf der Gef\xFChlsebene bleibt vieles: Stimmung wird erinnert, wenn der Inhalt weg ist","Keine Vorw\xFCrfe bei Beschuldigungen; suchen helfen, Thema wechseln"]},quellen:[{t:"Brain Tour, Part 1: Memory",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."},{t:"Gehirn (Biologie des Nervensystems), Stand April 2025",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/biologie-des-nervensystems/gehirn",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"}]},{id:"kleinhirn",name:"Kleinhirn",kurz:"Gleichgewicht, Feinabstimmung",bild:"hirn_kleinhirn",farbe:"#2fd4d4",text:{was:"Das Kleinhirn (Cerebellum) sitzt hinten unten unter dem Gro\xDFhirn. Es koordiniert die Bewegungen des K\xF6rpers, arbeitet mit den Gleichgewichtsorganen zusammen und speichert die Erinnerung an einge\xFCbte Bewegungen (MSD Manual): gehen, greifen, Fahrrad fahren laufen \u201Evon selbst\u201C.",wie:"Das Gro\xDFhirn gibt den Befehl, das Kleinhirn stimmt ihn ab und h\xE4lt das Gleichgewicht (alz.org, MSD Manual). F\xE4llt es aus, werden Bewegungen ungeschickt und der Gang unsicher.",warum:"Beim Vitamin-B1-Mangel (Wernicke-Korsakow) geh\xF6ren die Mittellinienstrukturen des Kleinhirns zu den gesch\xE4digten Bereichen: Der Gang wird breitbeinig, langsam und kleinschrittig (MSD Manual).",erkennen:["Breitbeiniger, langsamer Gang mit kurzen Schritten, Stolpern (MSD Manual)","Bewegungen wirken ungeschickt, nicht mehr fein abgestimmt","Gleichgewichtsst\xF6rungen, St\xFCrze"],betreuung:["Sturzgefahr ernst nehmen: Gehhilfe, Haltegriffe, rutschfeste Schuhe","Beim Trinken und Essen Zeit lassen, Becher mit Griff","Pl\xF6tzliche neue Gangunsicherheit oder Verwirrtheit \xE4rztlich abkl\xE4ren, im Zweifel Notruf"]},quellen:[{t:"Brain Tour, Part 1: Three Parts",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Gehirn (Biologie des Nervensystems), Stand April 2025",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/biologie-des-nervensystems/gehirn",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"}]},{id:"hirnstamm",name:"Hirnstamm",kurz:"Atmen, Herzschlag, Wachheit",bild:"hirn_hirnstamm",farbe:"#ff5c7a",text:{was:"Der Hirnstamm verbindet das Gehirn mit dem R\xFCckenmark. Er steuert, was ohne Nachdenken laufen muss: Atmung, Herzschlag, Blutdruck, Schlucken, Wachheit und Schlaf.",wie:"Alle Nervenbahnen zwischen K\xF6rper und Gehirn laufen hier durch. Der Hirnstamm regelt Atmung, Blutdruck und Herzschlag, dazu Schlucken und Wachheit (MSD Manual). Dar\xFCber liegen Nervenzellverb\xE4nde unterhalb der Gro\xDFhirnrinde, die Bewegungsabl\xE4ufe steuern (DAlzG).",warum:"Bei der Lewy-K\xF6rperchen-Demenz und bei Parkinson gehen dort Nervenzellen zugrunde, die Bewegungsabl\xE4ufe steuern (DAlzG): Steifheit, kleine Schritte, Zittern. Dazu kommen schwankende Wachheit und lebhafte Tr\xE4ume mit Bewegung im Schlaf (DAlzG).",erkennen:["Tags\xFCber pl\xF6tzlich weggetreten, dann wieder klar (Schwankungen \xFCber Stunden)","Im Schlaf sprechen, schlagen, treten (Traumschlaf-Verhaltensst\xF6rung)","Schluckst\xF6rungen, Ohnmachten beim Aufstehen (Blutdruck)"],betreuung:["Schwankungen dokumentieren: wann klar, wann nicht; dem Arzt zeigen","Beim Schlucken aufrecht sitzen, Konsistenz anpassen, nicht dr\xE4ngen","Langsam aufstehen lassen, Sturzgefahr durch Blutdruckabfall"]},quellen:[{t:"Brain Tour, Part 1: Three Parts",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 14: Lewy-K\xF6rperchen-Demenz",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14_lewy-koerperchen-demenz_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Gehirn (Biologie des Nervensystems), Stand April 2025",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/biologie-des-nervensystems/gehirn",von:"MSD Manual, Ausgabe f\xFCr Patienten"}]}],formen:[{id:"vergleich_formen",name:"Unterschiede auf einen Blick",kurz:"woran man die Formen trennt, und warum das sp\xE4ter schwerer wird",gruppe:"Die Formen im \xDCberblick",anim:"",istGruppe:!0,unter:"alle Formen nebeneinander",zahlen:"In Deutschland lebten Ende 2023 rund 1,8 Millionen Menschen mit Demenz; 2023 sind etwa 445.000 Menschen ab 65 neu erkrankt (DAlzG, Infoblatt 1). Die Anteile unten sind KLINISCHE Sch\xE4tzungen. Z\xE4hlt man Gehirne nach dem Tod, sieht es anders aus: Dort \xFCberwiegen die Mischformen (siehe den Eintrag darunter).",regionen:["hippocampus","stirnlappen","infarktHerde"],mit:["marklager","rindeGesamt"],vergleichBreit:!0,vergleich:[["","Alzheimer","Vaskul\xE4r","Lewy-K\xF6rperchen","Frontotemporal","Korsakow"],["Was zuerst auff\xE4llt","Neues merken","pl\xF6tzlicher Ausfall, Verlangsamung","Schwankungen, Trugbilder","Verhalten oder Sprache","Neues merken, erfundene L\xFCcken"],["Beginn","schleichend","pl\xF6tzlich oder in Stufen","schleichend","schleichend","nach einer akuten Phase"],["Verlauf","stetig bergab","treppenf\xF6rmig, schwankt auch am Tag","schwankt \xFCber Stunden und Tage","stetig","bleibt meist bestehen"],["Typisches Alter","ab 65, steigt stark mit dem Alter","ab 65","meist nach 65","50 bis 60","Kursquellen nennen kein Alter"],["H\xE4ufigkeit","60 bis 65 von 100","20 bis 30 von 100","rund 5 von 100","3 bis 9 von 100","Teil der rund 10 sekund\xE4ren"],["Was lange bleibt","Altged\xE4chtnis, Musik, Gef\xFChl","Ged\xE4chtnis besser als bei Alzheimer","Ged\xE4chtnis anfangs nicht im Vordergrund","Ged\xE4chtnis und Orientierung","Altged\xE4chtnis, Gespr\xE4chsf\xE4higkeit"],["K\xF6rperliche Zeichen","erst sp\xE4t","L\xE4hmung, Gangst\xF6rung, Sprachst\xF6rung","Steifheit, kleine Schritte, St\xFCrze","erst sp\xE4t, dann Gang und Schlucken","Gangunsicherheit, Augenbewegungen"]],text:{was:"Demenz ist ein Oberbegriff, kein einzelnes Krankheitsbild. Die Formen unterscheiden sich am Anfang deutlich: daran, WELCHE F\xE4higkeit zuerst nachl\xE4sst, WIE der Verlauf aussieht, und in WELCHEM Alter es beginnt. Am Anfang ist die Unterscheidung am leichtesten, und genau dann ist sie auch am wichtigsten.",wie:"Der Grund f\xFCr die Unterschiede steht im Modell: Jede Form f\xE4ngt an einer anderen Stelle an. Alzheimer im mittleren Schl\xE4fenlappen mit dem Hippocampus, die Frontotemporale Demenz im Stirnhirn, die vaskul\xE4ren Formen dort, wo ein Gef\xE4\xDF zumacht, das Korsakow-Syndrom im Zwischenhirn (Mammillark\xF6rper, Thalamus). Solange nur diese eine Stelle betroffen ist, sieht man den Unterschied im Verhalten. Die drei Startpunkte leuchten hier gleichzeitig.",warum:"Je weiter die Krankheit fortschreitet, desto \xE4hnlicher werden sich die Formen. Der Grund ist einfach: Am Ende ist nicht mehr nur die Startregion betroffen, sondern fast die ganze Hirnrinde, und dann f\xE4llt bei allen dasselbe aus. Die Deutsche Alzheimer Gesellschaft schreibt zur Frontotemporalen Demenz ausdr\xFCcklich: \u201EIm sp\xE4teren Stadium ist eine Abgrenzung zur Alzheimer-Krankheit h\xE4ufig nicht mehr m\xF6glich.\u201C Im schweren Stadium sind Menschen mit Alzheimer-, Lewy-K\xF6rperchen- oder Frontotemporaler Demenz vollst\xE4ndig pflegebed\xFCrftig, sprechen nicht mehr und haben Schluckst\xF6rungen. F\xFCr die Betreuung hei\xDFt das: Die Diagnose hilft vor allem fr\xFCh; sp\xE4t z\xE4hlt der einzelne Mensch, nicht das Etikett.",erkennen:["Am Anfang trennen: Was lie\xDF ZUERST nach, und kam es pl\xF6tzlich oder schleichend?","In der Mitte trennen: Schwankt es \xFCber den Tag (vaskul\xE4r, Lewy) oder geht es gleichm\xE4\xDFig bergab (Alzheimer, frontotemporal)?","Sp\xE4t nicht mehr trennen wollen: Die Bilder gleichen sich an, und die Frage n\xFCtzt niemandem mehr"],betreuung:["Fr\xFCh auf die Unterschiede achten: Sie entscheiden \xFCber Medikamente, Risikobehandlung und Beratung","Nie vom Etikett auf den Menschen schlie\xDFen; zwei Menschen mit derselben Diagnose brauchen Verschiedenes","Wenn das Bild nicht zu einer Form passt, ist das kein Denkfehler, sondern oft eine Mischform"]},quellen:[{t:"Ratgeber Demenz, Kap. 1.2 Formen und H\xE4ufigkeit",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Demenz \u2013 das Wichtigste, Kap. 1 und 2",u:"",von:"Deutsche Alzheimer Gesellschaft, 11. Auflage 2024 (Kursmaterial Modul 9)"},{t:"Abbildung 3: Ursachen der Demenzen (nach Schneider et al., Neurology 69: 2197-2204, 2007)",u:"",von:"Deutsche Alzheimer Gesellschaft, \u201EDemenz \u2013 das Wichtigste\u201C, 11. Auflage 2024"},{t:"Infoblatt 11: Frontotemporale Demenz",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Infoblatt 1: Die H\xE4ufigkeit von Demenzerkrankungen",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt1_haeufigkeit_demenzerkrankungen_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Wernicke-Korsakoff-Syndrom",u:"https://www.msdmanuals.com/de-de/heim/st%C3%B6rungen-der-hirn-,-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/wernicke-korsakoff-syndrom",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"}]},{id:"mischform",name:"Mischformen",kurz:"mehrere Ursachen gleichzeitig, vor allem Alzheimer und Gef\xE4\xDFe",gruppe:"Die Formen im \xDCberblick",anim:"",bilder:"mischform",gefaesse:!0,unter:"Alzheimer und Gef\xE4\xDFsch\xE4den im selben Gehirn",zahlen:"Nach klinischer Sch\xE4tzung bei etwa 15 von 100 (BMG). Z\xE4hlt man aber Gehirne nach dem Tod, sind Mischformen die H\xC4UFIGSTE Gruppe \xFCberhaupt: 34 von 100 Alzheimer plus Gef\xE4\xDFkrankheit, 10 von 100 Alzheimer plus Lewy-K\xF6rperchen, zusammen 44 von 100 \u2014 gegen\xFCber nur 30 von 100 mit reinen Alzheimer-Ver\xE4nderungen (Schneider et al. 2007, Abbildung 3 im DAlzG-Heft).",regionen:["hippocampus","schlaefenlappen","infarktHerde"],mit:["marklager","rindeGesamt"],text:{was:"Eine Mischform hei\xDFt: Im selben Gehirn liegen zwei Ursachen nebeneinander. Am h\xE4ufigsten ist die Kombination aus Alzheimer-Krankheit und Gef\xE4\xDFsch\xE4den. Auch Alzheimer zusammen mit Lewy-K\xF6rperchen kommt vor. Im Modell sieht man beides gleichzeitig: die Eiwei\xDFablagerungen um Hippocampus und Schl\xE4fenlappen UND die abgestorbenen Herde der verschlossenen Gef\xE4\xDFe.",wie:"Beide Prozesse verst\xE4rken sich. Die Deutsche Alzheimer Gesellschaft beschreibt das so: Gef\xE4\xDFerkrankungen kommen oft zusammen mit der Alzheimer-Krankheit vor, besonders bei Menschen, die in h\xF6herem Alter erkranken. Sind sie zus\xE4tzlich vorhanden, treten die Alzheimer-Symptome FR\xDCHER auf und sind ST\xC4RKER ausgepr\xE4gt. Zwei halbe Sch\xE4den ergeben also nicht eine halbe Demenz, sondern eine schwerere.",warum:"Die Mischform ist nicht der Sonderfall, sondern im Gehirn der Normalfall: Unter dem Mikroskop findet man bei 44 von 100 Verstorbenen mit Demenz zwei Ursachen nebeneinander, bei nur 30 von 100 reine Alzheimer-Ver\xE4nderungen. Klinisch wird trotzdem meist EINE Diagnose vergeben. F\xFCr die Betreuung ist das die wichtigste Nachricht \xFCberhaupt: Der Gef\xE4\xDFanteil l\xE4sst sich \xFCber die Risikofaktoren beeinflussen; der Alzheimer-Anteil l\xE4sst sich nicht aufhalten, nur in seinen Symptomen behandeln. Blutdruck, Zucker, Blutfette, Vorhofflimmern, Rauchen und Bewegung wirken auf die eine H\xE4lfte der Krankheit, auch wenn die andere bleibt. Deshalb lohnt sich die Gef\xE4\xDFbehandlung selbst dann, wenn die Diagnose Alzheimer lautet.",erkennen:["Das Bild passt in kein Lehrbuch: Ged\xE4chtnisst\xF6rung wie bei Alzheimer, dazu Verlangsamung oder Gangst\xF6rung","Schleichender Verlauf mit pl\xF6tzlichen Verschlechterungen dazwischen","Gef\xE4\xDF-Risikofaktoren in der Vorgeschichte UND langsam beginnende Vergesslichkeit"],betreuung:["Gef\xE4\xDFbehandlung ernst nehmen, auch wenn Alzheimer diagnostiziert ist: Sie bremst den behandelbaren Teil","Jede pl\xF6tzliche Verschlechterung abkl\xE4ren lassen: Sie kann zum Gef\xE4\xDFanteil geh\xF6ren oder ein Delir sein","Nicht auf die eine richtige Diagnose warten: Betreut wird, was der Mensch heute braucht"]},quellen:[{t:"Abbildung 3: Ursachen der Demenzen (nach Schneider et al., Neurology 69: 2197-2204, 2007)",u:"",von:"Deutsche Alzheimer Gesellschaft, \u201EDemenz \u2013 das Wichtigste\u201C, 11. Auflage 2024"},{t:"Ratgeber Demenz, Kap. 1.2 Formen und H\xE4ufigkeit",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Demenz \u2013 das Wichtigste, Kap. 1 und 2",u:"",von:"Deutsche Alzheimer Gesellschaft, 11. Auflage 2024 (Kursmaterial Modul 9)"},{t:"Infoblatt 3: Die Diagnose (Mischformen)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt3_diagnose.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"}]},{id:"gruppe_neuro",name:"Neurodegenerative Demenzen",kurz:"die Gruppe: Nervenzellen sterben durch Eiwei\xDFablagerungen",gruppe:"Neurodegenerativ",anim:"alzheimer",bilder:"gruppe_neuro",istGruppe:!0,zahlen:"Rund 80 von 100 Demenzen gehen auf neurodegenerative Krankheiten zur\xFCck (DAlzG). Allein auf die Alzheimer-Krankheit entfallen etwa 60 bis 65 von 100 (BMG).",regionen:["rindeGesamt","hippocampus"],mit:["stirnlappen","hirnstamm"],text:{was:"Neurodegenerativ hei\xDFt: Nervenzellen gehen von innen heraus zugrunde, nicht durch eine Durchblutungsst\xF6rung. Ursache sind fehlgefaltete Eiwei\xDFe, die sich in und zwischen den Zellen ablagern: Amyloid und Tau bei Alzheimer, Tau oder TDP-43 bei der Frontotemporalen Demenz, alpha-Synuclein bei der Lewy-K\xF6rperchen-Demenz. Rund vier von f\xFCnf Demenzen geh\xF6ren in diese Gruppe, die meisten davon sind Alzheimer.",wie:"Ein erwachsenes Gehirn hat rund 100 Milliarden Nervenzellen, verkn\xFCpft an mehr als 100 Billionen Stellen, ein \u201ENervenzellwald\u201C; jede Erinnerung, jeder Gedanke ist ein Signal, das \xFCber diese Verbindungen l\xE4uft. Der Prozess beginnt Jahre bis Jahrzehnte vor den ersten Symptomen. Die Ablagerungen st\xF6ren zuerst genau diese Verbindungen, dann sterben die Zellen und der betroffene Bereich schrumpft. Welche Form es ist, entscheidet sich daran, WO es beginnt: im mittleren Schl\xE4fenlappen mit dem Hippocampus (Alzheimer), vorn im Stirnlappen oder in den Sprachzentren (FTD), verstreut in Rinde und Hirnstamm (Lewy).",warum:"Der Beginn ist schleichend, der Verlauf stetig fortschreitend, ohne die Stufen der vaskul\xE4ren Formen; Ausnahme ist die Lewy-K\xF6rperchen-Demenz, die stark \xFCber den Tag schwankt. Heilbar ist keine dieser Krankheiten. Seit April 2025 ist in der EU mit Lecanemab (Leqembi) ein erster Antik\xF6rper zugelassen, der bei leichter Alzheimer-Krankheit im Fr\xFChstadium den Abbau verlangsamen soll; er kommt nur f\xFCr einen Teil der Betroffenen infrage und kann Hirnschwellungen und Blutungen ausl\xF6sen (EMA). Nichtmedikament\xF6se Hilfen wirken in jedem Stadium.",erkennen:["Schleichend: die ersten Zeichen fallen oft erst im R\xFCckblick auf","Stetig schlechter, ohne pl\xF6tzliche Spr\xFCnge","Das Muster verr\xE4t die Form: Ged\xE4chtnis (Alzheimer), Verhalten oder Sprache (FTD), Schwankungen und Trugbilder (Lewy)"],betreuung:["Die Form kennen: sie bestimmt, was zuerst fehlt und was lange bleibt","Was bleibt, nutzen: Altged\xE4chtnis, Musik, Gewohnheiten, Gef\xFChle","Angeh\xF6rige fr\xFCh an Beratung und Entlastung heranf\xFChren, der Weg ist lang"]},quellen:[{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Brain Tour, Part 1: The Neuron Forest, Cell Signaling",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Leqembi (Lecanemab): EU-Zulassung vom 15.04.2025, Anwendungsgebiet und Risiken",u:"https://www.ema.europa.eu/en/medicines/human/EPAR/leqembi",von:"Europ\xE4ische Arzneimittel-Agentur (EMA)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka)",u:"",von:"Aubisoka"}]},{id:"alzheimer",name:"Alzheimer-Krankheit",kurz:"h\xE4ufigste Form, etwa zwei Drittel",gruppe:"Neurodegenerativ",anim:"alzheimer",zahlen:"Etwa 60 bis 65 von 100 Menschen mit Demenz (BMG), damit die h\xE4ufigste Form. Die erbliche Form macht davon nur 1 von 100 aus (DAlzG). Wichtig: REINE Alzheimer-Ver\xE4nderungen findet man nach dem Tod nur bei 30 von 100; bei weiteren 44 von 100 liegt Alzheimer zusammen mit Gef\xE4\xDF- oder Lewy-Sch\xE4den vor (Schneider et al. 2007).",regionen:["hippocampus","schlaefenlappen"],mit:["scheitellappen","rindeGesamt"],text:{was:"Die Alzheimer-Krankheit ist die h\xE4ufigste Ursache einer Demenz. Zwei Eiwei\xDFe lagern sich ab: Amyloid als Plaques zwischen den Nervenzellen und Tau als Fadenkn\xE4uel in den Zellen. Die Verbindungen rei\xDFen, die Zellen sterben, das Gehirn schrumpft.",wie:"Es beginnt im mittleren Schl\xE4fenlappen, dem Ged\xE4chtnisbereich mit dem Hippocampus, oft zwanzig Jahre und mehr vor der Diagnose. Unter dem Mikroskop: Bruchst\xFCcke des Amyloid-Eiwei\xDFes sind chemisch \u201Eklebrig\u201C und ballen sich zwischen den Zellen zu Plaques; schon kleine Gr\xFCppchen davon blockieren die Signal\xFCbertragung an den Synapsen und rufen das Immunsystem, das mit Entz\xFCndung antwortet. In der Zelle h\xE4lt das Tau-Eiwei\xDF normalerweise die parallelen Transportstr\xE4nge gerade; bei Alzheimer f\xE4llt es zu verdrillten Kn\xE4ueln zusammen, die Str\xE4nge zerfallen, N\xE4hrstoffe kommen nicht mehr an, die Zelle stirbt. Von dort breitet sich der Schaden in Schl\xE4fen- und Scheitellappen aus (Sprache, Orientierung), zuletzt \xFCber die ganze Rinde.",warum:"Was zuerst stirbt, geht zuerst verloren: Neues merken. Dann W\xF6rter, Wege, Zahlen, das Erkennen von Menschen. Am Ende sind Sprache, Gehen und Schlucken betroffen. Der Verlauf dauert im Schnitt etwa acht Jahre nach der Diagnose (DAlzG); Studien nennen mittlere Krankheitsdauern von gut drei bis knapp zw\xF6lf Jahren (DAlzG, Infoblatt 1).",erkennen:["Fr\xFCh: Neues bleibt nicht h\xE4ngen, dieselbe Frage mehrmals, Termine weg","Mittel: Wortfindung, Verlaufen, Ankleiden, Rechnen; Pers\xF6nlichkeit kann sich ver\xE4ndern","Sp\xE4t: kaum noch Sprache, Hilfe bei allem, Schluckst\xF6rungen"],betreuung:["Erinnern nicht abpr\xFCfen, sondern ankn\xFCpfen: Biografie, Musik, Fotos","Alltag vereinfachen, Reize dosieren, Abl\xE4ufe gleich halten","Angeh\xF6rige sind Mitbetroffene: Entlastung anbieten, Beratungsstellen nennen"]},quellen:[{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Abbildung 3: Ursachen der Demenzen (nach Schneider et al., Neurology 69: 2197-2204, 2007)",u:"",von:"Deutsche Alzheimer Gesellschaft, \u201EDemenz \u2013 das Wichtigste\u201C, 11. Auflage 2024"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Alzheimer-Demenz",u:"https://www.gesundheitsinformation.de/alzheimer-demenz.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka)",u:"",von:"Aubisoka"}]},{id:"ftd_verhalten",name:"FTD, Verhaltensvariante",kurz:"Frontotemporal: Pers\xF6nlichkeit und Verhalten zuerst",gruppe:"Neurodegenerativ",anim:"ftd",bilder:"ftd",vergleich:[["","Verhaltensvariante","Sprachvarianten"],["Was zuerst auff\xE4llt","Pers\xF6nlichkeit, Taktlosigkeit, Antrieb","W\xF6rter fehlen oder verlieren ihren Sinn"],["Wo im Gehirn","Stirnhirn und vorderer Schl\xE4fenlappen","vorderer Schl\xE4fenlappen und Sprachzentren"],["Ged\xE4chtnis","lange gut","lange gut"],["Einsicht","meist fehlend","Kursquellen sagen dazu nichts"],["Verwechslung mit","Depression, Burn-out, \u201Eschwieriger Charakter\u201C","wird leicht \xFCbersehen oder als psychische St\xF6rung gedeutet"],["Sp\xE4ter im Verlauf","Sprache, dann Ged\xE4chtnis, Gang, Schlucken","zus\xE4tzlich Pers\xF6nlichkeit und Verhalten"],["Ganz sp\xE4t","von der Alzheimer-Krankheit oft nicht mehr zu unterscheiden","von der Alzheimer-Krankheit oft nicht mehr zu unterscheiden"]],zahlen:"Alle drei Unterformen zusammen 3 bis 9 von 100 Menschen mit Demenz (DAlzG, Infoblatt 11). Bei Menschen UNTER 65 Jahren aber genauso h\xE4ufig wie die Alzheimer-Krankheit. M\xE4nner und Frauen gleich oft. In 10 von 100 F\xE4llen erblich.",regionen:["stirnlappen","schlaefenlappen"],mit:["sprachzentren"],text:{was:"Bei der Verhaltensvariante der Frontotemporalen Demenz gehen Nervenzellen im Stirnhirn und im vorderen Schl\xE4fenlappen zugrunde. Das durchschnittliche Erkrankungsalter liegt zwischen 50 und 60 Jahren, die Spanne reicht von 20 bis 85. Fr\xFCher hie\xDF das Krankheitsbild Pick-Krankheit; dieser Name wird heute nicht mehr verwendet. Anfangs wird sie leicht mit einer Depression, einem Burn-out oder einem \u201Eschwierigen Charakter\u201C verwechselt.",wie:"Drei verschiedene Eiwei\xDFe k\xF6nnen sich in den Zellen zusammenballen: am h\xE4ufigsten TDP-43 (50 bis 55 von 100 F\xE4llen), dann Tau (40 bis 45), selten FUS (5 bis 10). \xDCber die Symptome entscheidet aber nicht die Art der Klumpen, sondern WO in der Hirnrinde sie sitzen. Das Ged\xE4chtnis bleibt lange gut, daf\xFCr fallen die Bereiche aus, die Verhalten steuern. In etwa jedem zehnten Fall liegt eine erbliche Ver\xE4nderung zugrunde.",warum:"Der Stirnlappen ist die Bremse: F\xE4llt sie aus, wird der Mensch oberfl\xE4chlich und sorglos, vernachl\xE4ssigt Pflichten, zieht sich zur\xFCck oder wird taktlos und reizbar, isst ma\xDFlos (vor allem S\xFC\xDFes), entwickelt Rituale und verliert die Krankheitseinsicht: Die meisten halten sich selbst f\xFCr gesund. Erst im Verlauf kommen Sprachst\xF6rungen dazu, sp\xE4ter Ged\xE4chtnisst\xF6rungen, Inkontinenz, Gang- und Schluckst\xF6rungen. Die Krankheit dauert im Mittel acht Jahre, mit sehr raschen Verl\xE4ufen von zwei und sehr langsamen von f\xFCnfzehn Jahren. F\xFCr Angeh\xF6rige ist das oft schwerer zu tragen als Vergesslichkeit.",erkennen:["Verhalten kippt vor dem Ged\xE4chtnis: Distanzlosigkeit, R\xFCcksichtslosigkeit, Apathie","Hei\xDFhunger vor allem auf S\xFC\xDFes, Rituale, st\xE4ndig wiederholte Handlungen, vernachl\xE4ssigte K\xF6rperpflege","Keine Krankheitseinsicht: Die Person h\xE4lt sich f\xFCr gesund","Im Beruf fallen Fehlleistungen auf, lange bevor jemand an Demenz denkt"],betreuung:["Verhalten als Krankheit einordnen, nicht pers\xF6nlich nehmen, Angeh\xF6rigen das erkl\xE4ren","Reize und Verlockungen aus dem Weg r\xE4umen (S\xFC\xDFes, Geld), klare Abl\xE4ufe","Alzheimer-Medikamente wirken hier NICHT; behandelt werden nur die Verhaltensauff\xE4lligkeiten","Bei R\xFCckzug Aktivit\xE4t anbieten (Spaziergang, Musik, Kunst), bei Unruhe k\xF6rperliche Bewegung","Fr\xFChe Beratung: die Erkrankten sind oft noch berufst\xE4tig, die Familien jung; es gibt eigene FTD-Angeh\xF6rigengruppen"]},quellen:[{t:"Infoblatt 11: Frontotemporale Demenz",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka)",u:"",von:"Aubisoka"}]},{id:"ftd_sprache",name:"FTD, Sprachvarianten",kurz:"Frontotemporal: semantische Demenz, nicht-fl\xFCssige Aphasie",gruppe:"Neurodegenerativ",anim:"ftd",bilder:"ftd_sprache",vergleich:[["","Verhaltensvariante","Sprachvarianten"],["Was zuerst auff\xE4llt","Pers\xF6nlichkeit, Taktlosigkeit, Antrieb","W\xF6rter fehlen oder verlieren ihren Sinn"],["Wo im Gehirn","Stirnhirn und vorderer Schl\xE4fenlappen","vorderer Schl\xE4fenlappen und Sprachzentren"],["Ged\xE4chtnis","lange gut","lange gut"],["Einsicht","meist fehlend","Kursquellen sagen dazu nichts"],["Verwechslung mit","Depression, Burn-out, \u201Eschwieriger Charakter\u201C","wird leicht \xFCbersehen oder als psychische St\xF6rung gedeutet"],["Sp\xE4ter im Verlauf","Sprache, dann Ged\xE4chtnis, Gang, Schlucken","zus\xE4tzlich Pers\xF6nlichkeit und Verhalten"],["Ganz sp\xE4t","von der Alzheimer-Krankheit oft nicht mehr zu unterscheiden","von der Alzheimer-Krankheit oft nicht mehr zu unterscheiden"]],zahlen:"Teil derselben 3 bis 9 von 100 wie die Verhaltensvariante (DAlzG, Infoblatt 11). Wie sich die drei Unterformen untereinander aufteilen, geben die Kursquellen nicht an.",regionen:["sprachzentren","schlaefenlappen"],mit:["stirnlappen"],text:{was:"Zwei von drei Unterformen der frontotemporalen Erkrankung treffen zuerst die Sprache, nicht das Verhalten: die semantische Demenz und die progrediente nicht-fl\xFCssige Aphasie. Der Zelluntergang sitzt im vorderen Schl\xE4fenlappen und in den Sprachzentren. Ged\xE4chtnis, Denkverm\xF6gen, Orientierung und Alltag bleiben lange erhalten.",wie:"Nicht-fl\xFCssige Aphasie: W\xF6rter finden gelingt kaum noch, das Sprechen ist m\xFChsam, mit Fehlern in Grammatik und Aussprache; Ged\xE4chtnis, Denken und Orientierung bleiben lange erhalten. Semantische Demenz: Der Mensch spricht fl\xFCssig und grammatisch richtig, aber der Wortschatz schrumpft und die Bedeutung der W\xF6rter geht verloren, sp\xE4ter auch das Erkennen vertrauter Gesichter.",warum:"Weil Ged\xE4chtnis und Verhalten anfangs unauff\xE4llig sind, wird die Krankheit leicht \xFCbersehen oder als psychische St\xF6rung gedeutet. Im Verlauf kommen bei den meisten auch Ver\xE4nderungen der Pers\xF6nlichkeit und des Verhaltens wie bei der Verhaltensvariante dazu. Im sp\xE4teren Stadium ist eine Abgrenzung zur Alzheimer-Krankheit h\xE4ufig nicht mehr m\xF6glich.",erkennen:["Sprechen stockt, ist anstrengend, grammatisch falsch (nicht-fl\xFCssige Aphasie)","Fl\xFCssig, aber \u201EWas ist eine Gabel?\u201C: W\xF6rter verlieren ihre Bedeutung (semantische Demenz)","Ged\xE4chtnis f\xFCr Ereignisse und Orientierung sind lange gut"],betreuung:["Zeit lassen, nicht vorsagen; Ja-Nein-Fragen und Zeigen anbieten","Bilder, Gesten, Gegenst\xE4nde als Br\xFCcke","Das gute Ged\xE4chtnis nutzen: Abl\xE4ufe und Vertrautes tragen den Alltag"]},quellen:[{t:"Infoblatt 11: Frontotemporale Demenz (sprachbetonte Varianten)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka)",u:"",von:"Aubisoka"}]},{id:"lewy",name:"Lewy-K\xF6rperchen-Demenz",kurz:"Schwankungen, Trugbilder, Parkinson-Zeichen",gruppe:"Neurodegenerativ",anim:"lewy",zahlen:"Rund 5 von 100 Menschen mit Demenz (DAlzG, Infoblatt 14). Die Sch\xE4tzungen schwanken stark: in Kliniken bis zu 15 von 100, in der Allgemeinbev\xF6lkerung unter 10. M\xE4nner sind wahrscheinlich h\xE4ufiger betroffen als bei Alzheimer.",regionen:["rindeGesamt","hirnstamm"],mit:["sehrinde","schwarzeSubstanz"],text:{was:"Bei der Lewy-K\xF6rperchen-Demenz lagern sich Eiwei\xDFklumpen (alpha-Synuclein, die \u201ELewy-K\xF6rperchen\u201C) in Nervenzellen der Gro\xDFhirnrinde und des Hirnstamms ab. Sie betrifft etwa 5 von 100 Demenzkranken und ist eng mit der Parkinson-Krankheit verwandt.",wie:"Dieselben K\xF6rperchen, die bei Parkinson die Bewegungszellen im Hirnstamm treffen, sitzen hier zus\xE4tzlich in der Rinde. Darum zeigen sich Demenz und Parkinson-Zeichen (Steifheit, kleine Schritte, Zittern) nebeneinander, die Sehverarbeitung ist fr\xFCh gest\xF6rt, die Wachheit schwankt.",warum:"Drei Kennzeichen: Die geistige Leistung und die Wachheit schwanken \xFCber Stunden oder Tage. Sehr lebhafte, detailreiche Trugbilder (Menschen, Tiere). Parkinson-Zeichen. Dazu oft Verhalten im Traumschlaf und St\xFCrze. Gef\xE4hrlich: Manche Beruhigungsmittel (klassische Neuroleptika) werden schlecht vertragen.",erkennen:["Ein Tag klar, der n\xE4chste verwirrt; Aussetzer \xFCber Minuten","Sieht Personen oder Tiere, die nicht da sind; nicht immer bedrohlich, aber meist verunsichernd","Steifer Gang, kleine Schritte, St\xFCrze, Schlagen und Sprechen im Schlaf"],betreuung:["Schwankungen und Trugbilder aufschreiben, dem Arzt berichten; keine Neuroleptika ohne Fachwissen","Bei Trugbildern ruhig bleiben, nicht widersprechen, Licht und \xDCbersicht schaffen","Sturzvorsorge, Zeit beim Gehen und Essen"]},quellen:[{t:"Infoblatt 14: Lewy-K\xF6rperchen-Demenz",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14_lewy-koerperchen-demenz_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Infoblatt 14a: Lewy-K\xF6rperchen im Alltag",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14a_lewy_alltag.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka)",u:"",von:"Aubisoka"}]},{id:"stadium_leicht",name:"Leichte Demenz",kurz:"Stadium 1: Ged\xE4chtnis, gelegentliche Hilfe",gruppe:"Verlauf: die drei Stadien",anim:"alzheimer",bilder:"stadium_leicht",stadium:1,zahlen:"Leichtes und mittleres Stadium dauern zusammen meist 2 bis 10 Jahre (alz.org, Brain Tour Teil 2).",regionen:["hippocampus"],mit:["schlaefenlappen"],text:{was:"Die Schwelle zur Demenz ist \xFCberschritten, sobald der Alltag Einschr\xE4nkungen zeigt. Im leichten Stadium stehen Ged\xE4chtnisst\xF6rungen im Vordergrund: Neues wird nicht behalten, W\xF6rter fehlen, Auffassung, Planen und Probleml\xF6sen fallen schwerer, die zeitliche und r\xE4umliche Orientierung wird unsicher.",wie:"Im Gehirn ist bisher vor allem der mittlere Schl\xE4fenlappen mit dem Hippocampus betroffen, der Bereich f\xFCr Lernen und Ged\xE4chtnis; von au\xDFen sieht das Gehirn fast normal aus. Die Ver\xE4nderungen im Gewebe haben oft schon 20 Jahre vorher begonnen. Das leichte und das mittlere Stadium dauern zusammen meist 2 bis 10 Jahre. Gewohnte T\xE4tigkeiten gelingen noch, mit gelegentlicher Hilfe. Anspruchsvolles wie Haushalt organisieren, Bankkonto f\xFChren oder Reisen braucht Unterst\xFCtzung; der Beruf ist meist nicht mehr m\xF6glich.",warum:"Die Betroffenen nehmen ihr Nachlassen wahr, wenn auch nicht in vollem Umfang. H\xE4ufige Reaktionen: Wut, Angst, Scham, Niedergeschlagenheit, R\xFCckzug, weniger Aktivit\xE4t. Gesch\xE4fts- und Testierf\xE4higkeit sind in der Regel noch erhalten. Die Fahrtauglichkeit kann erhalten sein, muss aber \xFCberpr\xFCft werden (DAlzG, BMG). Jetzt ist die Zeit, Vorsorge und W\xFCnsche zu regeln.",erkennen:["Dieselbe Frage mehrfach, Termine und Gespr\xE4che sind weg, Merkzettel \xFCberall","Wortfindung stockt, einfachere W\xF6rter und k\xFCrzere S\xE4tze","R\xFCckzug von Hobbys und Kontakten, gedr\xFCckte Stimmung"],betreuung:["Selbst\xE4ndigkeit st\xFCtzen: Kalender, Zettel, T\xFCrschilder, feste Abl\xE4ufe","Gef\xFChle ernst nehmen; nicht abfragen, nicht korrigieren","Jetzt Vorsorgevollmacht, Patientenverf\xFCgung und W\xFCnsche kl\xE4ren, solange die Person es selbst kann"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Stadien der Demenz (Brosch\xFCre)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"}]},{id:"stadium_mittel",name:"Mittelschwere Demenz",kurz:"Stadium 2: Hilfe bei einfachen Verrichtungen",gruppe:"Verlauf: die drei Stadien",anim:"alzheimer",bilder:"stadium_mittel",stadium:2,zahlen:"Leichtes und mittleres Stadium dauern zusammen meist 2 bis 10 Jahre (alz.org, Brain Tour Teil 2).",regionen:["hippocampus","schlaefenlappen","scheitellappen"],mit:["stirnlappen","sprachzentren"],text:{was:"Die St\xF6rungen sind so ausgepr\xE4gt, dass auch einfache Verrichtungen Hilfe brauchen: K\xF6rperpflege, Anziehen, Toilette, Essen und Trinken. Das Altged\xE4chtnis verblasst, nahe Verwandte werden nicht mehr sicher benannt, Zeit- und Ortsgef\xFChl gehen verloren, die Sprache wird undeutlich und inhaltsarm. Eine selbst\xE4ndige Lebensf\xFChrung ist nicht mehr m\xF6glich.",wie:"Der Abbau hat Schl\xE4fen- und Scheitellappen erfasst: die Rindenbereiche f\xFCr Sprache, Sprachverst\xE4ndnis und Raumgef\xFChl (alz.org). Das Gehirn schrumpft sichtbar. Dazu kommen ausgepr\xE4gte Verhaltens\xE4nderungen: Antriebslosigkeit, Unruhe, Reizbarkeit, manchmal Aggressivit\xE4t, seltener Wahn oder Halluzinationen. Auch Inkontinenz und Krampfanf\xE4lle k\xF6nnen auftreten.",warum:"Bestimmte F\xE4higkeiten bleiben erstaunlich lange: Lieder, Musik, Gedichte, Gewohntes mit den H\xE4nden, das Gesp\xFCr f\xFCr Stimmung und Ton. Ein einf\xFChlsamer Umgang, Erinnerungs- und Musiktherapie und Bewegung mildern die Symptome und verbessern das Wohlbefinden.",erkennen:["Kleidung falsch herum, Besteck wird nicht mehr richtig benutzt","Verl\xE4uft sich in bekannter Umgebung, kennt Tageszeit und Datum nicht","Unruhe, Weglaufen, Reizbarkeit, Tag-Nacht-Umkehr"],betreuung:["Handgriffe vormachen und mitgehen statt erkl\xE4ren, eine Sache nach der anderen","\xDCber Gef\xFChl und Musik erreichen, was \xFCber Worte nicht mehr geht","Weglaufschutz, Stolperfallen, Inkontinenzversorgung: den Alltag sicher machen"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Stadien der Demenz (Brosch\xFCre)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"}]},{id:"stadium_schwer",name:"Schwere Demenz",kurz:"Stadium 3: vollst\xE4ndig pflegebed\xFCrftig",gruppe:"Verlauf: die drei Stadien",anim:"alzheimer",bilder:"stadium_schwer",stadium:3,zahlen:"Das schwere Stadium dauert meist 1 bis 5 Jahre (alz.org). Die Lebenserwartung nach der Diagnose liegt im Mittel bei etwa acht Jahren (DAlzG).",regionen:["rindeGesamt","hippocampus"],mit:["hirnstamm"],text:{was:"Im schweren Stadium sind die Betroffenen vollst\xE4ndig pflegebed\xFCrftig. Sprachliche Verst\xE4ndigung gelingt nicht mehr, Familienmitglieder werden nicht mehr erkannt. H\xE4ufig sind Bettl\xE4gerigkeit, Versteifung der Glieder, Schluckst\xF6rungen, Ern\xE4hrungsprobleme und der Verlust der Kontrolle \xFCber Blase und Darm.",wie:"Fast die ganze Rinde ist gesch\xE4digt, das Gro\xDFhirn deutlich geschrumpft; das Gewebe hat weit weniger Nervenzellen und Synapsen als ein gesundes Gehirn. Das schwere Stadium dauert meist 1 bis 5 Jahre. Wenn die Bereiche f\xFCr Schlucken und Bewegung ausfallen, wird der K\xF6rper anf\xE4llig f\xFCr Infektionen: Die h\xE4ufigste Todesursache ist eine Lungenentz\xFCndung. Die Lebenserwartung nach der Diagnose liegt im Mittel bei etwa acht Jahren, der Verlauf ist von Fall zu Fall sehr verschieden.",warum:"Was bleibt, ist die Wahrnehmung von N\xE4he, Ber\xFChrung, Stimme, Musik und Ger\xFCchen. Betreuung hei\xDFt jetzt: Wohlbefinden, Schmerzfreiheit, W\xFCrde. Angeh\xF6rige brauchen in dieser Phase besonders viel Entlastung und Begleitung.",erkennen:["Keine Worte mehr, aber Reaktion auf Stimme und Ber\xFChrung","Schluckst\xF6rungen, Husten beim Essen, Gewichtsverlust","Bettl\xE4gerig, steife Gelenke, Druckstellen drohen"],betreuung:["\xDCber die Sinne erreichen: Ber\xFChrung, vertraute Stimme, Musik, D\xFCfte","Essen und Trinken sicher anreichen, Schlucken beobachten, Mundpflege","Lagern, bewegen, Haut sch\xFCtzen; Schmerz an Mimik und Unruhe erkennen"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Stadien der Demenz (Brosch\xFCre)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"}]},{id:"gruppe_vask",name:"Vaskul\xE4re Demenzen",kurz:"die Gruppe: Gef\xE4\xDFe verschlie\xDFen sich, Gewebe stirbt",gruppe:"Vaskul\xE4r (gef\xE4\xDFbedingt)",anim:"vaskulaer",bilder:"gruppe_vask",istGruppe:!0,gefaesse:!0,zahlen:"Etwa 20 bis 30 von 100 Menschen mit Demenz (BMG). Zweith\xE4ufigste Gruppe nach den neurodegenerativen Formen.",regionen:["infarktGross","infarktHerde","marklager"],mit:[],text:{was:"Vaskul\xE4r hei\xDFt gef\xE4\xDFbedingt: Hirngewebe stirbt, weil es kein Blut mehr bekommt. Ein gro\xDFes Gef\xE4\xDF verschlie\xDFt sich (Demenz nach Schlaganfall), viele kleine (Multiinfarkt-Demenz), oder die feinsten Gef\xE4\xDFe im Marklager verdicken \xFCber Jahre (Morbus Binswanger). Vaskul\xE4re Demenzen sind die zweith\xE4ufigste Form und oft mit Alzheimer gemischt.",wie:"Das Gehirn h\xE4ngt an einem der dichtesten Gef\xE4\xDFnetze des K\xF6rpers: Mit jedem Herzschlag gehen 20 bis 25 Prozent des Blutes ins Gehirn, und seine Zellen verbrauchen etwa 20 Prozent des Sauerstoffs und der Energie. Die Arterien sind ein Baum, der sich \xFCber die ganze Oberfl\xE4che verzweigt und in die Tiefe taucht. Wo ein Ast verstopft, wird das Gebiet dahinter gesch\xE4digt oder stirbt ab (Stiftung Gesundheitswissen). Die Ursachen dahinter: Arteriosklerose, Bluthochdruck, Diabetes, Vorhofflimmern, Rauchen.",warum:"Anders als bei den neurodegenerativen Formen beginnt es oft pl\xF6tzlich, verl\xE4uft stufenweise nach jedem neuen Ereignis mit Plateaus dazwischen, und die Leistung schwankt ausgepr\xE4gt, auch innerhalb eines Tages. K\xF6rperliche Zeichen kommen dazu: L\xE4hmungen, Taubheitsgef\xFChle, Gangst\xF6rungen.",erkennen:["Pl\xF6tzlicher Beginn oder ein Sprung nach einem Schlaganfall","Treppenf\xF6rmiger Verlauf, starke Tagesschwankungen","Neurologische Zeichen: halbseitig, Gang, Sprache; Gef\xE4\xDF-Risikofaktoren in der Vorgeschichte"],betreuung:["Jede pl\xF6tzliche Verschlechterung ist ein Notfall: 112","Gef\xE4\xDFschutz ist Demenzschutz: Blutdruck, Zucker, Blutfette, Bewegung, Rauchstopp, verordnete Medikamente zuverl\xE4ssig (DAlzG)","Reha und Logop\xE4die lohnen sich, Verbesserungen sind m\xF6glich"]},quellen:[{t:"Brain Tour, Part 1: Supply Lines",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Schlaganfall",u:"https://www.gesundheitsinformation.de/schlaganfall.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Demenzformen",u:"https://www.wegweiser-demenz.de/wwd/medizinisches/demenzformen/weitere-demenzformen--180204",von:"Wegweiser Demenz (BMFSFJ)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"}]},{id:"schlaganfall",name:"Demenz nach Schlaganfall",kurz:"vaskul\xE4r: ein gro\xDFes Gebiet f\xE4llt aus",gruppe:"Vaskul\xE4r (gef\xE4\xDFbedingt)",anim:"vaskulaer",bilder:"dz_schlaganfall",gefaesse:!0,zahlen:"Teil der vaskul\xE4ren Gruppe (zusammen 20 bis 30 von 100, BMG). Wie viel davon auf diese Unterform entf\xE4llt, sagen die Kursquellen nicht.",regionen:["infarktGross"],mit:["sprachzentren","bewegungsrinde"],text:{was:"Vaskul\xE4re Demenzen entstehen durch Durchblutungsst\xF6rungen, sie sind die zweith\xE4ufigste Form (etwa jeder F\xFCnfte). Nach einem gr\xF6\xDFeren Schlaganfall kann innerhalb von sechs Monaten eine Demenz auftreten (MSD Manual): Ein ganzes Versorgungsgebiet einer Hirnarterie ist abgestorben.",wie:"Ein Gerinnsel verschlie\xDFt eine Hirnarterie (oder ein Gef\xE4\xDF platzt). Dahinter bekommt das Gewebe keinen Sauerstoff und stirbt ab. Welche F\xE4higkeit ausf\xE4llt, h\xE4ngt allein davon ab, wo das Gebiet liegt: Sprache, Bewegung einer Seite, Sehen, Aufmerksamkeit.",warum:"Anders als bei Alzheimer beginnt es pl\xF6tzlich und verl\xE4uft stufenweise: Nach jedem weiteren Schlaganfall wird es schlechter, dazwischen bleibt es stabil. Die Ged\xE4chtnisst\xF6rung ist oft weniger im Vordergrund als Sprach-, Aufmerksamkeits- und Antriebsst\xF6rungen, und die Stimmung schwankt.",erkennen:["Pl\xF6tzlicher Beginn, oft mit L\xE4hmungen, Taubheitsgef\xFChlen, Sprachst\xF6rung (BMG)","Stufenweiser Verlauf statt schleichend","Gef\xFChlsausbr\xFCche, die nicht zu halten sind: Weinen oder Lachen ohne Anlass (MSD Manual)"],betreuung:["Jeder neue Ausfall ist ein Notfall: 112","Risiko senken hilft weiter: Blutdruck, Zucker, Rauchen, Bewegung, Medikamente regelm\xE4\xDFig","Reha und Logop\xE4die unterst\xFCtzen, Erfolge sind m\xF6glich"]},quellen:[{t:"Schlaganfall",u:"https://www.gesundheitsinformation.de/schlaganfall.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Demenzformen",u:"https://www.wegweiser-demenz.de/wwd/medizinisches/demenzformen/weitere-demenzformen--180204",von:"Wegweiser Demenz (BMFSFJ)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka)",u:"",von:"Aubisoka"}]},{id:"multiinfarkt",name:"Multiinfarkt-Demenz",kurz:"vaskul\xE4r: viele kleine Schlaganf\xE4lle",gruppe:"Vaskul\xE4r (gef\xE4\xDFbedingt)",anim:"vaskulaer",bilder:"multiinfarkt",gefaesse:!0,zahlen:"Teil der vaskul\xE4ren Gruppe (zusammen 20 bis 30 von 100, BMG). Wie viel davon auf diese Unterform entf\xE4llt, sagen die Kursquellen nicht.",regionen:["infarktHerde"],mit:["rindeGesamt"],text:{was:"Bei der Multiinfarkt-Demenz summieren sich viele kleine Schlaganf\xE4lle, jeder f\xFCr sich oft unbemerkt. Nach und nach entsteht ein Flickenteppich aus abgestorbenen Stellen in Rinde und Marklager, bis die Leistung des Gehirns insgesamt nachl\xE4sst.",wie:"Gerinnsel oder Ablagerungen verschlie\xDFen Hirnarterien; betroffen sind mittelgro\xDFe Gef\xE4\xDFe, jeder Verschluss hinterl\xE4sst einen Infarkt in der Rinde (MSD Manual). Der Verlauf schreitet in abgrenzbaren Schritten voran. Ursache dahinter: Arteriosklerose, Bluthochdruck, Diabetes, Rauchen, Herzrhythmusst\xF6rungen.",warum:"Der Verlauf ist treppenf\xF6rmig: schubweise Verschlechterung, dann Plateau. Welche F\xE4higkeiten leiden, ist bunt gemischt, weil die Herde verteilt liegen. H\xE4ufig sind Mischformen mit Alzheimer.",erkennen:["Schubweise schlechter, dazwischen stabil","Verstreute Ausf\xE4lle: mal Sprache, mal Gang, mal Aufmerksamkeit","Bekannte Risikofaktoren in der Vorgeschichte: Bluthochdruck, Vorhofflimmern, Diabetes"],betreuung:["Herz-Kreislauf-Behandlung ist Demenz-Behandlung: Blutdruck, Zucker, Herzrhythmus \xE4rztlich einstellen lassen (DAlzG)","Jede neue Verschlechterung \xE4rztlich abkl\xE4ren lassen","Bewegung, Trinken, Rauchstopp: das Fortschreiten l\xE4sst sich bremsen"]},quellen:[{t:"Vaskul\xE4re Demenz (Vortrag, Video)",u:"",von:"Vortrag \u201EDemenz: die vaskul\xE4re Demenz\u201C (NotebookLM-Quelle des Kurses)"},{t:"Demenzformen",u:"https://www.wegweiser-demenz.de/wwd/medizinisches/demenzformen/weitere-demenzformen--180204",von:"Wegweiser Demenz (BMFSFJ)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka)",u:"",von:"Aubisoka"}]},{id:"binswanger",name:"Morbus Binswanger",kurz:"vaskul\xE4r: das Marklager unter der Rinde",gruppe:"Vaskul\xE4r (gef\xE4\xDFbedingt)",anim:"binswanger",gefaesse:!0,zahlen:"Teil der vaskul\xE4ren Gruppe (zusammen 20 bis 30 von 100, BMG). Wie viel davon auf diese Unterform entf\xE4llt, sagen die Kursquellen nicht.",regionen:["marklager"],mit:["stirnlappen"],text:{was:"Beim Morbus Binswanger (subkortikale vaskul\xE4re Demenz) leiden die kleinsten Gef\xE4\xDFe tief im Gehirn. Betroffen ist nicht die Rinde, sondern das Marklager darunter: die wei\xDFe Substanz, in der die langen Nervenfasern mit ihrer Isolierschicht verlaufen.",wie:"Jahrzehntelanger Bluthochdruck und Arteriosklerose verdicken die feinen Arterien im Marklager. Die Fasern werden schlecht versorgt, Nervenfasern und ihre Isolierschicht (Myelin) gehen verstreut verloren (MSD Manual). Im MRT zeigt sich das als Sch\xE4digung der wei\xDFen Substanz rund um die Hirnkammern (MSD Manual).",warum:"Weil die Verbindungen leiden, nicht die Rinde, wird alles langsam: Denken, Antrieb, Gang. Typisch sind Gangst\xF6rungen und St\xFCrze, Probleme beim Wasserhalten, Sprachprobleme und Antriebslosigkeit (Stiftung Gesundheitswissen, MSD Manual), w\xE4hrend das Ged\xE4chtnis anfangs weniger auff\xE4llt.",erkennen:["Unsicherer Gang, St\xFCrze","Fr\xFChe Blasenschw\xE4che, Gef\xFChlsausbr\xFCche, verlangsamtes Denken","Lange Bluthochdruck-Geschichte"],betreuung:["Blutdruck ist der Hebel: Medikamente zuverl\xE4ssig, Kontrollen begleiten","Gehen sichern (Rollator, freie Wege), Toiletteng\xE4nge planen","Verlangsamung akzeptieren: Zeit geben, nicht dr\xE4ngen, Aufgaben in kleine Schritte teilen"]},quellen:[{t:"Vaskul\xE4re Demenz (Vortrag, Video)",u:"",von:"Vortrag \u201EDemenz: die vaskul\xE4re Demenz\u201C (NotebookLM-Quelle des Kurses)"},{t:"Bluthochdruck",u:"https://www.gesundheitsinformation.de/bluthochdruck.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"}]},{id:"gruppe_sek",name:"Sekund\xE4re Demenzen",kurz:"die Gruppe: Folge einer anderen Krankheit, teils behandelbar",gruppe:"Sekund\xE4r (Folge anderer Ursachen)",anim:"korsakow",bilder:"gruppe_sek",istGruppe:!0,zahlen:"Etwa 10 von 100 aller Demenzen (BMG). Zum Teil behandelbar, aber nur in weniger als 2 von 100 aller Demenzen ist die Ursache wirklich behebbar (DAlzG).",regionen:["zwischenhirn","hippocampus"],mit:["rindeGesamt"],text:{was:"Sekund\xE4r hei\xDFt: Die Demenz ist Folge einer anderen Krankheit oder eines Mangels. Im Kurs steht daf\xFCr das Korsakow-Syndrom (Vitamin-B1-Mangel, meist durch Alkohol). Davon zu unterscheiden ist das Delir, der akute Verwirrtheitszustand mit k\xF6rperlicher Ursache: Es ist keine Demenzform, wird aber leicht mit ihr verwechselt (DAlzG). Auch eine schwere Depression kann wie eine Demenz aussehen.",wie:"Die Nervenzellen sind nicht von sich aus krank, sondern werden von au\xDFen gest\xF6rt: ein Mangel, ein Gift, eine Stoffwechselst\xF6rung oder eine akute Erkrankung bringt sie aus dem Takt. Wird die Ursache erkannt und behandelt, kann sich der Zustand bessern oder zumindest nicht weiter verschlechtern.",warum:"Genau deshalb ist die Diagnose so wichtig: Sie kann eine behandelbare Ursache aufdecken. Ein Delir zum Beispiel entwickelt sich akut, schwankt stark \xFCber den Tag und ist grunds\xE4tzlich behandelbar; es wird leicht mit einer Demenz verwechselt oder setzt sich auf eine Demenz obendrauf.",erkennen:["Beginn schnell oder an ein Ereignis gebunden: Infekt, Klinik, neues Medikament, Sturz","Wachheit und Aufmerksamkeit schwanken stark \xFCber den Tag (Delir)","Vorgeschichte: Alkohol, Mangelern\xE4hrung, viele Medikamente"],betreuung:["Jede neue Verwirrtheit \xE4rztlich abkl\xE4ren lassen, nicht als \u201EDemenz halt\u201C abtun","Trinken, Essen, Vitamine und den Medikamentenplan im Blick behalten","Nach Behandlung der Ursache: was zur\xFCckkommt, aktiv f\xF6rdern"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Bedeutung der Diagnose, Delir (Brosch\xFCre)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Infoblatt 1: Die H\xE4ufigkeit von Demenzerkrankungen",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt1_haeufigkeit_demenzerkrankungen_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"}]},{id:"korsakow",name:"Korsakow-Syndrom",kurz:"sekund\xE4r: Vitamin-B1-Mangel, meist Alkohol",gruppe:"Sekund\xE4r (Folge anderer Ursachen)",anim:"korsakow",zahlen:"Geh\xF6rt zu den sekund\xE4ren Formen (zusammen etwa 10 von 100, BMG). Rund 8 von 10 Menschen mit einer unbehandelten Wernicke-Enzephalopathie entwickeln ein Korsakow-Syndrom (MSD Manual).",regionen:["zwischenhirn","hippocampus"],mit:["kleinhirn"],text:{was:"Das Korsakow-Syndrom ist eine sekund\xE4re Demenz: Ursache ist ein schwerer Mangel an Vitamin B1 (Thiamin), meist durch jahrelangen Alkoholkonsum mit einseitiger Ern\xE4hrung, seltener durch Magenoperationen, Hungern oder andere Mangelern\xE4hrung (MSD Manual). Der Alkohol selbst ist nicht die unmittelbare Ursache, der Vitaminmangel ist es.",wie:"Ohne Vitamin B1 sterben Zellen im Zwischenhirn, vor allem in den Mammillark\xF6rpern und im Thalamus, dazu in Mittellinienstrukturen des Kleinhirns (MSD Manual); das sind Ged\xE4chtnisstrukturen, die mit dem Hippocampus zusammenarbeiten. Vorher gibt es oft eine akute Phase (Wernicke-Enzephalopathie) mit Verwirrtheit, Augenbewegungsst\xF6rungen und Gangunsicherheit, die mit hochdosiertem Vitamin B1 behandelbar ist. Kommt das zu sp\xE4t, bleibt der Endzustand.",warum:"Neues wird nicht mehr gespeichert: Was vor f\xFCnf Minuten war, ist weg, w\xE4hrend weit Zur\xFCckliegendes erhalten bleibt. Genau deshalb wirken Betroffene im Gespr\xE4ch oft v\xF6llig unauff\xE4llig, k\xF6nnen Kontakte pflegen und zusammenh\xE4ngend reden, obwohl sie sich an die letzten Minuten nicht erinnern. Die L\xFCcken f\xFCllen sie ohne Absicht mit erfundenen Geschichten (Konfabulation). Trotz Behandlung bleiben die Symptome meist bestehen und klingen nicht ab (MSD Manual).",erkennen:["Merkf\xE4higkeit f\xFCr Neues fast null, alte Erinnerungen intakt","Erfundene, aber \xFCberzeugend erz\xE4hlte Geschichten f\xFCr die L\xFCcken","Unsicherer, stolpernder Gang, Alkohol in der Vorgeschichte"],betreuung:["Vitamin B1 und Ern\xE4hrung sichern, Alkoholabstinenz unterst\xFCtzen: der Zustand kann sich stabilisieren","Konfabulationen nicht als L\xFCge behandeln; Fakten ruhig richtigstellen, ohne zu besch\xE4men","Feste Struktur, Notizen, Wiederholung: Vertrautes tr\xE4gt den Alltag"]},quellen:[{t:"Wernicke-Korsakoff-Syndrom",u:"https://www.msdmanuals.com/de-de/heim/st%C3%B6rungen-der-hirn-,-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/wernicke-korsakoff-syndrom",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"},{t:"Alkohol: Folgen f\xFCr die Gesundheit",u:"https://www.gesundheitsinformation.de/alkohol.html",von:"gesundheitsinformation.de (IQWiG)"}]}],gruppen:["Die Formen im \xDCberblick","Neurodegenerativ","Verlauf: die drei Stadien","Vaskul\xE4r (gef\xE4\xDFbedingt)","Sekund\xE4r (Folge anderer Ursachen)"],namen:{stirnlappen:"Stirnlappen",scheitellappen:"Scheitellappen",schlaefenlappen:"Schl\xE4fenlappen",hinterhauptslappen:"Hinterhauptslappen",hippocampus:"Hippocampus",kleinhirn:"Kleinhirn",hirnstamm:"Hirnstamm",sprachzentren:"Sprachzentren (links)",bewegungsrinde:"Bewegungsrinde",schwarzeSubstanz:"Schwarze Substanz",marklager:"Marklager (wei\xDFe Substanz)",zwischenhirn:"Zwischenhirn (Thalamus, Mammillark\xF6rper)",rindeGesamt:"Gesamte Hirnrinde",infarktHerde:"Viele kleine Infarkte",infarktGross:"Schlaganfall-Gebiet",sehrinde:"Sehrinde"}};var bf={regionen:[{id:"stirnlappen",name:"Frontal lobe",kurz:"Thinking, planning, personality",bild:"hirn_stirnlappen",farbe:"#4f8bff",text:{was:"The frontal lobe lies behind the forehead, in front of the central sulcus. This is the seat of what we call \u201Creason\u201D: planning, weighing things up, holding back impulses, making decisions, putting yourself in someone else's position.",wie:"At the very back of the frontal lobe lies the motor cortex: it controls all movements of the opposite side of the body (MSD Manual). On the left, in the rear, lower part of the frontal lobe, is Broca's area, the centre for speaking; if it fails, speech becomes laboured and halting (MSD Manual).",warum:"If the frontal lobe fails, the person changes, not their memory: loss of inhibition, indifference, tactlessness, lack of insight. This is the core of frontotemporal dementia, and relatives often misread it as a \u201Ccharacter flaw\u201D.",erkennen:["Decisions are hard to make, tasks are no longer finished","Disinhibited or over-familiar behaviour that was not there before","Little drive, little empathy"],betreuung:["Give structure from outside: fixed routines, one thing at a time","See the behaviour as a symptom, not as intent; take the pressure off relatives","Do not argue about insight, the person cannot provide it"]},quellen:[{t:"Brain Tour, Part 1: The Cortex",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 11: Frontotemporale Demenz (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025 (in German)",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"}]},{id:"scheitellappen",name:"Parietal lobe",kurz:"Feeling, space, arithmetic",bild:"hirn_scheitellappen",farbe:"#3fcf8e",text:{was:"The parietal lobe lies at the top, behind the frontal lobe. This is where the messages from the skin arrive: touch, pressure, warmth, pain, the position of the limbs. And this is where the sense of space arises: where is left, where is up, how far away is the cup.",wie:"The sensory cortex at the very front of the parietal lobe receives the body's messages and uses them to recognise the shape, surface and weight of an object (MSD Manual). Further back, the lobe combines seeing, feeling and movement into a picture of space; arithmetic, writing and reading, and telling right from left, also need it (MSD Manual, Alzheimer Forschung Initiative).",warum:"In Alzheimer's disease the deposits reach the parietal lobe early, after the temporal lobe. The result: orientation is lost, the person can no longer find their way, getting dressed gets muddled, arithmetic and money matters become difficult (DAlzG).",erkennen:["Getting lost in familiar surroundings, difficulty with stairs and distances","Clothes put on the wrong way round, cutlery no longer used properly","Numbers, the clock and money cause difficulty"],betreuung:["Mark routes, label doors, remove trip hazards","Lay out clothes in the order they go on, show the movements instead of explaining them","Take over the numbers: money, the clock, doses"]},quellen:[{t:"Brain Tour, Part 1: The Cortex",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025 (in German)",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System) (in German)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."}]},{id:"schlaefenlappen",name:"Temporal lobe",kurz:"Hearing, understanding language, memory",bild:"hirn_schlaefenlappen",farbe:"#ffd166",text:{was:"The temporal lobe lies at the side, behind the temples, roughly level with the ears. It processes what is heard, understands language (mostly on the left) and recognises sounds and images. Its middle part, which lies on the inside, is the memory area; that is where the hippocampus lies (DAlzG, Alzheimer Forschung Initiative).",wie:"The temporal lobe is responsible for hearing, understanding language and memory (MSD Manual). On the left lies Wernicke's area for understanding language; if it is damaged, the person no longer understands what is said (MSD Manual). The hippocampus in the medial (inner) temporal lobe is involved in storing memories and retrieving them (MSD Manual).",warum:"This is where Alzheimer's disease begins: clumps of tau first form in the medial (inner) temporal lobe, the memory area. That is why remembering new things is the first thing to be lost, long before old memories fade.",erkennen:["The same question several times in an hour, appointments and conversations are gone","Words are missing, what is said is no longer properly understood","Familiar faces can no longer be placed"],betreuung:["Do not quiz the person (\u201CDo you remember?\u201D); tell the story yourself and build on it","Short sentences, one thought per sentence, eye contact, patience while the person answers","Old memories hold for a long time: photos, music, smells from the past"]},quellen:[{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Brain Tour, Part 2: Earliest Stages",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025 (in German)",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System) (in German)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."}]},{id:"hinterhauptslappen",name:"Occipital lobe",kurz:"Vision",bild:"hirn_hinterhauptslappen",farbe:"#b07cff",text:{was:"The occipital lobe lies right at the back. It is the visual cortex: everything the eyes take in only becomes an image here. The eyes do not see, the brain sees.",wie:"The occipital lobe processes and interprets what the eyes deliver, and stores visual memories (MSD Manual). What something is and where it is are recognised by neighbouring areas in the parietal and temporal lobes.",warum:"In dementia with Lewy bodies, visual processing is disturbed early: those affected see people or animals that are not there, often very vividly and in great detail. If both sides are damaged, the person is blind even though the eyes are healthy (MSD Manual). If one side of space is overlooked (neglect), the damage is usually in the parietal lobe (MSD Manual).",erkennen:["Sees people or animals in the room that are not there (typical of Lewy)","Overlooks things on one side, leaves half the meal untouched (neglect, usually parietal lobe)","No longer recognises objects even though the eyes are healthy"],betreuung:["Do not try to talk the person out of hallucinations, and do not confirm them; stay calm and sensitive, remove objects that cause confusion (DAlzG)","With neglect: place important things on the side the person notices, turn the plate","Have an eye specialist and a neurologist work out which it is: eye or brain"]},quellen:[{t:"Brain Tour, Part 1: The Cortex",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 14: Lewy-K\xF6rperchen-Demenz (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14_lewy-koerperchen-demenz_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Gehirnsch\xE4den nach Gehirnregion, Stand September 2025 (in German)",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/gehirnsch%C3%A4den-nach-gehirnregion",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"\xDCbersicht \xFCber die Hirnfunktion (Hirnlappen), Stand Januar 2026 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/funktion-und-funktionsst%C3%B6rung-der-hirnlappen/%C3%BCbersicht-%C3%BCber-die-hirnfunktion",von:"MSD Manual, Profi-Ausgabe"}]},{id:"hippocampus",name:"Hippocampus",kurz:"Remembering new things",bild:"hirn_hippocampus",farbe:"#ff7a3c",text:{was:"The hippocampus (\u201Cseahorse\u201D) lies deep inside the temporal lobe, one on each side. It belongs to the limbic system and is involved in storing memories and retrieving them (MSD Manual); it plays an important part in forming long-term memory (Alzheimer Forschung Initiative).",wie:"The limbic system, to which the hippocampus belongs, links memory, learning and emotion (Alzheimer Forschung Initiative, MSD Manual). That is why the mood of an experience often remains when its content has already gone. Old memories are kept for a long time, while new things are no longer stored (DAlzG).",warum:"In Alzheimer's disease the medial (inner) temporal lobe is affected first (DAlzG), and the hippocampus is one of the first areas the disease attacks (Alzheimer Forschung Initiative): new things no longer stick, old things are kept for a long time. In Korsakoff syndrome (vitamin B1 deficiency), cells die in the memory structures of the diencephalon, namely the mammillary bodies and the thalamus (MSD Manual), with the same result.",erkennen:["Breakfast is forgotten, childhood is still there","Gaps are filled with made-up stories (confabulation, typical of Korsakoff)","Repeated questions, mislaid things, accusations (\u201Cstolen\u201D)"],betreuung:["External memory aids: board, calendar, photos with names, fixed places for things","Much remains at the level of feeling: the mood is remembered when the content has gone","Do not answer accusations with reproaches; help to look, change the subject"]},quellen:[{t:"Brain Tour, Part 1: Memory",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System) (in German)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."},{t:"Gehirn (Biologie des Nervensystems), Stand April 2025 (in German)",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/biologie-des-nervensystems/gehirn",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022 (in German)",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"}]},{id:"kleinhirn",name:"Cerebellum",kurz:"Balance, fine-tuning",bild:"hirn_kleinhirn",farbe:"#2fd4d4",text:{was:"The cerebellum (the \u201Clittle brain\u201D) sits at the back and bottom, beneath the cerebrum. It coordinates the body's movements, works together with the organs of balance and stores the memory of practised movements (MSD Manual): walking, grasping and riding a bicycle happen \u201Cby themselves\u201D.",wie:"The cerebrum gives the command, the cerebellum fine-tunes it and keeps the balance (alz.org, MSD Manual). If it fails, movements become clumsy and walking becomes unsteady.",warum:"In vitamin B1 deficiency (Wernicke-Korsakoff), the midline structures of the cerebellum are among the damaged areas: walking becomes wide-based and slow, with small steps (MSD Manual).",erkennen:["Wide-based, slow walk with short steps, stumbling (MSD Manual)","Movements look clumsy, no longer finely tuned","Balance problems, falls"],betreuung:["Take the risk of falls seriously: walking aid, grab rails, non-slip shoes","Allow time for drinking and eating, use a cup with a handle","Have any sudden new unsteadiness in walking or confusion checked by a doctor; if in doubt, make an emergency call"]},quellen:[{t:"Brain Tour, Part 1: Three Parts",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Gehirn (Biologie des Nervensystems), Stand April 2025 (in German)",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/biologie-des-nervensystems/gehirn",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022 (in German)",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"}]},{id:"hirnstamm",name:"Brainstem",kurz:"Breathing, heartbeat, alertness",bild:"hirn_hirnstamm",farbe:"#ff5c7a",text:{was:"The brainstem connects the brain to the spinal cord. It controls what has to run without thinking: breathing, heartbeat, blood pressure, swallowing, alertness and sleep.",wie:"All nerve pathways between body and brain pass through here. The brainstem regulates breathing, blood pressure and heartbeat, as well as swallowing and alertness (MSD Manual). Above it, beneath the cerebral cortex, lie groups of nerve cells that control sequences of movement (DAlzG).",warum:"In dementia with Lewy bodies and in Parkinson's, nerve cells that control sequences of movement die there (DAlzG): stiffness, small steps, tremor. In addition there are fluctuating alertness and vivid dreams with movement during sleep (DAlzG).",erkennen:["Suddenly absent during the day, then clear again (fluctuations over hours)","Talking, hitting, kicking during sleep (REM sleep behaviour disorder)","Swallowing problems, fainting on standing up (blood pressure)"],betreuung:["Record the fluctuations: when clear, when not; show this to the doctor","Sit upright for swallowing, adjust the consistency, do not rush","Let the person stand up slowly; there is a risk of falls when blood pressure drops"]},quellen:[{t:"Brain Tour, Part 1: Three Parts",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Infoblatt 14: Lewy-K\xF6rperchen-Demenz (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14_lewy-koerperchen-demenz_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Gehirn (Biologie des Nervensystems), Stand April 2025 (in German)",u:"https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-r%C3%BCckenmarks-und-nervenfunktion/biologie-des-nervensystems/gehirn",von:"MSD Manual, Ausgabe f\xFCr Patienten"}]}],formen:[{id:"vergleich_formen",name:"Differences at a glance",kurz:"how to tell the forms apart, and why that gets harder later",gruppe:"Overview of the forms",anim:"",istGruppe:!0,unter:"all forms side by side",zahlen:"In Germany, around 1.8 million people were living with dementia at the end of 2023; in 2023 about 445,000 people aged 65 and over newly developed dementia (DAlzG, Infoblatt 1). The shares below are clinical estimates. If brains are counted after death, the picture is different: there, mixed dementia predominates (see the entry below).",regionen:["hippocampus","stirnlappen","infarktHerde"],mit:["marklager","rindeGesamt"],vergleichBreit:!0,vergleich:[["","Alzheimer's","Vascular","Lewy bodies","Frontotemporal","Korsakoff"],["What is noticed first","remembering new things","sudden loss of function, slowing down","fluctuations, hallucinations","behaviour or language","remembering new things, gaps filled with made-up stories"],["Onset","gradual","sudden or in steps","gradual","gradual","after an acute phase"],["Course","steadily downhill","stepwise, also fluctuates during the day","fluctuates over hours and days","steady","usually persists"],["Typical age","from 65, rises steeply with age","from 65","mostly after 65","50 to 60","course sources give no age"],["Frequency","60 to 65 out of 100","20 to 30 out of 100","around 5 out of 100","3 to 9 out of 100","part of the roughly 10 secondary ones"],["What lasts a long time","old memories, music, feeling","memory better than in Alzheimer's","memory not in the foreground at first","memory and orientation","old memories, ability to hold a conversation"],["Physical signs","only late","paralysis, walking problems, speech and language problems","stiffness, small steps, falls","only late, then walking and swallowing","unsteady walking, eye movements"]],text:{was:"Dementia is an umbrella term, not a single disease. At the beginning the forms differ clearly: in which ability declines first, what the course looks like, and at what age it begins. Telling them apart is easiest at the beginning, and that is exactly when it matters most.",wie:"The reason for the differences can be seen in the model: each form starts in a different place. Alzheimer's in the medial (inner) temporal lobe with the hippocampus, frontotemporal dementia in the frontal lobes, the vascular forms wherever a blood vessel closes, Korsakoff syndrome in the diencephalon (mammillary bodies, thalamus). As long as only this one place is affected, you can see the difference in behaviour. The three starting points light up here at the same time.",warum:"The further the disease progresses, the more alike the forms become. The reason is simple: in the end it is no longer only the starting region that is affected but almost the whole cerebral cortex, and then the same abilities fail in all of them. On frontotemporal dementia, the German Alzheimer Society (Deutsche Alzheimer Gesellschaft, DAlzG) states explicitly: \u201CIn the later stage it is often no longer possible to distinguish it from Alzheimer's disease.\u201D In the severe stage, people with Alzheimer's dementia, dementia with Lewy bodies or frontotemporal dementia are completely dependent on care, no longer speak and have swallowing problems. For carers this means: the diagnosis helps above all early on; late on, it is the individual person who counts, not the label.",erkennen:["Telling them apart at the beginning: what declined first, and did it come suddenly or gradually?","Telling them apart in the middle: does it fluctuate over the day (vascular, Lewy) or go steadily downhill (Alzheimer's, frontotemporal)?","Late on, stop trying to tell them apart: the pictures become alike, and the question no longer helps anyone"],betreuung:["Pay attention to the differences early: they decide on medicines, treatment of risk factors and advice","Never judge the person by the label; two people with the same diagnosis need different things","If the picture does not fit one form, that is not an error in your thinking but often mixed dementia"]},quellen:[{t:"Ratgeber Demenz, Kap. 1.2 Formen und H\xE4ufigkeit (in German)",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Demenz \u2013 das Wichtigste, Kap. 1 und 2 (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft, 11. Auflage 2024 (Kursmaterial Modul 9)"},{t:"Abbildung 3: Ursachen der Demenzen (nach Schneider et al., Neurology 69: 2197-2204, 2007) (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft, \u201EDemenz \u2013 das Wichtigste\u201C, 11. Auflage 2024"},{t:"Infoblatt 11: Frontotemporale Demenz (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Infoblatt 1: Die H\xE4ufigkeit von Demenzerkrankungen (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt1_haeufigkeit_demenzerkrankungen_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Wernicke-Korsakoff-Syndrom (in German)",u:"https://www.msdmanuals.com/de-de/heim/st%C3%B6rungen-der-hirn-,-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/wernicke-korsakoff-syndrom",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022 (in German)",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"}]},{id:"mischform",name:"Mixed dementia",kurz:"several causes at once, above all Alzheimer's and blood vessels",gruppe:"Overview of the forms",anim:"",bilder:"mischform",gefaesse:!0,unter:"Alzheimer's and blood vessel damage in the same brain",zahlen:"By clinical estimate, about 15 out of 100 (BMG). But if brains are counted after death, mixed dementia is the most common group of all: 34 out of 100 Alzheimer's plus blood vessel disease, 10 out of 100 Alzheimer's plus Lewy bodies, together 44 out of 100, compared with only 30 out of 100 with pure Alzheimer's changes (Schneider et al. 2007, Abbildung 3 im DAlzG-Heft).",regionen:["hippocampus","schlaefenlappen","infarktHerde"],mit:["marklager","rindeGesamt"],text:{was:"Mixed dementia means: two causes lie side by side in the same brain. The most common combination is Alzheimer's disease and blood vessel damage. Alzheimer's together with Lewy bodies also occurs. In the model you can see both at once: the protein deposits around the hippocampus and temporal lobe, and also the patches of dead tissue left by the blocked vessels.",wie:"The two processes reinforce each other. The German Alzheimer Society (Deutsche Alzheimer Gesellschaft, DAlzG) describes it like this: blood vessel diseases often occur together with Alzheimer's disease, especially in people who develop the disease at an older age. If they are present as well, the Alzheimer's symptoms appear earlier and are more pronounced. So two half-sized injuries do not add up to half a dementia but to a more severe one.",warum:"Mixed dementia is not the special case; in the brain it is the normal case: under the microscope, two causes are found side by side in 44 out of 100 people who died with dementia, and pure Alzheimer's changes in only 30 out of 100. Clinically, a single diagnosis is still usually given. For carers this is the most important message of all: the vascular part can be influenced through the risk factors; the Alzheimer's part cannot be stopped, only its symptoms can be treated. Blood pressure, blood sugar, blood fats, atrial fibrillation, smoking and physical activity act on one half of the disease, even if the other half remains. That is why treating the blood vessels is worthwhile even when the diagnosis is Alzheimer's.",erkennen:["The picture does not fit any textbook: memory problems as in Alzheimer's, plus slowing down or walking problems","Gradual course with sudden deteriorations in between","Vascular risk factors in the medical history together with slowly developing forgetfulness"],betreuung:["Take vascular treatment seriously even when Alzheimer's has been diagnosed: it slows the treatable part","Have every sudden deterioration checked: it may belong to the vascular part or be a delirium","Do not wait for the one correct diagnosis: care is given for what the person needs today"]},quellen:[{t:"Abbildung 3: Ursachen der Demenzen (nach Schneider et al., Neurology 69: 2197-2204, 2007) (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft, \u201EDemenz \u2013 das Wichtigste\u201C, 11. Auflage 2024"},{t:"Ratgeber Demenz, Kap. 1.2 Formen und H\xE4ufigkeit (in German)",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Demenz \u2013 das Wichtigste, Kap. 1 und 2 (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft, 11. Auflage 2024 (Kursmaterial Modul 9)"},{t:"Infoblatt 3: Die Diagnose (Mischformen) (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt3_diagnose.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"}]},{id:"gruppe_neuro",name:"Neurodegenerative dementias",kurz:"the group: nerve cells die because of protein deposits",gruppe:"Neurodegenerative",anim:"alzheimer",bilder:"gruppe_neuro",istGruppe:!0,zahlen:"Around 80 out of 100 dementias are caused by neurodegenerative diseases (DAlzG). Alzheimer's disease alone accounts for about 60 to 65 out of 100 (BMG).",regionen:["rindeGesamt","hippocampus"],mit:["stirnlappen","hirnstamm"],text:{was:"Neurodegenerative means: nerve cells perish from within, not because of a problem with blood supply. The cause is misfolded proteins that are deposited in and between the cells: amyloid and tau in Alzheimer's, tau or TDP-43 in frontotemporal dementia, alpha-synuclein in dementia with Lewy bodies. Around four out of five dementias belong to this group, and most of them are Alzheimer's.",wie:"An adult brain has around 100 billion nerve cells, linked at more than 100 trillion points, a \u201Cneuron forest\u201D; every memory, every thought is a signal that travels across these connections. The process begins years to decades before the first symptoms. The deposits first disrupt exactly these connections, then the cells die and the affected area shrinks. Which form it is depends on where it begins: in the medial (inner) temporal lobe with the hippocampus (Alzheimer's), at the front in the frontal lobe or in the language centres (FTD), scattered through the cortex and brainstem (Lewy).",warum:"The onset is gradual and the course steadily progressive, without the steps of the vascular forms; the exception is dementia with Lewy bodies, which fluctuates strongly over the day. None of these diseases can be cured. Since April 2025 a first antibody, lecanemab (Leqembi), has been approved in the EU. It is meant to slow the decline in mild Alzheimer's disease at an early stage; it is an option for only some of those affected and can cause brain swelling and bleeding (EMA). Non-drug support works at every stage.",erkennen:["Gradual: the first signs are often noticed only in hindsight","Steadily worse, without sudden jumps","The pattern reveals the form: memory (Alzheimer's), behaviour or language (FTD), fluctuations and hallucinations (Lewy)"],betreuung:["Know the form: it determines what goes first and what lasts a long time","Use what remains: old memories, music, habits, feelings","Guide relatives towards advice and respite support early; it is a long road"]},quellen:[{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Brain Tour, Part 1: The Neuron Forest, Cell Signaling",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz (in German)",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Leqembi (Lecanemab): EU-Zulassung vom 15.04.2025, Anwendungsgebiet und Risiken",u:"https://www.ema.europa.eu/en/medicines/human/EPAR/leqembi",von:"Europ\xE4ische Arzneimittel-Agentur (EMA)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka) (in German)",u:"",von:"Aubisoka"}]},{id:"alzheimer",name:"Alzheimer's disease",kurz:"most common form, about two thirds",gruppe:"Neurodegenerative",anim:"alzheimer",zahlen:"About 60 to 65 out of 100 people with dementia (BMG), which makes it the most common form. The inherited form accounts for only 1 out of 100 of these (DAlzG). Important: pure Alzheimer's changes are found after death in only 30 out of 100; in a further 44 out of 100, Alzheimer's is present together with vascular or Lewy damage (Schneider et al. 2007).",regionen:["hippocampus","schlaefenlappen"],mit:["scheitellappen","rindeGesamt"],text:{was:"Alzheimer's disease is the most common cause of dementia. Two proteins build up: amyloid as plaques between the nerve cells, and tau as tangles (neurofibrillary tangles) inside the cells. The connections break, the cells die, the brain shrinks.",wie:"It begins in the medial (inner) temporal lobe, the memory area with the hippocampus, often twenty years or more before the diagnosis. Under the microscope: fragments of the amyloid protein are chemically \u201Csticky\u201D and clump together between the cells to form plaques; even small clusters of them block the passing of signals at the synapses and call in the immune system, which responds with inflammation. Inside the cell, the tau protein normally keeps the parallel transport strands straight; in Alzheimer's it collapses into twisted tangles, the strands fall apart, nutrients no longer arrive, the cell dies. From there the damage spreads into the temporal and parietal lobes (language, orientation), and finally across the whole cortex.",warum:"What dies first is lost first: remembering new things. Then words, routes, numbers, recognising people. In the end, speech, walking and swallowing are affected. On average the course lasts about eight years after the diagnosis (DAlzG); studies report average disease durations of just over three to just under twelve years (DAlzG, Infoblatt 1).",erkennen:["Early: new things do not stick, the same question several times, appointments are gone","Middle: finding words, getting lost, getting dressed, arithmetic; personality may change","Late: hardly any speech left, help with everything, swallowing problems"],betreuung:["Do not test memory; build on it instead: life story, music, photos","Simplify everyday life, give stimulation in measured doses, keep routines the same","Relatives are affected too: offer relief, name advice centres"]},quellen:[{t:"Infoblatt 2: Neurobiologie der Alzheimer-Krankheit (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt2_neurobiologie.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Abbildung 3: Ursachen der Demenzen (nach Schneider et al., Neurology 69: 2197-2204, 2007) (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft, \u201EDemenz \u2013 das Wichtigste\u201C, 11. Auflage 2024"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Alzheimer-Demenz (in German)",u:"https://www.gesundheitsinformation.de/alzheimer-demenz.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Anatomie des Gehirns (Lappen, Hippocampus, limbisches System) (in German)",u:"https://www.alzheimer-forschung.de/alzheimer/veraenderungen-im-gehirn/anatomie-des-gehirns/",von:"Alzheimer Forschung Initiative e.V."},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka) (in German)",u:"",von:"Aubisoka"}]},{id:"ftd_verhalten",name:"FTD, behavioural variant",kurz:"Frontotemporal: personality and behaviour first",gruppe:"Neurodegenerative",anim:"ftd",bilder:"ftd",vergleich:[["","Behavioural variant","Language variants"],["What is noticed first","personality, tactlessness, drive","words are missing or lose their meaning"],["Where in the brain","frontal lobes and front part of the temporal lobe","front part of the temporal lobe and language centres"],["Memory","good for a long time","good for a long time"],["Insight","mostly absent","course sources say nothing on this"],["Mistaken for","depression, burnout, a \u201Cdifficult character\u201D","easily overlooked or interpreted as a mental disorder"],["Later in the course","language, then memory, walking, swallowing","in addition, personality and behaviour"],["Very late","often no longer distinguishable from Alzheimer's disease","often no longer distinguishable from Alzheimer's disease"]],zahlen:"All three subtypes together: 3 to 9 out of 100 people with dementia (DAlzG, Infoblatt 11). But in people under 65 it is just as common as Alzheimer's disease. Men and women are affected equally often. Inherited in 10 out of 100 cases.",regionen:["stirnlappen","schlaefenlappen"],mit:["sprachzentren"],text:{was:"In the behavioural variant of frontotemporal dementia, nerve cells die in the frontal lobes and in the front part of the temporal lobe. The average age of onset is between 50 and 60, and the range runs from 20 to 85. The condition used to be called Pick's disease; this name is no longer used today. At first it is easily mistaken for depression, burnout or a \u201Cdifficult character\u201D.",wie:"Three different proteins can clump together in the cells: most often TDP-43 (50 to 55 out of 100 cases), then tau (40 to 45), rarely FUS (5 to 10). However, the symptoms are decided not by the type of clump but by where in the cerebral cortex the clumps are. Memory stays good for a long time, but the areas that control behaviour fail. In about one in ten cases the cause is an inherited change.",warum:"The frontal lobe is the brake: if it fails, the person becomes superficial and unconcerned, neglects duties, withdraws or becomes tactless and irritable, eats to excess (above all sweet things), develops rituals and loses insight into the illness: most consider themselves healthy. Speech and language problems are added only as the disease goes on, and later memory problems, incontinence, and problems with walking and swallowing. The disease lasts eight years on average, with very rapid courses of two years and very slow ones of fifteen years. For relatives this is often harder to bear than forgetfulness.",erkennen:["Behaviour tips before memory does: over-familiarity, lack of consideration, apathy","Cravings, above all for sweet things, rituals, constantly repeated actions, neglected personal hygiene","No insight into the illness: the person considers themselves healthy","Mistakes are noticed at work long before anyone thinks of dementia"],betreuung:["Understand the behaviour as illness, do not take it personally, explain this to the relatives","Clear away triggers and temptations (sweet things, money), keep routines clear","Alzheimer's medicines do not work here; only the behavioural symptoms are treated","When the person withdraws, offer activity (a walk, music, art); when they are restless, offer physical exercise","Early advice: those affected are often still working, and their families are young; there are dedicated groups for relatives of people with FTD"]},quellen:[{t:"Infoblatt 11: Frontotemporale Demenz (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka) (in German)",u:"",von:"Aubisoka"}]},{id:"ftd_sprache",name:"FTD, language variants",kurz:"Frontotemporal: semantic dementia, non-fluent aphasia",gruppe:"Neurodegenerative",anim:"ftd",bilder:"ftd_sprache",vergleich:[["","Behavioural variant","Language variants"],["What is noticed first","personality, tactlessness, drive","words are missing or lose their meaning"],["Where in the brain","frontal lobes and front part of the temporal lobe","front part of the temporal lobe and language centres"],["Memory","good for a long time","good for a long time"],["Insight","mostly absent","course sources say nothing on this"],["Mistaken for","depression, burnout, a \u201Cdifficult character\u201D","easily overlooked or interpreted as a mental disorder"],["Later in the course","language, then memory, walking, swallowing","in addition, personality and behaviour"],["Very late","often no longer distinguishable from Alzheimer's disease","often no longer distinguishable from Alzheimer's disease"]],zahlen:"Part of the same 3 to 9 out of 100 as the behavioural variant (DAlzG, Infoblatt 11). Our sources do not say how the three subtypes are divided among themselves.",regionen:["sprachzentren","schlaefenlappen"],mit:["stirnlappen"],text:{was:"Two of the three subtypes of frontotemporal disease first affect language, not behaviour: semantic dementia and progressive non-fluent aphasia. The loss of cells is in the front part of the temporal lobe and in the language centres. Memory, thinking ability, orientation and everyday life are preserved for a long time.",wie:"Non-fluent aphasia: the person can hardly find words any more, speaking is laborious, with errors in grammar and pronunciation; memory, thinking and orientation are preserved for a long time. Semantic dementia: the person speaks fluently and with correct grammar, but their vocabulary shrinks and the meaning of words is lost, and later also the ability to recognise familiar faces.",warum:"Because memory and behaviour seem normal at first, the disease is easily overlooked or interpreted as a mental disorder. As it goes on, most people also develop changes in personality and behaviour like those in the behavioural variant. In the later stage it is often no longer possible to distinguish it from Alzheimer's disease.",erkennen:["Speech falters, is an effort, is grammatically wrong (non-fluent aphasia)","Fluent, but \u201CWhat is a fork?\u201D: words lose their meaning (semantic dementia)","Memory for events and orientation stay good for a long time"],betreuung:["Allow time, do not supply the words; offer yes-or-no questions and pointing","Pictures, gestures, objects as a bridge","Use the good memory: routines and familiar things carry everyday life"]},quellen:[{t:"Infoblatt 11: Frontotemporale Demenz (sprachbetonte Varianten) (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt11_frontotemporale_demenz.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka) (in German)",u:"",von:"Aubisoka"}]},{id:"lewy",name:"Dementia with Lewy bodies",kurz:"Fluctuations, hallucinations, signs of Parkinson's",gruppe:"Neurodegenerative",anim:"lewy",zahlen:"Around 5 out of 100 people with dementia (DAlzG, Infoblatt 14). The estimates vary widely: up to 15 out of 100 in clinics, under 10 in the general population. Men are probably affected more often than in Alzheimer's.",regionen:["rindeGesamt","hirnstamm"],mit:["sehrinde","schwarzeSubstanz"],text:{was:"In dementia with Lewy bodies, clumps of protein (alpha-synuclein, the \u201CLewy bodies\u201D) are deposited in nerve cells of the cerebral cortex and the brainstem. It affects about 5 out of 100 people with dementia and is closely related to Parkinson's disease.",wie:"The same bodies that hit the movement cells in the brainstem in Parkinson's are here also found in the cortex. That is why dementia and signs of Parkinson's (stiffness, small steps, tremor) appear side by side, visual processing is disturbed early and alertness fluctuates.",warum:"Three hallmarks: Mental performance and alertness fluctuate over hours or days. Very vivid, detailed hallucinations (people, animals). Signs of Parkinson's. In addition, often behaviour during dream sleep (REM sleep) and falls. Dangerous: some sedatives (classic neuroleptics) are poorly tolerated.",erkennen:["Clear one day, confused the next; lapses lasting minutes","Sees people or animals that are not there; not always threatening, but usually unsettling","Stiff walk, small steps, falls, hitting out and talking during sleep"],betreuung:["Write down fluctuations and hallucinations and report them to the doctor; no neuroleptics without specialist knowledge","When hallucinations occur, stay calm, do not contradict, provide light and a clear view of the room","Prevent falls, allow time for walking and eating"]},quellen:[{t:"Infoblatt 14: Lewy-K\xF6rperchen-Demenz (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14_lewy-koerperchen-demenz_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Infoblatt 14a: Lewy-K\xF6rperchen im Alltag (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt14a_lewy_alltag.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka) (in German)",u:"",von:"Aubisoka"}]},{id:"stadium_leicht",name:"Mild dementia",kurz:"Stage 1: memory, occasional help",gruppe:"Course: the three stages",anim:"alzheimer",bilder:"stadium_leicht",stadium:1,zahlen:"The mild and moderate stages together usually last 2 to 10 years (alz.org, Brain Tour Teil 2).",regionen:["hippocampus"],mit:["schlaefenlappen"],text:{was:"The threshold to dementia has been crossed as soon as everyday life shows limitations. In the mild stage, memory problems are in the foreground: new things are not retained, words are missing, grasping things, planning and problem-solving become harder, and orientation in time and place becomes uncertain.",wie:"In the brain, so far it is mainly the medial (inner) temporal lobe with the hippocampus that is affected, the area for learning and memory; from the outside the brain looks almost normal. The changes in the tissue have often begun 20 years earlier. The mild and the moderate stage together usually last 2 to 10 years. Familiar activities are still manageable, with occasional help. Demanding tasks such as organising the household, managing a bank account or travelling need support; working in a job is usually no longer possible.",warum:"Those affected notice their decline, although not to its full extent. Common reactions: anger, fear, shame, low mood, withdrawal, less activity. In Germany, legal capacity to enter into contracts and to make a will (Gesch\xE4ftsf\xE4higkeit and Testierf\xE4higkeit) is as a rule still intact. Fitness to drive may still be intact, but it must be checked (DAlzG, BMG). Now is the time to settle advance planning and wishes.",erkennen:["The same question several times, appointments and conversations are gone, reminder notes everywhere","Finding words falters, simpler words and shorter sentences","Withdrawal from hobbies and social contacts, low mood"],betreuung:["Support independence: calendar, notes, door signs, fixed routines","Take feelings seriously; do not quiz, do not correct","Sort out a lasting power of attorney (in Germany: Vorsorgevollmacht), an advance directive (in Germany: Patientenverf\xFCgung) and the person's wishes now, while the person can still do so themselves"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Stadien der Demenz (Brosch\xFCre) (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz (in German)",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"}]},{id:"stadium_mittel",name:"Moderate dementia",kurz:"Stage 2: help with simple everyday tasks",gruppe:"Course: the three stages",anim:"alzheimer",bilder:"stadium_mittel",stadium:2,zahlen:"The mild and moderate stages together usually last 2 to 10 years (alz.org, Brain Tour Teil 2).",regionen:["hippocampus","schlaefenlappen","scheitellappen"],mit:["stirnlappen","sprachzentren"],text:{was:"The problems are so marked that even simple everyday tasks need help: washing, dressing, using the toilet, eating and drinking. Old memories fade, close relatives are no longer reliably named, the sense of time and place is lost, speech becomes unclear and poor in content. Living independently is no longer possible.",wie:"The decline has reached the temporal and parietal lobes: the areas of the cortex for speech, understanding language and the sense of space (alz.org). The brain shrinks visibly. There are also marked changes in behaviour: lack of drive, restlessness, irritability, sometimes aggression, less often delusions or hallucinations. Incontinence and seizures can also occur.",warum:"Certain abilities last surprisingly long: songs, music, poems, familiar things done with the hands, the feel for mood and tone. A sensitive approach, reminiscence therapy and music therapy, and physical activity ease the symptoms and improve well-being.",erkennen:["Clothes put on the wrong way round, cutlery no longer used properly","Gets lost in familiar surroundings, does not know the time of day or the date","Restlessness, wandering off, irritability, day and night reversed"],betreuung:["Show the movements and do them alongside the person instead of explaining, one thing at a time","Reach through feeling and music what can no longer be reached through words","Protection against wandering off, trip hazards, continence care: make everyday life safe"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Stadien der Demenz (Brosch\xFCre) (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz (in German)",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"}]},{id:"stadium_schwer",name:"Severe dementia",kurz:"Stage 3: completely dependent on care",gruppe:"Course: the three stages",anim:"alzheimer",bilder:"stadium_schwer",stadium:3,zahlen:"The severe stage usually lasts 1 to 5 years (alz.org). Life expectancy after the diagnosis is about eight years on average (DAlzG).",regionen:["rindeGesamt","hippocampus"],mit:["hirnstamm"],text:{was:"In the severe stage, those affected are completely dependent on care. Communication through speech is no longer possible, family members are no longer recognised. Being confined to bed, stiffening of the limbs, swallowing problems, problems with nutrition and loss of control over bladder and bowel are common.",wie:"Almost the whole cortex is damaged and the cerebrum has shrunk markedly; the tissue has far fewer nerve cells and synapses than a healthy brain. The severe stage usually lasts 1 to 5 years. When the areas for swallowing and movement fail, the body becomes vulnerable to infections: the most common cause of death is pneumonia. Life expectancy after the diagnosis is about eight years on average, and the course varies greatly from case to case.",warum:"What remains is the awareness of closeness, touch, voice, music and smells. Care now means: well-being, freedom from pain, dignity. In this phase relatives need a particularly great deal of relief and support.",erkennen:["No words any more, but a response to voice and touch","Swallowing problems, coughing while eating, weight loss","Confined to bed, stiff joints, risk of pressure sores"],betreuung:["Reach the person through the senses: touch, a familiar voice, music, scents","Give food and drink safely, watch the swallowing, provide mouth care","Position, move, protect the skin; recognise pain from facial expression and restlessness"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Stadien der Demenz (Brosch\xFCre) (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz (in German)",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Brain Tour, Part 2: Alzheimer's Effects (Plaques, Tangles, Progression)",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour-part-2",von:"Alzheimer's Association (alz.org), Brain Tour"}]},{id:"gruppe_vask",name:"Vascular dementias",kurz:"the group: blood vessels become blocked, tissue dies",gruppe:"Vascular (caused by the blood vessels)",anim:"vaskulaer",bilder:"gruppe_vask",istGruppe:!0,gefaesse:!0,zahlen:"About 20 to 30 out of 100 people with dementia (BMG). The second most common group after the neurodegenerative forms.",regionen:["infarktGross","infarktHerde","marklager"],mit:[],text:{was:"Vascular means caused by the blood vessels: brain tissue dies because it no longer receives blood. One large vessel becomes blocked (dementia after a stroke), or many small ones (multi-infarct dementia), or the finest vessels in the white matter thicken over years (Binswanger's disease). Vascular dementias are the second most common form and are often mixed with Alzheimer's.",wie:"The brain depends on one of the densest networks of blood vessels in the body: with every heartbeat, 20 to 25 percent of the blood goes to the brain, and its cells use about 20 percent of the oxygen and energy. The arteries are a tree that branches out over the whole surface and dips down into the depths. Where a branch becomes blocked, the area behind it is damaged or dies (Stiftung Gesundheitswissen). The underlying causes: arteriosclerosis, high blood pressure, diabetes, atrial fibrillation, smoking.",warum:"Unlike the neurodegenerative forms, it often begins suddenly and progresses in steps after each new event, with plateaus in between, and performance fluctuates markedly, even within a single day. There are physical signs as well: paralysis, numbness, walking problems.",erkennen:["Sudden onset, or a jump after a stroke","Stepwise course, strong fluctuations during the day","Neurological signs: on one side of the body, walking, speech; vascular risk factors in the medical history"],betreuung:["Every sudden deterioration is an emergency: call your local emergency number (112 in the EU)","Protecting the blood vessels is protecting against dementia: blood pressure, blood sugar, blood fats, physical activity, stopping smoking, prescribed medicines taken reliably (DAlzG)","Rehabilitation and speech and language therapy are worthwhile; improvements are possible"]},quellen:[{t:"Brain Tour, Part 1: Supply Lines",u:"https://www.alz.org/alzheimers-dementia/what-is-alzheimers/brain-tour",von:"Alzheimer's Association (alz.org), Brain Tour"},{t:"Ratgeber Demenz, Kap. 1.2.1 Alzheimer-Demenz (in German)",u:"",von:"Bundesministerium f\xFCr Gesundheit (Kursmaterial Modul 9)"},{t:"Schlaganfall (in German)",u:"https://www.gesundheitsinformation.de/schlaganfall.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Demenzformen (in German)",u:"https://www.wegweiser-demenz.de/wwd/medizinisches/demenzformen/weitere-demenzformen--180204",von:"Wegweiser Demenz (BMFSFJ)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"}]},{id:"schlaganfall",name:"Dementia after a stroke",kurz:"vascular: one large area fails",gruppe:"Vascular (caused by the blood vessels)",anim:"vaskulaer",bilder:"dz_schlaganfall",gefaesse:!0,zahlen:"Part of the vascular group (together 20 to 30 out of 100, BMG). Our sources do not say how much of this is accounted for by this subtype.",regionen:["infarktGross"],mit:["sprachzentren","bewegungsrinde"],text:{was:"Vascular dementias are caused by problems with blood supply; they are the second most common form (about one in five). After a major stroke, dementia can develop within six months (MSD Manual): the entire area supplied by one brain artery has died.",wie:"A clot blocks a brain artery (or a vessel bursts). Behind it the tissue receives no oxygen and dies. Which ability is lost depends solely on where the area lies: speech, movement of one side, vision, attention.",warum:"Unlike Alzheimer's, it begins suddenly and progresses in steps: after each further stroke it gets worse, and in between it stays stable. Memory problems are often less in the foreground than problems with speech and language, attention and drive, and mood fluctuates.",erkennen:["Sudden onset, often with paralysis, numbness, speech and language problems (BMG)","Stepwise course instead of gradual","Emotional outbursts that cannot be held back: crying or laughing for no reason (MSD Manual)"],betreuung:["Every new loss of function is an emergency: call your local emergency number (112 in the EU)","Lowering the risk continues to help: blood pressure, blood sugar, smoking, physical activity, medicines taken regularly","Support rehabilitation and speech and language therapy; progress is possible"]},quellen:[{t:"Schlaganfall (in German)",u:"https://www.gesundheitsinformation.de/schlaganfall.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Demenzformen (in German)",u:"https://www.wegweiser-demenz.de/wwd/medizinisches/demenzformen/weitere-demenzformen--180204",von:"Wegweiser Demenz (BMFSFJ)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka) (in German)",u:"",von:"Aubisoka"}]},{id:"multiinfarkt",name:"Multi-infarct dementia",kurz:"vascular: many small strokes",gruppe:"Vascular (caused by the blood vessels)",anim:"vaskulaer",bilder:"multiinfarkt",gefaesse:!0,zahlen:"Part of the vascular group (together 20 to 30 out of 100, BMG). Our sources do not say how much of this is accounted for by this subtype.",regionen:["infarktHerde"],mit:["rindeGesamt"],text:{was:"In multi-infarct dementia, many small strokes add up, each one often unnoticed on its own. Bit by bit a patchwork of dead areas forms in the cortex and white matter, until the performance of the brain as a whole declines.",wie:"Clots or deposits block brain arteries; medium-sized vessels are affected, and each blockage leaves an infarct in the cortex (MSD Manual). The course advances in distinct steps. The underlying cause: arteriosclerosis, high blood pressure, diabetes, smoking, heart rhythm disorders.",warum:"The course is stepwise: deterioration in episodes, then a plateau. Which abilities suffer is a mixed picture, because the damaged spots are scattered. Mixed dementia with Alzheimer's is common.",erkennen:["Worse in episodes, stable in between","Scattered losses of function: sometimes speech, sometimes walking, sometimes attention","Known risk factors in the medical history: high blood pressure, atrial fibrillation, diabetes"],betreuung:["Treating the heart and circulation is treating the dementia: have blood pressure, blood sugar and heart rhythm brought under control by a doctor (DAlzG)","Have every new deterioration checked by a doctor","Physical activity, drinking fluids, stopping smoking: the progression can be slowed"]},quellen:[{t:"Vaskul\xE4re Demenz (Vortrag, Video) (in German)",u:"",von:"Vortrag \u201EDemenz: die vaskul\xE4re Demenz\u201C (NotebookLM-Quelle des Kurses)"},{t:"Demenzformen (in German)",u:"https://www.wegweiser-demenz.de/wwd/medizinisches/demenzformen/weitere-demenzformen--180204",von:"Wegweiser Demenz (BMFSFJ)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"},{t:"Begleittext f\xFCr Kursteilnehmer, Kap. 10.2 \u201EDemenz aus medizinischer Sicht\u201C (Aubisoka) (in German)",u:"",von:"Aubisoka"}]},{id:"binswanger",name:"Binswanger's disease",kurz:"vascular: the white matter beneath the cortex",gruppe:"Vascular (caused by the blood vessels)",anim:"binswanger",gefaesse:!0,zahlen:"Part of the vascular group (together 20 to 30 out of 100, BMG). Our sources do not say how much of this is accounted for by this subtype.",regionen:["marklager"],mit:["stirnlappen"],text:{was:"In Binswanger's disease (subcortical vascular dementia), the smallest vessels deep in the brain are damaged. It is not the cortex that is affected but the layer beneath it: the white matter, in which the long nerve fibres run with their insulating layer.",wie:"Decades of high blood pressure and arteriosclerosis thicken the fine arteries in the white matter. The fibres are poorly supplied, and nerve fibres and their insulating layer (myelin) are lost in scattered places (MSD Manual). On an MRI scan this shows up as damage to the white matter around the ventricles (MSD Manual).",warum:"Because it is the connections that suffer, not the cortex, everything becomes slow: thinking, drive, walking. Typical are walking problems and falls, problems holding urine, speech and language problems and lack of drive (Stiftung Gesundheitswissen, MSD Manual), while memory is less noticeable at first.",erkennen:["Unsteady walk, falls","Early bladder weakness, emotional outbursts, slowed thinking","Long history of high blood pressure"],betreuung:["Blood pressure is the lever: medicines taken reliably, accompany the person to check-ups","Make walking safe (wheeled walking frame, clear paths), plan trips to the toilet","Accept the slowing down: give time, do not rush, break tasks into small steps"]},quellen:[{t:"Vaskul\xE4re Demenz (Vortrag, Video) (in German)",u:"",von:"Vortrag \u201EDemenz: die vaskul\xE4re Demenz\u201C (NotebookLM-Quelle des Kurses)"},{t:"Bluthochdruck (in German)",u:"https://www.gesundheitsinformation.de/bluthochdruck.html",von:"gesundheitsinformation.de (IQWiG)"},{t:"Vaskul\xE4re Demenz (Binswanger, Multiinfarkt, nach Schlaganfall), Stand Februar 2025 (in German)",u:"https://www.msdmanuals.com/de/profi/neurologische-krankheiten/delir-und-demenz/vaskul%C3%A4re-demenz",von:"MSD Manual, Profi-Ausgabe"}]},{id:"gruppe_sek",name:"Secondary dementias",kurz:"the group: result of another illness, partly treatable",gruppe:"Secondary (result of other causes)",anim:"korsakow",bilder:"gruppe_sek",istGruppe:!0,zahlen:"About 10 out of 100 of all dementias (BMG). Some are treatable, but in fewer than 2 out of 100 of all dementias can the cause really be removed (DAlzG).",regionen:["zwischenhirn","hippocampus"],mit:["rindeGesamt"],text:{was:"Secondary means: the dementia is the result of another illness or of a deficiency. In this tool, Korsakoff syndrome (vitamin B1 deficiency, mostly due to alcohol) stands for this group. Delirium must be distinguished from it, the acute state of confusion with a physical cause: it is not a form of dementia but is easily mistaken for one (DAlzG). Severe depression can also look like dementia.",wie:"The nerve cells are not diseased in themselves but are disturbed from outside: a deficiency, a poison, a metabolic disorder or an acute illness throws them out of rhythm. If the cause is recognised and treated, the condition can improve or at least not get any worse.",warum:"That is exactly why the diagnosis is so important: it can uncover a treatable cause. Delirium, for example, develops acutely, fluctuates strongly over the day and is in principle treatable; it is easily mistaken for dementia, or it comes on top of a dementia.",erkennen:["Onset rapid or linked to an event: infection, hospital stay, new medicine, fall","Alertness and attention fluctuate strongly over the day (delirium)","Medical history: alcohol, malnutrition, many medicines"],betreuung:["Have every new episode of confusion checked by a doctor; do not dismiss it as \u201Cjust dementia\u201D","Keep an eye on fluids, food, vitamins and the medication plan","After the cause has been treated: actively encourage whatever comes back"]},quellen:[{t:"Demenz \u2013 das Wichtigste: Bedeutung der Diagnose, Delir (Brosch\xFCre) (in German)",u:"",von:"Deutsche Alzheimer Gesellschaft (Kursmaterial Modul 9)"},{t:"Infoblatt 1: Die H\xE4ufigkeit von Demenzerkrankungen (in German)",u:"https://www.deutsche-alzheimer.de/fileadmin/Alz/pdf/factsheets/infoblatt1_haeufigkeit_demenzerkrankungen_dalzg.pdf",von:"Deutsche Alzheimer Gesellschaft (Infoblatt)"}]},{id:"korsakow",name:"Korsakoff syndrome",kurz:"secondary: vitamin B1 deficiency, mostly alcohol",gruppe:"Secondary (result of other causes)",anim:"korsakow",zahlen:"Belongs to the secondary forms (together about 10 out of 100, BMG). Around 8 out of 10 people with untreated Wernicke encephalopathy develop Korsakoff syndrome (MSD Manual).",regionen:["zwischenhirn","hippocampus"],mit:["kleinhirn"],text:{was:"Korsakoff syndrome is a secondary dementia: the cause is a severe lack of vitamin B1 (thiamine), mostly due to years of alcohol use with an unbalanced diet, less often due to stomach operations, starvation or other malnutrition (MSD Manual). Alcohol itself is not the direct cause; the vitamin deficiency is.",wie:"Without vitamin B1, cells die in the diencephalon, above all in the mammillary bodies and the thalamus, and also in midline structures of the cerebellum (MSD Manual); these are memory structures that work together with the hippocampus. Before this there is often an acute phase (Wernicke encephalopathy) with confusion, eye movement problems and unsteady walking, which can be treated with high-dose vitamin B1. If that comes too late, the end state remains.",warum:"New things are no longer stored: what happened five minutes ago is gone, while things from long ago are preserved. That is exactly why those affected often seem completely normal in conversation, can keep up social contacts and talk coherently, even though they do not remember the last few minutes. They fill the gaps, without meaning to, with made-up stories (confabulation). Despite treatment, the symptoms mostly persist and do not subside (MSD Manual).",erkennen:["Ability to retain new things almost nil, old memories intact","Made-up but convincingly told stories to fill the gaps","Unsteady, stumbling walk, alcohol in the medical history"],betreuung:["Make sure of vitamin B1 and nutrition, support abstinence from alcohol: the condition can stabilise","Do not treat confabulations as lies; calmly set the facts right without shaming the person","Fixed structure, notes, repetition: familiar things carry everyday life"]},quellen:[{t:"Wernicke-Korsakoff-Syndrom (in German)",u:"https://www.msdmanuals.com/de-de/heim/st%C3%B6rungen-der-hirn-,-r%C3%BCckenmarks-und-nervenfunktion/funktionsst%C3%B6rungen-des-gehirns/wernicke-korsakoff-syndrom",von:"MSD Manual, Ausgabe f\xFCr Patienten"},{t:"Wernicke-Enzephalopathie (betroffene Hirnstrukturen), Stand Dezember 2022 (in German)",u:"https://www.msdmanuals.com/de/profi/spezielle-fachgebiete/freizeitdrogen-und-rauschmittel/pseudoenzephalitis-wernicke",von:"MSD Manual, Profi-Ausgabe"},{t:"Alkohol: Folgen f\xFCr die Gesundheit (in German)",u:"https://www.gesundheitsinformation.de/alkohol.html",von:"gesundheitsinformation.de (IQWiG)"}]}],gruppen:["Overview of the forms","Neurodegenerative","Course: the three stages","Vascular (caused by the blood vessels)","Secondary (result of other causes)"],namen:{stirnlappen:"Frontal lobe",scheitellappen:"Parietal lobe",schlaefenlappen:"Temporal lobe",hinterhauptslappen:"Occipital lobe",hippocampus:"Hippocampus",kleinhirn:"Cerebellum",hirnstamm:"Brainstem",sprachzentren:"Language centres (left)",bewegungsrinde:"Motor cortex",schwarzeSubstanz:"Substantia nigra",marklager:"White matter",zwischenhirn:"Diencephalon (thalamus, mammillary bodies)",rindeGesamt:"Entire cerebral cortex",infarktHerde:"Many small infarcts",infarktGross:"Stroke area",sehrinde:"Visual cortex"}};var vf={_hinweis:"Neuer Eintrag vom 02.12.2026 (nicht aus der alten gepr\xFCften Fassung). Jede Aussage steht in einer der Quellen unten, gelesen am 02.12.2026.",gruppe:"Forschung und Behandlung",eintraege:[{id:"forschung",name:"Forschung: fr\xFCher, heute, morgen",kurz:"warum Amyloid allein nicht reichte und woran Coburg arbeitet",art:"forschung",regionen:["hippocampus","schlaefenlappen"],mit:["rindeGesamt"],zeigt:"alzheimer",text:{was:"Lange galt: Wer die Amyloid-Plaques entfernt, h\xE4lt die Krankheit auf. \xDCber viele Jahre wurden Wirkstoffe gegen Beta-Amyloid entwickelt und in Studien gepr\xFCft. Sie erzielten kaum konkrete Behandlungserfolge (Alzheimer Forschung Initiative). Der Erkl\xE4rfilm der Alzheimer Forschung Initiative von 2013 h\xE4lt diesen Stand fest: Therapieans\xE4tze zum Abbau der Plaques seien in klinischen Studien mehrfach gescheitert. Behandeln lie\xDFen sich lange nur die Symptome (Hochschule Coburg).",wie:"Seit 2025 sind in der EU zwei Antik\xF6rper gegen Amyloid zugelassen: Lecanemab und Donanemab. Sie bauen Ablagerungen ab und kommen nur im Fr\xFChstadium infrage. In den Studien verlangsamte sich das Fortschreiten um etwa 30 Prozent (DGPPN und DGN). Der Effekt ist nicht so deutlich wie erhofft, die Mittel sind teuer, haben Nebenwirkungen und m\xFCssen sehr fr\xFCh gegeben werden (Hochschule Coburg). Der Gemeinsame Bundesausschuss sah im Februar 2026 f\xFCr Lecanemab keinen Zusatznutzen. Heilen kann keines der Mittel.",warum:"Weil Amyloid allein nicht die L\xF6sung brachte, r\xFCckt das zweite Eiwei\xDF in den Blick: Tau. Seine krankhaften Ver\xE4nderungen passen besser zum Verlauf der Krankheit (Alzheimer Forschung Initiative). An der Hochschule Coburg sucht die Arbeitsgruppe von Professorin Susanne Aileen Funke nach kleinen Eiwei\xDFwirkstoffen, sogenannten Peptiden, die sich an Tau heften und verhindern, dass es verklumpt. Gefunden wurden sie mit dem Phagen-Display-Verfahren. Phagen sind Viren, die nur Bakterien befallen. Im Labor tr\xE4gt jeder Phage ein anderes Eiwei\xDFst\xFCck auf seiner H\xFClle, und herausgefischt werden die, die am Tau haften bleiben. Die Phagen sind also das Suchwerkzeug, nicht das Medikament. Zwei Peptide docken an den entscheidenden Stellen des Tau-Proteins an. Im Reagenzglas und in ersten Zellkulturen hemmen sie die giftige Verklumpung (Hochschule Coburg, Mai 2024).",erkennen:["Versuche am Menschen gibt es mit den Coburger Peptiden noch nicht. Neuere ver\xF6ffentlichte Ergebnisse als die von 2024 liegen nicht vor (Stand der Recherche: Dezember 2026)","Es ist angewandte Grundlagenforschung, noch weit entfernt von einem Medikament. Wird eines daraus, dauert das nach Einsch\xE4tzung der Forscherin noch zehn bis f\xFCnfzehn Jahre","Als N\xE4chstes geplant: Tests an M\xE4usen mit Alzheimer-Ver\xE4nderungen und Partner f\xFCr die Weiterentwicklung","Was im Reagenzglas gelingt, muss im Gehirn eines Menschen nicht genauso ablaufen","Auch anderswo r\xFCckt Tau in den Blick: Im Jahr 2026 wurden Daten zu einem Wirkstoff vorgestellt, der die Bildung von Tau drosselt. Das Hauptziel der Studie wurde verfehlt, einzelne Messwerte fielen g\xFCnstig aus. Erst eine gro\xDFe Studie kann zeigen, ob das tr\xE4gt"],betreuung:["Keine falschen Hoffnungen wecken: Ein heilendes Medikament gibt es bisher nicht","Angeh\xF6rige fragen oft nach neuen Mitteln. Die Antik\xF6rper kommen nur im Fr\xFChstadium und nur f\xFCr einen Teil der Betroffenen infrage. Die Entscheidung geh\xF6rt in die fach\xE4rztliche Praxis","Was heute hilft, ist bekannt: ein einf\xFChlsamer Umgang, Bewegung, Musik und Erinnerungsarbeit. Das wirkt in jedem Stadium"]},quellen:[{t:"Aufbruchstimmung in der Alzheimer-Forschung (17.05.2024)",u:"https://www.hs-coburg.de/news/aufbruchstimmung-in-der-alzheimer-forschung/",von:"Hochschule Coburg"},{t:"Das Tau-Protein als therapeutisches Ziel (Projektdatenbank)",u:"https://www.alzheimer-forschung.de/forschung/forschungsprojekte/projektdatenbank/projekt/das-tau-protein-als-therapeutisches-ziel/",von:"Alzheimer Forschung Initiative e.V."},{t:"Selection of tau monomer specific peptides as a potential therapeutic approach (Forschungsprojekt)",u:"https://forschung.hs-coburg.de/de/forschungsprojekt/498-alzheimer",von:"Hochschule Coburg"},{t:"Potent Tau Aggregation Inhibitor D-Peptides Selected against Tau-Repeat 2 Using Mirror Image Phage Display (2021)",u:"https://pubmed.ncbi.nlm.nih.gov/34375027/",von:"Malhis et al., Hochschule Coburg"},{t:"Demenzen: Aktualisierte S3-Leitlinie ordnet neue Antik\xF6rpertherapien ein (09.03.2026)",u:"https://www.dgppn.de/presse/pressemitteilungen/pressemitteilungen-2026/demenzen-aktualisierte-s3-leitlinie-ordnet-neue-antikoerpertherapien-ein.html",von:"DGPPN und DGN"},{t:"Alzheimer: Eine dreidimensionale Entdeckungsreise (Film, 2013)",u:"https://www.youtube.com/watch?v=paquj8hSdpc",von:"Alzheimer Forschung Initiative e.V."},{t:"Alzheimer's drug targets tau protein in promising clinical trial (25.11.2026)",u:"https://medicalxpress.com/news/2026-11-alzheimer-drug-tau-protein-clinical.html",von:"The Conversation, \xFCber Medical Xpress"}]}]};var _f={_hinweis:"New entry of 2 December 2026 (not part of the older reviewed texts). Every statement is found in one of the sources below, read on 2 December 2026.",gruppe:"Research and treatment",eintraege:[{id:"forschung",name:"Research: yesterday, today, tomorrow",kurz:"why amyloid alone was not enough and what Coburg is working on",art:"forschung",regionen:["hippocampus","schlaefenlappen"],mit:["rindeGesamt"],zeigt:"alzheimer",text:{was:"For a long time, the view was: whoever removes the amyloid plaques stops the disease. Over many years, active substances against beta-amyloid were developed and tested in studies. They achieved hardly any concrete treatment successes (Alzheimer Forschung Initiative). The 2013 explanatory film by the Alzheimer Forschung Initiative records this state of knowledge: according to the film, treatment approaches to break down the plaques had failed several times in clinical studies. For a long time, only the symptoms could be treated (Hochschule Coburg).",wie:"Two antibodies against amyloid have been approved in the EU since 2025: lecanemab and donanemab. They break down deposits and are an option only in the early stage. In the studies, progression slowed by about 30 per cent (DGPPN und DGN). The effect is not as clear as hoped, the medicines are expensive, have side effects and have to be given very early (Hochschule Coburg). In Germany, the Federal Joint Committee (G-BA) saw no added benefit for lecanemab in February 2026. None of the medicines can cure the disease.",warum:"Because amyloid alone did not bring the solution, attention is turning to the second protein: tau. Its abnormal changes match the progression of the disease better (Alzheimer Forschung Initiative). At Hochschule Coburg, the research group of Professor Susanne Aileen Funke is looking for small protein-based active substances, known as peptides, that attach to tau and prevent it from clumping. They were found using phage display. Phages are viruses that infect only bacteria. In the laboratory, each phage carries a different piece of protein on its coat, and the ones that stick to tau are fished out. So the phages are the search tool, not the medicine. Two peptides dock onto the decisive sites of the tau protein. In the test tube and in first cell cultures, they inhibit the toxic clumping (Hochschule Coburg, May 2024).",erkennen:["There are no trials in humans with the Coburg peptides yet. No published results more recent than those of 2024 are available (search carried out: December 2026)","This is applied basic research, still a long way from a medicine. If it does become one, the researcher estimates that this will take another ten to fifteen years","Planned next: tests on mice with Alzheimer's changes, and partners for further development","What works in the test tube does not have to happen in the same way in a human brain","Tau is coming into focus elsewhere too: in 2026, data were presented on an active substance that reduces the production of tau. The main goal of the study was missed, while individual measurements turned out favourably. Only a large study can show whether this holds up"],betreuung:["Do not raise false hopes: so far there is no medicine that cures the disease","Relatives often ask about new medicines. The antibodies are an option only in the early stage and only for some of the people affected. The decision belongs with a specialist doctor","What helps today is known: an empathetic approach, physical activity, music and reminiscence work. This works at every stage"]},quellen:[{t:"Aufbruchstimmung in der Alzheimer-Forschung (17.05.2024) (in German)",u:"https://www.hs-coburg.de/news/aufbruchstimmung-in-der-alzheimer-forschung/",von:"Hochschule Coburg"},{t:"Das Tau-Protein als therapeutisches Ziel (Projektdatenbank) (in German)",u:"https://www.alzheimer-forschung.de/forschung/forschungsprojekte/projektdatenbank/projekt/das-tau-protein-als-therapeutisches-ziel/",von:"Alzheimer Forschung Initiative e.V."},{t:"Selection of tau monomer specific peptides as a potential therapeutic approach (Forschungsprojekt) (in German)",u:"https://forschung.hs-coburg.de/de/forschungsprojekt/498-alzheimer",von:"Hochschule Coburg"},{t:"Potent Tau Aggregation Inhibitor D-Peptides Selected against Tau-Repeat 2 Using Mirror Image Phage Display (2021)",u:"https://pubmed.ncbi.nlm.nih.gov/34375027/",von:"Malhis et al., Hochschule Coburg"},{t:"Demenzen: Aktualisierte S3-Leitlinie ordnet neue Antik\xF6rpertherapien ein (09.03.2026) (in German)",u:"https://www.dgppn.de/presse/pressemitteilungen/pressemitteilungen-2026/demenzen-aktualisierte-s3-leitlinie-ordnet-neue-antikoerpertherapien-ein.html",von:"DGPPN und DGN"},{t:"Alzheimer: Eine dreidimensionale Entdeckungsreise (Film, 2013) (in German)",u:"https://www.youtube.com/watch?v=paquj8hSdpc",von:"Alzheimer Forschung Initiative e.V."},{t:"Alzheimer's drug targets tau protein in promising clinical trial (25.11.2026)",u:"https://medicalxpress.com/news/2026-11-alzheimer-drug-tau-protein-clinical.html",von:"The Conversation, \xFCber Medical Xpress"}]}]};var Dh={praefrontal:"Stirnlappen",orbitofrontal:"Stirnlappen (Unterseite)",broca:"Unterer Stirnlappen",praezentral:"Bewegungsrinde",postzentral:"F\xFChlrinde",scheitel_oben:"Oberer Scheitellappen",scheitel_unten:"Unterer Scheitellappen",precuneus:"Scheitellappen (Innenseite)",schlaefe_oben:"Oberer Schl\xE4fenlappen (H\xF6ren)",schlaefe_seite:"Seitlicher Schl\xE4fenlappen",schlaefenpol:"Vorderer Schl\xE4fenlappen",schlaefe_innen:"Mittlerer Schl\xE4fenlappen (Ged\xE4chtnisbereich)",schlaefe_unten:"Unterer Schl\xE4fenlappen",hinterhaupt:"Hinterhauptslappen (Sehrinde)",guertel:"G\xFCrtelwindung (limbisches System)",insel:"Inselrinde","l:broca":"Broca-Areal (Sprechen)","l:schlaefe_oben":"Wernicke-Areal (Sprache verstehen)","tief:hippocampus":"Hippocampus","tief:mandelkern":"Mandelkern (Amygdala)","tief:thalamus":"Thalamus","tief:mamillar":"Mammillark\xF6rper","tief:streifen":"Basalganglien","tief:balken":"Balken (verbindet die Hirnh\xE4lften)","tief:fornix":"Gew\xF6lbe (Fornix)","tief:hypothalamus":"Hypothalamus","tief:sehbahn":"Sehbahn","stamm:mittelhirn":"Mittelhirn (mit der Schwarzen Substanz)","stamm:bruecke":"Br\xFCcke","stamm:mark":"Verl\xE4ngertes Mark","kammern:seitenkammer":"Hirnkammern (mit Hirnwasser gef\xFCllt)","kammern:mittelkammer":"Hirnkammern (mit Hirnwasser gef\xFCllt)",kleinhirn:"Kleinhirn",mark:"Marklager (wei\xDFe Substanz)","arterien:vordere":"Vordere Hirnarterie","arterien:mittlere":"Mittlere Hirnarterie","arterien:hintere":"Hintere Hirnarterie","arterien:stamm":"Arterien f\xFCr Hirnstamm und Kleinhirn","arterien:hals":"Innere Halsschlagader"},zh=["praefrontal","orbitofrontal","broca","praezentral"],Ph=["postzentral","scheitel_oben","scheitel_unten","precuneus"],Ih=["schlaefe_oben","schlaefe_seite","schlaefenpol","schlaefe_innen","schlaefe_unten"],Xo=[...zh,...Ph,...Ih,"hinterhaupt","guertel","insel"],Cr={stirnlappen:zh,scheitellappen:Ph,schlaefenlappen:Ih,hinterhauptslappen:["hinterhaupt"],sehrinde:["hinterhaupt"],hippocampus:["tief:hippocampus"],kleinhirn:["kleinhirn"],hirnstamm:["stamm:mittelhirn","stamm:bruecke","stamm:mark"],sprachzentren:["l:broca","l:schlaefe_oben"],bewegungsrinde:["praezentral"],schwarzeSubstanz:["stamm:mittelhirn"],marklager:["mark"],zwischenhirn:["tief:thalamus","tief:mamillar","tief:hypothalamus"],rindeGesamt:Xo,infarktHerde:[],infarktGross:[]},Lh=Object.fromEntries([...zh.map(i=>[i,"stirnlappen"]),...Ph.map(i=>[i,"scheitellappen"]),...Ih.map(i=>[i,"schlaefenlappen"]),["hinterhaupt","hinterhauptslappen"],["tief:hippocampus","hippocampus"],["kleinhirn","kleinhirn"],["stamm:mittelhirn","hirnstamm"],["stamm:bruecke","hirnstamm"],["stamm:mark","hirnstamm"]]),Nh={stirnlappen:{r:[.75,.25,1],modus:"aussen"},scheitellappen:{r:[.8,.75,-.35],modus:"aussen"},schlaefenlappen:{r:[1,-.1,.35],modus:"aussen"},hinterhauptslappen:{r:[.6,.2,-1],modus:"aussen"},hippocampus:{r:[.9,-.6,.5],modus:"durchsicht"},kleinhirn:{r:[.7,-.15,-1],modus:"aussen"},hirnstamm:{r:[1,-.1,.05],modus:"schnitt"}},qo={stirnlappen:"#4FA283",scheitellappen:"#B8996A",schlaefenlappen:"#5F8794",hinterhauptslappen:"#8ACDAB",guertel:"#D8C9AF",insel:"#D8C9AF"},yf=(i,e,t,n,s,r)=>{let a=[];for(let o=i;o<=e;o+=r/4){let l=(o-i)/(e-i);a.push([o,Math.max(.04,t+(n-t)*l+Math.sin(o/r*Math.PI*2)*s*(1-.5*l))])}return a},F_=(i,e)=>{let t=[[i[0][0]-1e3,e]],n=e;for(let[s,r]of i)t.push([s,n]),n=Math.max(.05,n-r),t.push([s+.4,n]);return t},B_=(i,e)=>Object.fromEntries(Object.entries(i).map(([t,n])=>[t,n.map(([s,r])=>[s,r*e])])),xf={"tief:hippocampus":[[-120,0],[0,.4],[36,.7],[96,1]],"tief:mandelkern":[[-60,0],[36,.5],[96,.9]],schlaefe_innen:[[-120,0],[0,.4],[36,.7],[96,1]],schlaefe_unten:[[-36,0],[36,.5],[96,.95]],schlaefenpol:[[-24,0],[36,.45],[96,.9]],schlaefe_seite:[[-12,0],[48,.5],[96,.9]],schlaefe_oben:[[0,0],[60,.5],[96,.85]],scheitel_unten:[[6,0],[60,.55],[96,.9]],scheitel_oben:[[12,0],[66,.5],[96,.85]],precuneus:[[6,0],[60,.5],[96,.85]],guertel:[[6,0],[60,.4],[96,.8]],praefrontal:[[30,0],[72,.4],[96,.75]],orbitofrontal:[[30,0],[72,.4],[96,.7]],broca:[[30,0],[72,.4],[96,.7]],insel:[[30,0],[96,.6]],hinterhaupt:[[60,0],[96,.4]],praezentral:[[72,0],[96,.3]],postzentral:[[72,0],[96,.3]],kammern:[[0,0],[96,1]]},wf={id:"still",von:-180,bis:0,ton:0,name:"Stille Phase",kurz:"Eiwei\xDFe lagern sich ab, noch merkt niemand etwas",text:"Die ersten Ver\xE4nderungen im Gehirn beginnen viele Jahre und sogar Jahrzehnte vor den ersten Ged\xE4chtnisproblemen (DAlzG, Infoblatt 2). Zuerst sammelt sich das Eiwei\xDF Amyloid zu Plaques zwischen den Nervenzellen. In den Zellen verklumpt das Tau-Eiwei\xDF zu Fibrillen, zuerst im Hippocampus, dem Bereich f\xFCr Ged\xE4chtnis und Lernen (Alzheimer Forschung Initiative). Der Alltag l\xE4uft noch ganz normal.",erkennen:["Von au\xDFen ist nichts zu bemerken","Im Modell: Die Punkte stehen f\xFCr Amyloid-Plaques. Der Hippocampus innen verf\xE4rbt sich zuerst"],betreuung:["Gef\xE4\xDFschutz lohnt sich in jeder Phase: Blutdruck, Zucker, Blutfette, Bewegung, Rauchstopp (DAlzG)"],modus:"durchsicht",zeige:{text:"Hippocampus: hier beginnt es",anker:"tief:hippocampus"}},Ko={alzheimer:{blick:[.95,-.4,.5],modus:"durchsicht",plaques:!0,achse:{von:-180,bis:96,start:-180,bezug:"den ersten Anzeichen",sekunden:40},hinweis:"Beispielverlauf \xFCber 8 Jahre. Im Mittel dauert die Krankheit nach der Diagnose etwa acht Jahre, Studien nennen gut drei bis knapp zw\xF6lf Jahre (DAlzG). Leichtes und mittleres Stadium dauern zusammen meist 2 bis 10 Jahre, das schwere 1 bis 5 Jahre (Alzheimer\u2019s Association). Die \xDCberg\xE4nge sind flie\xDFend, jeder Verlauf ist anders.",phasen:[wf,{id:"leicht",von:0,bis:36,ton:1,name:"Leichte Demenz",kurz:"Neues bleibt nicht h\xE4ngen, gelegentliche Hilfe",aus:"stadium_leicht",modus:"durchsicht",zeige:{text:"Hippocampus",anker:"tief:hippocampus"}},{id:"mittel",von:36,bis:72,ton:2,name:"Mittelschwere Demenz",kurz:"Hilfe bei einfachen Verrichtungen",aus:"stadium_mittel",modus:"aussen"},{id:"schwer",von:72,bis:96,ton:3,name:"Schwere Demenz",kurz:"vollst\xE4ndig pflegebed\xFCrftig",aus:"stadium_schwer",modus:"aussen"}],spur:{...xf,plaques:[[-180,0],[-60,.45],[36,.85],[96,1]]},kurve:[[-180,1],[-12,.98],[0,.93],[36,.66],[72,.3],[96,.07]]},ftd_verhalten:{blick:[.75,.2,1],modus:"aussen",achse:{von:0,bis:96,bezug:"den ersten Zeichen"},hinweis:"Beispielverlauf \xFCber 8 Jahre. Von den ersten Symptomen bis zum Tod werden im Mittel 8 Jahre angegeben, mit sehr raschen Verl\xE4ufen (2 Jahre) und sehr langsamen (15 Jahre) (DAlzG, Infoblatt 11).",phasen:[{id:"frueh",von:0,bis:36,ton:1,zeige:{text:"Stirnhirn: hier beginnt es",anker:"rinde_l:praefrontal"},name:"Beginn: Verhalten und Pers\xF6nlichkeit",kurz:"oberfl\xE4chlich, sorglos, taktlos; das Ged\xE4chtnis ist noch gut",text:"Zuerst fallen Ver\xE4nderungen der Pers\xF6nlichkeit und des Verhaltens auf. Der Stirnlappen ist die Bremse: F\xE4llt sie aus, wird der Mensch oberfl\xE4chlich und sorglos, vernachl\xE4ssigt Pflichten, zieht sich zur\xFCck oder wird taktlos und reizbar. Die meisten halten sich selbst f\xFCr gesund (DAlzG, Infoblatt 11).",ausErkennen:"ftd_verhalten",ausBetreuung:"ftd_verhalten"},{id:"mitte",von:36,bis:66,ton:2,name:"Im Verlauf: Sprache und Ged\xE4chtnis",kurz:"W\xF6rter fehlen, sp\xE4ter l\xE4sst auch das Ged\xE4chtnis nach",text:"Im Verlauf entwickeln sich St\xF6rungen der Sprache: W\xF6rter fehlen, Benennen und Verstehen fallen schwer, manche verstummen ganz. Danach wird auch das Ged\xE4chtnis schw\xE4cher, lange aber nicht so stark wie bei der Alzheimer-Krankheit. Der Alltag gelingt immer weniger allein (DAlzG, Infoblatt 11).",erkennen:["Wortfindung, Benennen und Sprachverst\xE4ndnis lassen nach","Weniger Bed\xFCrfnis, sich mitzuteilen","Der Alltag braucht zunehmend Hilfe"],betreuung:["Zeit lassen, Ja-Nein-Fragen und Zeigen anbieten","Klare Abl\xE4ufe, Reize und Verlockungen aus dem Weg r\xE4umen","Angeh\xF6rige entlasten: Das Verhalten ist Krankheit, keine Absicht"]},{id:"spaet",von:66,bis:96,ton:3,name:"Sp\xE4t: k\xF6rperliche Zeichen",kurz:"Inkontinenz, Gang- und Schluckst\xF6rungen",text:"Im fortgeschrittenen Stadium kommt es zur Inkontinenz. Bei einigen treten Gang- und Bewegungsst\xF6rungen wie bei der Parkinson-Krankheit und Schluckst\xF6rungen auf. Im Endstadium kann es zu Bettl\xE4gerigkeit und v\xF6lliger Pflegebed\xFCrftigkeit kommen. Jetzt ist die Abgrenzung zur Alzheimer-Krankheit h\xE4ufig nicht mehr m\xF6glich (DAlzG, Infoblatt 11).",erkennen:["Inkontinenz","Unsicherer Gang, Bewegungsst\xF6rungen","Schluckst\xF6rungen, Husten beim Essen"],betreuung:["Essen und Trinken sicher anreichen, Schlucken beobachten","Sturzvorsorge, lagern, Haut sch\xFCtzen","Wohlbefinden und W\xFCrde stehen jetzt vorn"]}],spur:{praefrontal:[[0,.15],[36,.6],[96,1]],orbitofrontal:[[0,.2],[36,.65],[96,1]],schlaefenpol:[[0,.15],[36,.55],[96,.95]],insel:[[0,.1],[48,.5],[96,.85]],guertel:[[6,0],[48,.4],[96,.8]],schlaefe_seite:[[12,0],[60,.45],[96,.85]],broca:[[18,0],[60,.5],[96,.85]],schlaefe_oben:[[24,0],[66,.45],[96,.8]],schlaefe_innen:[[48,0],[96,.5]],"tief:hippocampus":[[48,0],[96,.5]],kammern:[[0,0],[96,.8]]},kurve:[[0,.9],[36,.62],[66,.3],[96,.06]]},ftd_sprache:{blick:[1,.05,.4],modus:"aussen",achse:{von:0,bis:96,bezug:"den ersten Zeichen"},hinweis:"Beispielverlauf \xFCber 8 Jahre. Die DAlzG nennt f\xFCr die Frontotemporale Demenz im Mittel 8 Jahre (2 bis 15). Eine eigene Zahl f\xFCr die Sprachvarianten steht in den Kursquellen nicht.",phasen:[{id:"frueh",von:0,bis:36,ton:1,zeige:{text:"Vorderer Schl\xE4fenlappen, links",anker:"rinde_l:schlaefenpol"},name:"Beginn: die Sprache",kurz:"W\xF6rter fehlen oder verlieren ihren Sinn; Ged\xE4chtnis und Alltag bleiben lange gut",text:"Zwei Unterformen treffen zuerst die Sprache. Bei der nicht-fl\xFCssigen Aphasie gelingt das Finden der W\xF6rter kaum noch, das Sprechen ist anstrengend, mit Fehlern in Grammatik und Aussprache. Bei der semantischen Demenz spricht der Mensch fl\xFCssig, aber die Bedeutung der W\xF6rter geht verloren. Ged\xE4chtnis, Denkverm\xF6gen, Orientierung und Alltag bleiben lange erhalten (DAlzG, Infoblatt 11).",ausErkennen:"ftd_sprache",ausBetreuung:"ftd_sprache"},{id:"mitte",von:36,bis:72,ton:2,name:"Im Verlauf: Verhalten kommt dazu",kurz:"Pers\xF6nlichkeit und Verhalten ver\xE4ndern sich",text:"Sp\xE4testens im Verlauf stellen sich bei den meisten auch Ver\xE4nderungen der Pers\xF6nlichkeit und des Verhaltens ein, wie bei der Verhaltensvariante. Bei der semantischen Demenz geht sp\xE4ter auch das Erkennen vertrauter Gesichter verloren (DAlzG, Infoblatt 11).",erkennen:["Zur Sprachst\xF6rung kommen Verhaltens\xE4nderungen","Vertraute Gesichter werden nicht mehr erkannt (semantische Demenz)"],betreuung:["Bilder, Gesten und Gegenst\xE4nde als Br\xFCcke","Verhalten als Krankheit einordnen, nicht pers\xF6nlich nehmen"]},{id:"spaet",von:72,bis:96,ton:3,name:"Sp\xE4t",kurz:"von der Alzheimer-Krankheit oft nicht mehr zu unterscheiden",text:"Im sp\xE4teren Stadium ist eine Abgrenzung zur Alzheimer-Krankheit h\xE4ufig nicht mehr m\xF6glich (DAlzG, Infoblatt 11).",erkennen:["Die Bilder der Demenzformen gleichen sich an"],betreuung:["Sp\xE4t z\xE4hlt der einzelne Mensch, nicht das Etikett"]}],spur:{"l:schlaefenpol":[[0,.25],[36,.7],[96,1]],"r:schlaefenpol":[[0,.1],[48,.45],[96,.85]],"l:broca":[[0,.2],[36,.65],[96,1]],"l:schlaefe_oben":[[0,.15],[36,.55],[96,.95]],"l:schlaefe_seite":[[6,0],[48,.5],[96,.9]],"l:insel":[[6,0],[48,.45],[96,.85]],"r:broca":[[36,0],[96,.5]],"r:schlaefe_seite":[[36,0],[96,.5]],praefrontal:[[30,0],[72,.45],[96,.8]],orbitofrontal:[[30,0],[72,.45],[96,.8]],kammern:[[0,0],[96,.7]]},kurve:[[0,.92],[36,.7],[72,.34],[96,.08]]},lewy:{blick:[.85,.15,-.8],modus:"aussen",achse:{von:0,bis:90,bezug:"der Diagnose"},hinweis:"Beispielverlauf \xFCber 7,5 Jahre. Nach der Diagnose dauert die Krankheit im Mittel 7 bis 8 Jahre (DAlzG, Infoblatt 14). Die Wellen in der Kurve stehen f\xFCr die Schwankungen \xFCber Stunden und Tage.",phasen:[{id:"frueh",von:0,bis:30,ton:1,zeige:{text:"Sehrinde",anker:"rinde_l:hinterhaupt"},name:"Beginn: Schwankungen und Trugbilder",kurz:"ein Tag klar, der n\xE4chste verwirrt; sieht Menschen oder Tiere",text:"Die meisten Betroffenen zeigen auff\xE4llige, schnelle Schwankungen ihrer geistigen F\xE4higkeiten und ihrer Wachheit im Tagesverlauf. Schon fr\xFCh treten anhaltende optische Halluzinationen auf, meist Menschen oder gr\xF6\xDFere Tiere (DAlzG, Infoblatt 14). Das Ged\xE4chtnis steht anfangs nicht im Vordergrund.",ausErkennen:"lewy",ausBetreuung:"lewy"},{id:"mitte",von:30,bis:66,ton:2,name:"Im Verlauf: Bewegung und St\xFCrze",kurz:"Steifheit, kleine Schritte, St\xFCrze; der Alltag gelingt immer weniger",text:"Demenz und Parkinson-Zeichen (Steifheit, kleine Schritte, Zittern) stehen nebeneinander. Die Betroffenen verlieren zunehmend die F\xE4higkeit, im Alltag zurechtzukommen. Wegen der Sturzneigung werden sie zun\xE4chst immobil. Die Sprache ist erst sp\xE4t im Verlauf beeintr\xE4chtigt (DAlzG, Infoblatt 14).",erkennen:["Steifer Gang, kleine Schritte, h\xE4ufige St\xFCrze","Der Alltag braucht immer mehr Hilfe","Die Sprache bleibt lange erhalten"],betreuung:["Sturzvorsorge, Zeit beim Gehen und Essen","Langsam aufstehen lassen (Blutdruckabfall)","Keine Neuroleptika ohne Fachwissen: Sie werden oft schlecht vertragen"]},{id:"spaet",von:66,bis:90,ton:3,name:"Sp\xE4t",kurz:"bettl\xE4gerig, Schluckst\xF6rungen",text:"Aus der Immobilit\xE4t wird Bettl\xE4gerigkeit. Im Endstadium kommt es zu Schluckst\xF6rungen, in der Regel sterben Betroffene an einer Lungenentz\xFCndung (DAlzG, Infoblatt 14).",erkennen:["Bettl\xE4gerig","Schluckst\xF6rungen, Husten beim Essen"],betreuung:["Essen und Trinken sicher anreichen, Mundpflege","Lagern, bewegen, Haut sch\xFCtzen","\xDCber Stimme, Ber\xFChrung und Musik erreichen"]}],spur:{rinde:[[0,.08],[90,.55]],hinterhaupt:[[0,.25],[45,.5],[90,.75]],"stamm:mittelhirn":[[0,.35],[90,.9]],"stamm:bruecke":[[0,.2],[90,.6]],kammern:[[0,0],[90,.5]]},kurve:yf(0,90,.86,.08,.11,6)},schlaganfall:{blick:[1,.2,.25],modus:"aussen",gefaesse:!0,achse:{von:-6,bis:60,start:-6,stillAnteil:.08,bezug:"dem Schlaganfall",sekunden:26},hinweis:"Die Monate sind ein Beispiel f\xFCr das Muster: pl\xF6tzlich, dann stabil, dann wieder eine Stufe. Ob und wann ein weiteres Ereignis kommt, l\xE4sst sich nicht vorhersagen.",phasen:[{id:"vor",von:-6,bis:0,ton:0,name:"Vorher",kurz:"Risikofaktoren sind oft lange da: Bluthochdruck, Diabetes, Vorhofflimmern, Rauchen",text:"Hinter einem Schlaganfall stehen meist Arteriosklerose, Bluthochdruck, Diabetes, Vorhofflimmern oder Rauchen. Das Gehirn h\xE4ngt an einem dichten Gef\xE4\xDFnetz: Wo ein Ast verstopft, wird das Gebiet dahinter gesch\xE4digt oder stirbt ab.",erkennen:["Bekannte Gef\xE4\xDF-Risikofaktoren in der Vorgeschichte"],betreuung:["Gef\xE4\xDFschutz ist Demenzschutz: Blutdruck, Zucker, Blutfette, Bewegung, Rauchstopp, verordnete Medikamente zuverl\xE4ssig (DAlzG)"]},{id:"akut",von:0,bis:6,ton:3,name:"Schlaganfall und die ersten sechs Monate",kurz:"pl\xF6tzlicher Beginn; in dieser Zeit kann eine Demenz auftreten",text:"Ein Gerinnsel verschlie\xDFt eine Hirnarterie. Dahinter bekommt das Gewebe keinen Sauerstoff und stirbt ab. Welche F\xE4higkeit ausf\xE4llt, h\xE4ngt allein davon ab, wo das Gebiet liegt. Nach einem gr\xF6\xDFeren Schlaganfall kann innerhalb von sechs Monaten eine Demenz auftreten (MSD Manual).",ausErkennen:"schlaganfall",betreuung:["Jeder neue Ausfall ist ein Notfall: 112","Reha und Logop\xE4die unterst\xFCtzen, Erfolge sind m\xF6glich"]},{id:"plateau",von:6,bis:34,ton:1,name:"Plateau",kurz:"es bleibt stabil; Reha kann F\xE4higkeiten zur\xFCckbringen",text:"Anders als bei Alzheimer verl\xE4uft es stufenweise: Zwischen den Ereignissen bleibt es stabil. Die Ged\xE4chtnisst\xF6rung steht oft weniger im Vordergrund als Sprach-, Aufmerksamkeits- und Antriebsst\xF6rungen, die Stimmung schwankt.",erkennen:["Stabil \xFCber Monate","Gef\xFChlsausbr\xFCche, die nicht zu halten sind (MSD Manual)"],betreuung:["Risiko senken hilft weiter: Blutdruck, Zucker, Rauchen, Bewegung, Medikamente regelm\xE4\xDFig","Reha und Logop\xE4die weiterf\xFChren"]},{id:"stufe",von:34,bis:60,ton:2,name:"Nach einem weiteren Schlaganfall",kurz:"wieder eine Stufe tiefer, dann wieder stabil",text:"Nach jedem weiteren Schlaganfall wird es schlechter, dazwischen bleibt es stabil. Jede pl\xF6tzliche Verschlechterung ist deshalb ein Notfall.",erkennen:["Pl\xF6tzlich neue Ausf\xE4lle: Sprache, L\xE4hmung, Sehen"],betreuung:["Sofort 112","Danach wieder: Gef\xE4\xDFschutz und Reha"]}],ereignisse:[{monat:0,name:"Schlaganfall"},{monat:34,name:"Weiterer Schlaganfall (Beispiel)"}],herde:[{teil:"rinde_l",bereich:"scheitel_unten",radius:.3,ab:0},{teil:"rinde_l",bereich:"schlaefe_oben",radius:.22,ab:0},{teil:"rinde_r",bereich:"praefrontal",radius:.2,ab:34}],aderGlut:[{gebiet:"mittlere",von:-1,bis:6}],spur:{kammern:[[0,0],[60,.25]]},kurve:[[-6,1],[0,1],[.4,.52],[8,.62],[34,.62],[34.4,.36],[42,.4],[60,.4]]},multiinfarkt:{blick:[.9,.5,.45],modus:"aussen",gefaesse:!0,achse:{von:-6,bis:72,start:-6,stillAnteil:.07,bezug:"dem ersten Infarkt",sekunden:30},hinweis:"Die Monate sind ein Beispiel f\xFCr das Muster: schubweise schlechter, dazwischen stabil. Wann der n\xE4chste kleine Infarkt kommt, l\xE4sst sich nicht vorhersagen.",phasen:[{id:"vor",von:-6,bis:0,ton:0,name:"Vorher",kurz:"Arteriosklerose, Bluthochdruck, Diabetes, Rauchen, Herzrhythmusst\xF6rungen",text:"Gerinnsel oder Ablagerungen verschlie\xDFen Hirnarterien. Betroffen sind mittelgro\xDFe Gef\xE4\xDFe, jeder Verschluss hinterl\xE4sst einen Infarkt in der Rinde (MSD Manual).",erkennen:["Bekannte Risikofaktoren: Bluthochdruck, Vorhofflimmern, Diabetes"],betreuung:["Herz-Kreislauf-Behandlung ist Demenz-Behandlung (DAlzG)"]},{id:"stufen",von:0,bis:36,ton:1,name:"Die ersten Stufen",kurz:"viele kleine Schlaganf\xE4lle, jeder f\xFCr sich oft unbemerkt",text:"Viele kleine Schlaganf\xE4lle summieren sich, jeder f\xFCr sich oft unbemerkt. Der Verlauf ist treppenf\xF6rmig: schubweise Verschlechterung, dann Plateau.",ausErkennen:"multiinfarkt",ausBetreuung:"multiinfarkt"},{id:"summe",von:36,bis:72,ton:2,name:"Die Stufen summieren sich",kurz:"verstreute Ausf\xE4lle: mal Sprache, mal Gang, mal Aufmerksamkeit",text:"Nach und nach entsteht ein Flickenteppich aus abgestorbenen Stellen in Rinde und Marklager, bis die Leistung des Gehirns insgesamt nachl\xE4sst. Welche F\xE4higkeiten leiden, ist bunt gemischt, weil die Herde verteilt liegen. H\xE4ufig sind Mischformen mit Alzheimer.",erkennen:["Verstreute Ausf\xE4lle: mal Sprache, mal Gang, mal Aufmerksamkeit","Schubweise schlechter, dazwischen stabil"],betreuung:["Jede neue Verschlechterung \xE4rztlich abkl\xE4ren lassen","Bewegung, Trinken, Rauchstopp: Das Fortschreiten l\xE4sst sich bremsen"]}],ereignisse:[0,9,17,28,36,47,58,66].map((i,e)=>({monat:i,name:e?"Weiterer kleiner Infarkt (Beispiel)":"Erster kleiner Infarkt",dauer:3})),herde:[{teil:"rinde_l",bereich:"praefrontal",radius:.085,ab:0,saat:3},{teil:"rinde_r",bereich:"scheitel_oben",radius:.08,ab:9,saat:5},{teil:"rinde_l",bereich:"schlaefe_seite",radius:.09,ab:17,saat:8},{teil:"rinde_l",bereich:"postzentral",radius:.075,ab:28,saat:11},{teil:"rinde_r",bereich:"praefrontal",radius:.085,ab:36,saat:13},{teil:"rinde_l",bereich:"scheitel_unten",radius:.09,ab:47,saat:17},{teil:"rinde_l",bereich:"hinterhaupt",radius:.08,ab:58,saat:19},{teil:"rinde_l",bereich:"broca",radius:.075,ab:66,saat:23}],spur:{kammern:[[0,0],[72,.4]],rinde:[[0,0],[72,.18]]},kurve:F_([[0,.1],[9,.09],[17,.11],[28,.1],[36,.1],[47,.11],[58,.1],[66,.1]],1)},binswanger:{blick:[1,.3,.35],modus:"durchsicht",gefaesse:!1,zeigeMark:!0,achse:{von:0,bis:96,bezug:"den ersten Zeichen"},hinweis:"Zur Dauer nennen die Kursquellen keine Zahl. Die Monate zeigen nur das Muster: langsam \xFCber Jahre, nach jahrzehntelangem Bluthochdruck.",phasen:[{id:"frueh",von:0,bis:40,ton:1,name:"Beginn: alles wird langsamer",kurz:"Denken, Antrieb und Gang werden langsam; das Ged\xE4chtnis f\xE4llt anfangs weniger auf",text:"Jahrzehntelanger Bluthochdruck und Arteriosklerose verdicken die feinen Arterien im Marklager. Nervenfasern und ihre Isolierschicht gehen verstreut verloren (MSD Manual). Weil die Verbindungen leiden und nicht die Rinde, wird alles langsam.",ausErkennen:"binswanger",ausBetreuung:"binswanger"},{id:"verlauf",von:40,bis:96,ton:2,name:"Im Verlauf",kurz:"Gangst\xF6rungen und St\xFCrze, Blasenschw\xE4che, Antriebslosigkeit",text:"Typisch sind Gangst\xF6rungen und St\xFCrze, Probleme beim Wasserhalten, Sprachprobleme und Antriebslosigkeit (Stiftung Gesundheitswissen, MSD Manual).",erkennen:["Unsicherer Gang, St\xFCrze","Blasenschw\xE4che, Gef\xFChlsausbr\xFCche","Verlangsamtes Denken"],betreuung:["Blutdruck ist der Hebel: Medikamente zuverl\xE4ssig, Kontrollen begleiten","Gehen sichern, Toiletteng\xE4nge planen","Zeit geben, Aufgaben in kleine Schritte teilen"]}],spur:{mark:[[0,.12],[96,1]],kammern:[[0,0],[96,.6]]},herde:[{teil:"mark_l",radius:.13,ab:0,saat:2,weich:34,matt:.55},{teil:"mark_l",radius:.12,ab:6,saat:4,weich:34,matt:.55},{teil:"mark_l",radius:.14,ab:16,saat:6,weich:34,matt:.55},{teil:"mark_r",radius:.13,ab:22,saat:9,weich:34,matt:.55},{teil:"mark_l",radius:.15,ab:34,saat:12,weich:34,matt:.55},{teil:"mark_l",radius:.13,ab:44,saat:15,weich:34,matt:.55},{teil:"mark_r",radius:.14,ab:52,saat:18,weich:30,matt:.55},{teil:"mark_l",radius:.15,ab:60,saat:21,weich:30,matt:.55},{teil:"mark_l",radius:.14,ab:68,saat:25,weich:26,matt:.55},{teil:"mark_l",radius:.13,ab:74,saat:28,weich:22,matt:.55}],kurve:yf(0,96,.9,.22,.025,14)},korsakow:{blick:[1,.02,.15],modus:"schnitt",achse:{von:-3,bis:24,start:-3,stillAnteil:.12,bezug:"der akuten Phase",sekunden:20},hinweis:"Die Monate sind ein Beispiel f\xFCr das Muster: akuter Beginn, danach bleibt der Zustand meist bestehen (MSD Manual).",phasen:[{id:"vor",von:-3,bis:0,ton:0,name:"Vorher",kurz:"Vitamin-B1-Mangel, meist durch jahrelangen Alkoholkonsum mit einseitiger Ern\xE4hrung",text:"Ursache ist ein schwerer Mangel an Vitamin B1 (Thiamin), meist durch jahrelangen Alkoholkonsum mit einseitiger Ern\xE4hrung, seltener durch Magenoperationen, Hungern oder andere Mangelern\xE4hrung (MSD Manual). Der Alkohol selbst ist nicht die unmittelbare Ursache, der Vitaminmangel ist es.",erkennen:["Alkohol und Mangelern\xE4hrung in der Vorgeschichte"],betreuung:["Ern\xE4hrung und Vitamine im Blick behalten"]},{id:"akut",von:0,bis:1,ton:3,name:"Akute Phase (Wernicke)",kurz:"Verwirrtheit, Augenbewegungsst\xF6rungen, Gangunsicherheit: jetzt hilft hochdosiertes Vitamin B1",text:"Oft gibt es zuerst eine akute Phase, die Wernicke-Enzephalopathie, mit Verwirrtheit, Augenbewegungsst\xF6rungen und Gangunsicherheit. Sie ist mit hochdosiertem Vitamin B1 behandelbar. Kommt das zu sp\xE4t, bleibt der Endzustand.",erkennen:["Pl\xF6tzliche Verwirrtheit","St\xF6rungen der Augenbewegungen","Breitbeiniger, unsicherer Gang"],betreuung:["Neue Verwirrtheit sofort \xE4rztlich abkl\xE4ren lassen, im Zweifel Notruf","Nichts als \u201EDemenz halt\u201C abtun"]},{id:"bleibt",von:1,bis:24,ton:2,zeige:{text:"Mammillark\xF6rper und Thalamus",anker:"tief:mamillar"},name:"Danach: es bleibt",kurz:"Neues wird nicht mehr gespeichert; die Symptome bleiben meist bestehen",text:"Ohne Vitamin B1 sind Zellen im Zwischenhirn abgestorben, vor allem in den Mammillark\xF6rpern und im Thalamus, dazu in Mittellinienstrukturen des Kleinhirns (MSD Manual). Neues wird nicht mehr gespeichert, weit Zur\xFCckliegendes bleibt erhalten. Trotz Behandlung bleiben die Symptome meist bestehen (MSD Manual).",ausErkennen:"korsakow",ausBetreuung:"korsakow"}],ereignisse:[{monat:0,name:"Wernicke-Enzephalopathie"}],spur:{"tief:mamillar":[[-.2,0],[1,1]],"tief:thalamus":[[-.2,0],[1,.75]],kleinhirn:[[-.2,0],[1,.3]]},kurve:[[-3,1],[-.1,.97],[.6,.42],[3,.47],[24,.47]]}};Ko.mischform={blick:[1,.05,.5],modus:"durchsicht",plaques:!0,gefaesse:!0,achse:{von:-180,bis:96,start:-180,bezug:"den ersten Anzeichen",sekunden:40},hinweis:"Beispielverlauf: der schleichende Alzheimer-Anteil und dazu die Stufen der Gef\xE4\xDFsch\xE4den. Kommen Gef\xE4\xDFerkrankungen dazu, treten die Alzheimer-Symptome fr\xFCher auf und sind st\xE4rker ausgepr\xE4gt (DAlzG).",phasen:[{...wf,text:"Im selben Gehirn liegen zwei Ursachen nebeneinander: die Eiwei\xDFablagerungen der Alzheimer-Krankheit und gesch\xE4digte Gef\xE4\xDFe. Beide Prozesse beginnen lange vor den ersten Anzeichen.",erkennen:["Von au\xDFen ist nichts zu bemerken"],betreuung:["Gef\xE4\xDFbehandlung ernst nehmen: Sie bremst den behandelbaren Teil"]},{id:"beginn",von:0,bis:48,ton:1,name:"Schleichend, mit Spr\xFCngen",kurz:"Vergesslichkeit wie bei Alzheimer, dazwischen pl\xF6tzliche Verschlechterungen",text:"Das Bild passt in kein Lehrbuch: Ged\xE4chtnisst\xF6rung wie bei Alzheimer, dazu Verlangsamung oder Gangst\xF6rung. Der Verlauf ist schleichend, mit pl\xF6tzlichen Verschlechterungen dazwischen.",ausErkennen:"mischform",ausBetreuung:"mischform",modus:"durchsicht"},{id:"fort",von:48,bis:96,ton:3,name:"Fortgeschritten",kurz:"zwei halbe Sch\xE4den ergeben eine schwerere Demenz",text:"Beide Prozesse verst\xE4rken sich: Zwei halbe Sch\xE4den ergeben nicht eine halbe Demenz, sondern eine schwerere. Der Gef\xE4\xDFanteil l\xE4sst sich \xFCber die Risikofaktoren beeinflussen, der Alzheimer-Anteil l\xE4sst sich nicht aufhalten.",erkennen:["Hilfe bei immer mehr Verrichtungen","Jede pl\xF6tzliche Verschlechterung kann zum Gef\xE4\xDFanteil geh\xF6ren oder ein Delir sein"],betreuung:["Jede pl\xF6tzliche Verschlechterung abkl\xE4ren lassen","Betreut wird, was der Mensch heute braucht"],modus:"aussen"}],ereignisse:[{monat:14,name:"Kleiner Infarkt (Beispiel)",dauer:3},{monat:40,name:"Kleiner Infarkt (Beispiel)",dauer:3},{monat:63,name:"Kleiner Infarkt (Beispiel)",dauer:3}],herde:[{teil:"rinde_l",bereich:"scheitel_oben",radius:.085,ab:14,saat:31},{teil:"rinde_l",bereich:"praefrontal",radius:.09,ab:40,saat:37},{teil:"rinde_r",bereich:"schlaefe_seite",radius:.085,ab:63,saat:41}],spur:{...B_(xf,.85),plaques:[[-180,0],[-60,.4],[36,.8],[96,1]]},kurve:[[-180,1],[-12,.97],[0,.9],[14,.8],[14.4,.7],[40,.52],[40.4,.42],[63,.24],[63.4,.15],[96,.05]]};var Fh={stadium_leicht:["alzheimer",14],stadium_mittel:["alzheimer",52],stadium_schwer:["alzheimer",84]},Bh={gruppe_neuro:"alzheimer",gruppe_vask:"multiinfarkt",gruppe_sek:"korsakow"},Uh={titel:"Stand der Medizin 2026",punkte:["In der EU sind seit 2025 zwei Antik\xF6rper gegen Amyloid zugelassen: Lecanemab und Donanemab. Sie bauen Amyloid-Ablagerungen ab.","Die \xE4rztliche Leitlinie schl\xE4gt sie seit M\xE4rz 2026 f\xFCr die Fr\xFChstadien der Alzheimer-Krankheit vor. In Studien verlangsamte sich das Fortschreiten um etwa 30 Prozent.","Sie kommen nur f\xFCr einen Teil der Betroffenen infrage, nur in erfahrenen Zentren, und k\xF6nnen Hirnschwellungen und Blutungen ausl\xF6sen. Heilen k\xF6nnen sie nicht.","Der Gemeinsame Bundesausschuss sah im Februar 2026 f\xFCr Lecanemab keinen Zusatznutzen. Ob die Kassen die Behandlung dauerhaft bezahlen, ist nicht abschlie\xDFend gekl\xE4rt."],quellen:[{t:"Demenzen: Aktualisierte S3-Leitlinie ordnet neue Antik\xF6rpertherapien ein (Pressemitteilung, 09.03.2026)",u:"https://www.dgppn.de/presse/pressemitteilungen/pressemitteilungen-2026/demenzen-aktualisierte-s3-leitlinie-ordnet-neue-antikoerpertherapien-ein.html",von:"DGPPN und DGN"},{t:"S3-Leitlinie Demenzen, Living Guideline (AWMF-Register 038-013)",u:"https://register.awmf.org/de/leitlinien/detail/038-013",von:"AWMF"},{t:"Leqembi (Lecanemab): Anwendungsgebiet und Risiken",u:"https://www.ema.europa.eu/en/medicines/human/EPAR/leqembi",von:"Europ\xE4ische Arzneimittel-Agentur (EMA)"}]},Oh=[{t:"Alzheimer: Eine dreidimensionale Entdeckungsreise (2013)",u:"https://www.youtube.com/watch?v=paquj8hSdpc",von:"Alzheimer Forschung Initiative",hinweis:"Der Film erkl\xE4rt Plaques und Tau-Fibrillen weiterhin richtig. \xDCberholt ist seine Aussage, das Entfernen der Plaques bringe nichts: Seit 2025 sind zwei Antik\xF6rper zugelassen, die genau das tun und den Verlauf im Fr\xFChstadium etwas bremsen."},{t:"Alzheimer, kurz und b\xFCndig (2012)",u:"https://www.youtube.com/watch?v=0J8GY5yWqiI",von:"Jens Fischer",hinweis:"Kurzer \xDCberblick \xFCber Synapsen, Amyloid und Tau. Inhaltlich weiter g\xFCltig, aber ohne Diagnose- und Behandlungsstand von heute."}];var Gh=[{titel:"Das Gehirn von au\xDFen",text:["Das Gro\xDFhirn hat zwei H\xE4lften. Seine gefaltete Oberfl\xE4che ist die Hirnrinde: Hier sitzen die Nervenzellen, die denken, f\xFChlen, sprechen und erinnern.","Hinten unten liegt das Kleinhirn, es stimmt Bewegungen ab und h\xE4lt das Gleichgewicht. Der Hirnstamm darunter verbindet das Gehirn mit dem R\xFCckenmark und steuert Atmung, Herzschlag und Wachheit."],merke:"Dreh das Modell mit dem Finger. Mit zwei Fingern kommst du n\xE4her heran.",tun:i=>{i.frei(),i.landkarte(!1),i.modus("aussen"),i.blick([1,.2,.55]),i.drehe(!0)}},{titel:"Vier Lappen, vier Aufgaben",text:["Jede Hirnh\xE4lfte hat vier Lappen. Stirnlappen: Denken, Planen, Pers\xF6nlichkeit. Scheitellappen: F\xFChlen, Raum, Rechnen. Schl\xE4fenlappen: H\xF6ren, Sprache verstehen, Ged\xE4chtnis. Hinterhauptslappen: Sehen.","Daran entscheidet sich sp\xE4ter, was bei einer Demenz zuerst verloren geht: Es kommt darauf an, wo sie beginnt."],tun:i=>{i.frei(),i.modus("aussen"),i.landkarte(!0),i.blick([1,.3,.2])}},{titel:"Der Ged\xE4chtnisbereich liegt innen",text:["Der Hippocampus liegt tief innen im Schl\xE4fenlappen, einer je Seite. Er ist an der Speicherung von Erinnerungen und ihrem Abruf beteiligt.","In der Durchsicht wird die Rinde gl\xE4sern. Du siehst den Hippocampus leuchten, dazu die Hirnkammern und die tiefen Kerne."],merke:"Hier beginnt die Alzheimer-Krankheit. Deshalb geht zuerst das Merken von Neuem verloren.",tun:i=>{i.frei(),i.landkarte(!1),i.bereich("hippocampus")}},{titel:"Alzheimer beginnt lange vorher",text:["Die ersten Ver\xE4nderungen spielen sich viele Jahre und sogar Jahrzehnte vor den ersten Ged\xE4chtnisproblemen ab. Zwischen den Nervenzellen sammelt sich das Eiwei\xDF Amyloid zu Plaques: Daf\xFCr stehen die gelben Punkte.","In den Zellen verklumpt das Tau-Eiwei\xDF. Das beginnt im Hippocampus. Schau, wie er sich im Zeitraffer als Erstes verf\xE4rbt."],merke:"In dieser stillen Phase merkt noch niemand etwas.",tun:i=>{i.form("alzheimer",-180),i.spiele(-180,0)}},{titel:"Die drei Stadien im Zeitraffer",text:["Leicht: Neues bleibt nicht h\xE4ngen, gewohnte T\xE4tigkeiten gelingen noch. Mittel: Der Abbau hat Schl\xE4fen- und Scheitellappen erfasst, Sprache und Orientierung leiden, auch einfache Verrichtungen brauchen Hilfe.","Schwer: Fast die ganze Rinde ist gesch\xE4digt, das Gro\xDFhirn deutlich geschrumpft. Achte auf die Furchen: Sie werden breiter, weil Gewebe verloren geht."],merke:"Im Mittel dauert die Krankheit nach der Diagnose etwa acht Jahre. Jeder Verlauf ist anders.",tun:i=>{i.form("alzheimer",0),i.spiele(0,96)}},{titel:"Frontotemporale Demenz: zuerst das Verhalten",text:["Hier beginnt es vorn, im Stirnhirn und im vorderen Schl\xE4fenlappen. Das Ged\xE4chtnis bleibt lange gut. Daf\xFCr ver\xE4ndert sich der Mensch: oberfl\xE4chlich, sorglos, taktlos, ohne Einsicht.","Die Krankheit beginnt oft schon zwischen 50 und 60 Jahren. Erst im Verlauf kommen Sprachst\xF6rungen dazu, sp\xE4ter Ged\xE4chtnis, Gang und Schlucken."],merke:"Das Verhalten ist ein Symptom, keine Absicht. Das zu wissen, entlastet Angeh\xF6rige.",tun:i=>{i.form("ftd_verhalten",0),i.spiele(0,96)}},{titel:"Lewy-K\xF6rperchen: es schwankt",text:["Eiwei\xDFklumpen lagern sich in Nervenzellen der Gro\xDFhirnrinde und des Hirnstamms ab. Drei Zeichen geh\xF6ren zusammen: Die Wachheit schwankt \xFCber Stunden und Tage, es gibt sehr lebhafte Trugbilder, und der Gang wird steif wie bei Parkinson.","Die Wellen in der Kurve unter dem Monatsbalken zeigen diese Schwankungen."],merke:"Manche Beruhigungsmittel (klassische Neuroleptika) werden schlecht vertragen. Schwankungen und Trugbilder aufschreiben und dem Arzt berichten.",tun:i=>{i.form("lewy",0),i.spiele(0,90)}},{titel:"Wenn die Gef\xE4\xDFe schuld sind",text:["Bei den vaskul\xE4ren Demenzen stirbt Hirngewebe, weil es kein Blut mehr bekommt. Viele kleine Schlaganf\xE4lle summieren sich, jeder f\xFCr sich oft unbemerkt.","Der Verlauf ist treppenf\xF6rmig: Nach jedem Ereignis geht es eine Stufe hinunter, dazwischen bleibt es stabil. Jeder dunkle Fleck im Modell ist ein abgestorbener Herd."],merke:"Gef\xE4\xDFschutz ist Demenzschutz: Blutdruck, Zucker, Blutfette, Bewegung, Rauchstopp. Jede pl\xF6tzliche Verschlechterung ist ein Notfall: 112.",tun:i=>{i.form("multiinfarkt",-6),i.spiele(-6,72)}},{titel:"Meist ist es eine Mischung",text:["Im selben Gehirn liegen oft zwei Ursachen nebeneinander, am h\xE4ufigsten Alzheimer und Gef\xE4\xDFsch\xE4den. Untersucht man Gehirne nach dem Tod, findet man bei 44 von 100 Menschen mit Demenz zwei Ursachen, bei nur 30 von 100 reine Alzheimer-Ver\xE4nderungen.","Beide Prozesse verst\xE4rken sich: Die Symptome treten fr\xFCher auf und sind st\xE4rker."],merke:"Die Gef\xE4\xDFbehandlung lohnt sich auch dann, wenn die Diagnose Alzheimer lautet.",tun:i=>{i.form("mischform",0),i.spiele(0,96)}},{titel:"Fr\xFCh unterscheiden, sp\xE4t den Menschen sehen",text:["Am Anfang trennt man die Formen daran, was zuerst nachl\xE4sst und ob es pl\xF6tzlich oder schleichend kam. Dann entscheidet die Diagnose \xFCber Medikamente, Risikobehandlung und Beratung.","Je weiter die Krankheit fortschreitet, desto \xE4hnlicher werden sich die Formen. Am Ende ist fast die ganze Hirnrinde betroffen."],merke:"Die Diagnose hilft vor allem fr\xFCh. Sp\xE4t z\xE4hlt der einzelne Mensch, nicht das Etikett.",tun:i=>{i.frei(),i.landkarte(!1),i.modus("aussen"),i.blick([.9,.3,.6]),i.drehe(!0)}}];var Cs={NAMEN:{praefrontal:"Frontal lobe",orbitofrontal:"Frontal lobe (underside)",broca:"Lower frontal lobe",praezentral:"Motor cortex",postzentral:"Sensory cortex",scheitel_oben:"Upper parietal lobe",scheitel_unten:"Lower parietal lobe",precuneus:"Parietal lobe (inner side)",schlaefe_oben:"Upper temporal lobe (hearing)",schlaefe_seite:"Side of the temporal lobe",schlaefenpol:"Front of the temporal lobe",schlaefe_innen:"Medial temporal lobe (memory area)",schlaefe_unten:"Lower temporal lobe",hinterhaupt:"Occipital lobe (visual cortex)",guertel:"Cingulate gyrus (limbic system)",insel:"Insular cortex","l:broca":"Broca's area (speaking)","l:schlaefe_oben":"Wernicke's area (understanding language)","tief:hippocampus":"Hippocampus","tief:mandelkern":"Amygdala","tief:thalamus":"Thalamus","tief:mamillar":"Mammillary bodies","tief:streifen":"Basal ganglia","tief:balken":"Corpus callosum (connects the two halves of the brain)","tief:fornix":"Fornix","tief:hypothalamus":"Hypothalamus","tief:sehbahn":"Visual pathway","stamm:mittelhirn":"Midbrain (with the substantia nigra)","stamm:bruecke":"Pons","stamm:mark":"Medulla oblongata","kammern:seitenkammer":"Ventricles (filled with cerebrospinal fluid)","kammern:mittelkammer":"Ventricles (filled with cerebrospinal fluid)",kleinhirn:"Cerebellum",mark:"White matter","arterien:vordere":"Anterior cerebral artery","arterien:mittlere":"Middle cerebral artery","arterien:hintere":"Posterior cerebral artery","arterien:stamm":"Arteries for the brainstem and cerebellum","arterien:hals":"Internal carotid artery"},VERLAUF:{alzheimer:{achse:{bezug:"the first signs"},hinweis:"Example progression over 8 years. On average, the disease lasts about eight years after diagnosis, and studies give just over three to just under twelve years (DAlzG). The mild and moderate stages together usually last 2 to 10 years, the severe stage 1 to 5 years (Alzheimer\u2019s Association). The stages merge gradually into one another, and every case progresses differently.",phasen:[{name:"Silent phase",kurz:"Proteins build up, nobody notices anything yet",text:"The first changes in the brain begin many years and even decades before the first memory problems (DAlzG, Infoblatt 2). First, the protein amyloid collects into plaques between the nerve cells. Inside the cells, the tau protein clumps into tangles, first in the hippocampus, the area for memory and learning (Alzheimer Forschung Initiative). Everyday life still goes on quite normally.",erkennen:["Nothing can be noticed from the outside","In the model: the dots stand for amyloid plaques. The hippocampus inside changes colour first"],betreuung:["Protecting the blood vessels is worthwhile in every phase: blood pressure, blood sugar, blood fats, physical activity, stopping smoking (DAlzG)"],zeige:{text:"Hippocampus: this is where it begins"}},{name:"Mild dementia",kurz:"New things do not stick, occasional help",zeige:{text:"Hippocampus"}},{name:"Moderate dementia",kurz:"Help with simple tasks"},{name:"Severe dementia",kurz:"fully dependent on care"}]},ftd_verhalten:{achse:{bezug:"the first signs"},hinweis:"Example progression over 8 years. From the first symptoms to death, an average of 8 years is given, with very rapid progression (2 years) and very slow progression (15 years) (DAlzG, Infoblatt 11).",phasen:[{zeige:{text:"Frontal lobe: this is where it begins"},name:"Onset: behaviour and personality",kurz:"superficial, unconcerned, tactless; memory is still good",text:"The first things people notice are changes in personality and behaviour. The frontal lobe is the brake: when it fails, the person becomes superficial and unconcerned, neglects duties, withdraws, or becomes tactless and irritable. Most consider themselves healthy (DAlzG, Infoblatt 11)."},{name:"As it progresses: language and memory",kurz:"Words are missing, later memory declines too",text:"As the disease progresses, language problems develop: words are missing, naming and understanding become difficult, and some people stop speaking altogether. After that, memory also becomes weaker, but for a long time not as much as in Alzheimer's disease. The person manages less and less of everyday life alone (DAlzG, Infoblatt 11).",erkennen:["Finding words, naming and understanding language decline","Less need to communicate","Everyday life needs more and more help"],betreuung:["Allow time, offer yes-no questions and pointing","Clear routines, remove stimuli and temptations","Take the weight off relatives: the behaviour is illness, not intent"]},{name:"Late: physical signs",kurz:"Incontinence, problems with walking and swallowing",text:"In the advanced stage, incontinence occurs. Some people develop walking and movement problems like those in Parkinson's disease, and swallowing problems. In the final stage, the person may become bedridden and completely dependent on care. By now it is often no longer possible to tell it apart from Alzheimer's disease (DAlzG, Infoblatt 11).",erkennen:["Incontinence","Unsteady walking, movement problems","Swallowing problems, coughing while eating"],betreuung:["Offer food and drink safely, watch the swallowing","Prevent falls, position the person, protect the skin","Wellbeing and dignity now come first"]}]},ftd_sprache:{achse:{bezug:"the first signs"},hinweis:"Example progression over 8 years. For frontotemporal dementia, the DAlzG gives an average of 8 years (2 to 15). The sources of the training course give no separate figure for the language variants.",phasen:[{zeige:{text:"Front of the temporal lobe, left"},name:"Onset: language",kurz:"Words are missing or lose their meaning; memory and everyday life stay good for a long time",text:"Two subtypes affect language first. In non-fluent aphasia, the person can hardly find words any more, and speaking is an effort, with mistakes in grammar and pronunciation. In semantic dementia, the person speaks fluently, but the meaning of words is lost. Memory, thinking, orientation and everyday life remain intact for a long time (DAlzG, Infoblatt 11)."},{name:"As it progresses: behaviour changes too",kurz:"Personality and behaviour change",text:"At the latest as the disease progresses, most people also develop changes in personality and behaviour, as in the behavioural variant. In semantic dementia, the ability to recognise familiar faces is also lost later on (DAlzG, Infoblatt 11).",erkennen:["Behaviour changes are added to the language problem","Familiar faces are no longer recognised (semantic dementia)"],betreuung:["Pictures, gestures and objects as a bridge","See the behaviour as illness, do not take it personally"]},{name:"Late",kurz:"often no longer distinguishable from Alzheimer's disease",text:"In the later stage, it is often no longer possible to tell it apart from Alzheimer's disease (DAlzG, Infoblatt 11).",erkennen:["The different forms of dementia come to look alike"],betreuung:["Late on, what counts is the individual person, not the label"]}]},lewy:{achse:{bezug:"the diagnosis"},hinweis:"Example progression over 7.5 years. After diagnosis, the disease lasts 7 to 8 years on average (DAlzG, Infoblatt 14). The waves in the curve stand for the fluctuations over hours and days.",phasen:[{zeige:{text:"Visual cortex"},name:"Onset: fluctuations and hallucinations",kurz:"clear one day, confused the next; sees people or animals",text:"Most people affected show marked, rapid fluctuations in their mental abilities and their alertness over the course of the day. Persistent visual hallucinations appear early on, mostly people or larger animals (DAlzG, Infoblatt 14). At first, memory is not the main problem."},{name:"As it progresses: movement and falls",kurz:"Stiffness, small steps, falls; the person manages less and less of everyday life",text:"Dementia and signs of Parkinson's (stiffness, small steps, tremor) exist side by side. Those affected increasingly lose the ability to cope with everyday life. Because of the tendency to fall, they first become immobile. Language is affected only late in the disease (DAlzG, Infoblatt 14).",erkennen:["Stiff walking, small steps, frequent falls","Everyday life needs more and more help","Language is preserved for a long time"],betreuung:["Prevent falls, allow time for walking and eating","Let the person get up slowly (drop in blood pressure)","No antipsychotics (neuroleptics) without specialist knowledge: they are often poorly tolerated"]},{name:"Late",kurz:"bedridden, swallowing problems",text:"Immobility turns into being bedridden. In the final stage, swallowing problems occur, and as a rule those affected die of pneumonia (DAlzG, Infoblatt 14).",erkennen:["Bedridden","Swallowing problems, coughing while eating"],betreuung:["Offer food and drink safely, mouth care","Position, move, protect the skin","Reach the person through voice, touch and music"]}]},schlaganfall:{achse:{bezug:"the stroke"},hinweis:"The months are an example of the pattern: sudden, then stable, then another step. Whether and when a further event will come cannot be predicted.",phasen:[{name:"Before",kurz:"Risk factors have often been there for a long time: high blood pressure, diabetes, atrial fibrillation, smoking",text:"Behind a stroke there is usually arteriosclerosis, high blood pressure, diabetes, atrial fibrillation or smoking. The brain depends on a dense network of blood vessels: where a branch is blocked, the area behind it is damaged or dies.",erkennen:["Known vascular risk factors in the medical history"],betreuung:["Protecting the blood vessels is protection against dementia: blood pressure, blood sugar, blood fats, physical activity, stopping smoking, prescribed medicines taken reliably (DAlzG)"]},{name:"Stroke and the first six months",kurz:"sudden onset; dementia can develop during this time",text:"A clot blocks an artery in the brain. Behind it, the tissue gets no oxygen and dies. Which ability is lost depends only on where the area lies. After a major stroke, dementia can develop within six months (MSD Manual).",betreuung:["Every new loss of function is an emergency: call your local emergency number (112 in the EU)","Support rehabilitation and speech and language therapy, progress is possible"]},{name:"Plateau",kurz:"it stays stable; rehabilitation can bring abilities back",text:"Unlike Alzheimer's, it progresses in steps: between the events it stays stable. Memory problems are often less prominent than problems with language, attention and drive, and mood fluctuates.",erkennen:["Stable for months","Emotional outbursts that cannot be held back (MSD Manual)"],betreuung:["Lowering the risk continues to help: blood pressure, blood sugar, smoking, physical activity, medicines taken regularly","Continue rehabilitation and speech and language therapy"]},{name:"After another stroke",kurz:"one step lower again, then stable again",text:"After each further stroke things get worse, and in between they stay stable. That is why every sudden worsening is an emergency.",erkennen:["Sudden new losses of function: speech, paralysis, vision"],betreuung:["Call your local emergency number at once (112 in the EU)","Afterwards, again: protecting the blood vessels and rehabilitation"]}],ereignisse:[{name:"Stroke"},{name:"Further stroke (example)"}]},multiinfarkt:{achse:{bezug:"the first infarct"},hinweis:"The months are an example of the pattern: worse in episodes, stable in between. When the next small infarct will come cannot be predicted.",phasen:[{name:"Before",kurz:"Arteriosclerosis, high blood pressure, diabetes, smoking, heart rhythm problems",text:"Clots or deposits block arteries in the brain. Medium-sized vessels are affected, and each blockage leaves an infarct in the cortex (MSD Manual).",erkennen:["Known risk factors: high blood pressure, atrial fibrillation, diabetes"],betreuung:["Treating the heart and circulation is treating dementia (DAlzG)"]},{name:"The first steps",kurz:"many small strokes, each one often unnoticed on its own",text:"Many small strokes add up, each one often unnoticed on its own. The progression is like a staircase: worsening in episodes, then a plateau."},{name:"The steps add up",kurz:"scattered losses of function: sometimes speech, sometimes walking, sometimes attention",text:"Little by little, a patchwork of dead areas forms in the cortex and white matter, until the performance of the brain as a whole declines. Which abilities suffer is a mixed picture, because the areas of damage are scattered. Mixed dementia with Alzheimer's is common.",erkennen:["Scattered losses of function: sometimes speech, sometimes walking, sometimes attention","Worse in episodes, stable in between"],betreuung:["Have every new worsening checked by a doctor","Physical activity, fluids, stopping smoking: the progression can be slowed"]}],ereignisse:[{name:"First small infarct"},{name:"Further small infarct (example)"},{name:"Further small infarct (example)"},{name:"Further small infarct (example)"},{name:"Further small infarct (example)"},{name:"Further small infarct (example)"},{name:"Further small infarct (example)"},{name:"Further small infarct (example)"}]},binswanger:{achse:{bezug:"the first signs"},hinweis:"The sources of the training course give no figure for the duration. The months only show the pattern: slowly over years, after decades of high blood pressure.",phasen:[{name:"Onset: everything slows down",kurz:"Thinking, drive and walking become slow; memory is less noticeable at first",text:"Decades of high blood pressure and arteriosclerosis thicken the fine arteries in the white matter. Nerve fibres and their insulating layer are lost in scattered places (MSD Manual). Because the connections suffer and not the cortex, everything becomes slow."},{name:"As it progresses",kurz:"Walking problems and falls, weak bladder, lack of drive",text:"Typical are walking problems and falls, problems holding urine, speech problems and lack of drive (Stiftung Gesundheitswissen, MSD Manual).",erkennen:["Unsteady walking, falls","Weak bladder, emotional outbursts","Slowed thinking"],betreuung:["Blood pressure is the lever: medicines taken reliably, go along to check-ups","Make walking safe, plan toilet visits","Give time, break tasks into small steps"]}]},korsakow:{achse:{bezug:"the acute phase"},hinweis:"The months are an example of the pattern: acute onset, after which the condition usually remains (MSD Manual).",phasen:[{name:"Before",kurz:"Lack of vitamin B1, mostly from years of alcohol use with an unbalanced diet",text:"The cause is a severe lack of vitamin B1 (thiamine), mostly from years of alcohol use with an unbalanced diet, more rarely from stomach operations, starvation or other malnutrition (MSD Manual). Alcohol itself is not the direct cause, the lack of the vitamin is.",erkennen:["Alcohol and malnutrition in the medical history"],betreuung:["Keep an eye on diet and vitamins"]},{name:"Acute phase (Wernicke)",kurz:"Confusion, eye movement problems, unsteady walking: high-dose vitamin B1 helps now",text:"Often there is first an acute phase, Wernicke's encephalopathy, with confusion, eye movement problems and unsteady walking. It can be treated with high-dose vitamin B1. If that comes too late, the final state remains.",erkennen:["Sudden confusion","Problems with eye movements","Wide-legged, unsteady walk"],betreuung:["Have new confusion checked by a doctor at once, if in doubt call the emergency services","Do not dismiss anything as \u2018just dementia\u2019"]},{zeige:{text:"Mammillary bodies and thalamus"},name:"Afterwards: it stays",kurz:"New things are no longer stored; the symptoms usually remain",text:"Without vitamin B1, cells in the diencephalon have died, above all in the mammillary bodies and the thalamus, and also in midline structures of the cerebellum (MSD Manual). New things are no longer stored, while things from long ago are preserved. Despite treatment, the symptoms usually remain (MSD Manual)."}],ereignisse:[{name:"Wernicke's encephalopathy"}]},mischform:{achse:{bezug:"the first signs"},hinweis:"Example progression: the gradual Alzheimer's part, plus the steps of the blood vessel damage. When vascular diseases are added, the Alzheimer's symptoms appear earlier and are more pronounced (DAlzG).",phasen:[{name:"Silent phase",kurz:"Proteins build up, nobody notices anything yet",text:"Two causes lie side by side in the same brain: the protein deposits of Alzheimer's disease and damaged blood vessels. Both processes begin long before the first signs.",erkennen:["Nothing can be noticed from the outside"],betreuung:["Take treatment of the blood vessels seriously: it slows the part that can be treated"],zeige:{text:"Hippocampus: this is where it begins"}},{name:"Gradual, with jumps",kurz:"Forgetfulness as in Alzheimer's, with sudden worsening in between",text:"The picture does not fit any textbook: memory problems as in Alzheimer's, plus slowing down or walking problems. The progression is gradual, with sudden worsening in between."},{name:"Advanced",kurz:"two half amounts of damage add up to a more severe dementia",text:"The two processes reinforce each other: two half amounts of damage do not add up to half a dementia, but to a more severe one. The vascular part can be influenced through the risk factors, the Alzheimer's part cannot be stopped.",erkennen:["Help with more and more tasks","Every sudden worsening may belong to the vascular part or be delirium"],betreuung:["Have every sudden worsening checked","Care is given for what the person needs today"]}],ereignisse:[{name:"Small infarct (example)"},{name:"Small infarct (example)"},{name:"Small infarct (example)"}]}},STAND_2026:{titel:"State of medicine in 2026",punkte:["Two antibodies against amyloid have been approved in the EU since 2025: lecanemab and donanemab. They break down amyloid deposits.","In Germany, the medical guideline has suggested them for the early stages of Alzheimer's disease since March 2026. In studies, progression slowed by about 30 per cent.","They are an option only for some of the people affected, only in experienced centres, and they can cause brain swelling and bleeding. They cannot cure the disease.","In Germany, the Federal Joint Committee (G-BA) saw no added benefit for lecanemab in February 2026. Whether the health insurers in Germany will pay for the treatment in the long term has not been finally settled."],quellen:[{t:"Demenzen: Aktualisierte S3-Leitlinie ordnet neue Antik\xF6rpertherapien ein (Pressemitteilung, 09.03.2026) (in German)"},{t:"S3-Leitlinie Demenzen, Living Guideline (AWMF-Register 038-013) (in German)"},{t:"Leqembi (lecanemab): indication and risks"}]},FILME:[{t:"Alzheimer: Eine dreidimensionale Entdeckungsreise (2013) (in German)",hinweis:"The film still explains plaques and tau tangles correctly. Its statement that removing the plaques achieves nothing is out of date: since 2025, two antibodies have been approved that do exactly that and slow the progression a little in the early stage."},{t:"Alzheimer, kurz und b\xFCndig (2012) (in German)",hinweis:"A short overview of synapses, amyloid and tau. The content is still valid, but it does not include today's state of diagnosis and treatment."}],FUEHRUNG:[{titel:"The brain from the outside",text:["The cerebrum has two halves. Its folded surface is the cerebral cortex: this is where the nerve cells sit that think, feel, speak and remember.","At the back and below lies the cerebellum, which coordinates movements and keeps balance. The brainstem beneath it connects the brain to the spinal cord and controls breathing, heartbeat and alertness."],merke:"Turn the model with your finger. With two fingers you can move in closer."},{titel:"Four lobes, four jobs",text:["Each half of the brain has four lobes. Frontal lobe: thinking, planning, personality. Parietal lobe: touch, space, arithmetic. Temporal lobe: hearing, understanding language, memory. Occipital lobe: seeing.","This later decides what is lost first in dementia: it depends on where the dementia begins."]},{titel:"The memory area lies inside",text:["The hippocampus lies deep inside the temporal lobe, one on each side. It is involved in storing memories and recalling them.","In the See-through view, the cortex becomes like glass. You can see the hippocampus glowing, along with the ventricles and the deep nuclei."],merke:"This is where Alzheimer's disease begins. That is why remembering new things is lost first."},{titel:"Alzheimer's begins long before",text:["The first changes take place many years and even decades before the first memory problems. Between the nerve cells, the protein amyloid collects into plaques: that is what the yellow dots stand for.","Inside the cells, the tau protein clumps together. This begins in the hippocampus. Watch how it is the first to change colour in the time-lapse."],merke:"In this silent phase, nobody notices anything yet."},{titel:"The three stages in time-lapse",text:["Mild: new things do not stick, familiar activities still work. Moderate: the breakdown has reached the temporal and parietal lobes, language and orientation suffer, and even simple tasks need help.","Severe: almost the whole cortex is damaged, and the cerebrum has clearly shrunk. Watch the grooves: they become wider because tissue is lost."],merke:"On average, the disease lasts about eight years after diagnosis. Every case progresses differently."},{titel:"Frontotemporal dementia: behaviour first",text:["Here it begins at the front, in the frontal lobe and the front of the temporal lobe. Memory stays good for a long time. Instead, the person changes: superficial, unconcerned, tactless, without insight.","The disease often begins as early as between 50 and 60 years of age. Language problems are added only as it progresses, and later memory, walking and swallowing."],merke:"The behaviour is a symptom, not intent. Knowing this is a relief for relatives."},{titel:"Lewy bodies: it fluctuates",text:["Clumps of protein build up in nerve cells of the cerebral cortex and the brainstem. Three signs belong together: alertness fluctuates over hours and days, there are very vivid hallucinations, and walking becomes stiff as in Parkinson's.","The waves in the curve below the month bar show these fluctuations."],merke:"Some sedatives (classical neuroleptics, also known as antipsychotics) are poorly tolerated. Write down fluctuations and hallucinations and report them to the doctor."},{titel:"When the blood vessels are to blame",text:["In the vascular dementias, brain tissue dies because it no longer gets any blood. Many small strokes add up, each one often unnoticed on its own.","The progression is like a staircase: after each event it goes down one step, and in between it stays stable. Each dark patch in the model is an area of dead tissue."],merke:"Protecting the blood vessels is protection against dementia: blood pressure, blood sugar, blood fats, physical activity, stopping smoking. Every sudden worsening is an emergency: call your local emergency number (112 in the EU)."},{titel:"Mostly it is a mixture",text:["Two causes often lie side by side in the same brain, most commonly Alzheimer's and blood vessel damage. When brains are examined after death, two causes are found in 44 out of 100 people with dementia, and pure Alzheimer's changes in only 30 out of 100.","The two processes reinforce each other: the symptoms appear earlier and are stronger."],merke:"Treating the blood vessels is worthwhile even when the diagnosis is Alzheimer's."},{titel:"Tell the forms apart early, see the person late",text:["At the beginning, the forms are told apart by what declines first and whether it came suddenly or gradually. Then the diagnosis decides on medicines, treatment of risk factors and advice.","The further the disease progresses, the more alike the forms become. In the end, almost the whole cerebral cortex is affected."],merke:"The diagnosis helps above all early on. Late on, what counts is the individual person, not the label."}]};var Sf={"Gehirn und Demenzformen":"The brain and dementia","So geht\u2019s":"How it works",Quellen:"Sources","Sprache wechseln":"Change language",Nachtansicht:"Night view",Tagansicht:"Day view",Formen:"Forms",Bereiche:"Regions",F\u00FChrung:"Tour",Ansicht:"View",Au\u00DFen:"Outside",Durchsicht:"See-through",Schnitt:"Section","Bereiche einf\xE4rben":"Colour the regions","Blutgef\xE4\xDFe zeigen":"Show blood vessels","Ansicht zur\xFCcksetzen":"Reset view","Text gr\xF6\xDFer oder kleiner":"Text larger or smaller",Schlie\u00DFen:"Close",EN:"EN",DE:"DE",Aubisoka:"Aubisoka",Pflavi:"Pflavi","Das Modell wird aufgebaut":"The model is being built","Das 3D-Modell l\xE4sst sich auf diesem Ger\xE4t nicht anzeigen. Die Texte kannst du trotzdem lesen.":"The 3D model cannot be shown on this device. You can still read the texts.","Drehen: ein Finger. Zoomen und verschieben: zwei Finger. Antippen: Bereich w\xE4hlen.":"Turn: one finger. Zoom and move: two fingers. Tap: choose a region.","Gehirn als 3D-Modell. Mit dem Finger drehen, mit zwei Fingern zoomen und verschieben.":"Brain as a 3D model. Turn it with one finger, zoom and move it with two fingers.","3D-Modell. Mit dem Finger drehen, mit zwei Fingern zoomen und verschieben.":"3D model. Turn it with one finger, zoom and move it with two fingers.","Ansicht: Durchsicht, der Blick ins Innere":"View: see-through, a look inside","Ansicht: von au\xDFen":"View: from outside","betroffen, schrumpft":"affected, shrinking","Amyloid (Symbol)":"Amyloid (symbol)","abgestorbener Herd":"area of dead tissue",Arterien:"Arteries",Zeitraffer:"Time-lapse","Zeitraffer abspielen":"Play time-lapse","Zeitraffer anhalten":"Pause time-lapse","Zum Anfang":"Back to the start",Tempo:"Speed","Zeitpunkt im Verlauf":"Point in time",Beginn:"Onset","1 Monat vorher":"1 month earlier","Jetzt im Verlauf":"At this point","Woran du es merkst":"How you notice it","Was jetzt hilft":"What helps now","W\xE4hle eine Form. Das Modell zeigt, wo sie beginnt und wie sie sich ausbreitet. Der Zeitraffer l\xE4uft \xFCber den Monatsbalken.":"Choose a form. The model shows where it begins and how it spreads. The time-lapse runs along the month bar.","Wer macht was im Gehirn? Tippe einen Bereich im Modell an oder w\xE4hle ihn hier.":"Who does what in the brain? Tap a region on the model or choose it here.","Zu diesem Teil gibt es keinen eigenen Kurstext. Tippe einen farbigen Bereich an oder w\xE4hle aus der Liste.":"There is no separate text for this part. Tap a coloured region or choose from the list.","Alle Formen":"All forms","Alle Bereiche":"All regions","Was ist das?":"What is it?","Wie entsteht es?":"How does it develop?","Warum schadet es?":"Why does it do harm?","Woran erkenne ich es?":"How do I recognise it?","F\xFCr die Betreuung":"For carers","In Zahlen":"In numbers","Wo und was?":"Where and what?","Wie arbeitet er?":"How does it work?","Wenn er ausf\xE4llt":"When it fails","Was man fr\xFCher versucht hat":"What was tried in the past","Was es heute gibt":"What is available today","Woran geforscht wird: Tau und Coburg":"What research is working on: tau and Coburg","Was noch offen ist":"What is still open","Forschung: fr\xFCher, heute, morgen":"Research: yesterday, today, tomorrow","Symbolbild: Die gelben Punkte stehen f\xFCr Amyloid-Plaques. In Wirklichkeit sind sie nur unter dem Mikroskop zu sehen.":"Symbolic picture: the yellow dots stand for amyloid plaques. In reality they can only be seen under a microscope.",Zur\u00FCck:"Back",Weiter:"Continue","Selbst erkunden":"Explore on your own",Vorlesen:"Read aloud","Stadium vorlesen":"Read this stage aloud","Ab hier vorlesen":"Read aloud from here","Vorlesen beenden":"Stop reading",Pause:"Pause",Teil:"Part",von:"of","Min.":"min","KI-Stimme von Stephan":"AI voice of Stephan","Der Ton l\xE4sst sich gerade nicht abspielen.":"The audio cannot be played right now.","Drehen: mit einem Finger (oder der Maus) \xFCber das Modell ziehen.":"Turn: drag across the model with one finger (or the mouse).","Zoomen: zwei Finger auseinander oder zusammen, am Rechner das Mausrad. Du kannst bis ins Innere hineinfahren.":"Zoom: spread or pinch two fingers, on a computer use the mouse wheel. You can move right inside.","Verschieben: mit zwei Fingern ziehen, am Rechner mit der rechten Maustaste.":"Move: drag with two fingers, on a computer with the right mouse button.","Au\xDFen zeigt die Oberfl\xE4che. Durchsicht macht die Rinde gl\xE4sern und zeigt Hippocampus, Hirnkammern und Kerne. Schnitt \xF6ffnet das Gehirn in der Mitte.":"Outside shows the surface. See-through makes the cortex look like glass and shows the hippocampus, the ventricles and the deep nuclei. Section opens the brain in the middle.","Zeitraffer: Form w\xE4hlen, dann abspielen oder den Monatsbalken ziehen. Grau und geschrumpft hei\xDFt: Hier sind Nervenzellen verloren gegangen.":"Time-lapse: choose a form, then press play or drag the month bar. Grey and shrunken means: nerve cells have been lost here.","F\xFChrung: Schritt f\xFCr Schritt durch Aufbau, Formen und Verlauf.":"Tour: step by step through the structure of the brain, the forms and their progression.","Vorlesen: Jede Form hat den Knopf \u201EVorlesen\u201C. Das Lautsprecher-Zeichen an einer \xDCberschrift startet ab diesem Abschnitt.":"Read aloud: every form has the button \u201CRead aloud\u201D. The speaker symbol next to a heading starts from that section.","Die Zeitachsen sind Beispielverl\xE4ufe innerhalb der Spannen, die die Quellen nennen. Jeder Mensch und jeder Verlauf ist anders. Das Werkzeug ersetzt keine \xE4rztliche Beratung.":"The time axes are example progressions within the ranges given by the sources. Every person and every progression is different. This tool does not replace medical advice.",Fachtexte:"Texts","Verlauf und Dauer":"Progression and duration",Erkl\u00E4rfilme:"Explanatory films","3D-Modell":"3D model","Deutsche Alzheimer Gesellschaft: Infoblatt 2 (Neurobiologie, Dezember 2024), Infoblatt 11 (Frontotemporale Demenz), Infoblatt 14 (Lewy-K\xF6rperchen-Demenz)":"German Alzheimer Society (Deutsche Alzheimer Gesellschaft): information sheet 2 (neurobiology, December 2024), information sheet 11 (frontotemporal dementia), information sheet 14 (dementia with Lewy bodies), all in German","Alzheimer\u2019s Association: Brain Tour, Teil 2 (Dauer der Stadien)":"Alzheimer\u2019s Association: Brain Tour, part 2 (duration of the stages)","MSD Manual: Vaskul\xE4re Demenz, Wernicke-Korsakoff-Syndrom":"MSD Manual: vascular dementia, Wernicke-Korsakoff syndrome","Die Stimme ist eine KI-Stimme, erzeugt mit ElevenLabs aus Stephans eigener Stimme. Vorgelesen wird der geschriebene Text. Quellenangaben in Klammern werden nicht mitgesprochen.":"The voice is an AI voice, generated with ElevenLabs from Stephan\u2019s own voice. It reads the written text. Source notes in parentheses are not read aloud.","Z-Anatomy, the libre 3D atlas of anatomy (CC BY-SA 4.0), abgeleitet von BodyParts3D, \xA9 The Database Center for Life Science (CC BY-SA 2.1 Japan). F\xFCr dieses Werkzeug vereinfacht und in Bereiche gegliedert. Die Modelldatei steht unter derselben Lizenz, CC BY-SA 4.0.":"Z-Anatomy, the libre 3D atlas of anatomy (CC BY-SA 4.0), derived from BodyParts3D, \xA9 The Database Center for Life Science (CC BY-SA 2.1 Japan). Simplified and divided into regions for this tool. The model file is under the same licence, CC BY-SA 4.0.","\xDCber dieses Werkzeug":"About this tool","Erstellt von":"Created by","Dieses Werkzeug ist frei nutzbar. Alzheimer-Gesellschaften und andere gemeinn\xFCtzige Organisationen d\xFCrfen es kostenlos einsetzen und die Logos durch ihr eigenes ersetzen.":"This tool is free to use. Alzheimer societies and other non-profit organisations may use it free of charge and replace the logos with their own.","Bitte nenne den Urheber, im Werkzeug oder in deinem Quellenverzeichnis: Stephan F\xF6rster, Aubisoka.":"Please name the author, on the tool or in your list of sources: Stephan F\xF6rster, Aubisoka.","Anpassungen gegen ein faires Honorar, zum Beispiel weitere Sprachen, eigene Inhalte oder dein Design:":"Customisations for a fair fee, for example further languages, your own content or your design:",Lizenz:"Licence","Texte, Ton und 3D-Modell: Creative Commons Namensnennung, Weitergabe unter gleichen Bedingungen 4.0 (CC BY-SA 4.0). Programmcode: MIT-Lizenz. Die Logos geh\xF6ren Aubisoka und sind nicht Teil der freien Lizenz.":"Texts, audio and 3D model: Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0). Program code: MIT License. The logos belong to Aubisoka and are not part of the free licence.","Quelltext und Download:":"Source code and download:","Die Stimme ist eine KI-Stimme, erzeugt aus der Stimme von Stephan F\xF6rster. Das Werkzeug ersetzt keine \xE4rztliche Beratung.":"The voice is an AI voice generated from the voice of Stephan F\xF6rster. This tool does not replace medical advice."},Mf=[[/^Schritt (\d+) von (\d+)$/,"Step $1 of $2"],[/^Zeitraffer ansehen: (.*)$/,"Watch the time-lapse: $1"],[/^(\d+) J\. vorher$/,"$1 yrs before"],[/^(\d+) Mon\. vorher$/,"$1 mo. before"],[/^Jahr (\d+)$/,"Year $1"],[/^Monat (-?\d+)$/,"Month $1"],[/^(\d+) Jahre vorher$/,"$1 years earlier"],[/^(\d+) Monate vorher$/,"$1 months earlier"],[/^vor dem Beginn$/,"before onset"],[/^vor (.*)$/,"before $1"],[/^Jahr (\d+) nach dem Beginn$/,"Year $1 after onset"],[/^Jahr (\d+) nach (.*)$/,"Year $1 after $2"],[/^Part \d+ of \d+/,"$&"],[/^\d+:\d\d min/,"$&"],[/^ · /,"$&"]];Md("en",Sf,Mf);var wi=Gi==="en",Is=wi?bf:gf,Jo=wi?_f:vf,En=wi?_i(Ko,Cs.VERLAUF):Ko,Xh=wi?_i(Dh,Cs.NAMEN):Dh,Ds=wi?_i(Uh,Cs.STAND_2026):Uh,kf=wi?_i(Oh,Cs.FILME):Oh,zs=wi?_i(Gh,Cs.FUEHRUNG):Gh,ec=[...Is.formen,...Jo.eintraege.map(i=>({...i,gruppe:Jo.gruppe}))],O_=[...Is.gruppen,Jo.gruppe],yi=Object.fromEntries(ec.map(i=>[i.id,i])),Rf=Object.fromEntries(Is.regionen.map(i=>[i.id,i])),Cf=i=>typeof i=="string"?i.replace(/\s[—–]\s/g,", "):i,Hi=i=>Array.isArray(i)?i.map(Hi):i&&typeof i=="object"?Object.fromEntries(Object.entries(i).map(([e,t])=>[e,Hi(t)])):Cf(i),ee={reiter:"formen",form:null,bereich:null,modus:"aussen",autoModus:!0,landkarte:!1,gefaesse:!1,schritt:-1,phase:null},tc=document.getElementById("app"),Fr=C("div.buehne"),On=C("div.etikett",{hidden:!0}),Xi=C("div.buehne-tipp",{},Ve("finger"),"Drehen: ein Finger. Zoomen und verschieben: zwei Finger. Antippen: Bereich w\xE4hlen."),Pr=C("div.laden",{},C("img.laden-bild",{src:"standbild.webp",alt:""}),C("div.laden-zeile",{},C("div.laden-ring"),"Das Modell wird aufgebaut")),jo=C("div.seg.modus",{role:"group","aria-label":"Ansicht"}),Qo=C("div.werkzeug"),Ir=C("section.blatt"),Br=C("div.blatt-inhalt",{tabindex:"0"}),nc=C("div.seg.reiter",{role:"tablist"}),Zo=C("div.toast",{hidden:!0,"aria-live":"polite"}),Wi=C("div.legende",{hidden:!0}),Df="tag",ic=i=>{Df=i,document.documentElement.dataset.thema=i,yt(qh,Ve(i==="tag"?"mond":"sonne")),qh.setAttribute("aria-label",ht(i==="tag"?"Nachtansicht":"Tagansicht"))},qh=Kt("rund","Nachtansicht","mond",null,()=>ic(Df==="tag"?"nacht":"tag")),sc=ff(ic),Lr=mf(),G_=xd.length>1?Kt("rund kn-sprache","Sprache wechseln",null,Gi==="de"?"EN":"DE",()=>Ad(Gi==="de"?"en":"de")):null;Lr.laden&&Pr.append(Lr.laden);tc.classList.toggle("hat-marke",!!Lr.ecke);document.title=ht("Gehirn und Demenzformen");var V_=["was","wie","warum","erkennen","betreuung","zahlen"],ei=null,Dr=null,zf=null,jt=new Wo(wi?"ge":"g",()=>Pf()),Kh=i=>V_.map(e=>({eintrag:i,feld:e,titel:uf(yi[i].art||"krankheit",e)})),Af=i=>["was","wie","erkennen","betreuung"].map(e=>({eintrag:i,feld:e,phase:!0}));function rc(i,e){zf=ee.form,jt.spiele(i,e)}function Tf(i,e){return!jt.kann||!jt.gibt(i,e)?null:C("button.abs-ton",{type:"button","aria-label":"Ab hier vorlesen",title:"Ab hier vorlesen",onclick:()=>{let t=Kh(i).filter(n=>jt.gibt(n.eintrag,n.feld));rc(t,t.findIndex(n=>n.feld===e))}},Ve("laut"))}function Pf(){ei&&ei.isConnected&&ei.mal(),Dr&&Dr.isConnected&&Dr.mal();let i=jt.jetzt,e=Br,t=ei&&ei.isConnected&&ei.classList.contains("ton-an")?ei.offsetHeight:0;e.querySelectorAll("[data-feld]").forEach(n=>{let s=!!i&&!i.phase&&n.dataset.eintrag===i.eintrag&&n.dataset.feld===i.feld;s&&!n.classList.contains("spricht")&&e.scrollTo({top:e.scrollTop+n.getBoundingClientRect().top-e.getBoundingClientRect().top-t-16,behavior:"smooth"}),n.classList.toggle("spricht",s)})}var We=new Vo((i,e,t)=>Z_(i,e,t));We.wurzel.hidden=!0;tc.append(C("header.kopf",{},C("h1",{},"Gehirn und Demenzformen"),C("div.kopf-knoepfe",{},Kt("rund","So geht\u2019s","frage",null,Of),Kt("rund","Quellen","buch",null,Gf),G_,qh)),C("div.buehne-rahmen",{},Fr,jo,Qo,On,Wi,Xi,Zo,Lr.ecke,Pr),We.wurzel,Ir);Ir.append(C("div.blatt-kopf",{},nc,Kt("rund blatt-gross","Text gr\xF6\xDFer oder kleiner","hoch",null,H_)),Br);function Zh(i){Zo.textContent=ht(i),Zo.hidden=!1,clearTimeout(Zh.t),Zh.t=setTimeout(()=>{Zo.hidden=!0},2600)}function H_(){let i=["klein","mittel","gross"],e=Ir.dataset.groesse||"mittel";If(i[(i.indexOf(e)+1)%3])}function If(i){Ir.dataset.groesse=i,tc.dataset.blatt=i;let e=Ir.querySelector(".blatt-gross");yt(e,Ve(i==="gross"?"runter":"hoch"))}var Je,Nr,mt={},ot={},xi={},Yh,Un={},Jh=new Proxy(()=>{},{get:(i,e)=>e===Symbol.toPrimitive?()=>0:Jh,apply:()=>Jh,set:()=>!0,has:()=>!1,ownKeys:()=>[]});function W_(){Nr=bd("gehirn");let i=!/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);Je=new Oo(Fr,{radius:1.1,radiusHoch:.8,start:[1,.18,.55],beschreibung:"Gehirn als 3D-Modell. Mit dem Finger drehen, mit zwei Fingern zoomen und verschieben."}),ot={rinde_l:Bn({farbe:"#d4a595",tal:"#5a2422",fein:i}),rinde_r:Bn({farbe:"#d4a595",tal:"#5a2422",fein:i}),mark_l:Bn({farbe:"#f0e4d6",tal:"#8d7166",lack:.12,krank:"#cfc6bb",schwund:0,fein:i}),mark_r:Bn({farbe:"#f0e4d6",tal:"#8d7166",lack:.12,krank:"#cfc6bb",schwund:0,fein:i}),kammern:Bn({farbe:"#86bcd9",tal:"#4d7f9c",rauheit:.25,lack:.6,schwund:0,korn:.2,fein:i}),tief:Bn({farbe:"#d6a591",tal:"#6b3a36",schwund:.012,fein:i}),kleinhirn:Bn({farbe:"#cf9584",tal:"#52211f",schwund:.012,fein:i}),stamm:Bn({farbe:"#e3c6ae",tal:"#6f4d43",schwund:.008,fein:i}),arterien:Bn({farbe:"#b92e28",rauheit:.32,lack:.6,aoKraft:0,schwund:0,glut:"#ff5a3c",korn:0,fein:i})};let e={hippocampus:"#d39a4e",mandelkern:"#b87578",thalamus:"#c9a898",mamillar:"#a9685d",streifen:"#b58d9a",balken:"#f1e7da",fornix:"#eadbc7",hypothalamus:"#c98e7b",sehbahn:"#e8d9b6"};for(let[s,r]of Object.entries(Nr.teile)){let a=new pt(r.geometrie,ot[s]);a.name=s,mt[s]=a,Un[s]=r.regionen||[],Je.wurzel.add(a),s!=="arterien"&&Je.tippbar.push(a)}Un.tief.forEach((s,r)=>ot.tief.userData.u.uTon.value[r].set(e[s]||"#d6a591")),ot.tief.userData.u.uTonAn.value=.9,Xo.forEach(s=>{let r=Lh[s],a=qo[r]||qo[s]||"#cccccc",o=Un.rinde_l.indexOf(s);ot.rinde_l.userData.u.uTon.value[o].set(a),ot.rinde_r.userData.u.uTon.value[o].set(a)});let t=mt.kammern.geometry;t.computeBoundingBox();let n=t.boundingBox.getCenter(new I);t.translate(-n.x,-n.y,-n.z),mt.kammern.position.copy(n);for(let s of["l","r"]){let r=yd("#d9a02e",17);r.uniforms.uSchaden.value=ot["rinde_"+s].userData.u.uSchaden.value,r.uniforms.uSchwund.value=ot["rinde_"+s].userData.u.uSchwund.value,r.uniforms.uPixel.value=Je.pixel,Un.rinde_l.forEach((o,l)=>{r.uniforms.uVerzug.value[l]=o==="schlaefe_innen"?.3:.04});let a=new er(vd(mt["rinde_"+s].geometry,1100,.66,s==="l"?11:29),r);a.visible=!1,a.renderOrder=3,xi[s]=a,Je.wurzel.add(a)}Yh=new qt(new I(-1,0,0),.004),Je.bei("tipp",Y_).bei("bild",X_).bei("bewegt",()=>{Xi.hidden=!0}).bei("pixel",Vh).bei("groesse",Vh),Vh(),rn("aussen"),Je.dreheSanft(!0),Pr.remove()}function Vh(){let i=Je.pixel*Math.max(.35,Math.min(1.6,Fr.clientHeight/430));xi.l.material.uniforms.uPixel.value=xi.r.material.uniforms.uPixel.value=i}function X_(i,e){let t=.5+.5*Math.sin(e*3.2);for(let n of Object.values(ot))n.userData.u.uPuls.value=t;if(jh&&!On.hidden){let n=Je.aufSchirm(jh);On.style.transform=`translate(${Math.round(Math.max(8,Math.min(Fr.clientWidth-8,n.x)))}px, ${Math.round(Math.max(64,n.y))}px) translate(-50%, -130%)`}}function Lf(i){let[e,t]=i.includes(":")?i.split(":"):[null,i];if(e==="l"||e==="r")return[[ot["rinde_"+e],Un.rinde_l.indexOf(t)]];if(e)return[[ot[e],Un[e].indexOf(t)]];if(t==="rinde")return Xo.flatMap(s=>Lf(s));if(t==="kleinhirn")return[[ot.kleinhirn,0]];if(t==="mark")return[[ot.mark_l,0],[ot.mark_r,0]];let n=Un.rinde_l.indexOf(t);return n<0?[]:[[ot.rinde_l,n],[ot.rinde_r,n]]}function Nf(i){for(let e of Object.values(ot))e.userData.u[i].value.fill(0)}function $h(i,e,t){for(let[n,s]of Lf(e))if(s>=0){let r=n.userData.u[i].value;r[s]=Math.max(r[s],t)}}function rn(i,e){ee.modus=i,e&&(ee.autoModus=!1);let t=ee.form&&En[ee.form];for(let n of["l","r"])_d(ot["rinde_"+n],i==="durchsicht"),Ah(ot["rinde_"+n],i==="schnitt"?Yh:null);for(let n of["mark_l","mark_r","kammern","tief","kleinhirn","stamm","arterien"])Ah(ot[n],i==="schnitt"?Yh:null);for(let n of["tief","kleinhirn","stamm","kammern"])ot[n].userData.u.uAoKraft.value=i==="schnitt"?.3:1;mt.rinde_l.visible=i!=="schnitt",mt.mark_l.visible=i==="durchsicht"&&!!(t&&t.zeigeMark),mt.mark_r.visible=i==="schnitt"||i==="durchsicht"&&!!(t&&t.zeigeMark),mt.tief.visible=mt.kammern.visible=i!=="aussen",mt.rinde_l.renderOrder=mt.rinde_r.renderOrder=i==="durchsicht"?2:0,mt.arterien.visible=ee.gefaesse,xi.l.visible=!!(t&&t.plaques)&&i!=="schnitt",xi.r.visible=!!(t&&t.plaques),[...jo.children].forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.modus===i))),Je.bild()}var Hh=new Map,jh=null;function q_(i){let e=[i.teil,i.bereich||"",i.saat||1].join("|");if(Hh.has(e))return Hh.get(e);let t=mt[i.teil].geometry,n=t.attributes.position,s=t.attributes.aAo,r=t.attributes.aReg,a=i.bereich?Un[i.teil].indexOf(i.bereich):-1,o=[];for(let d=0;d<n.count;d+=3)a>=0&&r.getX(d)!==a||s.getX(d)<(i.teil.startsWith("mark")?.75:.6)||o.push(d);let l=(i.saat||1)*2654435761>>>0,h=o.length?o[l%o.length]:0,c=new I().fromBufferAttribute(n,h);return Hh.set(e,c),c}function ti(i){let e=ee.form&&En[ee.form];Nf("uSchaden");for(let s of Object.values(ot))s.userData.u.uHerdAn.value.fill(0);let t=0,n=0;if(e){e.spur.rinde&&$h("uSchaden","rinde",Ho(e.spur.rinde,i));for(let[s,r]of Object.entries(e.spur)){let a=Ho(r,i);s==="kammern"?t=a:s==="plaques"?n=a:s!=="rinde"&&$h("uSchaden",s,a)}(e.herde||[]).slice(0,Oi).forEach((s,r)=>{let a=Math.max(0,Math.min(1,(i-s.ab)/(s.weich||.5)))*(s.matt||1),o=q_(s);for(let l of["rinde_l","rinde_r","mark_l","mark_r"]){let h=ot[l].userData.u;h.uHerd.value[r].set(o.x,o.y,o.z,s.radius),h.uHerdAn.value[r]=a}})}mt.kammern.scale.setScalar(1+.3*t),xi.l.material.uniforms.uStand.value=xi.r.material.uniforms.uStand.value=n,Yo(i),Je.bild()}function Yo(i){Nf("uGlut");let e=ee.form&&En[ee.form],t=!1,n=(s,r)=>{$h("uGlut",s,r),t=!0};if(ee.bereich?(Cr[ee.bereich]||[ee.bereich]).forEach(s=>n(s,1)):ee.teil&&n(ee.teil,1),e&&e.aderGlut)for(let s of e.aderGlut)i>=s.von&&i<=s.bis&&n("arterien:"+s.gebiet,1);if(ee.form&&!e){let s=yi[ee.form];(s.regionen||[]).forEach(r=>(Cr[r]||[]).forEach(a=>n(a,1))),(s.mit||[]).forEach(r=>(Cr[r]||[]).forEach(a=>n(a,.45)))}t?Je.laeuft.add("puls"):Je.laeuft.delete("puls")}function Ff(){let i=ee.form&&En[ee.form];if(!i){Wi.hidden=!0;return}let e=(t,n)=>C("span.leg",{},C("i."+t),n);yt(Wi,e("leg-krank","betroffen, schrumpft"),i.plaques?e("leg-plaque","Amyloid (Symbol)"):null,i.herde?e("leg-herd","abgestorbener Herd"):null,ee.gefaesse?e("leg-ader","Arterien"):null),Wi.hidden=!1}function K_(i){if(ee.teil)return;let e=i&&i.zeige&&Nr.kopf.anker[i.zeige.anker];e?Vi(i.zeige.text,new I(...e.mitte)):Vi("",null)}function Z_(i,e,t){En[ee.form]&&(ee.autoModus&&e&&e.modus&&e.modus!==ee.modus&&!t&&(rn(e.modus),Zh(e.modus==="durchsicht"?"Ansicht: Durchsicht, der Blick ins Innere":"Ansicht: von au\xDFen")),ti(i),e!==ee.phase&&(ee.phase=e,Uf(),K_(e)))}function Ps(i,e={}){if(Fh[i]){let[r,a]=Fh[i];return Ps(r,{monat:a,quelle:i})}We.stopp(),Xi.hidden=!0,ee.form=i,ee.bereich=null,ee.teil=null,ee.phase=null,ee.autoModus=!0,On.hidden=!0;let t=En[i]?i:Bh[i],n=En[i],s=yi[i];ee.gefaesse=!!(n&&n.gefaesse||s.gefaesse),Ls(!1),Je.dreheSanft(!1),n?(We.wurzel.hidden=!1,We.lade(n),rn(e.monat!=null&&(n.phasen.find(r=>e.monat>=r.von&&e.monat<r.bis)||{}).modus||n.modus),e.monat!=null&&We.setze(e.monat,!0),Je.ansicht(n.blick,1.1)):(We.wurzel.hidden=!0,rn(s.regionen.some(r=>["hippocampus","zwischenhirn","marklager"].includes(r))?"durchsicht":"aussen"),ti(0),Je.ansicht([1,.2,.5],1.1)),ni(),Ff(),sc.fertigMelden()}function ac(i,e){We.stopp(),Xi.hidden=!0,ee.bereich=i,ee.teil=null,ee.reiter!=="bereiche"&&(ee.reiter="bereiche",ee.form=null,We.wurzel.hidden=!0,Ls(!1));let t=Nh[i];Je.dreheSanft(!1),t&&(rn(t.modus),Je.ansicht(t.r,1)),ti(0);let n=Nr.kopf.anker[(Cr[i]||[])[0]];Vi(Rf[i].name,e||(n?new I(...n.mitte):null)),ni(),sc.fertigMelden()}function Vi(i,e){On.textContent=ht(i),On.hidden=!e,jh=e,Je.bild()}function Y_(i){if(Xi.hidden=!0,!i&&ee.modus==="durchsicht")return;let e=i;if(ee.modus==="durchsicht"&&i&&i.mesh.name.startsWith("rinde")){mt.rinde_l.userData.tippAus=mt.rinde_r.userData.tippAus=!0;let l=Je.treffer(Qh.x,Qh.y);mt.rinde_l.userData.tippAus=mt.rinde_r.userData.tippAus=!1,l&&(e=l)}if(!e){ee.teil=null,Vi("",null),ee.form?Yo(We.m):(ee.bereich=null,ti(0),ni());return}let t=e.mesh.name,n=Un[t][e.region],s=t.startsWith("rinde")?n:t.startsWith("mark")?"mark":t==="kleinhirn"?"kleinhirn":t+":"+n,a=Xh[(t==="rinde_l"?"l:":"")+s]||Xh[s]||s;if(ee.form){ee.teil=t.startsWith("rinde")?(t==="rinde_l"?"l:":"r:")+n:s,Vi(a,e.punkt),Yo(We.m);return}let o=Lh[s];o?(ac(o,e.punkt),Vi(a,e.punkt)):(ee.bereich=null,ee.teil=t.startsWith("rinde")?(t==="rinde_l"?"l:":"r:")+n:s,Vi(a,e.punkt),Yo(0),ni())}var Qh={x:0,y:0};Fr.addEventListener("pointerup",i=>{Qh={x:i.clientX,y:i.clientY}},!0);function Ls(i){ee.landkarte=i;for(let t of["l","r"])ot["rinde_"+t].userData.u.uTonAn.value=i?.9:0;let e=Qo.querySelector('[data-w="farben"]');e&&e.setAttribute("aria-pressed",String(i)),Je&&Je.bild()}function Wh(i,e,t){return C("button.seg-kn",{type:"button",role:"tab","data-reiter":i,onclick:()=>oc(i)},Ve(t),C("span",{text:e}))}function oc(i){We.stopp(),Xi.hidden=!0,Wi.hidden=!0,ee.reiter=i,ee.form=null,ee.bereich=null,ee.teil=null,ee.schritt=-1,We.wurzel.hidden=!0,On.hidden=!0,ee.gefaesse=!1,Ls(i==="bereiche"),rn("aussen"),ti(0),i!=="fuehrung"&&Je.ansicht([1,.18,.55],.9),i==="fuehrung"?$o(0):ni()}function Ef(i,e,t,n){return C("button.eintrag",{type:"button",onclick:t},n?C("span.eintrag-marke",{style:`background:${n}`}):null,C("span.eintrag-text",{},C("b",{text:i}),e?C("span",{text:e}):null),Ve("rechts"))}function ni(){jt.jetzt&&!(ee.reiter==="formen"&&ee.form&&ee.form===zf)&&jt.stopp(),[...nc.children].forEach(t=>t.setAttribute("aria-selected",String(t.dataset.reiter===ee.reiter)));let i=Br;if(i.scrollTop=0,ee.reiter==="fuehrung")return ey();if(ee.reiter==="formen"){if(!ee.form){yt(i,C("p.vorspann",{text:"W\xE4hle eine Form. Das Modell zeigt, wo sie beginnt und wie sie sich ausbreitet. Der Zeitraffer l\xE4uft \xFCber den Monatsbalken."}),...O_.map(t=>C("div.gruppe",{},C("h2",{text:t}),ec.filter(n=>n.gruppe===t).map(n=>Ef(n.name,Cf(n.kurz),()=>Ps(n.id))))));return}return J_()}if(!ee.bereich){yt(i,C("p.vorspann",{text:ee.teil?"Zu diesem Teil gibt es keinen eigenen Kurstext. Tippe einen farbigen Bereich an oder w\xE4hle aus der Liste.":"Wer macht was im Gehirn? Tippe einen Bereich im Modell an oder w\xE4hle ihn hier."}),C("div.gruppe",{},Is.regionen.map(t=>Ef(t.name,t.kurz,()=>ac(t.id),qo[t.id]||null))));return}let e=Hi(Rf[ee.bereich]);yt(i,Bf(e.name,e.kurz,()=>{ee.bereich=null,ee.teil=null,On.hidden=!0,rn("aussen"),ti(0),ni()},"Alle Bereiche"),...kh(e.text,"bereich"),Rh(e.quellen))}function Bf(i,e,t,n){return C("div.detail-kopf",{},C("button.kn.kn-zurueck",{type:"button",onclick:t},Ve("links"),C("span",{text:n})),C("h2",{text:i}),e?C("p.detail-unter",{text:e}):null)}var zr=null;function J_(){let i=Hi(yi[ee.form]),e=En[ee.form];zr=e?C("section.phase-karte"):null;let t=!e&&(Bh[ee.form]||i.zeigt);ei=Ch(jt,Kh(ee.form),()=>rc(Kh(ee.form),0)),yt(Br,Bf(i.name,i.kurz,()=>{We.stopp(),ee.form=null,ee.teil=null,We.wurzel.hidden=!0,On.hidden=!0,Wi.hidden=!0,ee.gefaesse=!1,rn("aussen"),ti(0),ni()},"Alle Formen"),ei,zr,e?C("p.hinweis",{},Ve("info"),C("span",{text:e.hinweis})):null,e&&e.plaques?C("p.hinweis",{},Ve("info"),C("span",{text:"Symbolbild: Die gelben Punkte stehen f\xFCr Amyloid-Plaques. In Wirklichkeit sind sie nur unter dem Mikroskop zu sehen."})):null,t?C("button.kn.kn-breit",{type:"button",onclick:()=>Ps(t)},Ve("play"),C("span",{text:"Zeitraffer ansehen: "+yi[t].name})):null,i.vergleich?df(i.vergleich):null,...kh(i.text,i.art||"krankheit",{eintrag:ee.form,knopf:n=>Tf(ee.form,n)}),i.zahlen?C("section.abs",{"data-feld":"zahlen","data-eintrag":ee.form},C("h3",{},Ve("stapel"),C("span",{text:"In Zahlen"}),Tf(ee.form,"zahlen")),C("p",{text:i.zahlen})):null,["alzheimer","gruppe_neuro","mischform"].includes(ee.form)?$_():null,Rh(i.quellen)),Uf(),Pf()}function $_(){return C("section.abs.abs-stand",{},C("h3",{},Ve("lampe"),Ds.titel),C("ul",{},Ds.punkte.map(i=>C("li",{text:i}))),C("ul.klein",{},Ds.quellen.map(i=>C("li",{},C("a",{href:i.u,target:"_blank",rel:"noopener noreferrer",text:i.t}),C("span.quelle-von",{text:" \xB7 "+i.von})))),C("button.kn.kn-breit.kn-forschung",{type:"button",onclick:()=>Ps("forschung")},Ve("lampe"),C("span",{text:"Forschung: fr\xFCher, heute, morgen"})))}function Uf(){let i=ee.phase;if(jt.jetzt&&jt.jetzt.phase&&jt.jetzt.eintrag!==(i&&i.aus)&&jt.stopp(),!zr||!i)return;let e=i.aus?Hi(yi[i.aus]):null,t=e?e.text.was:i.text,n=e?e.text.erkennen:i.ausErkennen?Hi(yi[i.ausErkennen]).text.erkennen:i.erkennen,s=e?e.text.betreuung:i.ausBetreuung?Hi(yi[i.ausBetreuung]).text.betreuung:i.betreuung;Dr=e?Ch(jt,Af(i.aus),()=>rc(Af(i.aus),0),"Stadium vorlesen"):null,zr.className="phase-karte ton-"+(i.ton||1),yt(zr,C("div.phase-kopf",{},Ve("uhr"),C("span",{text:"Jetzt im Verlauf"})),C("h3",{text:i.name}),Dr,C("p",{text:t}),e?C("p",{text:e.text.wie}):null,n?C("div.phase-spalte",{},C("h4",{},Ve("auge"),"Woran du es merkst"),C("ul",{},n.map(r=>C("li",{text:r})))):null,s?C("div.phase-spalte",{},C("h4",{},Ve("hand"),"Was jetzt hilft"),C("ul",{},s.map(r=>C("li",{text:r})))):null)}var j_={form:(i,e)=>Q_(i,e),bereich:i=>{ee.bereich=i,ee.form=null,We.wurzel.hidden=!0;let e=Nh[i];e&&(rn(e.modus),Je.ansicht(e.r,1.2)),ti(0)},modus:i=>rn(i),landkarte:i=>Ls(i),blick:(i,e)=>Je.ansicht(i,e??1.2),drehe:i=>Je.dreheSanft(i),spiele:(i,e)=>{i!=null&&We.setze(i,!0),We.bisMonat=e,We.start()},frei:()=>{ee.form=null,ee.bereich=null,We.wurzel.hidden=!0,Wi.hidden=!0,ee.gefaesse=!1,ti(0)}};function Q_(i,e){We.stopp();let t=En[i];ee.form=i,ee.bereich=null,ee.teil=null,ee.phase=null,ee.autoModus=!0,ee.gefaesse=!!t.gefaesse,Ls(!1),We.wurzel.hidden=!1,We.lade(t),rn(t.modus),e!=null&&We.setze(e,!0),Je.ansicht(t.blick,1.2),Ff()}function $o(i){We.stopp(),We.bisMonat=null,ee.schritt=Math.max(0,Math.min(zs.length-1,i)),On.hidden=!0,Je.dreheSanft(!1),zs[ee.schritt].tun(j_),ni(),ee.schritt===zs.length-1&&sc.fertigMelden()}function ey(){let i=zs[ee.schritt],e=zs.length;yt(Br,C("div.schritt-kopf",{},C("span.schritt-zahl",{text:`Schritt ${ee.schritt+1} von ${e}`}),C("div.schritt-balken",{},C("i",{style:`width:${(ee.schritt+1)/e*100}%`}))),C("h2",{text:i.titel}),...i.text.map(t=>C("p",{text:t})),i.merke?C("p.merke",{},Ve("lampe"),C("span",{text:i.merke})):null,C("div.schritt-knoepfe",{},C("button.kn",{type:"button",disabled:ee.schritt===0,onclick:()=>$o(ee.schritt-1)},Ve("links"),C("span",{text:"Zur\xFCck"})),ee.schritt<e-1?C("button.kn.kn-voll",{type:"button",onclick:()=>$o(ee.schritt+1)},C("span",{text:"Weiter"}),Ve("rechts")):C("button.kn.kn-voll",{type:"button",onclick:()=>oc("formen")},C("span",{text:"Selbst erkunden"}),Ve("rechts"))))}We.beiZeitEnde=null;var ty=We.setze.bind(We);We.setze=(i,e)=>{ty(i,e),We.spielt&&We.bisMonat!=null&&We.m>=We.bisMonat&&(We.bisMonat=null,We.stopp())};function Of(){Rr("So geht\u2019s",[C("ul.hilfe",{},C("li",{},Ve("finger"),C("span",{text:"Drehen: mit einem Finger (oder der Maus) \xFCber das Modell ziehen."})),C("li",{},Ve("lupe"),C("span",{text:"Zoomen: zwei Finger auseinander oder zusammen, am Rechner das Mausrad. Du kannst bis ins Innere hineinfahren."})),C("li",{},Ve("hand"),C("span",{text:"Verschieben: mit zwei Fingern ziehen, am Rechner mit der rechten Maustaste."})),C("li",{},Ve("wuerfel"),C("span",{text:"Au\xDFen zeigt die Oberfl\xE4che. Durchsicht macht die Rinde gl\xE4sern und zeigt Hippocampus, Hirnkammern und Kerne. Schnitt \xF6ffnet das Gehirn in der Mitte."})),C("li",{},Ve("play"),C("span",{text:"Zeitraffer: Form w\xE4hlen, dann abspielen oder den Monatsbalken ziehen. Grau und geschrumpft hei\xDFt: Hier sind Nervenzellen verloren gegangen."})),C("li",{},Ve("hut"),C("span",{text:"F\xFChrung: Schritt f\xFCr Schritt durch Aufbau, Formen und Verlauf."})),C("li",{},Ve("laut"),C("span",{text:"Vorlesen: Jede Form hat den Knopf \u201EVorlesen\u201C. Das Lautsprecher-Zeichen an einer \xDCberschrift startet ab diesem Abschnitt."}))),C("p.klein",{text:"Die Zeitachsen sind Beispielverl\xE4ufe innerhalb der Spannen, die die Quellen nennen. Jeder Mensch und jeder Verlauf ist anders. Das Werkzeug ersetzt keine \xE4rztliche Beratung."})])}function Gf(){let i=new Map;[...ec,...Is.regionen].forEach(e=>(e.quellen||[]).forEach(t=>i.set(t.t+"|"+t.von,t))),Rr("Quellen",[C("h3",{text:"Fachtexte"}),C("ul.klein",{},[...i.values()].map(e=>C("li",{},e.u?C("a",{href:e.u,target:"_blank",rel:"noopener noreferrer",text:e.t}):C("span",{text:e.t}),C("span.quelle-von",{text:" \xB7 "+e.von})))),C("h3",{text:"Verlauf und Dauer"}),C("ul.klein",{},C("li",{text:"Deutsche Alzheimer Gesellschaft: Infoblatt 2 (Neurobiologie, Dezember 2024), Infoblatt 11 (Frontotemporale Demenz), Infoblatt 14 (Lewy-K\xF6rperchen-Demenz)"}),C("li",{text:"Alzheimer\u2019s Association: Brain Tour, Teil 2 (Dauer der Stadien)"}),C("li",{text:"MSD Manual: Vaskul\xE4re Demenz, Wernicke-Korsakoff-Syndrom"})),C("h3",{text:Ds.titel}),C("ul.klein",{},Ds.quellen.map(e=>C("li",{},C("a",{href:e.u,target:"_blank",rel:"noopener noreferrer",text:e.t}),C("span.quelle-von",{text:" \xB7 "+e.von})))),C("h3",{text:"Erkl\xE4rfilme"}),C("ul.klein",{},kf.map(e=>C("li",{},C("a",{href:e.u,target:"_blank",rel:"noopener noreferrer",text:e.t}),C("span.quelle-von",{text:" \xB7 "+e.von}),C("div",{text:e.hinweis})))),C("h3",{text:"Vorlesen"}),C("p.klein",{text:"Die Stimme ist eine KI-Stimme, erzeugt mit ElevenLabs aus Stephans eigener Stimme. Vorgelesen wird der geschriebene Text. Quellenangaben in Klammern werden nicht mitgesprochen."}),C("h3",{text:"3D-Modell"}),C("p.klein",{text:"Z-Anatomy, the libre 3D atlas of anatomy (CC BY-SA 4.0), abgeleitet von BodyParts3D, \xA9 The Database Center for Life Science (CC BY-SA 2.1 Japan). F\xFCr dieses Werkzeug vereinfacht und in Bereiche gegliedert. Die Modelldatei steht unter derselben Lizenz, CC BY-SA 4.0."})])}[["aussen","Au\xDFen","wuerfel"],["durchsicht","Durchsicht","glas"],["schnitt","Schnitt","schere"]].forEach(([i,e,t])=>jo.append(C("button.seg-kn",{type:"button","data-modus":i,"aria-pressed":"false",onclick:()=>rn(i,!0)},Ve(t),C("span",{text:e}))));nc.append(Wh("formen","Formen","liste"),Wh("bereiche","Bereiche","karte"),Wh("fuehrung","F\xFChrung","hut"));var lc=Kt("rund","Bereiche einf\xE4rben","farben",null,()=>Ls(!ee.landkarte));lc.dataset.w="farben";lc.setAttribute("aria-pressed","false");var el=Kt("rund","Blutgef\xE4\xDFe zeigen","herz",null,()=>{ee.gefaesse=!ee.gefaesse,mt.arterien.visible=ee.gefaesse,el.setAttribute("aria-pressed",String(ee.gefaesse)),Je.bild()});el.setAttribute("aria-pressed","false");var ny=Kt("rund","Ansicht zur\xFCcksetzen","sucher",null,()=>{let i=ee.form&&En[ee.form];Je.ansicht(i?i.blick:[1,.18,.55],.8)});Qo.append(lc,el,ny);If("mittel");ic("tag");ni();requestAnimationFrame(()=>setTimeout(()=>{try{W_();let i=rn;window.GEHIRN3D={Z:ee,B:Je,M:mt,MAT:ot,zeit:We,ton:jt,MARKE:Lr,zeigeHilfe:Of,zeigeQuellen:Gf,DATEN:{INHALT:Is,FORSCHUNG:Jo,VERLAUF:En,NAMEN:Xh,STAND_2026:Ds,FILME:kf,FUEHRUNG:zs},waehleForm:Ps,waehleBereich:ac,setzeReiter:oc,setzeModus:i,geheSchritt:$o};let e=()=>el.setAttribute("aria-pressed",String(ee.gefaesse));Je.bei("bild",e),new URLSearchParams(location.search).get("form")&&Ps(new URLSearchParams(location.search).get("form"))}catch(i){console.warn("Kein 3D auf diesem Ger\xE4t:",i&&i.message),Je=Nr=mt=ot=xi=Un=Jh,jo.hidden=Qo.hidden=Xi.hidden=!0,yt(Pr.querySelector(".laden-zeile"),Ve("warn"),"Das 3D-Modell l\xE4sst sich auf diesem Ger\xE4t nicht anzeigen. Die Texte kannst du trotzdem lesen."),Pr.classList.add("laden-fehler")}},30));})();

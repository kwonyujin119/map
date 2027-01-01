var Hf=0,Gh=1,Wf=2;var to=1,Xf=2,na=3,Gs=0,Ln=1,Tn=2,ar=0,ia=1,Vh=2,Hh=3,Wh=4,no=5;var or=100,qf=101,Yf=102,Zf=103,$f=104,io=200,lr=201,Jf=202,Kf=203,Xh=204,qh=205,Qf=206,jf=207,ed=208,td=209,nd=210,id=211,sd=212,rd=213,ad=214,fl=0,dl=1,pl=2,Vr=3,ml=4,gl=5,xl=6,_l=7,Yl=0,od=1,ld=2,ns=0,Yh=1,Zh=2,$h=3,Jh=4,sa=5,Kh=6,Qh=7;var jh=300,ws=301,Vs=302,so=303,ro=304,Hr=1e3,Yi=1001,vl=1002,nn=1003,Zl=1004;var eu=1005;var In=1006,cd=1007;var is=1008;var ai=1009,tu=1010,nu=1011,ra=1012,$l=1013,vi=1014,Kn=1015,yi=1016,Jl=1017,Kl=1018,cr=1020,iu=35902,su=35899,ru=1021,au=1022,Mi=1023,$i=1026,ss=1027,Ql=1028,jl=1029,Hs=1030,ec=1031;var tc=1033,ao=33776,oo=33777,lo=33778,co=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37488,hc=37489,ho=37490,uc=37491,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,vc=37815,yc=37816,Mc=37817,Sc=37818,bc=37819,wc=37820,Ac=37821,Tc=36492,Ec=36494,Cc=36495,Rc=36283,Ic=36284,uo=36285,Pc=36286;var Ta=2300,yl=2301,hl=2302,Ih=2303,Ph=2400,Lh=2401,Dh=2402;var hd=3200;var fo=0,ud=1,As="",Rn="srgb",Ea="srgb-linear",Ca="linear",Kt="srgb";var ul=7680,ou=7681;var lu=517;var fd=519,dd=512,pd=513,md=514,cu=515,gd=516,xd=517,hu=518,uu=519,_d=35044,rs=35048;var fu="300 es",Ei=2e3,Wr=2001;function tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nm.Float16Array=Float16Array);function im(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){let i=Ra("canvas");return i.style.display="block",i}var of={},Xr=null;function du(...i){let e="THREE."+i.shift();Xr?Xr("log",e,...i):console.log(e,...i)}function yd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function yt(...i){i=yd(i);let e="THREE."+i.shift();if(Xr)Xr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=yd(i);let e="THREE."+i.shift();if(Xr)Xr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zi(...i){let e=i.join(" ");e in of||(of[e]=!0,yt(...i))}function Md(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sd={[fl]:fl,[pl]:xl,[ml]:ml,[Vr]:gl,[dl]:dl,[xl]:pl,[_l]:_l,[gl]:Vr},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ih=Math.PI/180,Ml=180/Math.PI;function aa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Dt(i,e,t){return Math.max(e,Math.min(t,i))}function sm(i,e){return(i%e+e)%e}function sh(i,e,t){return(1-t)*i+t*e}function Lc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function am(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],b=r[a+3];if(u!==b||c!==f||o!==m||h!==g){let x=c*f+o*m+h*g+u*b;x<0&&(f=-f,m=-m,g=-g,b=-b,x=-x);let d=1-l;if(x<.9995){let _=Math.acos(x),M=Math.sin(_);d=Math.sin(d*_)/M,l=Math.sin(l*_)/M,c=c*d+f*l,o=o*d+m*l,h=h*d+g*l,u=u*d+b*l}else{c=c*d+f*l,o=o*d+m*l,h=h*d+g*l,u=u*d+b*l;let _=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=_,o*=_,h*=_,u*=_}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=l*g+h*u+c*m-o*f,e[t+1]=c*g+h*f+o*u-l*m,e[t+2]=o*g+h*m+l*f-c*u,e[t+3]=h*g-l*u-c*f-o*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),u=l(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+o*m*g,this._y=o*m*u-f*h*g,this._z=o*h*g+f*m*u,this._w=o*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+o*m*g,this._y=o*m*u-f*h*g,this._z=o*h*g-f*m*u,this._w=o*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-o*m*g,this._y=o*m*u+f*h*g,this._z=o*h*g+f*m*u,this._w=o*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-o*m*g,this._y=o*m*u+f*h*g,this._z=o*h*g-f*m*u,this._w=o*h*u+f*m*g;break;case"YZX":this._x=f*h*u+o*m*g,this._y=o*m*u+f*h*g,this._z=o*h*g-f*m*u,this._w=o*h*u-f*m*g;break;case"XZY":this._x=f*h*u-o*m*g,this._y=o*m*u-f*h*g,this._z=o*h*g+f*m*u,this._w=o*h*u+f*m*g;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],u=t[10],f=n+l+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-o)*m,this._z=(a-s)*m}else if(n>l&&n>u){let m=2*Math.sqrt(1+n-l-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+o)/m}else if(l>u){let m=2*Math.sqrt(1+l-n-u);this._w=(r-o)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-l);this._w=(a-s)/m,this._x=(r+o)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),h=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+c*o+a*u-l*h,this.y=n+c*h+l*o-r*u,this.z=s+c*u+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new N,lf=new xn,At=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],b=s[0],x=s[3],d=s[6],_=s[1],M=s[4],v=s[7],E=s[2],S=s[5],p=s[8];return r[0]=a*b+l*_+c*E,r[3]=a*x+l*M+c*S,r[6]=a*d+l*v+c*p,r[1]=o*b+h*_+u*E,r[4]=o*x+h*M+u*S,r[7]=o*d+h*v+u*p,r[2]=f*b+m*_+g*E,r[5]=f*x+m*M+g*S,r[8]=f*d+m*v+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=h*a-l*o,f=l*c-h*r,m=o*r-a*c,g=t*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*o-h*n)*b,e[2]=(l*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-l*t)*b,e[6]=m*b,e[7]=(n*c-o*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(e,t)),this}rotate(e){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ah=new At,cf=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let i={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ea]:{primaries:e,whitePoint:n,transfer:Ca,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var Ot=om();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Ra("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ys(t[n]/255)*255):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lm=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var cm=0,lh=new N,Pn=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=In,a=is,l=Mi,c=ai,o=i.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=aa(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hr:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hr:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=jh;Pn.DEFAULT_ANISOTROPY=1;var Gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],b=c[2],x=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+x)<.1&&Math.abs(o+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(o+1)/2,v=(m+1)/2,E=(d+1)/2,S=(h+f)/4,p=(u+b)/4,w=(g+x)/4;return M>v&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=p/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((x-g)*(x-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-g)/_,this.y=(u-b)/_,this.z=(f-h)/_,this.w=Math.acos((o+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Dt(this.x,e.x,t.x),this.y=Dt(this.y,e.y,t.y),this.z=Dt(this.z,e.z,t.z),this.w=Dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Dt(this.x,e,t),this.y=Dt(this.y,e,t),this.z=Dt(this.z,e,t),this.w=Dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ia=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,o,h,u,f,m,g,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,h,u,f,m,g,b,x)}set(e,t,n,s,r,a,l,c,o,h,u,f,m,g,b,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=c,d[2]=o,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=b,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),a=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,g=l*h,b=l*u;t[0]=c*h,t[4]=-c*u,t[8]=o,t[1]=m+g*o,t[5]=f-b*o,t[9]=-l*c,t[2]=b-f*o,t[6]=g+m*o,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,m=c*u,g=o*h,b=o*u;t[0]=f+b*l,t[4]=g*l-m,t[8]=a*o,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=m*l-g,t[6]=b+f*l,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,m=c*u,g=o*h,b=o*u;t[0]=f-b*l,t[4]=-a*u,t[8]=g+m*l,t[1]=m+g*l,t[5]=a*h,t[9]=b-f*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,m=a*u,g=l*h,b=l*u;t[0]=c*h,t[4]=g*o-m,t[8]=f*o+b,t[1]=c*u,t[5]=b*o+f,t[9]=m*o-g,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*o,g=l*c,b=l*o;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=m*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*c,m=a*o,g=l*c,b=l*o;t[0]=c*h,t[4]=-u,t[8]=o*h,t[1]=f*u+b,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=l*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hm,e,um)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ns.crossVectors(n,fi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ns.crossVectors(n,fi)),Ns.normalize(),Fo.crossVectors(fi,Ns),s[0]=Ns.x,s[4]=Fo.x,s[8]=fi.x,s[1]=Ns.y,s[5]=Fo.y,s[9]=fi.y,s[2]=Ns.z,s[6]=Fo.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],b=n[6],x=n[10],d=n[14],_=n[3],M=n[7],v=n[11],E=n[15],S=s[0],p=s[4],w=s[8],D=s[12],I=s[1],B=s[5],q=s[9],k=s[13],G=s[2],X=s[6],ne=s[10],$=s[14],ue=s[3],ie=s[7],me=s[11],Pe=s[15];return r[0]=a*S+l*I+c*G+o*ue,r[4]=a*p+l*B+c*X+o*ie,r[8]=a*w+l*q+c*ne+o*me,r[12]=a*D+l*k+c*$+o*Pe,r[1]=h*S+u*I+f*G+m*ue,r[5]=h*p+u*B+f*X+m*ie,r[9]=h*w+u*q+f*ne+m*me,r[13]=h*D+u*k+f*$+m*Pe,r[2]=g*S+b*I+x*G+d*ue,r[6]=g*p+b*B+x*X+d*ie,r[10]=g*w+b*q+x*ne+d*me,r[14]=g*D+b*k+x*$+d*Pe,r[3]=_*S+M*I+v*G+E*ue,r[7]=_*p+M*B+v*X+E*ie,r[11]=_*w+M*q+v*ne+E*me,r[15]=_*D+M*k+v*$+E*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],b=e[7],x=e[11],d=e[15],_=c*m-o*f,M=l*m-o*u,v=l*f-c*u,E=a*m-o*h,S=a*f-c*h,p=a*u-l*h;return t*(b*_-x*M+d*v)-n*(g*_-x*E+d*S)+s*(g*M-b*E+d*p)-r*(g*v-b*S+x*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],b=e[13],x=e[14],d=e[15],_=t*l-n*a,M=t*c-s*a,v=t*o-r*a,E=n*c-s*l,S=n*o-r*l,p=s*o-r*c,w=h*b-u*g,D=h*x-f*g,I=h*d-m*g,B=u*x-f*b,q=u*d-m*b,k=f*d-m*x,G=_*k-M*q+v*B+E*I-S*D+p*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(l*k-c*q+o*B)*X,e[1]=(s*q-n*k-r*B)*X,e[2]=(b*p-x*S+d*E)*X,e[3]=(f*S-u*p-m*E)*X,e[4]=(c*I-a*k-o*D)*X,e[5]=(t*k-s*I+r*D)*X,e[6]=(x*v-g*p-d*M)*X,e[7]=(h*p-f*v+m*M)*X,e[8]=(a*q-l*I+o*w)*X,e[9]=(n*I-t*q-r*w)*X,e[10]=(g*S-b*v+d*_)*X,e[11]=(u*v-h*S-m*_)*X,e[12]=(l*D-a*B-c*w)*X,e[13]=(t*B-n*D+s*w)*X,e[14]=(b*M-g*E-x*_)*X,e[15]=(h*E-u*M+f*_)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,h=a+a,u=l+l,f=r*o,m=r*h,g=r*u,b=a*h,x=a*u,d=l*u,_=c*o,M=c*h,v=c*u,E=n.x,S=n.y,p=n.z;return s[0]=(1-(b+d))*E,s[1]=(m+v)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(m-v)*S,s[5]=(1-(f+d))*S,s[6]=(x+_)*S,s[7]=0,s[8]=(g+M)*p,s[9]=(x-_)*p,s[10]=(1-(f+b))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cr.set(s[0],s[1],s[2]).length(),l=Cr.set(s[4],s[5],s[6]).length(),c=Cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let o=1/a,h=1/l,u=1/c;return Ni.elements[0]*=o,Ni.elements[1]*=o,Ni.elements[2]*=o,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,t.setFromRotationMatrix(Ni),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=Ei,c=!1){let o=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(l===Ei)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===Wr)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=m,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=b,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Ei,c=!1){let o=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(l===Ei)g=-2/(a-r),b=-(a+r)/(a-r);else if(l===Wr)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=m,o[2]=0,o[6]=0,o[10]=g,o[14]=b,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new N,Ni=new wt,hm=new N(0,0,0),um=new N(1,1,1),Ns=new N,Fo=new N,fi=new N,uf=new wt,ff=new xn,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ff.setFromEuler(this),this.setFromQuaternion(ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fm=0,df=new N,Rr=new xn,ps=new wt,Oo=new N,xa=new N,dm=new N,pm=new xn,pf=new N(1,0,0),mf=new N(0,1,0),gf=new N(0,0,1),xf={type:"added"},mm={type:"removed"},Ir={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,uh=!0,ii=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new An,n=new xn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new At}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(xa,Oo,this.up):ps.lookAt(Oo,xa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(ps),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=e}};ii.DEFAULT_UP=new N(0,1,0);var er=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let b of e.hand.values()){let x=t.getJointPose(b,n),d=this._getHandJoint(o,b);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;o.inputState.pinching&&f>m+g?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=m-g&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new er;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},$s={h:0,s:0,l:0};function fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=sm(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=fh(a,r,e+1/3),this.g=fh(a,r,e),this.b=fh(a,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return Ot.workingToColorSpace(zn.copy(this),e),Math.round(Dt(zn.r*255,0,255))*65536+Math.round(Dt(zn.g*255,0,255))*256+Math.round(Dt(zn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Rn){Ot.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL($s),Ui.s===0&&(Ui.h=$s.h),$s.s===0&&($s.h=Ui.h);let n=sh(Ui.h,$s.h,t),s=sh(Ui.s,$s.s,t),r=sh(Ui.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Mt;Mt.NAMES=bd;var $r=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new N,ms=new N,dh=new N,gs=new N,Pr=new N,Lr=new N,_f=new N,ph=new N,mh=new N,gh=new N,xh=new Gt,_h=new Gt,vh=new Gt,Pa=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),ms.subVectors(n,t),dh.subVectors(e,t);let a=Fi.dot(Fi),l=Fi.dot(ms),c=Fi.dot(dh),o=ms.dot(ms),h=ms.dot(dh),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(o*c-l*h)*f,g=(a*h-l*c)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gs.x),c.addScaledVector(a,gs.y),c.addScaledVector(l,gs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return xh.setScalar(0),_h.setScalar(0),vh.setScalar(0),xh.fromBufferAttribute(e,t),_h.fromBufferAttribute(e,n),vh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),ms.subVectors(e,t),Fi.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Fi.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Pr.subVectors(s,n),Lr.subVectors(r,n),ph.subVectors(e,n);let c=Pr.dot(ph),o=Lr.dot(ph);if(c<=0&&o<=0)return t.copy(n);mh.subVectors(e,s);let h=Pr.dot(mh),u=Lr.dot(mh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Pr,a);gh.subVectors(e,r);let m=Pr.dot(gh),g=Lr.dot(gh);if(g>=0&&m<=g)return t.copy(r);let b=m*o-c*g;if(b<=0&&o>=0&&g<=0)return l=o/(o-g),t.copy(n).addScaledVector(Lr,l);let x=h*g-m*u;if(x<=0&&u-h>=0&&m-g>=0)return _f.subVectors(r,s),l=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(_f,l);let d=1/(x+b+f);return a=b*d,l=f*d,t.copy(n).addScaledVector(Pr,a).addScaledVector(Lr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),zo.subVectors(this.max,_a),Dr.subVectors(e.a,_a),Nr.subVectors(e.b,_a),Ur.subVectors(e.c,_a),!yh(xm,Dr,Nr,Ur,zo)))return!1;Us.subVectors(Nr,Dr),Fs.subVectors(Ur,Nr),Js.subVectors(Dr,Ur);let t=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-Js.z,Js.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,Js.z,0,-Js.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-Js.y,Js.x,0];return yh(t,Dr,Nr,Ur,zo)?(ko.crossVectors(Us,Fs),t=[ko.x,ko.y,ko.z],yh(t,Dr,Nr,Ur,zo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new N,new N,new N,new N,new N,new N,new N,new N],Oi=new N,Bo=new Ki,Dr=new N,Nr=new N,Ur=new N,Us=new N,Fs=new N,Js=new N,_a=new N,zo=new N,ko=new N,Ks=new N,xm=[1,0,0,0,1,0,0,0,1];function yh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ks.fromArray(i,r);let l=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),c=e.dot(Ks),o=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var dn=new N,Go=new Fe,_m=0,Ut=class extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_d,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?pu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):am(e,this.array)}};var Jr=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Kr=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},vm=new Ki,va=new N,Mh=new N,Qi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Mh)),this.expandByPoint(va.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ym=0,Ti=new wt,Sh=new ii,Fr=new N,di=new Ki,ya=new Ki,Xi=new N,Vo=new N,Ho=new N,Bt=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?Kr:Jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new At().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Vo.addVectors(this.boundingBox.min,di.min),Ho.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Vo),this.boundingBox.expandByPoint(Ho)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];ya.setFromBufferAttribute(l),this.morphTargetsRelative?(Vo.addVectors(di.min,ya.min),Ho.addVectors(di.max,ya.max),di.expandByPoint(Vo),di.expandByPoint(Ho)):(di.expandByPoint(ya.min),di.expandByPoint(ya.max))}di.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)Xi.fromBufferAttribute(l,o),c&&(Fr.fromBufferAttribute(e,o),Xi.add(Fr)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new N,c[D]=new N;let h=new N,u=new N,f=new N,m=new Fe,g=new Fe,b=new Fe,x=new N,d=new N;function _(D,I,B){o[D]=o[I]=o[B]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,B),m.fromBufferAttribute(r,D),g.fromBufferAttribute(r,I),b.fromBufferAttribute(r,B),u.sub(h),f.sub(h),g.sub(m),b.sub(m);let q=1/(g.x*b.y-b.x*g.y);isFinite(q)&&(x.copy(u).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(q),d.copy(f).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(q),l[D].add(x),l[I].add(x),l[B].add(x),c[D].add(d),c[I].add(d),c[B].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,I=M.length;D<I;++D){let B=M[D],q=B.start,k=B.count;for(let G=q,X=Math.min(e.count,q+k);G<X;G+=3)_(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let v=new N,E=new N,S=new N,p=new N;function w(D){S.fromBufferAttribute(s,D),p.copy(S);let I=l[D];v.copy(I),v.sub(S.multiplyScalar(S.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(p.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(p,v).normalize()),E.crossVectors(p,I);let q=E.dot(c[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,q)}for(let D=0,I=n.count;D<I;++D)o[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,l=new N,c=new N,o=new N,h=new N,u=new N;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),b=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),o.fromBufferAttribute(n,x),l.add(h),c.add(h),o.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(x,o.x,o.y,o.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xi.fromBufferAttribute(e,t),Xi.normalize(),e.setXYZ(t,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,u=l.normalized,f=new o.constructor(c.length*h),m=0,g=0;for(let b=0,x=c.length;b<x;b++){l.isInterleavedBufferAttribute?m=c[b]*l.data.stride+l.offset:m=c[b]*h;for(let d=0;d<h;d++)f[g++]=o[m++]}return new Ut(f,h,u)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let f=o[h],m=e(f,n);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,f=o.length;u<f;u++){let m=o[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],u=r[o];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bh=new N,Mm=new N,Sm=new At,pi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bh.subVectors(n,t).cross(Mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sm.getNormalMatrix(e),s=this.coplanarPoint(bh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bm=0,Ms=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=ia,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _s=new N,wh=new N,Wo=new N,Xo=new N,La=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wh.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(wh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),l=Xo.dot(this.direction),c=-Xo.dot(Wo),o=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,m,g;if(h>0)if(u=a*c-l,f=a*l-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,m=u*(u+a*f+2*l)+f*(a*u+f+2*c)+o}else f=r,u=Math.max(0,-(a*f+l)),m=-u*u+f*(f+2*c)+o;else f=-r,u=Math.max(0,-(a*f+l)),m=-u*u+f*(f+2*c)+o;else f<=-g?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+o):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+o):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+o);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),m=-u*u+f*(f+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wh).addScaledVector(Wo,f),m}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(n=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(n=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=e.x-a.x,f=e.y-a.y,m=e.z-a.z,g=t.x-a.x,b=t.y-a.y,x=t.z-a.z,d=n.x-a.x,_=n.y-a.y,M=n.z-a.z,v=Math.abs(c),E=Math.abs(o),S=Math.abs(h),p,w,D,I,B,q,k,G,X,ne,$,ue;if(v>=E&&v>=S?(D=c,q=u,X=g,ue=d,c>=0?(p=o,w=h,I=f,B=m,k=b,G=x,ne=_,$=M):(p=h,w=o,I=m,B=f,k=x,G=b,ne=M,$=_)):E>=S?(D=o,q=f,X=b,ue=_,o>=0?(p=h,w=c,I=m,B=u,k=x,G=g,ne=M,$=d):(p=c,w=h,I=u,B=m,k=g,G=x,ne=d,$=M)):(D=h,q=m,X=x,ue=M,h>=0?(p=c,w=o,I=u,B=f,k=g,G=b,ne=d,$=_):(p=o,w=c,I=f,B=u,k=b,G=g,ne=_,$=d)),D===0)return null;let ie=p/D,me=w/D,Pe=1/D,Ge=I-ie*q,xt=B-me*q,oe=k-ie*X,ze=G-me*X,Ze=ne-ie*ue,it=$-me*ue,Oe=Ze*ze-it*oe,fe=Ge*it-xt*Ze,st=oe*xt-ze*Ge;if(s){if(Oe<0||fe<0||st<0)return null}else if((Oe<0||fe<0||st<0)&&(Oe>0||fe>0||st>0))return null;let be=Oe+fe+st;if(be===0)return null;let Ye=Pe*(Oe*q+fe*X+st*ue);return(be>0?Ye<0:Ye>0)?null:this.at(Ye/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nr=class extends Ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vf=new wt,Qs=new La,qo=new Qi,yf=new N,Yo=new N,Zo=new N,$o=new N,Mf=new N,Sf=new N,bf=new N,Jo=new Fe,Ko=new Fe,Qo=new Fe,Ah=new Gt,jo=new Gt,wf=new N,el=new N,qt=class extends ii{constructor(e=new Bt,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){jo.setScalar(0);for(let o=0,h=a.length;o<h;o++){let u=c[o];u!==0&&(Ah.fromBufferAttribute(a[o],t),l?jo.addScaledVector(Ah,u):jo.addScaledVector(Ah.sub(n),u))}n.add(jo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(qo.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(qo,yf)===null||Qs.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(vf.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(vf),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let x=f[g],d=a[x.materialIndex],_=Math.max(x.start,m.start),M=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let v=_,E=M;v<E;v+=3){let S=l.getX(v),p=l.getX(v+1),w=l.getX(v+2);s=tl(this,d,e,n,o,h,u,S,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let x=g,d=b;x<d;x+=3){let _=l.getX(x),M=l.getX(x+1),v=l.getX(x+2);s=tl(this,a,e,n,o,h,u,_,M,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let x=f[g],d=a[x.materialIndex],_=Math.max(x.start,m.start),M=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let v=_,E=M;v<E;v+=3){let S=v,p=v+1,w=v+2;s=tl(this,d,e,n,o,h,u,S,p,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let x=g,d=b;x<d;x+=3){let _=x,M=x+1,v=x+2;s=tl(this,a,e,n,o,h,u,_,M,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function wm(i,e,t,n,s,r,a,l){let c;if(e.side===Ln?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===Gs,l),c===null)return null;el.copy(l),el.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(el);return o<t.near||o>t.far?null:{distance:o,point:el.clone(),object:i}}function tl(i,e,t,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Yo),i.getVertexAttribute("position",c,Zo),i.getVertexAttribute("position",o,$o);let h=wm(i,e,t,n,Yo,Zo,$o,wf);if(h){let u=new N;Pa.getBarycoord(wf,Yo,Zo,$o,u),s&&(i.getVertexAttribute("uv",l,Jo),i.getVertexAttribute("uv",c,Ko),i.getVertexAttribute("uv",o,Qo),h.uv=new Fe().addScaledVector(Jo,u.x).addScaledVector(Ko,u.y).addScaledVector(Qo,u.z)),r&&(i.getVertexAttribute("uv1",l,Jo),i.getVertexAttribute("uv1",c,Ko),i.getVertexAttribute("uv1",o,Qo),h.uv1=new Fe().addScaledVector(Jo,u.x).addScaledVector(Ko,u.y).addScaledVector(Qo,u.z)),a&&(i.getVertexAttribute("normal",l,Mf),i.getVertexAttribute("normal",c,Sf),i.getVertexAttribute("normal",o,bf),h.normal=new N().addScaledVector(Mf,u.x).addScaledVector(Sf,u.y).addScaledVector(bf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new N,materialIndex:0};Pa.getNormal(Yo,Zo,$o,f.normal),h.face=f,h.barycoord=u}return h}var Bi=class extends Pn{constructor(e=null,t=1,n=1,s,r,a,l,c,o=nn,h=nn,u,f){super(null,a,l,c,o,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new wt,Af=new wt,nl=[],Tf=new Ki,Am=new wt,Ma=new qt,Sa=new Qi,mi=class extends qt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Tf.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Sa.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),Af.multiplyMatrices(n,Or),Ma.matrixWorld=Af,Ma.raycast(e,nl);for(let a=0,l=nl.length;a<l;a++){let c=nl[a];c.instanceId=r,c.object=this,t.push(c)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(s*this.count),s,this.count,Ql,Kn));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new Qi,Tm=new Fe(.5,.5),il=new N,ji=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],f=r[6],m=r[7],g=r[8],b=r[9],x=r[10],d=r[11],_=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(o-a,m-h,d-g,E-_).normalize(),s[1].setComponents(o+a,m+h,d+g,E+_).normalize(),s[2].setComponents(o+l,m+u,d+b,E+M).normalize(),s[3].setComponents(o-l,m-u,d-b,E-M).normalize(),n)s[4].setComponents(c,f,x,v).normalize(),s[5].setComponents(o-c,m-f,d-x,E-v).normalize();else if(s[4].setComponents(o-c,m-f,d-x,E-v).normalize(),t===Ei)s[5].setComponents(o+c,m+f,d+x,E+v).normalize();else if(t===Wr)s[5].setComponents(c,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=Tm.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new wt,Al=class i{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Da=class extends Pn{constructor(e=[],t=ws,n,s,r,a,l,c,o,h){super(e,t,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends Pn{constructor(e,t,n,s,r,a,l,c,o){super(e,t,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Pn{constructor(e,t,n=vi,s,r,a,l=nn,c=nn,o,h=$i,u=1){if(h!==$i&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends zi{constructor(e,t=vi,n=ws,s,r,a=nn,l=nn,c,o=$i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function g(b,x,d,_,M,v,E,S,p,w,D){let I=v/p,B=E/w,q=v/2,k=E/2,G=S/2,X=p+1,ne=w+1,$=0,ue=0,ie=new N;for(let me=0;me<ne;me++){let Pe=me*B-k;for(let Ge=0;Ge<X;Ge++){let xt=Ge*I-q;ie[b]=xt*_,ie[x]=Pe*M,ie[d]=G,o.push(ie.x,ie.y,ie.z),ie[b]=0,ie[x]=0,ie[d]=S>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ge/p),u.push(1-me/w),$+=1}}for(let me=0;me<w;me++)for(let Pe=0;Pe<p;Pe++){let Ge=f+Pe+X*me,xt=f+Pe+X*(me+1),oe=f+(Pe+1)+X*(me+1),ze=f+(Pe+1)+X*me;c.push(Ge,xt,ze),c.push(xt,oe,ze),ue+=6}l.addGroup(m,ue,D),m+=ue,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fa=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],o=new N,h=new Fe;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;o.x=e*Math.cos(m),o.y=e*Math.sin(m),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},si=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,b=[],x=n/2,d=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(m,2));function _(){let v=new N,E=new N,S=0,p=(t-e)/n;for(let w=0;w<=r;w++){let D=[],I=w/r,B=I*(t-e)+e;for(let q=0;q<=s;q++){let k=q/s,G=k*c+l,X=Math.sin(G),ne=Math.cos(G);E.x=B*X,E.y=-I*n+x,E.z=B*ne,u.push(E.x,E.y,E.z),v.set(X,p,ne).normalize(),f.push(v.x,v.y,v.z),m.push(k,1-I),D.push(g++)}b.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let I=b[D][w],B=b[D+1][w],q=b[D+1][w+1],k=b[D][w+1];(e>0||D!==0)&&(h.push(I,B,k),S+=3),(t>0||D!==r-1)&&(h.push(B,q,k),S+=3)}o.addGroup(d,S,0),d+=S}function M(v){let E=g,S=new Fe,p=new N,w=0,D=v===!0?e:t,I=v===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,x*I,0),f.push(0,I,0),m.push(.5,.5),g++;let B=g;for(let q=0;q<=s;q++){let G=q/s*c+l,X=Math.cos(G),ne=Math.sin(G);p.x=D*ne,p.y=x*I,p.z=D*X,u.push(p.x,p.y,p.z),f.push(0,I,0),S.x=X*.5+.5,S.y=ne*.5*I+.5,m.push(S.x,S.y),g++}for(let q=0;q<s;q++){let k=E+q,G=B+q;v===!0?h.push(G,G+1,k):h.push(G+1,G,k),w+=3}o.addGroup(d,w,v===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oa=class i extends si{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tl=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),o(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let M=new N,v=new N,E=new N;for(let S=0;S<t.length;S+=3)m(t[S+0],M),m(t[S+1],v),m(t[S+2],E),c(M,v,E,_)}function c(_,M,v,E){let S=E+1,p=[];for(let w=0;w<=S;w++){p[w]=[];let D=_.clone().lerp(v,w/S),I=M.clone().lerp(v,w/S),B=S-w;for(let q=0;q<=B;q++)q===0&&w===S?p[w][q]=D:p[w][q]=D.clone().lerp(I,q/B)}for(let w=0;w<S;w++)for(let D=0;D<2*(S-w)-1;D++){let I=Math.floor(D/2);D%2===0?(f(p[w][I+1]),f(p[w+1][I]),f(p[w][I])):(f(p[w][I+1]),f(p[w+1][I+1]),f(p[w+1][I]))}}function o(_){let M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new N;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=x(_)/2/Math.PI+.5,E=d(_)/Math.PI+.5;a.push(v,1-E)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],v=a[_+2],E=a[_+4],S=Math.max(M,v,E),p=Math.min(M,v,E);S>.9&&p<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,M){let v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let _=new N,M=new N,v=new N,E=new N,S=new Fe,p=new Fe,w=new Fe;for(let D=0,I=0;D<r.length;D+=9,I+=6){_.set(r[D+0],r[D+1],r[D+2]),M.set(r[D+3],r[D+4],r[D+5]),v.set(r[D+6],r[D+7],r[D+8]),S.set(a[I+0],a[I+1]),p.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),E.copy(_).add(M).add(v).divideScalar(3);let B=x(E);b(S,I+0,_,B),b(p,I+2,M,B),b(w,I+4,v,B)}}function b(_,M,v,E){E<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){yt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new Fe:new N);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],l=new N,c=new wt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),f<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(Dt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(l,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Dt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=o-this.aY;c=f*h-m*u+this.aX,o=f*u+m*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends Qr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let i=0,e=0,t=0,n=0;function s(r,a,l,c){i=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,u){let f=(a-r)/o-(l-r)/(o+h)+(l-a)/h,m=(l-a)/h-(c-a)/(h+u)+(c-l)/u;f*=h,m*=h,s(a,l,f,m)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Cf=new N,Rf=new N,Th=new mu,Eh=new mu,Ch=new mu,_n=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),o=Rf);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(u),m),b=Math.pow(u.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(h),m);b<1e-4&&(b=1),g<1e-4&&(g=b),x<1e-4&&(x=b),Th.initNonuniformCatmullRom(o.x,u.x,f.x,h.x,g,b,x),Eh.initNonuniformCatmullRom(o.y,u.y,f.y,h.y,g,b,x),Ch.initNonuniformCatmullRom(o.z,u.z,f.z,h.z,g,b,x)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(o.x,u.x,f.x,h.x,this.tension),Eh.initCatmullRom(o.y,u.y,f.y,h.y,this.tension),Ch.initCatmullRom(o.z,u.z,f.z,h.z,this.tension));return n.set(Th.calc(c),Eh.calc(c),Ch.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function If(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,c=i*l;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*l+r*i+t}function Em(i,e){let t=1-i;return t*t*e}function Cm(i,e){return 2*(1-i)*i*e}function Rm(i,e){return i*i*e}function wa(i,e,t,n){return Em(i,e)+Cm(i,t)+Rm(i,n)}function Im(i,e){let t=1-i;return t*t*t*e}function Pm(i,e){let t=1-i;return 3*t*t*i*e}function Lm(i,e){return 3*(1-i)*i*i*e}function Dm(i,e){return i*i*i*e}function Aa(i,e,t,n,s){return Im(i,e)+Pm(i,t)+Lm(i,n)+Dm(i,s)}var Ba=class extends gi{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Aa(e,s.x,r.x,a.x,l.x),Aa(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends gi{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Aa(e,s.x,r.x,a.x,l.x),Aa(e,s.y,r.y,a.y,l.y),Aa(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends gi{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends gi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends gi{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends gi{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wa(e,s.x,r.x,a.x),wa(e,s.y,r.y,a.y),wa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(If(l,c.x,o.x,h.x,u.x),If(l,c.y,o.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:_n,CubicBezierCurve:Ba,CubicBezierCurve3:Cl,EllipseCurve:Qr,LineCurve:za,LineCurve3:Rl,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Ga,SplineCurve:Va}),Pl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Il[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ha=class extends Pl{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new za(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ka(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Ba(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,l,c),this}absellipse(e,t,n,s,r,a,l,c){let o=new Qr(e,t,n,s,r,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jr=class extends Ha{constructor(e){super(e),this.uuid=aa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ha().fromJSON(s))}return this}};function Nm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=zm(i,e,r,t)),i.length>80*t){l=i[0],c=i[1];let h=l,u=c;for(let f=t;f<s;f+=t){let m=i[f],g=i[f+1];m<l&&(l=m),g<c&&(c=g),m>h&&(h=m),g>u&&(u=g)}o=Math.max(h-l,u-c),o=o!==0?32767/o:0}return Wa(r,a,t,l,c,o,0),a}function wd(i,e,t,n,s){let r;if(s===Jm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Pf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Pf(a/n|0,i[a],i[a+1],r);return r&&ea(r,r.next)&&(qa(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ea(t,t.next)||an(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Wm(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?Fm(i,n,s,r):Um(i)){e.push(c.i,i.i,o.i),qa(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=Om(ir(i),e),Wa(i,e,t,n,s,r,2)):a===2&&Bm(i,e,t,n,s,r):Wa(ir(i),e,t,n,s,r,1);break}}}function Um(i){let e=i.prev,t=i,n=i.next;if(an(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=Math.min(s,r,a),u=Math.min(l,c,o),f=Math.max(s,r,a),m=Math.max(l,c,o),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&ba(s,l,r,c,a,o,g.x,g.y)&&an(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,u=r.y,f=a.y,m=Math.min(l,c,o),g=Math.min(h,u,f),b=Math.max(l,c,o),x=Math.max(h,u,f),d=Nh(m,g,e,t,n),_=Nh(b,x,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=d&&v&&v.z<=_;){if(M.x>=m&&M.x<=b&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&ba(l,h,c,u,o,f,M.x,M.y)&&an(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=m&&v.x<=b&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&ba(l,h,c,u,o,f,v.x,v.y)&&an(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=d;){if(M.x>=m&&M.x<=b&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&ba(l,h,c,u,o,f,M.x,M.y)&&an(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=m&&v.x<=b&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&ba(l,h,c,u,o,f,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Om(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ea(n,s)&&Td(n,t,t.next,s)&&Xa(n,s)&&Xa(s,n)&&(e.push(n.i,t.i,s.i),qa(t),qa(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function Bm(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Ym(a,l)){let c=Ed(a,l);a=ir(a,a.next),c=ir(c,c.next),Wa(a,e,t,n,s,r,0),Wa(c,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function zm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,c=r<a-1?e[r+1]*n:i.length,o=wd(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(qm(o))}s.sort(km);for(let r=0;r<s.length;r++)t=Gm(s[r],t);return t}function km(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Gm(i,e){let t=Vm(i,e);if(!t)return e;let n=Ed(t,i);return ir(n,n.next),ir(t,t.next)}function Vm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ea(i,t))return t;do{if(ea(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ad(s<o?n:r,s,c,o,s<o?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Xa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Hm(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function Hm(i,e){return an(i.prev,i,e.prev)<0&&an(e.next,i,i.next)<0}function Wm(i,e,t,n){let s=i;do s.z===0&&(s.z=Nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xm(s)}function Xm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let o=0;o<t&&(l++,a=a.nextZ,!!a);o++);let c=t;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ad(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function ba(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Ad(i,e,t,n,s,r,a,l)}function Ym(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zm(i,e)&&(Xa(i,e)&&Xa(e,i)&&$m(i,e)&&(an(i.prev,i,e.prev)||an(i,e.prev,e))||ea(i,e)&&an(i.prev,i,i.next)>0&&an(e.prev,e,e.next)>0)}function an(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ea(i,e){return i.x===e.x&&i.y===e.y}function Td(i,e,t,n){let s=rl(an(i,e,t)),r=rl(an(i,e,n)),a=rl(an(t,n,i)),l=rl(an(t,n,e));return!!(s!==r&&a!==l||s===0&&sl(i,t,e)||r===0&&sl(i,n,e)||a===0&&sl(t,i,n)||l===0&&sl(t,e,n))}function sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function rl(i){return i>0?1:i<0?-1:0}function Zm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Td(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xa(i,e){return an(i.prev,i,i.next)<0?an(i,e,i.next)>=0&&an(i,i.prev,e)>=0:an(i,e,i.prev)<0||an(i,i.next,e)<0}function $m(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ed(i,e){let t=Uh(i.i,i.x,i.y),n=Uh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pf(i,e,t,n){let s=Uh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fh=class{static triangulate(e,t,n=2){return Nm(e,t,n)}},tr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lf(e),Df(n,e);let a=e.length;t.forEach(Lf);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Df(n,t[c]);let l=Fh.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Lf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Df(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ya=class i extends Bt{constructor(e=new jr([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,c=e.length;l<c;l++){let o=e[l];a(o)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Km,M,v=!1,E,S,p,w;if(d){M=d.getSpacedPoints(h),v=!0,f=!1;let j=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(h,j),S=new N,p=new N,w=new N}f||(x=0,m=0,g=0,b=0);let D=l.extractPoints(o),I=D.shape,B=D.holes;!tr.isClockWise(I)&&(I=I.reverse());for(let j=0,ve=B.length;j<ve;j++){let ge=B[j];tr.isClockWise(ge)&&(B[j]=ge.reverse())}function k(j){let ge=10000000000000001e-36,he=j[0];for(let se=1;se<=j.length;se++){let qe=se%j.length,Ve=j[qe],Qe=Ve.x-he.x,ht=Ve.y-he.y,pt=Qe*Qe+ht*ht,z=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(he.x),Math.abs(he.y)),Vt=ge*z*z;if(pt<=Vt){j.splice(qe,1),se--;continue}he=Ve}}k(I),B.forEach(k);let G=B.length,X=I;for(let j=0;j<G;j++){let ve=B[j];I=I.concat(ve)}function ne(j,ve,ge){return ve||_t("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ve,ge)}let $=I.length;function ue(j,ve,ge){let he,se,qe,Ve=j.x-ve.x,Qe=j.y-ve.y,ht=ge.x-j.x,pt=ge.y-j.y,z=Ve*Ve+Qe*Qe,Vt=Ve*pt-Qe*ht;if(Math.abs(Vt)>Number.EPSILON){let ut=Math.sqrt(z),Ft=Math.sqrt(ht*ht+pt*pt),Le=ve.x-Qe/ut,Zt=ve.y+Ve/ut,ot=ge.x-pt/Ft,He=ge.y+ht/Ft,P=((ot-Le)*pt-(He-Zt)*ht)/(Ve*pt-Qe*ht);he=Le+Ve*P-j.x,se=Zt+Qe*P-j.y;let A=he*he+se*se;if(A<=2)return new Fe(he,se);qe=Math.sqrt(A/2)}else{let ut=!1;Ve>Number.EPSILON?ht>Number.EPSILON&&(ut=!0):Ve<-Number.EPSILON?ht<-Number.EPSILON&&(ut=!0):Math.sign(Qe)===Math.sign(pt)&&(ut=!0),ut?(he=-Qe,se=Ve,qe=Math.sqrt(z)):(he=Ve,se=Qe,qe=Math.sqrt(z/2))}return new Fe(he/qe,se/qe)}let ie=[];for(let j=0,ve=X.length,ge=ve-1,he=j+1;j<ve;j++,ge++,he++)ge===ve&&(ge=0),he===ve&&(he=0),ie[j]=ue(X[j],X[ge],X[he]);let me=[],Pe,Ge=ie.concat();for(let j=0,ve=G;j<ve;j++){let ge=B[j];Pe=[];for(let he=0,se=ge.length,qe=se-1,Ve=he+1;he<se;he++,qe++,Ve++)qe===se&&(qe=0),Ve===se&&(Ve=0),Pe[he]=ue(ge[he],ge[qe],ge[Ve]);me.push(Pe),Ge=Ge.concat(Pe)}let xt;if(x===0)xt=tr.triangulateShape(X,B);else{let j=[],ve=[];for(let ge=0;ge<x;ge++){let he=ge/x,se=m*Math.cos(he*Math.PI/2),qe=g*Math.sin(he*Math.PI/2)+b;for(let Ve=0,Qe=X.length;Ve<Qe;Ve++){let ht=ne(X[Ve],ie[Ve],qe);fe(ht.x,ht.y,-se),he===0&&j.push(ht)}for(let Ve=0,Qe=G;Ve<Qe;Ve++){let ht=B[Ve];Pe=me[Ve];let pt=[];for(let z=0,Vt=ht.length;z<Vt;z++){let ut=ne(ht[z],Pe[z],qe);fe(ut.x,ut.y,-se),he===0&&pt.push(ut)}he===0&&ve.push(pt)}}xt=tr.triangulateShape(j,ve)}let oe=xt.length,ze=g+b;for(let j=0;j<$;j++){let ve=f?ne(I[j],Ge[j],ze):I[j];v?(p.copy(E.normals[0]).multiplyScalar(ve.x),S.copy(E.binormals[0]).multiplyScalar(ve.y),w.copy(M[0]).add(p).add(S),fe(w.x,w.y,w.z)):fe(ve.x,ve.y,0)}for(let j=1;j<=h;j++)for(let ve=0;ve<$;ve++){let ge=f?ne(I[ve],Ge[ve],ze):I[ve];v?(p.copy(E.normals[j]).multiplyScalar(ge.x),S.copy(E.binormals[j]).multiplyScalar(ge.y),w.copy(M[j]).add(p).add(S),fe(w.x,w.y,w.z)):fe(ge.x,ge.y,u/h*j)}for(let j=x-1;j>=0;j--){let ve=j/x,ge=m*Math.cos(ve*Math.PI/2),he=g*Math.sin(ve*Math.PI/2)+b;for(let se=0,qe=X.length;se<qe;se++){let Ve=ne(X[se],ie[se],he);fe(Ve.x,Ve.y,u+ge)}for(let se=0,qe=B.length;se<qe;se++){let Ve=B[se];Pe=me[se];for(let Qe=0,ht=Ve.length;Qe<ht;Qe++){let pt=ne(Ve[Qe],Pe[Qe],he);v?fe(pt.x,pt.y+M[h-1].y,M[h-1].x+ge):fe(pt.x,pt.y,u+ge)}}}Ze(),it();function Ze(){let j=s.length/3;if(f){let ve=0,ge=$*ve;for(let he=0;he<oe;he++){let se=xt[he];st(se[2]+ge,se[1]+ge,se[0]+ge)}ve=h+x*2,ge=$*ve;for(let he=0;he<oe;he++){let se=xt[he];st(se[0]+ge,se[1]+ge,se[2]+ge)}}else{for(let ve=0;ve<oe;ve++){let ge=xt[ve];st(ge[2],ge[1],ge[0])}for(let ve=0;ve<oe;ve++){let ge=xt[ve];st(ge[0]+$*h,ge[1]+$*h,ge[2]+$*h)}}n.addGroup(j,s.length/3-j,0)}function it(){let j=s.length/3,ve=0;Oe(X,ve),ve+=X.length;for(let ge=0,he=B.length;ge<he;ge++){let se=B[ge];Oe(se,ve),ve+=se.length}n.addGroup(j,s.length/3-j,1)}function Oe(j,ve){let ge=j.length;for(;--ge>=0;){let he=ge,se=ge-1;se<0&&(se=j.length-1);for(let qe=0,Ve=h+x*2;qe<Ve;qe++){let Qe=$*qe,ht=$*(qe+1),pt=ve+he+Qe,z=ve+se+Qe,Vt=ve+se+ht,ut=ve+he+ht;be(pt,z,Vt,ut)}}}function fe(j,ve,ge){c.push(j),c.push(ve),c.push(ge)}function st(j,ve,ge){Ye(j),Ye(ve),Ye(ge);let he=s.length/3,se=_.generateTopUV(n,s,he-3,he-2,he-1);Je(se[0]),Je(se[1]),Je(se[2])}function be(j,ve,ge,he){Ye(j),Ye(ve),Ye(he),Ye(ve),Ye(ge),Ye(he);let se=s.length/3,qe=_.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);Je(qe[0]),Je(qe[1]),Je(qe[3]),Je(qe[1]),Je(qe[2]),Je(qe[3])}function Ye(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Je(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Il[s.type]().fromJSON(s)),new i(n,e.options)}},Km={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],c=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new Fe(r,a),new Fe(l,c),new Fe(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],c=e[t*3+2],o=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],b=e[r*3],x=e[r*3+1],d=e[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new Fe(a,1-c),new Fe(o,1-u),new Fe(f,1-g),new Fe(b,1-d)]:[new Fe(l,1-c),new Fe(h,1-u),new Fe(m,1-g),new Fe(x,1-d)]}};function Qm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sr=class i extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xi=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,u=e/l,f=t/c,m=[],g=[],b=[],x=[];for(let d=0;d<h;d++){let _=d*f-a;for(let M=0;M<o;M++){let v=M*u-r;g.push(v,-_,0),b.push(0,0,1),x.push(M/l),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<l;_++){let M=_+o*d,v=_+o*(d+1),E=_+1+o*(d+1),S=_+1+o*d;m.push(M,v,S),m.push(v,E,S)}this.setIndex(m),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(b,3)),this.setAttribute("uv",new dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var on=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new N,f=new N,m=[],g=[],b=[],x=[];for(let d=0;d<=n;d++){let _=[],M=d/n,v=a+M*l,E=e*Math.cos(v),S=Math.sqrt(e*e-E*E),p=0;d===0&&a===0?p=.5/t:d===n&&c===Math.PI&&(p=-.5/t);for(let w=0;w<=t;w++){let D=w/t,I=s+D*r;u.x=-S*Math.cos(I),u.y=E,u.z=S*Math.sin(I),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),x.push(D+p,1-M),_.push(o++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let M=h[d][_+1],v=h[d][_],E=h[d+1][_],S=h[d+1][_+1];(d!==0||a>0)&&m.push(M,v,S),(d!==n-1||c<Math.PI)&&m.push(v,E,S)}this.setIndex(m),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(b,3)),this.setAttribute("uv",new dt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],u=[],f=new N,m=new N,g=new N;for(let b=0;b<=n;b++){let x=a+b/n*l;for(let d=0;d<=s;d++){let _=d/s*r;m.x=(e+t*Math.cos(x))*Math.cos(_),m.y=(e+t*Math.cos(x))*Math.sin(_),m.z=t*Math.sin(x),o.push(m.x,m.y,m.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),g.subVectors(m,f).normalize(),h.push(g.x,g.y,g.z),u.push(d/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let x=1;x<=s;x++){let d=(s+1)*b+x-1,_=(s+1)*(b-1)+x-1,M=(s+1)*(b-1)+x,v=(s+1)*b+x;c.push(d,_,v),c.push(_,M,v)}this.setIndex(c),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var bs=class i extends Bt{constructor(e=new Ga(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new N,c=new N,o=new Fe,h=new N,u=[],f=[],m=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(m,2));function b(){for(let M=0;M<t;M++)x(M);x(r===!1?t:0),_(),d()}function x(M){h=e.getPointAt(M/t,h);let v=a.normals[M],E=a.binormals[M];for(let S=0;S<=s;S++){let p=S/s*Math.PI*2,w=Math.sin(p),D=-Math.cos(p);c.x=D*v.x+w*E.x,c.y=D*v.y+w*E.y,c.z=D*v.z+w*E.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}function d(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let E=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),p=(s+1)*M+v,w=(s+1)*(M-1)+v;g.push(E,S,w),g.push(S,p,w)}}function _(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)o.x=M/t,o.y=v/s,m.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nf(s))s.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=hr(i[t]);for(let s in n)e[s]=n[s]}return e}function Nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Cd={clone:hr,merge:Vn},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new At().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ll=class extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ki=class extends Ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jn=class extends Ms{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dl=class extends Ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nl=class extends Ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Lh:r=e,l=2*t-n;break;case Dh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lh:a=e,c=2*n-t;break;case Dh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),b=g*g,x=b*g,d=-f*x+2*f*b-f*g,_=(1+f)*x+(-1.5-2*f)*b+(-.5+f)*g+1,M=(-1-m)*x+(1.5+m)*b+.5*g,v=m*x-m*b;for(let E=0;E!==l;++E)r[E]=d*a[h+E]+_*a[o+E]+M*a[c+E]+v*a[u+E];return r}},Fl=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*u+a[c+f]*h;return r}},Ol=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends Bs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),b=1-g;for(let x=0;x!==l;++x)r[x]=a[o+x]*b+a[c+x]*g;return r}let f=l*2,m=e-1;for(let g=0;g!==l;++g){let b=a[o+g],x=a[c+g],d=m*f+g*2,_=u[d],M=u[d+1],v=e*f+g*2,E=h[v],S=h[v+1],p=i0(n,t,_,E,s);r[g]=Rd(p,b,M,S,x)}return r}};function Rd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function n0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function i0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Rd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=n0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var _i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),al(e.settings)&&(n.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case yl:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case Ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return yt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;al(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;al(this.settings)&&(Ff(this.settings.inTangents,e),Ff(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){_t("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){_t("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&im(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){_t("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let u=l*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[m+g]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let u=l*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=yl;var zs=class extends _i{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ta;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};zl.prototype.ValueTypeName="color";var kl=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="number";var Gl=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)xn.slerpFlat(r,0,a,o-l,a,o,c);return r}},Za=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends _i{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ta;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let m=o[u],g=o[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Hl,Wl=class{constructor(e){this.manager=e!==void 0?e:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends ii{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ja=class extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rh=new wt,Of=new N,Bf=new N,Xl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Wr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new N,ll=new xn,qi=new N,Ka=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,ll,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ol,ll,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Os=new N,zf=new Fe,kf=new Fe,kn=class extends Ka{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ih*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,zf,kf),t.subVectors(kf,zf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ih*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends Ka{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends Xl{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ts=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zr=-90,kr=1,ta=class extends ii{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(zr,kr,e,t);s.layers=this.layers,this.add(s);let r=new kn(zr,kr,e,t);r.layers=this.layers,this.add(r);let a=new kn(zr,kr,e,t);a.layers=this.layers,this.add(a);let l=new kn(zr,kr,e,t);l.layers=this.layers,this.add(l);let c=new kn(zr,kr,e,t);c.layers=this.layers,this.add(c);let o=new kn(zr,kr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ql=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",s0=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",r0="[^"+xu.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",_u),o0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),h0=new RegExp("^"+a0+o0+l0+c0+"$"),u0=["material","materials","bones","map"],cl=["__proto__","constructor","prototype"],Bh=class{constructor(e,t,n){let s=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(e){let t=h0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(cl.includes(n)||cl.includes(t.objectIndex)||cl.includes(s)||cl.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Bh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M1=new Float32Array(1);var Gf=new wt,ja=class{constructor(e,t,n=0,s=1/0){this.ray=new La(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(Vf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zh(e[s],this,n,t);return n.sort(Vf),n}};function Vf(i,e){return i.distance-e.distance}function zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)zh(r[a],e,t,!0)}}var kh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var vs=f0();function f0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):o<-14?(n[c]=1024>>-o-14,n[c|256]=1024>>-o-14|32768,s[c]=-o-1,s[c|256]=-o-1):o<=15?(n[c]=o+15<<10,n[c|256]=o+15<<10|32768,s[c]=13,s[c|256]=13):o<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[c]=o|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function d0(i){Math.abs(i)>65504&&yt("DataUtils.toHalfFloat(): Value out of range."),i=Dt(i,-65504,65504),vs.floatView[0]=i;let e=vs.uint32View[0],t=e>>23&511;return vs.baseTable[t]+((e&8388607)>>vs.shiftTable[t])}function p0(i){let e=i>>10;return vs.uint32View[0]=vs.mantissaTable[vs.offsetTable[e]+(i&1023)]+vs.exponentTable[e],vs.floatView[0]}var eo=class{static toHalfFloat(e){return d0(e)}static fromHalfFloat(e){return p0(e)}};function vu(i,e,t,n){let s=m0(n);switch(t){case ru:return i*e;case Ql:return i*e/s.components*s.byteLength;case jl:return i*e/s.components*s.byteLength;case Hs:return i*e*2/s.components*s.byteLength;case ec:return i*e*2/s.components*s.byteLength;case au:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case tc:return i*e*4/s.components*s.byteLength;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case oc:case cc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:case ho:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tc:case Ec:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uo:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case ai:case tu:return{byteLength:1,components:1};case ra:case nu:case yi:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case vi:case $l:case Kn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b0(i){let e=new WeakMap;function t(c,o){let h=c.array,u=c.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(o,m),i.bufferData(o,h,u),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,o,h){let u=o.array,f=o.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let m=0;for(let g=1;g<f.length;g++){let b=f[m],x=f[g];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++m,f[m]=x)}f.length=m+1;for(let g=0,b=f.length;g<b;g++){let x=f[g];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(i.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:r,remove:a,update:l}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y0=`#define PI 3.141592653589793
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
} // validated`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ANISOTROPY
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,Sg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lx=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform float backgroundBlurriness;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Ix=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Gx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:w0,alphahash_pars_fragment:A0,alphamap_fragment:T0,alphamap_pars_fragment:E0,alphatest_fragment:C0,alphatest_pars_fragment:R0,aomap_fragment:I0,aomap_pars_fragment:P0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:N0,beginnormal_vertex:U0,bsdfs:F0,iridescence_fragment:O0,bumpmap_pars_fragment:B0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:H0,color_pars_fragment:W0,color_pars_vertex:X0,color_vertex:q0,common:Y0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:$0,displacementmap_vertex:J0,emissivemap_fragment:K0,emissivemap_pars_fragment:Q0,colorspace_fragment:j0,colorspace_pars_fragment:eg,envmap_fragment:tg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:ag,fog_pars_vertex:og,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:xg,lights_phong_fragment:_g,lights_phong_pars_fragment:vg,lights_physical_fragment:yg,lights_physical_pars_fragment:Mg,lights_fragment_begin:Sg,lights_fragment_maps:bg,lights_fragment_end:wg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Tg,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:Rg,map_fragment:Ig,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:kg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Wg,normal_vertex:Xg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Jg,opaque_fragment:Kg,packing:Qg,premultiplied_alpha_fragment:jg,project_vertex:ex,dithering_fragment:tx,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ax,shadowmap_vertex:ox,shadowmask_pars_fragment:lx,skinbase_vertex:cx,skinning_pars_vertex:hx,skinning_vertex:ux,skinnormal_vertex:fx,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:xx,transmission_pars_fragment:_x,uv_pars_fragment:vx,uv_pars_vertex:yx,uv_vertex:Mx,worldpos_vertex:Sx,background_vert:bx,background_frag:wx,backgroundCube_vert:Ax,backgroundCube_frag:Tx,cube_vert:Ex,cube_frag:Cx,depth_vert:Rx,depth_frag:Ix,distance_vert:Px,distance_frag:Lx,equirect_vert:Dx,equirect_frag:Nx,linedashed_vert:Ux,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:Bx,meshlambert_vert:zx,meshlambert_frag:kx,meshmatcap_vert:Gx,meshmatcap_frag:Vx,meshnormal_vert:Hx,meshnormal_frag:Wx,meshphong_vert:Xx,meshphong_frag:qx,meshphysical_vert:Yx,meshphysical_frag:Zx,meshtoon_vert:$x,meshtoon_frag:Jx,points_vert:Kx,points_frag:Qx,shadow_vert:jx,shadow_frag:e_,sprite_vert:t_,sprite_frag:n_},go=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:ar});r.uniforms.tEquirect.value=t;let a=new qt(s,r),l=t.minFilter;return t.minFilter===is&&(t.minFilter=In),new ta(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ta(1,10,null),this._boxMesh=new qt(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ws||e.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(i,e,t){return new go(i,{minFilter:is,generateMipmaps:e,type:yi,colorSpace:Ea,depthBuffer:t})}function ca(i,e,t){return new vn({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Ln,blending:ar,depthTest:!1,depthWrite:!1})}function Pd(i){return ca(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(i){return ca(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i_=256,Dd=256,s_=512,Su=class{constructor(e){this._cubeMapGenerator=new Uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Lc(6/r),16),i_),l=Math.min(2*a,Dd),c=2/l,o=2/a,h=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fc(a,!1,!1),n.texture.minFilter=In);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=r_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ws||e.mapping===Vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Lc(s),Dd),s_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function r_(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},os={basic:{uniforms:Vn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Vn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Vn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Vn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Vn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Vn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Vn([$e.points,$e.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Vn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Vn([$e.common,$e.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Vn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Vn([$e.sprite,$e.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Vn([$e.common,$e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Vn([$e.lights,$e.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};os.physical={uniforms:Vn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Dc={r:0,b:0,g:0},a_=new wt,jd=new At;jd.set(-1,0,0,0,1,0,0,0,1);function o_(i,e,t,n,s,r){let a=new Mt(0),l=s===!0?0:1,c,o,h=null,u=0,f=null,m=new WeakMap,g=null;function b(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let p=S.mapping;(p===ws||p===Vs||p===so||p===ro)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(E):S=e.get(S)}return S}function x(E){let S=E.background,p=m.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(E,p));let w=E.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==w){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Su(i)),p.renderTarget=g.fromTexture(S,w,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function d(E){let S=!1,p=b(E);p===null?M(a,l):p&&p.isColor&&(M(p,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let p=b(S);p&&p.isCubeTexture?(o===void 0&&(o=new qt(new es(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:hr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(w,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=p,o.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(jd),o.material.toneMapped=Ot.getTransfer(p.colorSpace)!==Kt,(h!==p||u!==p.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new qt(new xi(2,2),new vn({name:"BackgroundMaterial",uniforms:hr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(p.colorSpace)!==Kt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function M(E,S){E.getRGB(Dc,gu(i)),t.buffers.color.setClear(Dc.r,Dc.g,Dc.b,S,r)}function v(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,M(a,l)},render:d,addToRenderList:_,dispose:v}}function l_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(B,q,k,G,X){let ne=!1,$=u(B,G,k,q);r!==$&&(r=$,o(r.object)),ne=m(B,G,k,X),ne&&g(B,G,k,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,v(B,q,k,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function o(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function u(B,q,k,G){let X=G.wireframe===!0,ne=n[q.id];ne===void 0&&(ne={},n[q.id]=ne);let $=B.isInstancedMesh===!0?B.id:0,ue=ne[$];ue===void 0&&(ue={},ne[$]=ue);let ie=ue[k.id];ie===void 0&&(ie={},ue[k.id]=ie);let me=ie[X];return me===void 0&&(me=f(c()),ie[X]=me),me}function f(B){let q=[],k=[],G=[];for(let X=0;X<t;X++)q[X]=0,k[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:k,attributeDivisors:G,object:B,attributes:{},index:null}}function m(B,q,k,G){let X=r.attributes,ne=q.attributes,$=0,ue=k.getAttributes();for(let ie in ue)if(ue[ie].location>=0){let Pe=X[ie],Ge=ne[ie];if(Ge===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(Ge=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(Ge=B.instanceColor)),Pe===void 0||Pe.attribute!==Ge||Ge&&Pe.data!==Ge.data)return!0;$++}return r.attributesNum!==$||r.index!==G}function g(B,q,k,G){let X={},ne=q.attributes,$=0,ue=k.getAttributes();for(let ie in ue)if(ue[ie].location>=0){let Pe=ne[ie];Pe===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(Pe=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(Pe=B.instanceColor));let Ge={};Ge.attribute=Pe,Pe&&Pe.data&&(Ge.data=Pe.data),X[ie]=Ge,$++}r.attributes=X,r.attributesNum=$,r.index=G}function b(){let B=r.newAttributes;for(let q=0,k=B.length;q<k;q++)B[q]=0}function x(B){d(B,0)}function d(B,q){let k=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;k[B]=1,G[B]===0&&(i.enableVertexAttribArray(B),G[B]=1),X[B]!==q&&(i.vertexAttribDivisor(B,q),X[B]=q)}function _(){let B=r.newAttributes,q=r.enabledAttributes;for(let k=0,G=q.length;k<G;k++)q[k]!==B[k]&&(i.disableVertexAttribArray(k),q[k]=0)}function M(B,q,k,G,X,ne,$){$===!0?i.vertexAttribIPointer(B,q,k,X,ne):i.vertexAttribPointer(B,q,k,G,X,ne)}function v(B,q,k,G){b();let X=G.attributes,ne=k.getAttributes(),$=q.defaultAttributeValues;for(let ue in ne){let ie=ne[ue];if(ie.location>=0){let me=X[ue];if(me===void 0&&(ue==="instanceMatrix"&&B.instanceMatrix&&(me=B.instanceMatrix),ue==="instanceColor"&&B.instanceColor&&(me=B.instanceColor)),me!==void 0){let Pe=me.normalized,Ge=me.itemSize,xt=e.get(me);if(xt===void 0)continue;let oe=xt.buffer,ze=xt.type,Ze=xt.bytesPerElement,it=ze===i.INT||ze===i.UNSIGNED_INT||me.gpuType===$l;if(me.isInterleavedBufferAttribute){let Oe=me.data,fe=Oe.isInterleavedBuffer===!0?Oe.stride:Oe.itemSize,st=me.offset;if(Oe.isInstancedInterleavedBuffer||Oe.isInstancedBufferAttribute){for(let be=0;be<ie.locationSize;be++)d(ie.location+be,Oe.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let be=0;be<ie.locationSize;be++)x(ie.location+be);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let be=0;be<ie.locationSize;be++)M(ie.location+be,Ge/ie.locationSize,ze,Pe,fe*Ze,(st+Ge/ie.locationSize*be)*Ze,it)}else{if(me.isInstancedBufferAttribute){for(let Oe=0;Oe<ie.locationSize;Oe++)d(ie.location+Oe,me.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Oe=0;Oe<ie.locationSize;Oe++)x(ie.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Oe=0;Oe<ie.locationSize;Oe++)M(ie.location+Oe,Ge/ie.locationSize,ze,Pe,Ge*Ze,Ge/ie.locationSize*Oe*Ze,it)}}else if($!==void 0){let Pe=$[ue];if(Pe!==void 0)switch(Pe.length){case 2:i.vertexAttrib2fv(ie.location,Pe);break;case 3:i.vertexAttrib3fv(ie.location,Pe);break;case 4:i.vertexAttrib4fv(ie.location,Pe);break;default:i.vertexAttrib1fv(ie.location,Pe)}}}}_()}function E(){D();for(let B in n){let q=n[B];for(let k in q){let G=q[k];for(let X in G){let ne=G[X];for(let $ in ne)h(ne[$].object),delete ne[$];delete G[X]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let q=n[B.id];for(let k in q){let G=q[k];for(let X in G){let ne=G[X];for(let $ in ne)h(ne[$].object),delete ne[$];delete G[X]}}delete n[B.id]}function p(B){for(let q in n){let k=n[q];for(let G in k){let X=k[G];if(X[B.id]===void 0)continue;let ne=X[B.id];for(let $ in ne)h(ne[$].object),delete ne[$];delete X[B.id]}}}function w(B){for(let q in n){let k=n[q],G=B.isInstancedMesh===!0?B.id:0,X=k[G];if(X!==void 0){for(let ne in X){let $=X[ne];for(let ue in $)h($[ue].object),delete $[ue];delete X[ne]}delete k[G],Object.keys(k).length===0&&delete n[q]}}}function D(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:x,disableUnusedAttributes:_}}function c_(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let f=0;for(let m=0;m<h;m++)f+=o[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function h_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Mi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let w=p===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ai&&p!==Kn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(yt("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:S}}function u_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pi,l=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,b=u.clipIntersection,x=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):o();else{let _=r?0:n,M=_*4,v=d.clippingState||null;c.value=v,v=h(g,f,M,m);for(let E=0;E!==M;++E)v[E]=t[E];d.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let b=u!==null?u.length:0,x=null;if(b!==0){if(x=c.value,g!==!0||x===null){let d=m+b*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(x===null||x.length<d)&&(x=new Float32Array(d));for(let M=0,v=m;M!==b;++M,v+=4)a.copy(u[M]).applyMatrix4(_,l),a.normal.toArray(x,v),x[v+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}var Nd=256,f_=3,d_=20,ep=256,tp=16,p_=3,m_=new N,g_=new Mt,la=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=m_}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(g_));let x=new ta(n,s,h);return x.position.copy(l),x.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=m,c.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nd,Lc(e))}_fromTexture(e,t){e.mapping===ws||e.mapping===Vs?this._setSize(e.image.length===0?Nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-f_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=__());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-p_)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(ep*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function x_(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ep}u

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
	`)}function __(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function v_(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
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
	`)}function y_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===so||m===ro)if(e.has(f)){let g=e.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new go(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",o),l(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,g=m===so||m===ro,b=m===ws||m===Vs;if(g||b){let x=t.get(f),d=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new la(i)),x=g?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let _=f.image;return g&&_&&_.height>0||b&&_&&c(_)?(n===null&&(n=new la(i)),x=g?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function l(f,m){return m===so?f.mapping=ws:m===ro&&(f.mapping=Vs),f}function c(f){let m=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&m++;return m===g}function o(f){let m=f.target;m.removeEventListener("dispose",o);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function M_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zi("WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function o(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let x in b)e.update(b[x],i.ARRAY_BUFFER)}function u(g){let b=g.index,x=g.attributes.position,d=0;if(x===void 0)return;let _=b!==null?b.count:x.count-1,M=x.count>=65535?Kr:Jr,v=new M(Math.ceil(_/3)*6,1),E=v.array;if(b!==null){let p=b.array;d=b.version;for(let w=0,D=0;w<_;w+=3){let I=p[w+0],B=p[w+1],q=p[w+2];E[D++]=I,E[D++]=B,E[D++]=B,E[D++]=q,E[D++]=q,E[D++]=I}}else{d=x.version;for(let p=0,w=0;p<_;p+=3){let D=p+0,I=p+1,B=p+2;E[w++]=D,E[w++]=I,E[w++]=I,E[w++]=B,E[w++]=B,E[w++]=D}}v.version=d;let S=r.get(g);S&&e.remove(S),r.set(g,v)}function f(g){let b=r.get(g);if(b){let x=g.index;x!==null&&b.version<x.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let b=s[g].deref();b!==void 0&&c(b)}}return{get:o,update:h,getWireframeAttribute:f,dispose:m}}function b_(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function o(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let b=0;for(let x=0;x<m;x++)b+=f[x];t.update(b,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function w_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,e,t){let n=new WeakMap,s=new Gt;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let D=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let m=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),b===!0&&(M=3);let v=l.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*E*4*u),p=new Ia(S,v,E,u);p.type=Kn,p.needsUpdate=!0;let w=M*4;for(let I=0;I<u;I++){let B=x[I],q=d[I],k=_[I],G=v*E*4*I;for(let X=0;X<B.count;X++){let ne=X*w;m===!0&&(s.fromBufferAttribute(B,X),S[G+ne+0]=s.x,S[G+ne+1]=s.y,S[G+ne+2]=s.z,S[G+ne+3]=0),g===!0&&(s.fromBufferAttribute(q,X),S[G+ne+4]=s.x,S[G+ne+5]=s.y,S[G+ne+6]=s.z,S[G+ne+7]=0),b===!0&&(s.fromBufferAttribute(k,X),S[G+ne+8]=s.x,S[G+ne+9]=s.y,S[G+ne+10]=s.z,S[G+ne+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:p,size:new Fe(v,E)},n.set(l,f),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<o.length;b++)m+=o[b];let g=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function T_(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,u=o.geometry,f=e.get(o,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let m=o.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var E_={[Yh]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Jh]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[sa]:"CUSTOM_TONE_MAPPING"};function C_(i,e,t,n,s,r){let a=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new Bt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qt(h,u),m=new rr(-1,1,1,-1,0,1),g=null,b=null,x=!1,d,_=null,M=[],v=!1,E=performance.now();this.setSize=function(S,p){a.setSize(S,p),l!==null&&l.setSize(S,p),c!==null&&c.setSize(S,p);for(let w=0;w<M.length;w++){let D=M[w];D.setSize&&D.setSize(S,p)}},this.setEffects=function(S){M=S,v=M.length>0&&M[0].isRenderPass===!0;let p=a.width,w=a.height;M.length>0&&l===null&&(l=new Gn(p,w,{type:yi,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(p,w,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&M.some(I=>I.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&o===null&&(o=new zi(p,w),r===!0&&(o.format=ss,o.type=cr)),a.dispose(),a.depthTexture=D?o:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let I=0;I<M.length;I++){let B=M[I];B.setSize&&B.setSize(p,w),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(o)}},this.begin=function(S,p){if(x||S.toneMapping===ns&&M.length===0)return!1;if(_=p,p!==null){let w=p.width,D=p.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return v===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=ns,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=d,x=!0;let p=performance.now(),w=(p-E)/1e3;E=p;let D=a,I=l;for(let B=0;B<M.length;B++){let q=M[B];q.enabled!==!1&&(q.render(S,I,D,w),q.needsSwap!==!1&&(D=I,I=I===l?c:l))}if(g!==S.outputColorSpace||b!==S.toneMapping){g=S.outputColorSpace,b=S.toneMapping,u.defines={},Ot.getTransfer(g)===Kt&&(u.defines.SRGB_TRANSFER="");let B=E_[b];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(_),S.render(f,m),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}var np=new Pn,ip=new zi(1,1),sp=new Na(1),rp=new Ia,ap=new wl,op=new Da,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function ha(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),Mn(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),Mn(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),Mn(t,n)}}function F_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function zc(i){return i.version===0&&(i.compareFunction=uu,i.needsUpdate=!0),i}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zc(ip):r=np,t.setTexture2D(e||r,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ap,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zc(sp):r=op,t.setTextureCube(e||r,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rp,s)}function Z_(i){switch(i){case 5126:return R_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return k_;case 36294:return G_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function $_(i,e){i.uniform1fv(this.addr,e)}function J_(i,e){let t=ha(e,this.size,2);i.uniform2fv(this.addr,t)}function K_(i,e){let t=ha(e,this.size,3);i.uniform3fv(this.addr,t)}function Q_(i,e){let t=ha(e,this.size,4);i.uniform4fv(this.addr,t)}function j_(i,e){let t=ha(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ev(i,e){let t=ha(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tv(i,e){let t=ha(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nv(i,e){i.uniform1iv(this.addr,e)}function iv(i,e){i.uniform2iv(this.addr,e)}function sv(i,e){i.uniform3iv(this.addr,e)}function rv(i,e){i.uniform4iv(this.addr,e)}function av(i,e){i.uniform1uiv(this.addr,e)}function ov(i,e){i.uniform2uiv(this.addr,e)}function lv(i,e){i.uniform3uiv(this.addr,e)}function cv(i,e){i.uniform4uiv(this.addr,e)}function hv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zc(ip):a=np;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function uv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ap,r[a])}function fv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zc(sp):a=op;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function dv(i,e,t){let n=this.cache,s=e.length,r=Bc(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rp,r[a])}function pv(i){switch(i){case 5126:return $_;case 35664:return J_;case 35665:return K_;case 35666:return Q_;case 35674:return j_;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function kd(i,e){i.seq.push(e),i.map[e.id]=e}function mv(i,e,t){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){kd(t,o===void 0?new bu(l,i,e):new wu(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Au(l),kd(t,u)),t=u}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);mv(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gv=37297,xv=0;function _v(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Vd=new At;function vv(i){Ot._getMatrix(Vd,Ot.workingColorSpace,i);let e=`mat3( ${Vd.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Ca:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_v(i.getShaderSource(e),l)}else return r}function yv(i,e){let t=vv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mv={[Yh]:"Linear",[Zh]:"Reinhard",[$h]:"Cineon",[Jh]:"ACESFilmic",[Kh]:"AgX",[Qh]:"Neutral",[sa]:"Custom"};function Sv(i,e){let t=Mv[e];return t===void 0?(yt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new N;function bv(){Ot.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function mo(i){return i!==""}function Wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(Ev,Cv)}function Cv(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tu(t)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(Rv,Iv)}function Iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Pv={[to]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function Lv(i){return Pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dv={[Vs]:"ENVMAP_MODE_REFRACTION"};function Nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uv={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function Fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ov(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=Lv(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Nv(t),u=Fv(t),f=wv(t),m=Av(r),g=s.createProgram(),b,x,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),x.length>0&&(x+=`
`)):(b=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),x=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Tt.tonemapping_pars_fragment:"",t.toneMapping!==ns?Sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=Tu(a),a=Wd(a,t),a=Xd(a,t),l=Tu(l),l=Wd(l,t),l=Xd(l,t),a=qd(a),l=qd(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",t.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=d+b+a,M=d+x+l,v=Gd(s,s.VERTEX_SHADER,_),E=Gd(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",q=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(E)||"",G=B.trim(),X=q.trim(),ne=k.trim(),$=!0,ue=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,E);else{let ie=Hd(s,v,"vertex"),me=Hd(s,E,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+ie+`
`+me)}else G!==""?yt("WebGLProgram: Program Info Log:",G):(X===""||ne==="")&&(ue=!1);ue&&(I.diagnostics={runnable:$,programLog:G,vertexShader:{log:X,prefix:b},fragmentShader:{log:ne,prefix:x}})}s.deleteShader(v),s.deleteShader(E),p=new oa(s,g),w=Tv(s,g)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,gv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var Bv=0,Eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}};function zv(i){return i===Hs||i===ho||i===uo}function kv(i,e,t,n,s,r){let a=new Yr,l=new Eu,c=new Set,o=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return c.add(p),p===0?"uv":`uv${p}`}function g(p,w,D,I,B,q){let k=I.fog,G=B.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,ne=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,$=e.get(p.envMap||X,ne),ue=f[p.type],ie=n.precision;p.precision!==null&&(ie=n.getMaxPrecision(p.precision),ie!==p.precision&&yt("WebGLProgram.getParameters:",p.precision,"not supported, using",ie,"instead."));let me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Pe=me!==void 0?me.length:0,Ge=0;G.morphAttributes.position!==void 0&&(Ge=1),G.morphAttributes.normal!==void 0&&(Ge=2),G.morphAttributes.color!==void 0&&(Ge=3);let xt,oe,ze,Ze;if(ue){let te=os[ue];xt=te.vertexShader,oe=te.fragmentShader}else{xt=p.vertexShader,oe=p.fragmentShader;let te=l.getVertexShaderStage(p),Se=l.getFragmentShaderStage(p);l.update(p,te,Se),ze=te.id,Ze=Se.id}let it=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),fe=B.isInstancedMesh===!0,st=B.isBatchedMesh===!0,be=!!p.map,Ye=!!p.matcap,Je=!!$,j=Je&&$.isPMREMTexture===!0,ve=!!p.aoMap,ge=!!p.lightMap,he=!!p.bumpMap&&p.wireframe===!1,se=!!p.normalMap,qe=!!p.displacementMap,Ve=!!p.emissiveMap,Qe=!!p.metalnessMap,ht=!!p.roughnessMap,pt=p.anisotropy>0,z=p.clearcoat>0,Vt=p.diffuseRoughness>0,ut=p.dispersion>0,Ft=p.retroreflectivity>0,Le=p.iridescence>0,Zt=p.sheen>0,ot=p.transmission>0,He=pt&&!!p.anisotropyMap,P=z&&!!p.clearcoatMap,A=z&&!!p.clearcoatNormalMap,Y=z&&!!p.clearcoatRoughnessMap,ye=Vt&&!!p.diffuseRoughnessMap,de=Le&&!!p.iridescenceMap,Re=Le&&!!p.iridescenceThicknessMap,De=Zt&&!!p.sheenColorMap,re=Zt&&!!p.sheenRoughnessMap,ce=!!p.specularMap,Ne=!!p.specularColorMap,Ke=!!p.specularIntensityMap,U=ot&&!!p.transmissionMap,ae=ot&&!!p.thicknessMap,_e=!!p.gradientMap,Ae=!!p.alphaMap,Ce=p.alphaTest>0,ke=!!p.alphaHash,mt=!!p.extensions,Me=ns;p.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Me=i.toneMapping);let W=j?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,le={shaderID:ue,shaderType:p.type,shaderName:p.name,vertexShader:xt,fragmentShader:oe,defines:p.defines,customVertexShaderID:ze,customFragmentShaderID:Ze,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:ie,batching:st,batchingColor:st&&B._colorsTexture!==null,instancing:fe,instancingColor:fe&&B.instanceColor!==null,instancingMorph:fe&&B.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:be,matcap:Ye,envMap:Je,envMapMode:Je&&$.mapping,envMapPMREM:j,envMapMaxLod:j?W.length-1:null,envMapSize:j?W[0].width:null,aoMap:ve,lightMap:ge,bumpMap:he,normalMap:se,displacementMap:qe,emissiveMap:Ve,normalMapObjectSpace:se&&p.normalMapType===ud,normalMapTangentSpace:se&&p.normalMapType===fo,packedNormalMap:se&&p.normalMapType===fo&&zv(p.normalMap.format),metalnessMap:Qe,roughnessMap:ht,anisotropy:pt,anisotropyMap:He,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:Vt,diffuseRoughnessMap:ye,dispersion:ut,retroreflection:Ft,iridescence:Le,iridescenceMap:de,iridescenceThicknessMap:Re,sheen:Zt,sheenColorMap:De,sheenRoughnessMap:re,specularMap:ce,specularColorMap:Ne,specularIntensityMap:Ke,transmission:ot,transmissionMap:U,thicknessMap:ae,gradientMap:_e,opaque:p.transparent===!1&&p.blending===ia&&p.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ce,alphaHash:ke,combine:p.combine,mapUv:be&&m(p.map.channel),aoMapUv:ve&&m(p.aoMap.channel),lightMapUv:ge&&m(p.lightMap.channel),bumpMapUv:he&&m(p.bumpMap.channel),normalMapUv:se&&m(p.normalMap.channel),displacementMapUv:qe&&m(p.displacementMap.channel),emissiveMapUv:Ve&&m(p.emissiveMap.channel),metalnessMapUv:Qe&&m(p.metalnessMap.channel),roughnessMapUv:ht&&m(p.roughnessMap.channel),anisotropyMapUv:He&&m(p.anisotropyMap.channel),clearcoatMapUv:P&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:de&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:De&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(p.sheenRoughnessMap.channel),specularMapUv:ce&&m(p.specularMap.channel),specularColorMapUv:Ne&&m(p.specularColorMap.channel),specularIntensityMapUv:Ke&&m(p.specularIntensityMap.channel),transmissionMapUv:U&&m(p.transmissionMap.channel),thicknessMapUv:ae&&m(p.thicknessMap.channel),alphaMapUv:Ae&&m(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(se||pt),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(be||Ae),fog:!!k,useFog:p.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&se===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Oe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ge,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(te=>te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:be&&p.map.isVideoTexture===!0&&Ot.getTransfer(p.map.colorSpace)===Kt,decodeVideoTextureEmissive:Ve&&p.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(p.emissiveMap.colorSpace)===Kt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Tn,flipSided:p.side===Ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:mt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&p.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function b(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)w.push(D),w.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(x(w,p),d(w,p)),w.push(p.customProgramCacheKey),w.join()}function x(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function d(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let w=f[p.type],D;if(w){let I=os[w];D=Cd.clone(I.uniforms)}else D=p.uniforms;return D}function M(p,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Ov(i,w,p,s),o.push(D),h.set(w,D)),D}function v(p){if(--p.usedTimes===0){let w=o.indexOf(p);o[w]=o[o.length-1],o.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){l.remove(p)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:o,dispose:S}}function Gv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function l(f,m,g,b,x,d){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:m,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:x,group:d},i[e]=_):(_.id=f.id,_.object=f,_.geometry=m,_.material=g,_.materialVariant=a(f),_.groupOrder=b,_.renderOrder=f.renderOrder,_.z=x,_.group=d),e++,_}function c(f,m,g,b,x,d,_){_.reversedDepth===!0&&(x=-x);let M=l(f,m,g,b,x,d);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function o(f,m,g,b,x,d){let _=l(f,m,g,b,x,d);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,m){t.length>1&&t.sort(f||Vv),n.length>1&&n.sort(m||Zd),s.length>1&&s.sort(m||Zd)}function u(){for(let f=e,m=i.length;f<m;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:h}}function Hv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new $d,i.set(n,[a])):s>=r.length?(a=new $d,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Mt};break;case"SpotLight":t={position:new N,direction:new N,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qv=0;function Yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zv(i){let e=new Wv,t=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new wt,a=new wt;function l(o){let h=0,u=0,f=0,m=0,g=0,b=0,x=0,d=0,_=0,M=0,v=0,E=0,S=0,p=0,w=0,D=0;o.sort(Yv);for(let B=0,q=o.length;B<q;B++){let k=o[B],G=k.color,X=k.intensity,ne=k.distance,$=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Hs?$=k.shadow.map.texture:$=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=G.r*X,u+=G.g*X,f+=G.b*X;else if(k.isSunLight){let ue=e.get(k);if(ue.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ie=k.shadow,me=t.get(k);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[g]=me,n.sunShadowMap[g]=$;let Pe=ie.getViewportCount();for(let Ge=0;Ge<Pe;Ge++)n.sunShadowMatrix[b+Ge]=ie.getMatrix(Ge),n.sunShadowCascade[b+Ge]=ie._cascadeData[Ge];b+=Pe,g++}n.sun[m]=ue,m++}else if(k.isDirectionalLight){let ue=e.get(k);if(ue.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ie=k.shadow,me=t.get(k);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize=ie.mapSize,n.directionalShadow[x]=me,n.directionalShadowMap[x]=$,n.directionalShadowMatrix[x]=k.shadow.matrix,E++}n.directional[x]=ue,x++}else if(k.isSpotLight){let ue=e.get(k);ue.position.setFromMatrixPosition(k.matrixWorld),ue.color.copy(G).multiplyScalar(X),ue.distance=ne,ue.coneCos=Math.cos(k.angle),ue.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ue.decay=k.decay,n.spot[_]=ue;let ie=k.shadow;if(k.map&&(n.spotLightMap[w]=k.map,w++,ie.updateMatrices(k),k.castShadow&&D++),n.spotLightMatrix[_]=ie.matrix,k.castShadow){let me=t.get(k);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize=ie.mapSize,n.spotShadow[_]=me,n.spotShadowMap[_]=$,p++}_++}else if(k.isRectAreaLight){let ue=e.get(k);ue.color.copy(G).multiplyScalar(X),ue.halfWidth.set(k.width*.5,0,0),ue.halfHeight.set(0,k.height*.5,0),n.rectArea[M]=ue,M++}else if(k.isPointLight){let ue=e.get(k);if(ue.color.copy(k.color).multiplyScalar(k.intensity),ue.distance=k.distance,ue.decay=k.decay,k.castShadow){let ie=k.shadow,me=t.get(k);me.shadowIntensity=ie.intensity,me.shadowBias=ie.bias,me.shadowNormalBias=ie.normalBias,me.shadowRadius=ie.radius,me.shadowMapSize=ie.mapSize,me.shadowCameraNear=ie.camera.near,me.shadowCameraFar=ie.camera.far,n.pointShadow[d]=me,n.pointShadowMap[d]=$,n.pointShadowMatrix[d]=k.shadow.matrix,S++}n.point[d]=ue,d++}else if(k.isHemisphereLight){let ue=e.get(k);ue.skyColor.copy(k.color).multiplyScalar(X),ue.groundColor.copy(k.groundColor).multiplyScalar(X),n.hemi[v]=ue,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==m||I.directionalLength!==x||I.pointLength!==d||I.spotLength!==_||I.rectAreaLength!==M||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==p||I.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=x,n.spot.length=_,n.rectArea.length=M,n.point.length=d,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,I.sunLength=m,I.directionalLength=x,I.pointLength=d,I.spotLength=_,I.rectAreaLength=M,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=p,I.numSpotMaps=w,n.version=qv++)}function c(o,h){let u=0,f=0,m=0,g=0,b=0,x=0,d=h.matrixWorldInverse;for(let _=0,M=o.length;_<M;_++){let v=o[_];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(d),u++}else if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),f++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),g++}else if(v.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(v.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),m++}else if(v.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(d),x++}}}return{setup:l,setupView:c,state:n}}function Jd(i){let e=new Zv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function o(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function $v(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Jd(i),e.set(s,[l])):r>=a.length?(l=new Jd(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`,Qv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],jv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Kd=new wt,po=new N,Mu=new N;function e1(i,e,t){let n=new ji,s=new Fe,r=new Fe,a=new Gt,l=new Dl,c=new Nl,o={},h=t.maxTextureSize,u={[Gs]:Ln,[Ln]:Gs,[Tn]:Tn},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Jv,fragmentShader:Kv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new qt(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let d=this.type;this.render=function(S,p,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Xf&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),q=i.state;q.setBlending(ar),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let k=d!==this.type;k&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=S.length;G<X;G++){let ne=S[G],$=ne.shadow;if($===void 0){yt("WebGLShadowMap:",ne,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ue=$.getFrameExtents();s.multiply(ue),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,$.mapSize.y=r.y));let ie=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=ie,$.map===null||k===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===na){if(ne.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Gn(s.x,s.y,{format:Hs,type:yi,minFilter:In,magFilter:In,generateMipmaps:!1}),$.map.texture.name=ne.name+".shadowMap",$.map.depthTexture=new zi(s.x,s.y,Kn),$.map.depthTexture.name=ne.name+".shadowMapDepth",$.map.depthTexture.format=$i,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn}else ne.isPointLight?($.map=new go(s.x),$.map.depthTexture=new Na(s.x,vi)):($.map=new Gn(s.x,s.y),$.map.depthTexture=new zi(s.x,s.y,vi)),$.map.depthTexture.name=ne.name+".shadowMap",$.map.depthTexture.format=$i,this.type===to?($.map.depthTexture.compareFunction=ie?hu:cu,$.map.depthTexture.minFilter=In,$.map.depthTexture.magFilter=In):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let me=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ne.isPointLight!==!0&&$.updateMatrices(ne,w);let Pe=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let Ge=0;Ge<me;Ge++){let xt=$.getCamera(Ge);if(ne.isPointLight){let oe=$.camera,ze=$.matrix,Ze=ne.distance||oe.far;Ze!==oe.far&&(oe.far=Ze,oe.updateProjectionMatrix()),po.setFromMatrixPosition(ne.matrixWorld),oe.position.copy(po),Mu.copy(oe.position),Mu.add(Qv[Ge]),oe.up.copy(jv[Ge]),oe.lookAt(Mu),oe.updateMatrixWorld(),ze.makeTranslation(-po.x,-po.y,-po.z),Kd.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Kd,oe.coordinateSystem,oe.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget($.map),i.clear());let oe=$.getViewport(Ge);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),q.viewport(a)}n=$.getFrustum(Ge),v(p,w,xt,ne,Pe,this.type)}$.isPointLightShadow!==!0&&this.type===na&&_($,w),$.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(D,I,B)};function _(S,p){let w=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gn(s.x,s.y,{format:Hs,type:yi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,w,f,b,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,w,m,b,null)}function M(S,p,w,D){let I=null,B=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)I=B;else if(I=w.isPointLight===!0?c:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let q=I.uuid,k=p.uuid,G=o[q];G===void 0&&(G={},o[q]=G);let X=G[k];X===void 0&&(X=I.clone(),G[k]=X,p.addEventListener("dispose",E)),I=X}if(I.visible=p.visible,I.wireframe=p.wireframe,D===na?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:u[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=i.properties.get(I);q.light=w}return I}function v(S,p,w,D,I,B){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===na)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let G=e.update(S),X=S.material;if(Array.isArray(X)){let ne=G.groups;for(let $=0,ue=ne.length;$<ue;$++){let ie=ne[$],me=X[ie.materialIndex];if(me&&me.visible){let Pe=M(S,me,D,B);S.onBeforeShadow(i,S,p,w,G,Pe,ie),i.renderBufferDirect(w,null,G,Pe,S,ie),S.onAfterShadow(i,S,p,w,G,Pe,ie)}}}else if(X.visible){let ne=M(S,X,D,B);S.onBeforeShadow(i,S,p,w,G,ne,null),i.renderBufferDirect(w,null,G,ne,S,null),S.onAfterShadow(i,S,p,w,G,ne,null)}}let k=S.children;for(let G=0,X=k.length;G<X;G++)v(k[G],p,w,D,I,B)}function E(S){S.target.removeEventListener("dispose",E);for(let w in o){let D=o[w],I=S.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function t1(i,e){function t(){let U=!1,ae=new Gt,_e=null,Ae=new Gt(0,0,0,0);return{setMask:function(Ce){_e!==Ce&&!U&&(i.colorMask(Ce,Ce,Ce,Ce),_e=Ce)},setLocked:function(Ce){U=Ce},setClear:function(Ce,ke,mt,Me,W){W===!0&&(Ce*=Me,ke*=Me,mt*=Me),ae.set(Ce,ke,mt,Me),Ae.equals(ae)===!1&&(i.clearColor(Ce,ke,mt,Me),Ae.copy(ae))},reset:function(){U=!1,_e=null,Ae.set(-1,0,0,0)}}}function n(){let U=!1,ae=!1,_e=null,Ae=null,Ce=null;return{setReversed:function(ke){if(ae!==ke){let mt=e.get("EXT_clip_control");ke?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),ae=ke;let Me=Ce;Ce=null,this.setClear(Me)}},getReversed:function(){return ae},setTest:function(ke){ke?Oe(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(ke){_e!==ke&&!U&&(i.depthMask(ke),_e=ke)},setFunc:function(ke){if(ae&&(ke=Sd[ke]),Ae!==ke){switch(ke){case fl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=ke}},setLocked:function(ke){U=ke},setClear:function(ke){Ce!==ke&&(Ce=ke,ae&&(ke=1-ke),i.clearDepth(ke))},reset:function(){U=!1,_e=null,Ae=null,Ce=null,ae=!1}}}function s(){let U=!1,ae=null,_e=null,Ae=null,Ce=null,ke=null,mt=null,Me=null,W=null;return{setTest:function(le){U||(le?Oe(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(le){ae!==le&&!U&&(i.stencilMask(le),ae=le)},setFunc:function(le,te,Se){(_e!==le||Ae!==te||Ce!==Se)&&(i.stencilFunc(le,te,Se),_e=le,Ae=te,Ce=Se)},setOp:function(le,te,Se){(ke!==le||mt!==te||Me!==Se)&&(i.stencilOp(le,te,Se),ke=le,mt=te,Me=Se)},setLocked:function(le){U=le},setClear:function(le){W!==le&&(i.clearStencil(le),W=le)},reset:function(){U=!1,ae=null,_e=null,Ae=null,Ce=null,ke=null,mt=null,Me=null,W=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,h={},u={},f={},m=new WeakMap,g=[],b=null,x=!1,d=null,_=null,M=null,v=null,E=null,S=null,p=null,w=new Mt(0,0,0),D=0,I=!1,B=null,q=null,k=null,G=null,X=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ue=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ie)[1]),$=ue>=1):ie.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),$=ue>=2);let me=null,Pe={},Ge=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),oe=new Gt().fromArray(Ge),ze=new Gt().fromArray(xt);function Ze(U,ae,_e,Ae){let Ce=new Uint8Array(4),ke=i.createTexture();i.bindTexture(U,ke),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<_e;mt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ae+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ke}let it={};it[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Oe(i.DEPTH_TEST),a.setFunc(Vr),se(!1),qe(Gh),Oe(i.CULL_FACE),ge(ar);function Oe(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function fe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function st(U,ae){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ae&&f[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),f[i.DRAW_FRAMEBUFFER]=ae,f[i.READ_FRAMEBUFFER]=ae,!0):f[U]===ae?!1:(i.bindFramebuffer(U,ae),f[U]=ae,!0)}function be(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function Ye(U,ae){let _e=g,Ae=!1;if(U){_e=m.get(ae),_e===void 0&&(_e=[],m.set(ae,_e));let Ce=U.textures;if(_e.length!==Ce.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ke=0,mt=Ce.length;ke<mt;ke++)_e[ke]=i.COLOR_ATTACHMENT0+ke;_e.length=Ce.length,Ae=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(_e)}function Je(U){return b!==U?(i.useProgram(U),b=U,!0):!1}let j={[or]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};j[Zf]=i.MIN,j[$f]=i.MAX;let ve={[io]:i.ZERO,[lr]:i.ONE,[Jf]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[qh]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(U,ae,_e,Ae,Ce,ke,mt,Me,W,le){if(U===ar){x===!0&&(fe(i.BLEND),x=!1);return}if(x===!1&&(Oe(i.BLEND),x=!0),U!==no){if(U!==d||le!==I){if((_!==or||E!==or)&&(i.blendEquation(i.FUNC_ADD),_=or,E=or),le)switch(U){case ia:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",U);break}else switch(U){case ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",U);break}M=null,v=null,S=null,p=null,w.set(0,0,0),D=0,d=U,I=le}return}Ce=Ce||ae,ke=ke||_e,mt=mt||Ae,(ae!==_||Ce!==E)&&(i.blendEquationSeparate(j[ae],j[Ce]),_=ae,E=Ce),(_e!==M||Ae!==v||ke!==S||mt!==p)&&(i.blendFuncSeparate(ve[_e],ve[Ae],ve[ke],ve[mt]),M=_e,v=Ae,S=ke,p=mt),(Me.equals(w)===!1||W!==D)&&(i.blendColor(Me.r,Me.g,Me.b,W),w.copy(Me),D=W),d=U,I=!1}function he(U,ae){U.side===Tn?fe(i.CULL_FACE):Oe(i.CULL_FACE);let _e=U.side===Ln;ae&&(_e=!_e),se(_e),U.blending===ia&&U.transparent===!1?ge(ar):ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ae=U.stencilWrite;l.setTest(Ae),Ae&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Qe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Oe(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(U){B!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),B=U)}function qe(U){U!==Hf?(Oe(i.CULL_FACE),U!==q&&(U===Gh?i.cullFace(i.BACK):U===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),q=U}function Ve(U){U!==k&&($&&i.lineWidth(U),k=U)}function Qe(U,ae,_e){U?(Oe(i.POLYGON_OFFSET_FILL),(G!==ae||X!==_e)&&(G=ae,X=_e,a.getReversed()&&(ae=-ae,_e=-_e),i.polygonOffset(ae,_e))):fe(i.POLYGON_OFFSET_FILL)}function ht(U){U?Oe(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function pt(U){U===void 0&&(U=i.TEXTURE0+ne-1),me!==U&&(i.activeTexture(U),me=U)}function z(U,ae,_e){_e===void 0&&(me===null?_e=i.TEXTURE0+ne-1:_e=me);let Ae=Pe[_e];Ae===void 0&&(Ae={type:void 0,texture:void 0},Pe[_e]=Ae),(Ae.type!==U||Ae.texture!==ae)&&(me!==_e&&(i.activeTexture(_e),me=_e),i.bindTexture(U,ae||it[U]),Ae.type=U,Ae.texture=ae)}function Vt(){let U=Pe[me];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function Le(){try{i.texSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function Zt(){try{i.texSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function A(){try{i.texStorage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function Y(){try{i.texImage2D(...arguments)}catch(U){_t("WebGLState:",U)}}function ye(){try{i.texImage3D(...arguments)}catch(U){_t("WebGLState:",U)}}function de(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function Re(U,ae){u[U]!==ae&&(i.pixelStorei(U,ae),u[U]=ae)}function De(U){oe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function re(U){ze.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ze.copy(U))}function ce(U,ae){let _e=o.get(ae);_e===void 0&&(_e=new WeakMap,o.set(ae,_e));let Ae=_e.get(U);Ae===void 0&&(Ae=i.getUniformBlockIndex(ae,U.name),i.uniformBlockBinding(ae,Ae,Ae),_e.set(U,Ae))}function Ne(U,ae,_e){let Ce=o.get(ae).get(U);c[Ce]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,_e),c[Ce]=_e)}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},me=null,Pe={},f={},c={},m=new WeakMap,g=[],b=null,x=!1,d=null,_=null,M=null,v=null,E=null,S=null,p=null,w=new Mt(0,0,0),D=0,I=!1,B=null,q=null,k=null,G=null,X=null,oe.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Oe,disable:fe,bindFramebuffer:st,getBoundFramebuffer:be,drawBuffers:Ye,useProgram:Je,setBlending:ge,setMaterial:he,setFlipSided:se,setCullFace:qe,setLineWidth:Ve,setPolygonOffset:Qe,setScissorTest:ht,activeTexture:pt,bindTexture:z,unbindTexture:Vt,compressedTexImage2D:ut,compressedTexImage3D:Ft,texImage2D:Y,texImage3D:ye,pixelStorei:Re,getParameter:de,updateUBOMapping:ce,uniformBlockBinding:Ne,texStorage2D:P,texStorage3D:A,texSubImage2D:Le,texSubImage3D:Zt,compressedTexSubImage2D:ot,compressedTexSubImage3D:He,scissor:De,viewport:re,reset:Ke}}function n1(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Fe,h=new WeakMap,u=new Set,f,m=new WeakMap,g=new Set,b=new FinalizationRegistry(P=>g.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,A){return x?new OffscreenCanvas(P,A):Ra("canvas")}function _(P,A,Y){let ye=1,de=He(P);if((de.width>Y||de.height>Y)&&(ye=Y/Math.max(de.width,de.height)),ye<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Re=Math.floor(ye*de.width),De=Math.floor(ye*de.height);f===void 0&&(f=d(Re,De));let re=A?d(Re,De):f;return re.width=Re,re.height=De,re.getContext("2d").drawImage(P,0,0,Re,De),yt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Re+"x"+De+")."),re}else return"data"in P&&yt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),P;return P}function M(P){return P.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,A,Y,ye,de,Re=!1){if(P!==null){if(i[P]!==void 0)return i[P];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let De;ye&&(De=e.get("EXT_texture_norm16"),De||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=A;if(A===i.RED&&(Y===i.FLOAT&&(re=i.R32F),Y===i.HALF_FLOAT&&(re=i.R16F),Y===i.UNSIGNED_BYTE&&(re=i.R8),Y===i.UNSIGNED_SHORT&&De&&(re=De.R16_EXT),Y===i.SHORT&&De&&(re=De.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.R8UI),Y===i.UNSIGNED_SHORT&&(re=i.R16UI),Y===i.UNSIGNED_INT&&(re=i.R32UI),Y===i.BYTE&&(re=i.R8I),Y===i.SHORT&&(re=i.R16I),Y===i.INT&&(re=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(re=i.RG32F),Y===i.HALF_FLOAT&&(re=i.RG16F),Y===i.UNSIGNED_BYTE&&(re=i.RG8),Y===i.UNSIGNED_SHORT&&De&&(re=De.RG16_EXT),Y===i.SHORT&&De&&(re=De.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RG8UI),Y===i.UNSIGNED_SHORT&&(re=i.RG16UI),Y===i.UNSIGNED_INT&&(re=i.RG32UI),Y===i.BYTE&&(re=i.RG8I),Y===i.SHORT&&(re=i.RG16I),Y===i.INT&&(re=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Y===i.UNSIGNED_INT&&(re=i.RGB32UI),Y===i.BYTE&&(re=i.RGB8I),Y===i.SHORT&&(re=i.RGB16I),Y===i.INT&&(re=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Y===i.UNSIGNED_INT&&(re=i.RGBA32UI),Y===i.BYTE&&(re=i.RGBA8I),Y===i.SHORT&&(re=i.RGBA16I),Y===i.INT&&(re=i.RGBA32I)),A===i.RGB&&(Y===i.UNSIGNED_SHORT&&De&&(re=De.RGB16_EXT),Y===i.SHORT&&De&&(re=De.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),A===i.RGBA){let ce=Re?Ca:Ot.getTransfer(de);Y===i.FLOAT&&(re=i.RGBA32F),Y===i.HALF_FLOAT&&(re=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(re=ce===Kt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&De&&(re=De.RGBA16_EXT),Y===i.SHORT&&De&&(re=De.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function p(P,A){let Y;return P?A===null||A===vi||A===cr?Y=i.DEPTH24_STENCIL8:A===Kn?Y=i.DEPTH32F_STENCIL8:A===ra&&(Y=i.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vi||A===cr?Y=i.DEPTH_COMPONENT24:A===Kn?Y=i.DEPTH_COMPONENT32F:A===ra&&(Y=i.DEPTH_COMPONENT16),Y}function w(P,A){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==In?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function D(P){let A=new WeakRef(P);n.get(P).__ref=A,g.add(A),b.register(P,A,A)}function I(P){let A=n.get(P).__ref;A!==void 0&&(g.delete(A),b.unregister(A))}function B(P){k(P.target)}function q(P){G(P.target)}function k(P){P.removeEventListener("dispose",B),I(P),ne(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function G(P){P.removeEventListener("dispose",q),I(P),ue(P)}function X(){for(let P of g){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):k(A))}g.clear(),u.clear()}function ne(P){let A=n.get(P);if(A.__webglInit===void 0)return;let Y=P.source,ye=m.get(Y);if(ye){let de=ye[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&$(P),Object.keys(ye).length===0&&m.delete(Y)}n.remove(P)}function $(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let Y=P.source,ye=m.get(Y);delete ye[A.__cacheKey],a.memory.textures--}function ue(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&k(Y),P.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let Re=0;Re<A.__webglFramebuffer[de].length;Re++)i.deleteFramebuffer(A.__webglFramebuffer[de][Re]);else i.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)i.deleteFramebuffer(A.__webglFramebuffer[de]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ye=P.textures;for(let de=0,Re=ye.length;de<Re;de++){let De=n.get(ye[de]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(ye[de])}n.remove(P)}let ie=0;function me(){ie=0}function Pe(){return ie}function Ge(P){ie=P}function xt(){let P=ie;return P>=s.maxTextures&&yt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,P}function oe(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ze(P,A){let Y=n.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ye=P.image;if(ye===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Y,P,A);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function Ze(P,A){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ge(Y,P,A);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function it(P,A){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ge(Y,P,A);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function Oe(P,A){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){he(Y,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let fe={[Hr]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[vl]:i.MIRRORED_REPEAT},st={[nn]:i.NEAREST,[Zl]:i.NEAREST_MIPMAP_NEAREST,[eu]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[cd]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},be={[dd]:i.NEVER,[uu]:i.ALWAYS,[pd]:i.LESS,[cu]:i.LEQUAL,[md]:i.EQUAL,[hu]:i.GEQUAL,[gd]:i.GREATER,[xd]:i.NOTEQUAL};function Ye(P,A){let Y=A.magFilter,ye=A.minFilter;if(A.type===Kn&&A.format!==$i&&A.format!==ss&&e.has("OES_texture_float_linear")===!1&&((Y!==nn||ye!==nn&&ye!==Zl)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=nn,ye=ye!==nn&&ye!==In&&A.mipmaps.length>0?Zl:nn),i.texParameteri(P,i.TEXTURE_WRAP_S,fe[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,fe[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,fe[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,st[Y]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,st[ye]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,be[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===nn||A.minFilter!==eu&&A.minFilter!==is||A.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Je(P,A){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",B),D(A));let ye=A.source,de=m.get(ye);de===void 0&&(de={},m.set(ye,de));let Re=oe(A);if(Re!==P.__cacheKey){de[Re]===void 0&&(de[Re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),de[Re].usedTimes++;let De=de[P.__cacheKey];De!==void 0&&(de[P.__cacheKey].usedTimes--,De.usedTimes===0&&$(A)),P.__cacheKey=Re,P.__webglTexture=de[Re].texture}return Y}function j(P,A,Y){return Math.floor(Math.floor(P/Y)/A)}function ve(P,A,Y,ye){let Re=P.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Y,ye,A.data);else{Re.sort((Ke,U)=>Ke.start-U.start);let De=0;for(let Ke=1;Ke<Re.length;Ke++){let U=Re[De],ae=Re[Ke],_e=U.start+U.count,Ae=j(ae.start,A.width,4),Ce=j(U.start,A.width,4);ae.start<=_e+1&&Ae===Ce&&j(ae.start+ae.count-1,A.width,4)===Ae?U.count=Math.max(U.count,ae.start+ae.count-U.start):(++De,Re[De]=ae)}Re.length=De+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ke=0,U=Re.length;Ke<U;Ke++){let ae=Re[Ke],_e=Math.floor(ae.start/4),Ae=Math.ceil(ae.count/4),Ce=_e%A.width,ke=Math.floor(_e/A.width),mt=Ae,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Ce,ke,mt,Me,Y,ye,A.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ge(P,A,Y){let ye=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=i.TEXTURE_3D);let de=Je(P,A),Re=A.source;t.bindTexture(ye,P.__webglTexture,i.TEXTURE0+Y);let De=n.get(Re);if(Re.version!==De.__version||de===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Me=Ot.getPrimaries(Ot.workingColorSpace),W=A.colorSpace===As?null:Ot.getPrimaries(A.colorSpace),le=A.colorSpace===As||Me===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ce=_(A.image,!1,s.maxTextureSize);ce=ot(A,ce);let Ne=r.convert(A.format,A.colorSpace),Ke=r.convert(A.type),U=S(A.internalFormat,Ne,Ke,A.normalized,A.colorSpace,A.isVideoTexture);Ye(ye,A);let ae,_e=A.mipmaps,Ae=A.isVideoTexture!==!0,Ce=De.__version===void 0||de===!0,ke=Re.dataReady,mt=w(A,ce);if(A.isDepthTexture)U=p(A.format===ss,A.type),Ce&&(Ae?t.texStorage2D(i.TEXTURE_2D,1,U,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,U,ce.width,ce.height,0,Ne,Ke,null));else if(A.isDataTexture)if(_e.length>0){Ae&&Ce&&t.texStorage2D(i.TEXTURE_2D,mt,U,_e[0].width,_e[0].height);for(let Me=0,W=_e.length;Me<W;Me++)ae=_e[Me],Ae?ke&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ne,Ke,ae.data):t.texImage2D(i.TEXTURE_2D,Me,U,ae.width,ae.height,0,Ne,Ke,ae.data);A.generateMipmaps=!1}else Ae?(Ce&&t.texStorage2D(i.TEXTURE_2D,mt,U,ce.width,ce.height),ke&&ve(A,ce,Ne,Ke)):t.texImage2D(i.TEXTURE_2D,0,U,ce.width,ce.height,0,Ne,Ke,ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ae&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,U,_e[0].width,_e[0].height,ce.depth);for(let Me=0,W=_e.length;Me<W;Me++)if(ae=_e[Me],A.format!==Mi)if(Ne!==null)if(Ae){if(ke)if(A.layerUpdates.size>0){let le=vu(ae.width,ae.height,A.format,A.type);for(let te of A.layerUpdates){let Se=ae.data.subarray(te*le/ae.data.BYTES_PER_ELEMENT,(te+1)*le/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,te,ae.width,ae.height,1,Ne,Se)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,ce.depth,Ne,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,U,ae.width,ae.height,ce.depth,0,ae.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,ce.depth,Ne,Ke,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,U,ae.width,ae.height,ce.depth,0,Ne,Ke,ae.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ae&&Ce&&t.texStorage2D(i.TEXTURE_2D,mt,U,_e[0].width,_e[0].height);for(let Me=0,W=_e.length;Me<W;Me++)ae=_e[Me],A.format!==Mi?Ne!==null?Ae?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ne,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,U,ae.width,ae.height,0,ae.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?ke&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ne,Ke,ae.data):t.texImage2D(i.TEXTURE_2D,Me,U,ae.width,ae.height,0,Ne,Ke,ae.data)}else if(A.isDataArrayTexture)if(Ae){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,U,ce.width,ce.height,ce.depth),ke)if(A.layerUpdates.size>0){let Me=vu(ce.width,ce.height,A.format,A.type);for(let W of A.layerUpdates){let le=ce.data.subarray(W*Me/ce.data.BYTES_PER_ELEMENT,(W+1)*Me/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,ce.width,ce.height,1,Ne,Ke,le)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ne,Ke,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ce.width,ce.height,ce.depth,0,Ne,Ke,ce.data);else if(A.isData3DTexture)Ae?(Ce&&t.texStorage3D(i.TEXTURE_3D,mt,U,ce.width,ce.height,ce.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ne,Ke,ce.data)):t.texImage3D(i.TEXTURE_3D,0,U,ce.width,ce.height,ce.depth,0,Ne,Ke,ce.data);else if(A.isFramebufferTexture){if(Ce)if(Ae)t.texStorage2D(i.TEXTURE_2D,mt,U,ce.width,ce.height);else{let Me=ce.width,W=ce.height;for(let le=0;le<mt;le++)t.texImage2D(i.TEXTURE_2D,le,U,Me,W,0,Ne,Ke,null),Me>>=1,W>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==Me){Me.appendChild(ce),u.add(A),Me.onpaint=Se=>{let we=Se.changedElements;for(let Be of u)we.includes(Be.image)&&(Be.needsUpdate=!0)},Me.requestPaint();return}let W;try{W=Me.getElementImageDefaultSize(ce)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;Me.requestPaint();return}let le=Math.ceil(W.width),te=Math.ceil(W.height);if(le===0||te===0)return;(Ce||P.__width!==le||P.__height!==te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,le,te,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=le,P.__height=te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ce,{width:le,height:te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ae&&Ce){let Me=He(_e[0]);t.texStorage2D(i.TEXTURE_2D,mt,U,Me.width,Me.height)}for(let Me=0,W=_e.length;Me<W;Me++)ae=_e[Me],Ae?ke&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ne,Ke,ae):t.texImage2D(i.TEXTURE_2D,Me,U,Ne,Ke,ae);A.generateMipmaps=!1}else if(Ae){if(Ce){let Me=He(ce);t.texStorage2D(i.TEXTURE_2D,mt,U,Me.width,Me.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ke,ce)}else t.texImage2D(i.TEXTURE_2D,0,U,Ne,Ke,ce);M(A)&&A.mipmapsAutoUpdate===!0&&v(ye),De.__version=Re.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function he(P,A,Y){if(A.image.length!==6)return;let ye=Je(P,A),de=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let Re=n.get(de);if(de.version!==Re.__version||ye===!0){t.activeTexture(i.TEXTURE0+Y);let De=Ot.getPrimaries(Ot.workingColorSpace),re=A.colorSpace===As?null:Ot.getPrimaries(A.colorSpace),ce=A.colorSpace===As||De===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,Ke=A.image[0]&&A.image[0].isDataTexture,U=[];for(let te=0;te<6;te++)!Ne&&!Ke?U[te]=_(A.image[te],!0,s.maxCubemapSize):U[te]=Ke?A.image[te].image:A.image[te],U[te]=ot(A,U[te]);let ae=U[0],_e=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),Ce=S(A.internalFormat,_e,Ae,A.normalized,A.colorSpace),ke=A.isVideoTexture!==!0,mt=Re.__version===void 0||ye===!0,Me=de.dataReady,W=w(A,ae);Ye(i.TEXTURE_CUBE_MAP,A);let le;if(A.isDepthTexture){if(Ce=p(A.format===ss,A.type),mt)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,ae.width,ae.height);else for(let te=0;te<6;te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ce,ae.width,ae.height,0,_e,Ae,null)}else if(Ne){ke&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,W,Ce,ae.width,ae.height);for(let te=0;te<6;te++){le=U[te].mipmaps;for(let Se=0;Se<le.length;Se++){let we=le[Se];A.format!==Mi?_e!==null?ke?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,we.width,we.height,_e,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,Ce,we.width,we.height,0,we.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,0,0,we.width,we.height,_e,Ae,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se,Ce,we.width,we.height,0,_e,Ae,we.data)}}}else{if(le=A.mipmaps,ke&&mt){le.length>0&&W++;let te=He(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,W,Ce,te.width,te.height)}for(let te=0;te<6;te++)if(Ke){ke?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,U[te].width,U[te].height,_e,Ae,U[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ce,U[te].width,U[te].height,0,_e,Ae,U[te].data);for(let Se=0;Se<le.length;Se++){let Be=le[Se].image[te].image;ke?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,Be.width,Be.height,_e,Ae,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,Ce,Be.width,Be.height,0,_e,Ae,Be.data)}}else{ke?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,_e,Ae,U[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ce,_e,Ae,U[te]);for(let Se=0;Se<le.length;Se++){let we=le[Se];ke?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,0,0,_e,Ae,we.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Se+1,Ce,_e,Ae,we.image[te])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Re.__version=de.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function se(P,A,Y,ye,de,Re){let De=r.convert(Y.format,Y.colorSpace),re=r.convert(Y.type),ce=S(Y.internalFormat,De,re,Y.normalized,Y.colorSpace),Ne=n.get(A),Ke=n.get(Y);if(Ke.__renderTarget=A,!Ne.__hasExternalTextures){let U=Math.max(1,A.width>>Re),ae=Math.max(1,A.height>>Re);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Re,ce,U,ae,A.depth,0,De,re,null):t.texImage2D(de,Re,ce,U,ae,0,De,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Le(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,de,Ke.__webglTexture,0,Ft(A)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,de,Ke.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(P,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let ye=A.depthTexture,de=ye&&ye.isDepthTexture?ye.type:null,Re=p(A.stencilBuffer,de),De=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Le(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(A),Re,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(A),Re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,P)}else{let ye=A.textures;for(let de=0;de<ye.length;de++){let Re=ye[de],De=r.convert(Re.format,Re.colorSpace),re=r.convert(Re.type),ce=S(Re.internalFormat,De,re,Re.normalized,Re.colorSpace);Le(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(A),ce,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(A),ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ce,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(P,A,Y){let ye=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(A.depthTexture);de.__renderTarget=A;let Re=ye?A.depthTexture.image[0]:A.depthTexture.image;(!de.__webglTexture||Re.width!==A.width||Re.height!==A.height)&&(Re.width=A.width,Re.height=A.height,A.depthTexture.needsUpdate=!0),ye?Oe(A.depthTexture,0):ze(A.depthTexture,0);let De=de.__webglTexture,re=Ft(A),ce=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ne=A.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===$i)Le(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ce,De,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ce,De,0);else if(A.depthTexture.format===ss)Le(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ce,De,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ce,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(P){let A=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let ye=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){let de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",de)};ye.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=ye}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let ye=0;ye<6;ye++)Ve(A.__webglFramebuffer[ye],P,ye);else P.texture.mipmaps.length>0?Ve(A.__webglFramebuffer[0],P,0):Ve(A.__webglFramebuffer,P,0);else if(Y){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=i.createRenderbuffer(),qe(A.__webglDepthbuffer[ye],P,!1);else{let de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=A.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Re)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),qe(A.__webglDepthbuffer,P,!1);else{let de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(P,A,Y){let ye=n.get(P);A!==void 0&&se(ye.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Qe(P)}function pt(P){let A=P.texture,Y=n.get(P),ye=n.get(A);P.addEventListener("dispose",q),D(P);let de=P.textures,Re=P.isWebGLCubeRenderTarget===!0,De=de.length>1;if(De||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=A.version,a.memory.textures++),Re){Y.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps.length>0){Y.__webglFramebuffer[re]=[];for(let ce=0;ce<A.mipmaps.length;ce++)Y.__webglFramebuffer[re][ce]=i.createFramebuffer()}else Y.__webglFramebuffer[re]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)Y.__webglFramebuffer[re]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(De)for(let re=0,ce=de.length;re<ce;re++){let Ne=n.get(de[re]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Le(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let re=0;re<de.length;re++){let ce=de[re];Y.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[re]);let Ne=r.convert(ce.format,ce.colorSpace),Ke=r.convert(ce.type),U=S(ce.internalFormat,Ne,Ke,ce.normalized,ce.colorSpace,P.isXRRenderTarget===!0),ae=Ft(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Y.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)se(Y.__webglFramebuffer[re][ce],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ce);else se(Y.__webglFramebuffer[re],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);M(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(De){for(let re=0,ce=de.length;re<ce;re++){let Ne=de[re],Ke=n.get(Ne),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Ke.__webglTexture),Ye(U,Ne),se(Y.__webglFramebuffer,P,Ne,i.COLOR_ATTACHMENT0+re,U,0),M(Ne)&&v(U)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ye.__webglTexture),Ye(re,A),A.mipmaps.length>0)for(let ce=0;ce<A.mipmaps.length;ce++)se(Y.__webglFramebuffer[ce],P,A,i.COLOR_ATTACHMENT0,re,ce);else se(Y.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,re,0);M(A)?v(re):A.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Qe(P)}function z(P){let A=P.textures;for(let Y=0,ye=A.length;Y<ye;Y++){let de=A[Y];if(M(de)&&de.mipmapsAutoUpdate===!0){let Re=E(P),De=n.get(de).__webglTexture;t.bindTexture(Re,De),v(Re),t.unbindTexture()}}}let Vt=[];function ut(P){if(P.samples>0){if(Le(P)===!1){let A=P.textures,Y=P.width,ye=P.height,de=i.COLOR_BUFFER_BIT,Re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(P),re=A.length>1;if(re)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ne]);let Ke=n.get(A[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,Y,ye,0,0,Y,ye,de,i.NEAREST),c===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Vt.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ne]);let Ke=n.get(A[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ft(P){return Math.min(s.maxSamples,P.samples)}function Le(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Zt(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function ot(P,A){let Y=P.colorSpace,ye=P.format,de=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Ea&&Y!==As&&(Ot.getTransfer(Y)===Kt?(ye!==Mi||de!==ai)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",Y)),A}function He(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(o.width=P.naturalWidth||P.width,o.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(o.width=P.displayWidth,o.height=P.displayHeight):(o.width=P.width,o.height=P.height),o}this.allocateTextureUnit=xt,this.resetTextureUnits=me,this.getTextureUnits=Pe,this.setTextureUnits=Ge,this.setTexture2D=ze,this.setTexture2DArray=Ze,this.setTexture3D=it,this.setTextureCube=Oe,this.rebindTextures=ht,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Le,this.dispose=X}function i1(i,e){function t(n,s=As){let r,a=Ot.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===nu)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===$l)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===au)return i.RGB;if(n===Mi)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===ao||n===oo||n===lo||n===co)if(a===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===ho||n===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ec||n===Cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Ic||n===uo||n===Pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:s1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,f=null,m=null,g=null,b=typeof XRWebGLBinding<"u",x=new Ru,d={},_=t.getContextAttributes(),M=null,v=null,E=[],S=[],p=new Fe,w=null,D=null,I=new kn;I.viewport=new Gt;let B=new kn;B.viewport=new Gt;let q=[I,B],k=new ql,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ze=E[oe];return ze===void 0&&(ze=new Zr,E[oe]=ze),ze.getTargetRaySpace()},this.getControllerGrip=function(oe){let ze=E[oe];return ze===void 0&&(ze=new Zr,E[oe]=ze),ze.getGripSpace()},this.getHand=function(oe){let ze=E[oe];return ze===void 0&&(ze=new Zr,E[oe]=ze),ze.getHandSpace()};function ne(oe){let ze=S.indexOf(oe.inputSource);if(ze===-1)return;let Ze=E[ze];Ze!==void 0&&(Ze.update(oe.inputSource,oe.frame,o||a),Ze.dispatchEvent({type:oe.type,data:oe.inputSource}))}function $(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ue);for(let oe=0;oe<E.length;oe++){let ze=S[oe];ze!==null&&(S[oe]=null,E[oe].disconnect(ze))}G=null,X=null,x.reset();for(let oe in d)delete d[oe];if(e.setRenderTarget(M),m=null,f=null,u=null,s=null,v=null,xt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),D!==null){let oe=D.camera;oe.fov=D.fov,oe.zoom=D.zoom,oe.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){l=oe,n.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(oe){o=oe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ue),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ze=null,it=null,Oe=null;_.depth&&(Oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ze=_.stencil?ss:$i,it=_.stencil?cr:vi);let fe={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Gn(f.textureWidth,f.textureHeight,{format:Mi,type:ai,depthTexture:new zi(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Ze),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ze={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ze),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Gn(m.framebufferWidth,m.framebufferHeight,{format:Mi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ue(oe){for(let ze=0;ze<oe.removed.length;ze++){let Ze=oe.removed[ze],it=S.indexOf(Ze);it>=0&&(S[it]=null,E[it].disconnect(Ze))}for(let ze=0;ze<oe.added.length;ze++){let Ze=oe.added[ze],it=S.indexOf(Ze);if(it===-1){for(let fe=0;fe<E.length;fe++)if(fe>=S.length){S.push(Ze),it=fe;break}else if(S[fe]===null){S[fe]=Ze,it=fe;break}if(it===-1)break}let Oe=E[it];Oe&&Oe.connect(Ze)}}function ie(oe,ze){ze===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ze.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let ze=oe.near,Ze=oe.far;x.texture!==null&&(x.depthNear>0&&(ze=x.depthNear),x.depthFar>0&&(Ze=x.depthFar)),k.near=B.near=I.near=ze,k.far=B.far=I.far=Ze,(G!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,X=k.far),k.layers.mask=oe.layers.mask|6,I.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let it=oe.parent,Oe=k.cameras;ie(k,it);for(let fe=0;fe<Oe.length;fe++)ie(Oe[fe],it);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&oe.isPerspectiveCamera&&(D={camera:oe,fov:oe.fov,zoom:oe.zoom}),me(oe,k,it)};function me(oe,ze,Ze){Ze===null?oe.matrix.copy(ze.matrixWorld):(oe.matrix.copy(Ze.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ze.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ze.projectionMatrix),oe.projectionMatrixInverse.copy(ze.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Ml*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(oe){c=oe,f!==null&&(f.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(oe){return d[oe]};let Pe=null;function Ge(oe,ze){if(h=ze.getViewerPose(o||a),g=ze,h!==null){let Ze=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let it=!1;Ze.length!==k.cameras.length&&(k.cameras.length=0,it=!0);for(let be=0;be<Ze.length;be++){let Ye=Ze[be],Je=null;if(m!==null)Je=m.getViewport(Ye);else{let ve=u.getViewSubImage(f,Ye);Je=ve.viewport,be===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let j=q[be];j===void 0&&(j=new kn,j.layers.enable(be),j.viewport=new Gt,q[be]=j),j.matrix.fromArray(Ye.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ye.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Je.x,Je.y,Je.width,Je.height),be===0&&(k.matrix.copy(j.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),it===!0&&k.cameras.push(j)}let Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let be=u.getDepthInformation(Ze[0]);be&&be.isValid&&be.texture&&x.init(be,s.renderState)}if(Oe&&Oe.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let be=0;be<Ze.length;be++){let Ye=Ze[be].camera;if(Ye){let Je=d[Ye];Je||(Je=new Ua,d[Ye]=Je);let j=u.getCameraImage(Ye);Je.sourceTexture=j}}}}for(let Ze=0;Ze<E.length;Ze++){let it=S[Ze],Oe=E[Ze];it!==null&&Oe!==void 0&&Oe.update(it,ze,o||a)}Pe&&Pe(oe,ze),ze.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ze}),g=null}let xt=new Qd;xt.setAnimationLoop(Ge),this.setAnimationLoop=function(oe){Pe=oe},this.dispose=function(){}}},a1=new wt,lp=new At;lp.set(-1,0,0,0,1,0,0,0,1);function o1(i,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,gu(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,_,M,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(x,d):d.isMeshLambertMaterial?(r(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(x,d),u(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(x,d),f(x,d),d.isMeshPhysicalMaterial&&m(x,d,v)):d.isMeshMatcapMaterial?(r(x,d),g(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),b(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&l(x,d)):d.isPointsMaterial?c(x,d,_,M):d.isSpriteMaterial?o(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Ln&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Ln&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let _=e.get(d),M=_.envMap,v=_.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(a1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(lp),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function l(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,_,M){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*_,x.scale.value=M*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function u(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function m(x,d,_){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ln&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,d){d.matcap&&(x.matcap.value=d.matcap)}function b(x,d){let _=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l1(i,e,t,n){let s={},r={};function a(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function l(_,M){let v=s[_.id];v===void 0&&(g(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",x));let E=M.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(o(_),r[_.id]=S)}function c(_){let M=i.createBuffer(),v=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function o(_){let M=s[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,p=v.length;S<p;S++){let w=v[S];if(Array.isArray(w))for(let D=0,I=w.length;D<I;D++)h(w[D],S,D,E);else h(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,E){if(f(_,M,v,E)===!0){let S=_.__offset,p=_.value;if(Array.isArray(p)){let w=0;for(let D=0;D<p.length;D++){let I=p[D],B=b(I,!0);u(I,_.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,E){let S=_.value,p=M+"_"+v;if(Array.isArray(S)){E[p]===void 0&&(E[p]=[]);let w=E[p],D=!1;for(let I=0;I<S.length;I++)m(S[I],w,I)===!0&&(D=!0);return D}return m(S,E,p)}function m(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let E=M[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let M=_.uniforms,v=0,E=16;for(let p=0,w=M.length;p<w;p++){let D=Array.isArray(M[p])?M[p]:[M[p]];for(let I=0,B=D.length;I<B;I++){let q=D[I],k=Array.isArray(q.value)?q.value:[q.value],G=Array.isArray(M[p])||Array.isArray(q.value),X=v;for(let $=0,ue=k.length;$<ue;$++){let ie=k[$],me=b(ie,G),Pe=v%E,Ge=Pe%me.boundary,xt=Pe+Ge;v+=Ge,xt!==0&&E-xt<me.storage&&(v+=E-xt),$===0&&(X=v),v+=me.storage}let ne=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ne((v-X)/Float32Array.BYTES_PER_ELEMENT),q.__offset=X}}let S=v%E;return S>0&&(v+=E-S),_.__size=v,_.__cache={},this}function b(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(_){let M=_.target;M.removeEventListener("dispose",x),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:d}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function h1(){return as===null&&(as=new Bi(c1,16,16,Hs,yi),as.name="DFG_LUT",as.minFilter=In,as.magFilter=In,as.wrapS=Yi,as.wrapT=Yi,as.generateMipmaps=!1,as.needsUpdate=!0),as}var Oc=class{constructor(e={}){let{canvas:t=vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=ai}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=m,x=new Set([tc,ec,jl]),d=new Set([ai,vi,ra,cr,Jl,Kl]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,p=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,q=null,k=null,G=null,X=null;this._outputColorSpace=Rn;let ne=0,$=0,ue=null,ie=-1,me=null,Pe=new Gt,Ge=new Gt,xt=null,oe=new Mt(0),ze=0,Ze=t.width,it=t.height,Oe=1,fe=null,st=null,be=new Gt(0,0,Ze,it),Ye=new Gt(0,0,Ze,it),Je=!1,j=new ji,ve=new Al,ge=!1,he=!1,se=new wt,qe=new N,Ve=new Gt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function pt(){return ue===null?Oe:1}let z=n;function Vt(T,V){return t.getContext(T,V)}let ut,Ft,Le,Zt,ot,He,P,A,Y,ye,de,Re,De,re,ce,Ne,Ke,U,ae,_e,Ae,Ce,ke;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",te,!1),z===null){let V="webgl2";if(z=Vt(V,T),z===null)throw Vt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(T){throw t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",te,!1),_t("WebGLRenderer: "+T.message),T}function mt(){ut=new M_(z),ut.init(),Ae=new i1(z,ut),Ft=new h_(z,ut,e,Ae),Le=new t1(z,ut),Ft.reversedDepthBuffer&&f&&Le.buffers.depth.setReversed(!0),k=z.createFramebuffer(),G=z.createFramebuffer(),X=z.createFramebuffer(),Zt=new w_(z),ot=new Gv,He=new n1(z,ut,Le,ot,Ft,Ae,Zt),P=new y_(I),A=new b0(z),Ce=new l_(z,A),Y=new S_(z,A,Zt,Ce),ye=new T_(z,Y,A,Ce,Zt),U=new A_(z,Ft,He),ce=new u_(ot),de=new kv(I,P,ut,Ft,Ce,ce),Re=new o1(I,ot),De=new Hv,re=new $v(ut),Ke=new o_(I,P,Le,ye,g,c),Ne=new e1(I,ye,Ft),ke=new l1(z,Zt,Ft,Le),ae=new c_(z,ut,Zt),_e=new b_(z,ut,Zt),Zt.programs=de.programs,I.capabilities=Ft,I.extensions=ut,I.properties=ot,I.renderLists=De,I.shadowMap=Ne,I.state=Le,I.info=Zt}b!==ai&&(D=new C_(b,t.width,t.height,l,s,r));let Me=new Iu(I,z);this.xr=Me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(T){T===void 0||T===Oe||(Oe=T,this.setSize(Ze,it,!1))},this.getSize=function(T){return T.set(Ze,it)},this.setSize=function(T,V,J=!0){if(Me.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ze=T,it=V,t.width=Math.floor(T*Oe),t.height=Math.floor(V*Oe),J===!0&&(t.style.width=T+"px",t.style.height=V+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Ze*Oe,it*Oe).floor()},this.setDrawingBufferSize=function(T,V,J){Ze=T,it=V,Oe=J,t.width=Math.floor(T*J),t.height=Math.floor(V*J),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(b===ai){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Pe)},this.getViewport=function(T){return T.copy(be)},this.setViewport=function(T,V,J,Z){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,V,J,Z),Le.viewport(Pe.copy(be).multiplyScalar(pt()).round())},this.getScissor=function(T){return T.copy(Ye)},this.setScissor=function(T,V,J,Z){T.isVector4?Ye.set(T.x,T.y,T.z,T.w):Ye.set(T,V,J,Z),Le.scissor(Ge.copy(Ye).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){Le.setScissorTest(Je=T)},this.setOpaqueSort=function(T){fe=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,J=!0){let Z=0;if(T){let K=!1;if(ue!==null){let We=ue.texture.format;K=x.has(We)}if(K){let We=ue.texture.type,je=d.has(We),Ie=Ke.getClearColor(),Xe=Ke.getClearAlpha(),ct=Ie.r,gt=Ie.g,Ct=Ie.b;je?(_[0]=ct,_[1]=gt,_[2]=Ct,_[3]=Xe,z.clearBufferuiv(z.COLOR,0,_)):(M[0]=ct,M[1]=gt,M[2]=Ct,M[3]=Xe,z.clearBufferiv(z.COLOR,0,M))}else Z|=z.COLOR_BUFFER_BIT}V&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),q=T},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",te,!1),D!==null&&D.dispose(),Ke.dispose(),De.dispose(),re.dispose(),He.dispose(),ot.dispose(),P.dispose(),ye.dispose(),Y.dispose(),Ce.dispose(),ke.dispose(),de.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",kt),Me.removeEventListener("sessionend",lt),rn.stop()};function W(T){T.preventDefault(),du("WebGLRenderer: Context Lost."),B=!0}function le(){du("WebGLRenderer: Context Restored."),B=!1;let T=Zt.autoReset,V=Ne.enabled,J=Ne.autoUpdate,Z=Ne.needsUpdate,K=Ne.type;mt(),Zt.autoReset=T,Ne.enabled=V,Ne.autoUpdate=J,Ne.needsUpdate=Z,Ne.type=K}function te(T){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Se(T){let V=T.target;V.removeEventListener("dispose",Se),we(V)}function we(T){Be(T),ot.remove(T)}function Be(T){let V=ot.get(T).programs;V!==void 0&&(V.forEach(function(J){de.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&de.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,J,Z,K,We){V===null&&(V=Qe);let je=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ie=To(T,V,J,Z,K);Le.setMaterial(Z,je);let Xe=J.index,ct=1;if(Z.wireframe===!0){if(Xe=Y.getWireframeAttribute(J),Xe===void 0)return;ct=2}let gt=J.drawRange,Ct=J.attributes.position,nt=gt.start*ct,Rt=(gt.start+gt.count)*ct;We!==null&&(nt=Math.max(nt,We.start*ct),Rt=Math.min(Rt,(We.start+We.count)*ct)),Xe!==null?(nt=Math.max(nt,0),Rt=Math.min(Rt,Xe.count)):Ct!=null&&(nt=Math.max(nt,0),Rt=Math.min(Rt,Ct.count));let en=Rt-nt;if(en<0||en===1/0)return;Ce.setup(K,Z,Ie,J,Xe);let Qt,$t=ae;if(Xe!==null&&(Qt=A.get(Xe),$t=_e,$t.setIndex(Qt)),K.isMesh)Z.wireframe===!0?(Le.setLineWidth(Z.wireframeLinewidth*pt()),$t.setMode(z.LINES)):$t.setMode(z.TRIANGLES);else if(K.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),Le.setLineWidth(pn*pt()),K.isLineSegments?$t.setMode(z.LINES):K.isLineLoop?$t.setMode(z.LINE_LOOP):$t.setMode(z.LINE_STRIP)}else K.isPoints?$t.setMode(z.POINTS):K.isSprite&&$t.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))$t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let pn=K._multiDrawStarts,et=K._multiDrawCounts,mn=K._multiDrawCount,Xt=Xe?A.get(Xe).bytesPerElement:1,Vi=ot.get(Z).currentProgram.getUniforms();for(let gn=0;gn<mn;gn++)Vi.setValue(z,"_gl_DrawID",gn),$t.render(pn[gn]/Xt,et[gn])}else if(K.isInstancedMesh)$t.renderInstances(nt,en,K.count);else if(J.isInstancedBufferGeometry){let pn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,et=Math.min(J.instanceCount,pn);$t.renderInstances(nt,en,et)}else $t.render(nt,en)};function Lt(T,V,J,Z){q!==null&&T.isNodeMaterial&&q.setObject(Z,T),ge===!0&&ce.setState(T,J,!1),T.transparent===!0&&T.side===Tn&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,Pi(T,V,Z),T.side=Gs,T.needsUpdate=!0,Pi(T,V,Z),T.side=Tn):Pi(T,V,Z)}this.compile=function(T,V,J=null){J===null&&(J=T),q!==null&&q.renderStart(T,V,J),S=re.get(J),S.init(V),w.push(S),J.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),T!==J&&T.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),q!==null&&q.updateLights(S.state.lightsArray),he=this.localClippingEnabled,ge=ce.init(this.clippingPlanes,he),ge===!0&&ce.setGlobalState(this.clippingPlanes,V),q!==null&&Ne.render(S.state.shadowsArray,J,V);let Z=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let We=K.material;if(We)if(Array.isArray(We))for(let je=0;je<We.length;je++){let Ie=We[je];Lt(Ie,J,V,K),Z.add(Ie)}else Lt(We,J,V,K),Z.add(We)}),S=w.pop(),q!==null&&q.renderEnd(),Z},this.compileAsync=function(T,V,J=null){let Z=this.compile(T,V,J);return new Promise(K=>{function We(){if(Z.forEach(function(je){let Xe=ot.get(je).currentProgram;(Xe===void 0||Xe.isReady())&&Z.delete(je)}),Z.size===0){K(T);return}setTimeout(We,10)}ut.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let vt=null;function St(T){vt&&vt(T)}function kt(){rn.stop()}function lt(){rn.start()}let rn=new Qd;rn.setAnimationLoop(St),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(T){vt=T,Me.setAnimationLoop(T),T===null?rn.stop():rn.start()},Me.addEventListener("sessionstart",kt),Me.addEventListener("sessionend",lt),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;q!==null&&q.renderStart(T,V);let J=Me.enabled===!0&&Me.isPresenting===!0,Z=D!==null&&(ue===null||J)&&D.begin(I,ue);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(V),V=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,V,ue),S=re.get(T,w.length),S.init(V),S.state.textureUnits=He.getTextureUnits(),w.push(S),se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ve.setFromArrayCamera(V):j.setFromProjectionMatrix(se,Ei,V.reversedDepth),he=this.localClippingEnabled,ge=ce.init(this.clippingPlanes,he),E=De.get(T,p.length),E.init(),p.push(E),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let je=I.xr.getDepthSensingMesh();je!==null&&Sn(je,V,-1/0,I.sortObjects)}Sn(T,V,0,I.sortObjects),E.finish(),q!==null&&q.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(fe,st),ht=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,ht&&Ke.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ce.beginShadows();let K=S.state.shadowsArray;if(Ne.render(K,T,V),ge===!0&&ce.endShadows(),(Z&&D.hasRenderPass())===!1){let je=E.opaque,Ie=E.transmissive;if(S.setupLights(),V.isArrayCamera){let Xe=V.cameras;if(Ie.length>0)for(let ct=0,gt=Xe.length;ct<gt;ct++){let Ct=Xe[ct];Ii(je,Ie,T,Ct)}ht&&Ke.render(T);for(let ct=0,gt=Xe.length;ct<gt;ct++){let Ct=Xe[ct];Yn(E,T,Ct,Ct.viewport)}}else Ie.length>0&&Ii(je,Ie,T,V),ht&&Ke.render(T),Yn(E,T,V)}ue!==null&&$===0&&(He.updateMultisampleRenderTarget(ue),He.updateRenderTargetMipmap(ue)),Z&&D.end(I),T.isScene===!0&&T.onAfterRender(I,T,V),Ce.resetDefaultState(),ie=-1,me=null,w.pop(),w.length>0?(S=w[w.length-1],He.setTextureUnits(S.state.textureUnits),ge===!0&&ce.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,q!==null&&q.renderEnd()};function Sn(T,V,J,Z){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let je=V.isArrayCamera?ve:j;if(!T.frustumCulled||T.intersectsFrustum(je)){Z&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(se);let Ie=ye.update(T),Xe=T.material;Xe.visible&&E.push(T,Ie,Xe,J,Ve.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let je=V.isArrayCamera?ve:j;if(!T.frustumCulled||T.intersectsFrustum(je)){let Ie=ye.update(T),Xe=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ve.copy(Ie.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(se)),Array.isArray(Xe)){let ct=Ie.groups;for(let gt=0,Ct=ct.length;gt<Ct;gt++){let nt=ct[gt],Rt=Xe[nt.materialIndex];Rt&&Rt.visible&&E.push(T,Ie,Rt,J,Ve.z,nt,V)}}else Xe.visible&&E.push(T,Ie,Xe,J,Ve.z,null,V)}}}let We=T.children;for(let je=0,Ie=We.length;je<Ie;je++)Sn(We[je],V,J,Z)}function Yn(T,V,J,Z){let{opaque:K,transmissive:We,transparent:je}=T;S.setupLightsView(J),ge===!0&&ce.setGlobalState(I.clippingPlanes,J),Z&&Le.viewport(Pe.copy(Z)),K.length>0&&li(K,V,J),We.length>0&&li(We,V,J),je.length>0&&li(je,V,J),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Ii(T,V,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let nt=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Gn(1,1,{generateMipmaps:!0,type:nt?yi:ai,minFilter:is,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let We=S.state.transmissionRenderTarget[Z.id],je=Z.viewport||Pe;We.setSize(je.z*I.transmissionResolutionScale,je.w*I.transmissionResolutionScale);let Ie=I.getRenderTarget(),Xe=I.getActiveCubeFace(),ct=I.getActiveMipmapLevel();I.setRenderTarget(We),I.getClearColor(oe),ze=I.getClearAlpha(),ze<1&&I.setClearColor(16777215,.5),I.clear(),ht&&Ke.render(J);let gt=I.toneMapping;I.toneMapping=ns;let Ct=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),ge===!0&&ce.setGlobalState(I.clippingPlanes,Z),li(T,J,Z),He.updateMultisampleRenderTarget(We),He.updateRenderTargetMipmap(We),ut.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Rt=0,en=V.length;Rt<en;Rt++){let Qt=V[Rt],{object:$t,geometry:pn,material:et,group:mn}=Qt;if(et.side===Tn&&$t.layers.test(Z.layers)){let Xt=et.side;et.side=Ln,et.needsUpdate=!0,ci($t,J,Z,pn,et,mn),et.side=Xt,et.needsUpdate=!0,nt=!0}}nt===!0&&(He.updateMultisampleRenderTarget(We),He.updateRenderTargetMipmap(We))}I.setRenderTarget(Ie,Xe,ct),I.setClearColor(oe,ze),Ct!==void 0&&(Z.viewport=Ct),I.toneMapping=gt}function li(T,V,J){let Z=V.isScene===!0?V.overrideMaterial:null;for(let K=0,We=T.length;K<We;K++){let je=T[K],{object:Ie,geometry:Xe,group:ct}=je,gt=je.material;gt.allowOverride===!0&&Z!==null&&(gt=Z),Ie.layers.test(J.layers)&&ci(Ie,V,J,Xe,gt,ct)}}function ci(T,V,J,Z,K,We){q!==null&&K.isNodeMaterial&&q.setObject(T,K),T.onBeforeRender(I,V,J,Z,K,We),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(I,V,J,Z,T,We),K.transparent===!0&&K.side===Tn&&K.forceSinglePass===!1?(K.side=Ln,K.needsUpdate=!0,I.renderBufferDirect(J,V,Z,K,T,We),K.side=Gs,K.needsUpdate=!0,I.renderBufferDirect(J,V,Z,K,T,We),K.side=Tn):I.renderBufferDirect(J,V,Z,K,T,We),T.onAfterRender(I,V,J,Z,K,We)}function Fn(T){let V=0;for(let J of T)J.texture!==null&&V++;return V}function Pi(T,V,J){V.isScene!==!0&&(V=Qe);let Z=ot.get(T),K=S.state.lights,We=S.state.shadowsArray,je=K.state.version,Ie=de.getParameters(T,K.state,We,V,J,S.state.lightProbeGridArray),Xe=de.getProgramCacheKey(Ie),ct=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let gt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=P.get(T.envMap||Z.environment,gt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,ct===void 0&&(T.addEventListener("dispose",Se),ct=new Map,Z.programs=ct,Z.programVariants=new Map);let Ct=ct.get(Xe);if(Ct!==void 0){if(Z.currentProgram===Ct&&Z.lightsStateVersion===je)return ga(T,Ie),Ct}else Ie.uniforms=de.getUniforms(T),q!==null&&T.isNodeMaterial&&q.build(T,J,Ie),T.onBeforeCompile(Ie,I),Ct=de.acquireProgram(Ie,Xe),ct.set(Xe,Ct),Z.uniforms=Ie.uniforms;let nt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(nt.clippingPlanes=ce.uniform),ga(T,Ie),Z.needsLights=vr(T),Z.lightsStateVersion=je,Z.needsLights&&(nt.ambientLightColor.value=K.state.ambient,nt.sunLights.value=K.state.sun,nt.sunLightShadows.value=K.state.sunShadow,nt.directionalLights.value=K.state.directional,nt.directionalLightShadows.value=K.state.directionalShadow,nt.spotLights.value=K.state.spot,nt.spotLightShadows.value=K.state.spotShadow,nt.rectAreaLights.value=K.state.rectArea,nt.ltc_1.value=K.state.rectAreaLTC1,nt.ltc_2.value=K.state.rectAreaLTC2,nt.pointLights.value=K.state.point,nt.pointLightShadows.value=K.state.pointShadow,nt.hemisphereLights.value=K.state.hemi,nt.sunShadowMatrix.value=K.state.sunShadowMatrix,nt.sunShadowCascade.value=K.state.sunShadowCascade,nt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,nt.spotLightMatrix.value=K.state.spotLightMatrix,nt.spotLightMap.value=K.state.spotLightMap,nt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Fn(S.state.lightProbeGridArray),Z.currentProgram=Ct,Z.uniformsList=null,Ct}function Li(T,V,J,Z,K){let We=ot.get(T),je=We.currentProgram.id+","+Z+","+K,Ie=We.programVariants.get(je);return Ie===void 0?(Ie=Pi(T,V,J),We.programVariants.set(je,Ie)):(We.currentProgram=Ie,We.uniformsList=null,We.outputColorSpace=Z,We.toneMapping=K),Ie}function Ao(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=oa.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function ga(T,V){let J=ot.get(T);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function To(T,V,J,Z,K){V.isScene!==!0&&(V=Qe),He.resetTextureUnits();let We=V.fog,je=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Ie=ue===null?I.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ot.workingColorSpace,Xe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ct=P.get(Z.envMap||je,Xe),gt=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ct=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),nt=!!J.morphAttributes.position,Rt=!!J.morphAttributes.normal,en=!!J.morphAttributes.color,Qt=ns;Z.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Qt=I.toneMapping);let $t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pn=$t!==void 0?$t.length:0,et=ot.get(Z),mn=S.state.lights;if(ge===!0&&(he===!0||T!==me)){let Jt=T===me&&Z.id===ie;ce.setState(Z,T,Jt)}let Xt=!1,Vi=!1;Z.version===et.__version?et.needsLights&&et.lightsStateVersion!==mn.state.version||K.isBatchedMesh&&et.batching===!1||!K.isBatchedMesh&&et.batching===!0||K.isBatchedMesh&&et.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&et.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&et.instancing===!1||!K.isInstancedMesh&&et.instancing===!0||K.isSkinnedMesh&&et.skinning===!1||!K.isSkinnedMesh&&et.skinning===!0||K.isInstancedMesh&&et.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&et.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&et.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&et.instancingMorph===!1&&K.morphTexture!==null||et.envMap!==ct||Z.fog===!0&&et.fog!==We||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ce.numPlanes||et.numIntersection!==ce.numIntersection)||et.vertexAlphas!==gt||et.vertexTangents!==Ct||et.morphTargets!==nt||et.morphNormals!==Rt||et.morphColors!==en||et.morphTargetsCount!==pn||et.numLightProbeGrids!==Fn(S.state.lightProbeGridArray)?Xt=!0:(et.outputColorSpace!==Ie||et.toneMapping!==Qt)&&(Vi=!0):(Xt=!0,et.__version=Z.version);let gn=et.currentProgram;(Xt===!0||Vi===!0)&&(gn=Vi===!0?Li(Z,V,K,Ie,Qt):Pi(Z,V,K),q&&Z.isNodeMaterial&&q.onUpdateProgram(Z,gn,et));let Ys=!1,hi=!1,Hi=!1,Nt=gn.getUniforms(),un=et.uniforms;if(Le.useProgram(gn.program)&&(Ys=!0,hi=!0,Hi=!0),Z.id!==ie&&(ie=Z.id,hi=!0),Ys||me!==T){Le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Nt.setValue(z,"projectionMatrix",T.projectionMatrix),Nt.setValue(z,"viewMatrix",T.matrixWorldInverse);let cn=Nt.map.cameraPosition;cn!==void 0&&cn.setValue(z,qe.setFromMatrixPosition(T.matrixWorld)),Ft.logarithmicDepthBuffer&&Nt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Nt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),me!==T&&(me=T,hi=!0,Hi=!0)}if(et.needsLights&&(mn.state.sunShadowMap.length>0&&Nt.setValue(z,"sunShadowMap",mn.state.sunShadowMap,He),mn.state.directionalShadowMap.length>0&&Nt.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,He),mn.state.spotShadowMap.length>0&&Nt.setValue(z,"spotShadowMap",mn.state.spotShadowMap,He),mn.state.pointShadowMap.length>0&&Nt.setValue(z,"pointShadowMap",mn.state.pointShadowMap,He)),K.isSkinnedMesh){Nt.setOptional(z,K,"bindMatrix"),Nt.setOptional(z,K,"bindMatrixInverse");let Jt=K.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Nt.setValue(z,"boneTexture",Jt.boneTexture,He))}K.isBatchedMesh&&(Nt.setOptional(z,K,"batchingTexture"),Nt.setValue(z,"batchingTexture",K._matricesTexture,He),Nt.setOptional(z,K,"batchingIdTexture"),Nt.setValue(z,"batchingIdTexture",K._indirectTexture,He),Nt.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&Nt.setValue(z,"batchingColorTexture",K._colorsTexture,He));let ei=J.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&U.update(K,J,gn),(hi||et.receiveShadow!==K.receiveShadow)&&(et.receiveShadow=K.receiveShadow,Nt.setValue(z,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(un.envMapIntensity.value=V.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=h1()),hi){if(Nt.setValue(z,"toneMappingExposure",I.toneMappingExposure),et.needsLights&&Xc(un,Hi),We&&Z.fog===!0&&Re.refreshFogUniforms(un,We),Re.refreshMaterialUniforms(un,Z,Oe,it,S.state.transmissionRenderTarget[T.id]),et.needsLights&&et.numLightProbeGrids>0){let Jt=v,cn=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(Jt.textures[cn]=ti.texture,Jt.min[cn]=ti.boundingBox.min,Jt.max[cn]=ti.boundingBox.max,Jt.resolution[cn]=ti.resolution,Jt.intensity[cn]=ti.intensity,cn++);for(let ti in Jt)Jt[ti].length=cn;un.probesSH.value=Jt.textures,un.probesMin.value=Jt.min,un.probesMax.value=Jt.max,un.probesResolution.value=Jt.resolution,un.probesIntensity.value=Jt.intensity}oa.upload(z,Ao(et),un,He)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(oa.upload(z,Ao(et),un,He),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Nt.setValue(z,"center",K.center),Nt.setValue(z,"modelViewMatrix",K.modelViewMatrix),Nt.setValue(z,"normalMatrix",K.normalMatrix),Nt.setValue(z,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Jt=Z.uniformsGroups;for(let cn=0,ti=Jt.length;cn<ti;cn++){let yr=Jt[cn];ke.update(yr,gn),ke.bind(yr,gn)}}return gn}function Xc(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function vr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(T,V,J){let Z=ot.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ot.get(T.texture).__webglTexture=V,ot.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let J=ot.get(T);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,J=0){ue=T,ne=V,$=J;let Z=null,K=!1,We=!1;if(T){let Ie=ot.get(T);if(Ie.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(z.FRAMEBUFFER,Ie.__webglFramebuffer),Pe.copy(T.viewport),Ge.copy(T.scissor),xt=T.scissorTest,Le.viewport(Pe),Le.scissor(Ge),Le.setScissorTest(xt),ie=-1;return}else if(Ie.__webglFramebuffer===void 0)He.setupRenderTarget(T);else if(Ie.__hasExternalTextures)He.rebindTextures(T,ot.get(T.texture).__webglTexture,ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let gt=T.depthTexture;if(Ie.__boundDepthTexture!==gt){if(gt!==null&&ot.has(gt)&&(T.width!==gt.image.width||T.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(T)}}let Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(We=!0);let ct=ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ct[V])?Z=ct[V][J]:Z=ct[V],K=!0):T.samples>0&&He.useMultisampledRTT(T)===!1?Z=ot.get(T).__webglMultisampledFramebuffer:Array.isArray(ct)?Z=ct[J]:Z=ct,Pe.copy(T.viewport),Ge.copy(T.scissor),xt=T.scissorTest}else Pe.copy(be).multiplyScalar(Oe).round(),Ge.copy(Ye).multiplyScalar(Oe).round(),xt=Je;if(J!==0&&(Z=k),Le.bindFramebuffer(z.FRAMEBUFFER,Z)&&Le.drawBuffers(T,Z),Le.viewport(Pe),Le.scissor(Ge),Le.setScissorTest(xt),K){let Ie=ot.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ie.__webglTexture,J)}else if(We){let Ie=V;for(let Xe=0;Xe<T.textures.length;Xe++){let ct=ot.get(T.textures[Xe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Xe,ct.__webglTexture,J,Ie)}}else if(T!==null&&J!==0){let Ie=ot.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,J)}ie=-1};function Eo(T){let V=ot.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=Ft.textureFormatReadable(T.format),V.__typeReadable=Ft.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,J,Z,K,We,je,Ie=0){if(!(T&&T.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let ct=Le.getBoundFramebuffer(z.READ_FRAMEBUFFER);Le.bindFramebuffer(z.READ_FRAMEBUFFER,Xe);try{let gt=T.textures[Ie],Ct=gt.format,nt=gt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);let Rt=Eo(gt);if(Rt.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Z&&J>=0&&J<=T.height-K&&z.readPixels(V,J,Z,K,Ae.convert(Ct),Ae.convert(nt),We)}finally{Le.bindFramebuffer(z.READ_FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(T,V,J,Z,K,We,je,Ie=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(V>=0&&V<=T.width-Z&&J>=0&&J<=T.height-K){let ct=Le.getBoundFramebuffer(z.READ_FRAMEBUFFER);Le.bindFramebuffer(z.READ_FRAMEBUFFER,Xe);let gt=T.textures[Ie],Ct=gt.format,nt=gt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);let Rt=Eo(gt);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,en),z.bufferData(z.PIXEL_PACK_BUFFER,We.byteLength,z.STREAM_READ),z.readPixels(V,J,Z,K,Ae.convert(Ct),Ae.convert(nt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Le.bindFramebuffer(z.READ_FRAMEBUFFER,ct);let Qt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Md(z,Qt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,en),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,We),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(en),z.deleteSync(Qt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,J=0){let Z=Math.pow(2,-J),K=Math.floor(T.image.width*Z),We=Math.floor(T.image.height*Z),je=V!==null?V.x:0,Ie=V!==null?V.y:0;He.setTexture2D(T,0),Le.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,je,Ie,K,We),Le.unbindTexture()},this.copyTextureToTexture=function(T,V,J=null,Z=null,K=0,We=0){let je,Ie,Xe,ct,gt,Ct,nt,Rt,en,Qt=T.isCompressedTexture?T.mipmaps[We]:T.image;if(J!==null)je=J.max.x-J.min.x,Ie=J.max.y-J.min.y,Xe=J.isBox3?J.max.z-J.min.z:1,ct=J.min.x,gt=J.min.y,Ct=J.isBox3?J.min.z:0;else{let Nt=Math.pow(2,-K);je=Math.floor(T.width*Nt),Ie=Math.floor(T.height*Nt),T.isDataArrayTexture?Xe=Qt.depth:T.isData3DTexture?Xe=Math.floor(Qt.depth*Nt):Xe=1,ct=0,gt=0,Ct=0}Z!==null?(nt=Z.x,Rt=Z.y,en=Z.z):(nt=0,Rt=0,en=0);let $t=Ae.convert(V.format),pn=Ae.convert(V.type),et;V.isData3DTexture?(He.setTexture3D(V,0),et=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(He.setTexture2DArray(V,0),et=z.TEXTURE_2D_ARRAY):(He.setTexture2D(V,0),et=z.TEXTURE_2D),Le.activeTexture(z.TEXTURE0),Le.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),Le.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Le.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let mn=Le.getParameter(z.UNPACK_ROW_LENGTH),Xt=Le.getParameter(z.UNPACK_IMAGE_HEIGHT),Vi=Le.getParameter(z.UNPACK_SKIP_PIXELS),gn=Le.getParameter(z.UNPACK_SKIP_ROWS),Ys=Le.getParameter(z.UNPACK_SKIP_IMAGES);Le.pixelStorei(z.UNPACK_ROW_LENGTH,Qt.width),Le.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt.height),Le.pixelStorei(z.UNPACK_SKIP_PIXELS,ct),Le.pixelStorei(z.UNPACK_SKIP_ROWS,gt),Le.pixelStorei(z.UNPACK_SKIP_IMAGES,Ct);let hi=T.isDataArrayTexture||T.isData3DTexture,Hi=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Nt=ot.get(T),un=ot.get(V),ei=ot.get(Nt.__renderTarget),Jt=ot.get(un.__renderTarget);Le.bindFramebuffer(z.READ_FRAMEBUFFER,ei.__webglFramebuffer),Le.bindFramebuffer(z.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let cn=0;cn<Xe;cn++)hi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.get(T).__webglTexture,K,Ct+cn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ot.get(V).__webglTexture,We,en+cn)),z.blitFramebuffer(ct,gt,ct+je,gt+Ie,nt,Rt,nt+je,Rt+Ie,z.DEPTH_BUFFER_BIT,z.NEAREST);Le.bindFramebuffer(z.READ_FRAMEBUFFER,null),Le.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||ot.has(T)){let Nt=ot.get(T),un=ot.get(V);Le.bindFramebuffer(z.READ_FRAMEBUFFER,G),Le.bindFramebuffer(z.DRAW_FRAMEBUFFER,X);for(let ei=0;ei<Xe;ei++)hi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,K,Ct+ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,K),Hi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,We,en+ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,We),K!==0?z.blitFramebuffer(ct,gt,ct+je,gt+Ie,nt,Rt,nt+je,Rt+Ie,z.COLOR_BUFFER_BIT,z.NEAREST):Hi?z.copyTexSubImage3D(et,We,nt,Rt,en+ei,ct,gt,je,Ie):z.copyTexSubImage2D(et,We,nt,Rt,ct,gt,je,Ie);Le.bindFramebuffer(z.READ_FRAMEBUFFER,null),Le.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hi?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(et,We,nt,Rt,en,je,Ie,Xe,$t,pn,Qt.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(et,We,nt,Rt,en,Qt.width,Qt.height,Xe,$t,Qt.data):z.texSubImage3D(et,We,nt,Rt,en,je,Ie,Xe,$t,pn,Qt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,We,nt,Rt,je,Ie,$t,pn,Qt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,We,nt,Rt,Qt.width,Qt.height,$t,Qt.data):z.texSubImage2D(z.TEXTURE_2D,We,nt,Rt,je,Ie,$t,pn,Qt);Le.pixelStorei(z.UNPACK_ROW_LENGTH,mn),Le.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xt),Le.pixelStorei(z.UNPACK_SKIP_PIXELS,Vi),Le.pixelStorei(z.UNPACK_SKIP_ROWS,gn),Le.pixelStorei(z.UNPACK_SKIP_IMAGES,Ys),We===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(et),Le.unbindTexture()},this.initRenderTarget=function(T){ot.get(T).__webglFramebuffer===void 0&&He.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?He.setTextureCube(T,0):T.isData3DTexture?He.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?He.setTexture2DArray(T,0):He.setTexture2D(T,0),Le.unbindTexture()},this.resetState=function(){ne=0,$=0,ue=null,Le.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};function ur(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new Bt;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,g,h),o+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=cp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let b=0;b<a[h].length;++b)m.push(a[h][b][f]);let g=cp(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function cp(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new Ut(a,t,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,m=h.count;f<m;f++)for(let g=0;g<t;g++){let b=h.getComponent(f,g);l.setComponent(f+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var u1=new Float64Array(1),SS=new Int32Array(u1.buffer);async function hp(i){let e=await fetch(i);if(!e.ok)throw new Error("\uC720\uD1A0\uD53C\uC544 \uB0B4\uB824\uBC1B\uAE30 "+e.status);let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new Uint32Array(t,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n,a={},l=[],c=x=>x<<16>>16;for(let[x,d]of Object.entries(s.m)){let _=new Int16Array(t,r+d.v,d.n*3),M=new Uint8Array(t,r+d.u,d.n*12),v=new Int16Array(t,r+d.x,d.i),E=new Float32Array(d.n*3),S=new Int8Array(d.n*4),p=new Uint8Array(d.n*4),w=new Uint8Array(d.n*4),D=new Uint16Array(d.i),I=[S,S,S,S,p,p,p,p,w,w,w,w];for(let G=0;G<3;G++)for(let X=0,ne=0;X<d.n;X++)E[X*3+G]=(ne=c(ne+_[G*d.n+X]))/32767*d.e;for(let G=0;G<12;G++)for(let X=0,ne=0;X<d.n;X++)ne=ne+M[G*d.n+X]&255,I[G][X*4+G%4]=ne;for(let G=0,X=0;G<d.i;G++)D[G]=X+=v[G];let B=new Bt;B.setAttribute("position",new Ut(E,3)),B.setAttribute("normal",new Ut(S,4,!0)),B.setAttribute("col",new Ut(p,4,!0)),B.setAttribute("jw",new Ut(w,4)),B.setIndex(new Ut(D,1));let q=new Int16Array(t,r+d.z,d.y),k=new Uint16Array(d.y);for(let G=0,X=0;G<d.y;G++)k[G]=X+=q[G];a[x]={g:B,low:new Ut(k,1),c:{},s:d.s};for(let[G,X]of Object.entries(d.c||{}))l.push([a[x].c[G]={f:X.f,d:X.d,l:X.l},X])}let o=64,h=l.reduce((x,[,d])=>x+d.f+2,0),u=new Uint16Array(o*h*4),f=eo.toHalfFloat,m=0;for(let[x,d]of l){let _=new Int16Array(t,r+d.o,d.f*d.b*7).slice(),M=(v,E,S)=>_[(v*7+E)*d.f+S]/32767;for(let v=0;v<d.b*7;v++)for(let E=1;E<d.f;E++)_[v*d.f+E]+=_[v*d.f+E-1];for(let v=-1;v<=d.f;v++)for(let E=0;E<d.b;E++){let S=(v+d.f)%d.f,p=((m+v+1)*o+E*2)*4,w=1;if(S!==v){let D=v<0?0:d.f-1,I=0;for(let B=0;B<4;B++)I+=M(E,B,S)*M(E,B,D);w=I<0?-1:1}for(let D=0;D<4;D++)u[p+D]=f(M(E,D,S)*w);for(let D=0;D<3;D++)u[p+4+D]=f(M(E,4+D,S)*d.t)}x.y=m+1,m+=d.f+2}let g=new Bi(u,o,h,Mi,yi);g.minFilter=g.magFilter=In,g.needsUpdate=!0;for(let x of Object.values(a))x.s&&(x.c=a[x.s].c);let b={};for(let[x,d]of Object.entries(s.t)){let _=(D,I)=>{let B=new Int16Array(t,r+D,I*3),q=new Float32Array(I*3);for(let k=0;k<3;k++)for(let G=0,X=0;G<I;G++)q[G*3+k]=(X=c(X+B[k*I+G]))/32767*d.E;return q},M=new Bt;M.setAttribute("position",new Ut(_(d.p,d.bn),3)),M.setAttribute("normal",new Ut(new Int8Array(t,r+d.n,d.bn*3).slice(),3,!0)),M.setIndex(new Ut(new Uint16Array(t,r+d.x,d.bi).slice(),1));let v=new Bt,E=new Uint8Array(t,r+d.s,d.q),S=new Float32Array(d.q*12),p=new Float32Array(d.q*8),w=new Uint16Array(d.q*6);for(let D=0;D<d.q;D++){S.fill(E[D]/255*1.3,D*12,D*12+12),p.set(d.uv,D*8);let I=D*4;w.set([I,I+1,I+2,I,I+2,I+3],D*6)}v.setAttribute("position",new Ut(_(d.a,d.q*4),3)),v.setAttribute("normal",new Ut(new Int8Array(t,r+d.m,d.q*12).slice(),3,!0)),v.setAttribute("uv",new Ut(p,2)),v.setAttribute("color",new Ut(S,3)),v.setIndex(new Ut(w,1)),b[x]={wood:M,leaf:v}}return{m:a,trees:b,tex:g,W:o,H:h}}var Pu=`attribute vec4 col;attribute vec4 jw;attribute vec4 iB;attribute vec4 iC;uniform highp sampler2D tA;uniform vec2 tS;
vec3 qv(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void bone(float j,float y,out vec4 q,out vec3 t){vec2 u=vec2((j*2.+.5)/tS.x,y/tS.y);q=normalize(texture2D(tA,u));t=texture2D(tA,u+vec2(1./tS.x,0.)).xyz;}
void pose(float y,vec3 p,vec3 n,out vec3 P,out vec3 N){vec4 q;vec3 t;bone(jw.x,y,q,t);P=qv(q,p)+t;N=qv(q,n);if(jw.z<254.){vec4 r;vec3 s;bone(jw.y,y,r,s);float w=jw.z/255.;P=mix(qv(r,p)+s,P,w);N=mix(qv(r,n),N,w);}}
void skin(inout vec3 p,inout vec3 n){if(iB.y<.5)return;vec3 a=p,b=n;pose(iB.x+iB.z*iB.y+.5,a,b,p,n);if(iB.w>.01){vec3 c,d;pose(iC.x+iC.z*iC.y+.5,a,b,c,d);p=mix(p,c,iB.w);n=mix(n,d,iB.w);}}`;var Gi=(...i)=>new N(...i),Dn=i=>({value:i}),kc=[{id:"morning",dir:[-.72,.25,.26],sun:["#ffc48a",3.9],hemi:["#b3c6e6","#6a6654",1.25],A:[.64,.7,.8],B:[1.3,.96,.66],D:2.1,Z:[.36,.52,.78],X:[.1,.22,.48],I:[1.05,.86,.66],U:[.95,.98,1.05],H:[1.3,.9,.55],C:[.46,.47,.58],K:[1.38,1.1,.86],N:.08,W:.05,G:[0,0,0],e:1.38},{id:"day",dir:[-.8,.46,.3],sun:["#ffe4bd",4.3],hemi:["#a6c6f2","#66683f",1.35],A:[.47,.64,.88],B:[1.02,.9,.72],D:.78,Z:[.235,.44,.8],X:[.055,.17,.47],I:[1,1,1],U:[1,1,1],H:[1,1,1],C:[.34,.42,.56],K:[1.34,1.26,1.13],N:0,W:0,G:[0,0,0],e:1.42},{id:"sunset",dir:[.048,.15,-.989],sun:["#ff9a4e",5.2],hemi:["#8d8fc4","#5c4638",1.05],A:[.36,.32,.47],B:[1.35,.58,.26],D:.44,Z:[.34,.34,.56],X:[.055,.09,.27],I:[1.1,.66,.42],U:[.62,.56,.76],H:[2.6,1.15,.36],C:[.26,.2,.3],K:[1.55,.74,.4],N:.4,W:.13,G:[.2,.06,.02],e:1.36},{id:"night",dir:[-.52,.58,.46],sun:["#9dbbff",.62],hemi:["#3b5690","#1b2230",.62],A:[.03,.05,.105],B:[.055,.085,.15],D:.95,Z:[.018,.036,.095],X:[.004,.01,.034],I:[.115,.15,.24],U:[.065,.09,.16],H:[.1,.13,.2],C:[.02,.03,.06],K:[.085,.11,.18],N:1,W:.25,G:[.11,.065,.045],e:1.72}],up=()=>{let i=new Date().getHours();return i<5||i>=20?3:i<9?0:i<17?1:2},fp=new Bi(new Uint8Array([0,0,0,255]),1,1);fp.needsUpdate=!0;var dp=()=>({zS:Dn(Gi()),zA:Dn(Gi()),zB:Dn(Gi()),zZ:Dn(Gi()),zX:Dn(Gi()),zI:Dn(Gi()),zU:Dn(Gi()),zH:Dn(Gi()),zC:Dn(Gi()),zK:Dn(Gi()),zG:Dn(Gi()),zN:Dn(0),zW:Dn(0),zD:Dn(1),zF:Dn(new Gt),zV:Dn(new Gt),zL:Dn(fp)}),Lu=(i,e)=>{i.zS.value.set(...e.dir).normalize();for(let t of"ABZXIUHCKG")i["z"+t].value.set(...e[t]);i.zN.value=e.N,i.zW.value=e.W,i.zD.value=e.D},Du=`
#ifndef ZL_
#define ZL_
uniform vec3 zS,zA,zB,zZ,zX,zI,zU,zH,zC,zK,zG;uniform float zN,zW,zD;uniform vec4 zF,zV;uniform sampler2D zL;
vec3 glim(vec3 w){vec3 c=vec3(0.);if(zF.w>.001){vec3 f=zF.xyz-w;c+=vec3(1.,.34,.07)*zF.w*(1400./(dot(f,f)+1400.));}if(zV.w>.001){vec3 f=zV.xyz-w;float d=dot(f,f);c+=vec3(.92,.96,1.)*zV.w*(260./(d+260.))*smoothstep(9000.,500.,d);}
 if(zN>.01&&abs(w.x)<74.&&w.z>-31.5&&w.z<59.)c+=texture2D(zL,vec2(w.x/150.+.5,(w.z+32.)/92.)).rgb*zN*1.15*exp(-max(w.y-3.4,0.)*.9);return c;}
#endif
`;var Gc=new Mt,Wn=Math.PI,{sin:ua,cos:fr,abs:pp,sign:Nu,max:Uu,min:IS}=Math,f1=new N(0,1,0),pr={n119:[0,.5,.5,1],inc:[0,0,1,.5],sobang:[.5,.5,1,1]},ls=i=>{let e=[],t=(u,f,m=.45,g=0,b=0,x=null,d=i)=>{u.index&&(u=u.toNonIndexed());let _=u.attributes.position.count,M=new Float32Array(_*3),v=new Float32Array(_*4),E=new Float32Array(_*2);Gc.set(f);for(let p=0;p<_;p++)if(M.set([Gc.r,Gc.g,Gc.b],p*3),v.set([m,g,d,b],p*4),x){let w=u.attributes.uv;E.set([x[0]+(x[2]-x[0])*w.getX(p),x[1]+(x[3]-x[1])*w.getY(p)],p*2)}else E.set([.999,.001],p*2);let S=new Bt;return S.setAttribute("position",u.attributes.position),S.setAttribute("normal",u.attributes.normal),S.setAttribute("uv",new Ut(E,2)),S.setAttribute("color",new Ut(M,3)),S.setAttribute("gm",new Ut(v,4)),e.push(S),S},n=(u,f,m,g,b,x,d,_,M,v,E=0,S=0)=>t(new es(g,b,x).rotateX(E).rotateY(S).translate(u,f,m),d,_,M,v),s=(u,f,m,g,b,x,d,_,M=8)=>{let v=new N(...u),E=new N(...f),S=E.clone().sub(v),p=new si(g,m,S.length(),M);return p.applyMatrix4(new wt().compose(v.add(E).multiplyScalar(.5),new xn().setFromUnitVectors(f1,S.normalize()),new N(1,1,1))),t(p,b,x,d,_)},r=(u,f,m,g,{b=.05,cx:x=0,m:d=0,e:_=0,k:M}={})=>{let v=new jr;u.forEach(([S,p],w)=>w?v.lineTo(-S,p):v.moveTo(-S,p));let E=new Ya(v,{depth:Uu(.001,f*2-b*2),bevelEnabled:b>0,bevelThickness:b,bevelSize:b*.8,bevelOffset:-b*.8,bevelSegments:2,curveSegments:4});return E.translate(0,0,-f+b),E.rotateY(Wn/2),E.translate(x,0,0),t(E,m,g,_,d,null,M)},a=u=>{u(1),u(-1)};return{G:e,P:t,box:n,rod:s,prism:r,both:a,decal:(u,f,m,g,b,x,d,_=Fu)=>t(new xi(b,x).rotateY(u*Wn/2).translate(u*f,m,g),_,.35,0,0,d,9),wheel:(u,f,m,g,b,x="#9fa3a6",d=Nu(u))=>{t(new si(g*.93,g*.93,b,26).rotateZ(Wn/2).translate(u,f,m),"#131315",.9,0,0),a(_=>t(new ri(g*.86,g*.13,6,26).rotateY(Wn/2).translate(u+_*(b/2-.03),f,m),"#151517",.9)),t(new si(g*.6,g*.55,.05,20).rotateZ(-d*Wn/2).translate(u+d*(b/2+.005),f,m),x,.32,0,.7),t(new si(g*.2,g*.24,.1,10).rotateZ(-d*Wn/2).translate(u+d*(b/2+.03),f,m),"#3a3d40",.4,0,.6);for(let _=0;_<8;_++){let M=_/8*2*Wn;t(new on(g*.07,5,4).translate(u+d*(b/2+.03),f+ua(M)*g*.42,m+fr(M)*g*.42),"#26282a",.6)}},gun:(u,f,m,g,b,x=0,d="#b3130f")=>{s([u,f,m],[u,f+.55*g,m],.17*g,.14*g,d,.35,0,.2,10),t(new ri(.2*g,.085*g,7,12,Wn).rotateY(Wn/2+x).translate(u,f+.6*g,m),d,.35,0,.2);let _=[ua(x)*fr(b),ua(b),fr(x)*fr(b)],M=[u,f+.78*g,m];return s([M[0]-_[0]*.3*g,M[1]-_[1]*.3*g,M[2]-_[2]*.3*g],[M[0]+_[0]*1.25*g,M[1]+_[1]*1.25*g,M[2]+_[2]*1.25*g],.12*g,.075*g,d,.3,0,.2,10),s([M[0]+_[0]*1.2*g,M[1]+_[1]*1.2*g,M[2]+_[2]*1.2*g],[M[0]+_[0]*1.5*g,M[1]+_[1]*1.5*g,M[2]+_[2]*1.5*g],.085*g,.13*g,"#26292c",.4,0,.5,10),[M[0]+_[0]*1.5*g,M[1]+_[1]*1.5*g,M[2]+_[2]*1.5*g]},loft:(u,f,m,g=30,b=0)=>{let x=[],d=[],_=[];u.forEach(([S,p,w,D,I])=>{for(let B=0;B<=g;B++){let q=B/g*2*Wn,k=ua(q),G=fr(q);x.push(Nu(G)*pp(G)**(2/I)*D,(p+w)/2+Nu(k)*pp(k)**(2/I)*(w-p)/2,S)}});for(let S=0;S<u.length-1;S++)for(let p=0;p<g;p++){let w=S*(g+1)+p,D=w+g+1;d.push(w,w+1,D,D,w+1,D+1)}let M=new Bt;M.setAttribute("position",new dt(x,3)),M.setIndex(d),M.computeVertexNormals();let v=M.attributes.normal,E=u.length*(g+1)/2|0;v.getX(E-E%(g+1))*x[(E-E%(g+1))*3]<0&&(M.setIndex(d.map((S,p)=>d[p-p%3+2-p%3])),M.computeVertexNormals());for(let S=0;S<u.length;S++){let p=S*(g+1),w=p+g,D=M.attributes.normal;for(let I of["X","Y","Z"]){let B=D["get"+I](p)+D["get"+I](w);D["set"+I](p,B/2),D["set"+I](w,B/2)}}return t(M,f,m,0,b)},end:()=>{let u=ur(e);return e.forEach(f=>f.dispose()),u}}},Fu="#c3130d",Hn="#e4e4e1",Nn="#1b1d20",dr="#0c1116",Ts="#1f5cff";function mp(){let{box:i,rod:e,prism:t,both:n,decal:s,wheel:r,gun:a,P:l,end:c}=ls(1),o=u=>3.8-u,h=(u,f)=>Array.from({length:9},(m,g)=>{let b=Wn-g/8*Wn;return[o(u-fr(b)*-f),.42+ua(b)*f]});t([[o(.1),.34],[o(0),1],[o(.13),1.47],[o(.45),2.45],[o(.6),2.7],[o(7.1),2.74],[o(7.56),2.42],[o(7.54),.62],[o(7),.3],...h(5.77,.66),...h(1.67,.66)],1.175,Fu,.26,{b:.07}),n(u=>{let m=(g,b,x,d,_,M=.12,v=.012)=>i(u*(1.178+v/2),(x+d)/2,o((g+b)/2),v,d-x,b-g,_,M,0,0);t([[o(.34),1.58],[o(.6),2.4],[o(1.28),2.42],[o(1.28),1.62]],.008,dr,.06,{b:0,cx:u*1.178}),m(1.42,2.06,1.98,2.42,dr,.06),m(1.31,1.39,1.98,2.42,Nn,.7),m(2.44,3.42,.24,2.44,Nn,.35),m(2.56,3.3,1.45,2.34,dr,.05,.03),m(2.6,3.26,.45,1.3,"#131619",.15,.03),e([u*1.22,.9,o(3.34)],[u*1.22,2.1,o(3.34)],.018,.018,"#c9a21c",.4);for(let[g,b,x]of[[3.5,4.98,.28],[5.05,6.44,1.16],[6.5,7.36,.72]])m(g,b,x,2.4,Fu,.3,.02),i(u*1.2,x+.05,o((g+b)/2),.03,.05,(b-g)*.86,"#aeb2b4",.3,0,.8);for(let g of[3.46,5.01,6.47,7.39])m(g-.03,g+.03,.3,2.44,Nn,.6,.026);for(let g of[1.67,5.77])l(new ri(.69,.075,6,20,Wn).rotateY(Wn/2).translate(u*1.17,.42,o(g)),Nn,.8);m(6.46,7.5,.3,.68,Nn,.8,.03),m(2.36,5.06,.18,.27,Nn,.8,.03),m(.14,.98,.34,.74,Nn,.8,.05),i(u*1.1,2.8,o(4.1),.1,.14,5.9,Nn,.5),i(u*1.155,2.8,o(4.1),.02,.045,5.7,Ts,.2,2.6),t([[o(.5),2.58],[o(.62),2.86],[o(1.35),2.88],[o(1.35),2.7]],.09,Ts,.15,{b:.02,cx:u*1.06,e:2.9}),t([[o(6.95),2.72],[o(6.95),2.9],[o(7.3),2.88],[o(7.62),2.5],[o(7.5),2.44]],.09,Ts,.15,{b:.02,cx:u*1.06,e:3.4}),i(u*1.33,2.28,o(.4),.26,.1,.12,Nn,.5),r(u*1,.47,o(1.67),.47,.32),r(u*.96,.47,o(5.77),.47,.4),s(u,1.206,2.06,o(5),3.5,.44,pr.inc),s(u,1.192,1.2,o(1.86),1.05,.5,pr.n119),i(u*.8,1.23,o(.03),.52,.07,.1,"#eef6ff",.2,1.7,0,.1),i(u*.86,.62,o(.03),.22,.12,.08,"#dfeaf5",.2,1.2),i(u*1,1.5,o(7.58),.1,.7,.03,"#ff2a18",.3,1.2)}),i(0,1.97,o(.285),2.14,1,.03,dr,.05,0,0,-.315),i(0,1.2,o(.02),1.5,.17,.06,Nn,.4),i(0,.6,o(.04),2.3,.5,.2,Nn,.75),i(0,2.62,o(.5),1.2,.16,.2,Nn,.5);for(let u=-2;u<3;u++)l(new on(.075,8,6).translate(u*.17,2.68,o(.4)),"#f3f8ff",.15,1.3);i(0,1.5,o(7.56),1.5,1.7,.03,"#b3120d",.35),i(0,.48,o(7.5),2.3,.22,.2,Nn,.8),i(-.35,2.9,o(4.9),.9,.3,2.6,"#b9bcbd",.35,0,.6),n(u=>e([.45+u*.2,2.98,o(2.6)],[.45+u*.2,2.98,o(7.1)],.035,.035,"#c6c9ca",.3,0,.8));for(let u=0;u<12;u++)e([.25,2.98,o(2.8+u*.36)],[.65,2.98,o(2.8+u*.36)],.02,.02,"#c6c9ca",.3,0,.8,5);return a(0,2.72,o(1.5),.62,.35),c()}function gp(){let{box:i,rod:e,prism:t,both:n,wheel:s,decal:r,P:a,end:l}=ls(4),c="#e0410f",o="#55585b";return t([[1.62,.62],[1.7,1.02],[1.25,1.42],[-1.45,1.42],[-1.68,1.1],[-1.55,.58]],.66,c,.3,{b:.08}),n(h=>{t([[1.55,.74],[1.6,1.04],[1.1,1.38],[-1.35,1.38],[-1.58,1.08],[-1.5,.74]],.15,c,.3,{b:.07,cx:h*.78});for(let u of[1.08,0,-1.08])s(h*.8,.44,u,.44,.3,"#b9bdbf");e([h*1,1.1,1.5],[h*1,1.16,-1.5],.035,.035,Hn,.35);for(let u=0;u<5;u++)a(new on(.05,6,5).translate(h*1.02,1.12,1.2-u*.6),"#9da1a3",.3,0,.8);i(h*.55,1.02,1.69,.3,.05,.04,"#f2f8ff",.2,1.8),r(h,.965,1,-.2,1,.36,pr.n119,c)}),e([-1,1.1,1.66],[1,1.1,1.66],.035,.035,Hn,.35),i(0,1.47,-.1,1.3,.1,2.4,o,.55),e([0,1.5,.35],[0,1.95,.35],.15,.12,"#8f9497",.3,0,.7,10),e([0,1.95,.25],[0,2.18,1.05],.1,.08,"#8f9497",.3,0,.7,10),e([0,2.16,1],[0,2.24,1.28],.1,.15,"#23262a",.4,0,.4,10),e([.32,1.5,-.2],[.32,2.25,-.2],.05,.05,Nn,.5),i(.32,2.3,-.15,.55,.16,.2,Nn,.3),n(h=>i(.32+h*.2,2.3,-.04,.12,.1,.03,"#e9f4ff",.2,1.6)),a(new si(.12,.12,.16,12).translate(0,1.6,-1),Ts,.2,2.9),l()}var xp=[0,3.52,0],_p=[-.42,2.95,-10.35];function vp(){let{box:i,rod:e,loft:t,both:n,wheel:s,decal:r,P:a,prism:l,end:c}=ls(2),o=h=>5-h;return t([[o(-.02),.68,.74,.03,2],[o(.1),.48,.95,.3,2.1],[o(.35),.3,1.1,.56,2.3],[o(.8),.14,1.24,.82,2.6],[o(1.35),.05,1.5,1,2.8],[o(1.9),.01,1.78,1.12,3],[o(2.5),0,1.92,1.17,3.6],[o(4),0,1.94,1.18,4.4],[o(6),0,1.94,1.18,4.4],[o(7.4),.03,1.92,1.14,3.8],[o(8.4),.15,1.84,.96,3],[o(9.6),.32,1.66,.68,2.5],[o(11.2),.48,1.42,.47,2.3],[o(13),.62,1.24,.32,2.2],[o(14.2),.74,1.16,.22,2],[o(14.7),.85,1.06,.08,2]],"#c2150e",.28,34),t([[o(2.35),1.72,1.86,.3,2],[o(2.9),1.68,2.3,.62,2.6],[o(3.7),1.6,2.74,.8,2.8],[o(4.7),1.6,2.98,.84,3],[o(5.7),1.6,2.94,.84,3],[o(7),1.55,2.66,.74,2.6],[o(8.4),1.5,2.2,.52,2.3],[o(9.6),1.45,1.74,.26,2]],"#c2150e",.3,24),n(h=>{t([[o(3.55),1.92,2.5,.3,2],[o(3.8),1.84,2.62,.4,2.2],[o(5.6),1.84,2.62,.42,2.3],[o(6.9),1.9,2.56,.34,2],[o(7.3),1.98,2.48,.26,2]],"#dcdcd8",.35,16).translate(h*1.02,0,0),a(new si(.25,.22,.04,16).rotateX(Wn/2).translate(h*1.02,2.21,o(3.54)),"#0b0c0d",.6),e([h*1.03,2.22,o(7.1)],[h*1.16,2.28,o(7.75)],.25,.22,"#3a3432",.5,0,.6,12),e([h*.95,.25,o(3.5)],[h*1.42,-.95,o(3.75)],.09,.07,"#d8d8d4",.4),e([h*.95,.35,o(5.1)],[h*1.4,-.9,o(3.8)],.06,.05,"#d8d8d4",.4),s(h*1.5,-1.02,o(3.75),.36,.22),r(h,1.196,.5,o(6),2.5,.62,pr.sobang,"#c2150e"),e([h*.35,2,o(12.2)],[h*.35,2,o(12.2)],.01,.01,Nn,.5)}),i(0,-.27,o(5.1),1.9,.5,4.1,"#dededa",.4),i(0,-.56,o(5.1),1.5,.1,3.3,"#a9abab",.45),n(h=>i(h*.97,-.3,o(5.1),.03,.07,3.9,"#c2150e",.4)),e([.7,-.45,o(3.2)],[.7,-.42,o(.9)],.1,.07,"#8b9094",.3,0,.7,10),e([-.6,-.5,o(6.9)],[-.6,-1.5,o(7.1)],.07,.07,"#26292c",.7),l([[o(13.4),1],[o(14.4),1.15],[o(15.75),3.05],[o(15.1),3.12]],.13,"#c2150e",.3,{b:.05}),i(0,.98,o(14.5),4.38,.09,1.05,"#c2150e",.3),e([0,.7,o(12.1)],[0,-.3,o(12.4)],.06,.05,"#d8d8d4",.4),s(.06,-.42,o(12.45),.24,.16,"#9fa3a6",1),e([0,2.9,0],[0,3.5,0],.22,.17,"#2b2e31",.4,0,.5,12),a(new si(.52,.6,.2,16).translate(0,3.5,0),"#25282b",.45,0,.5),e([0,2.95,o(15.4)],[-.44,2.95,o(15.35)],.13,.11,"#2b2e31",.4),a(new on(.17,10,8).translate(0,.02,o(.75)),"#121416",.2),a(new on(.09,8,6).translate(0,3.16,o(15.45)),"#ff2a18",.2,2.9),a(new on(.1,8,6).translate(.3,-.15,o(1.4)),"#f6fbff",.2,1.9),c()}function yp(){let{G:i,P:e,box:t,rod:n,prism:s,both:r,decal:a,gun:l,end:c}=ls(3),o=_=>_-21.3,h=(_,M)=>{for(let v=1;v<_.length;v++)if(M<=_[v][0]){let[E,S]=_[v-1],[p,w]=_[v];return S+(w-S)*(M-E)/(p-E)}return _.at(-1)[1]},u=[[0,5.2],[3,5.46],[26,5.48],[30,5.25],[33.6,4.75],[36.5,4],[39,2.95],[41,1.72],[42.2,.7],[42.67,.05]],f=[[0,1.85],[20,2.45],[33.6,3.3],[42.67,3.95]],m=[],g=[],b=40,x=7;for(let _=0;_<=b;_++){let M=_/b,v=M<.6?M/.6*28:28+(M-.6)/.4*14.67;for(let E=0;E<=x;E++){let S=E/x,p=h(u,v),w=Uu(0,(v-24)/18.67),D=-1.1+(h(f,v)+1.1)*S,I=Uu(0,(D+1.1)/(h(f,v)+1.1));m.push(p*(1-w*.62*(1-I)**1.1)*(.9+.1*I),D,o(v-w**2*3.9*(1-I)+(v<2.4?(1-I)*-.2:0)))}}for(let _=0;_<b;_++)for(let M=0;M<x;M++){let v=_*(x+1)+M,E=v+x+1;g.push(v,v+1,E,E,v+1,E+1)}r(_=>{let M=new Bt;if(M.setAttribute("position",new dt(m.map((v,E)=>E%3?v:v*_),3)),M.setIndex(_>0?g.map((v,E)=>g[E-E%3+2-E%3]):g),M.computeVertexNormals(),M.attributes.normal.getX(3*(x+1)+3)*_<0){let v=[...M.index.array];M.setIndex(v.map((E,S)=>v[S-S%3+2-S%3])),M.computeVertexNormals()}e(M,"#b5100c",.25)});{let _=[],M=[];for(let E=0;E<=30;E++){let S=E/30*42.5,p=h(u,S)-.1,w=h(f,S)-.12;if(_.push(-p,w,o(S),p,w,o(S)),E<30){let D=E*2;M.push(D,D+2,D+1,D+1,D+2,D+3)}}let v=new Bt;v.setAttribute("position",new dt(_,3)),v.setIndex(M),v.computeVertexNormals(),e(v,"#8f8d88",.85)}t(0,.9,o(.1),10.2,1.9,.2,"#b5100c",.3),t(0,.35,o(-.5),10,.25,1.3,"#4c4e50",.8),r(_=>{for(let[M,v]of[[2.6,7.6],[8.6,12.6],[14,22.4],[25.2,34.4]]){let E=h(f,M),S=h(f,v),p=h(u,(M+v)/2),w=Math.atan2(h(u,v)-h(u,M),v-M),D=s([[M-(M+v)/2,E-.1],[M+.8-(M+v)/2,E+.95],[v-.8-(M+v)/2,S+.95],[v-(M+v)/2,S-.1]],.09,Hn,.4,{b:.03});D.rotateY(_*w),D.translate(_*(p-.16),0,o((M+v)/2))}for(let M=35;M<42;M+=1){let v=h(u,M),E=h(u,M+1),S=h(f,M),p=s([[-.55,S-.1],[-.55,S+.95],[.55,S+1],[.55,S-.1]],.08,Hn,.4,{b:.02});p.rotateY(Math.atan2((E-v)*_,1)),p.translate(_*((v+E)/2-.12),0,o(M+.5));let w=s([[-.55,S-.55],[-.55,S+.05],[.55,S+.1],[.55,S-.5]],.14,"#161719",.9,{b:.02});w.rotateY(Math.atan2((E-v)*_,1)),w.translate(_*((v+E)/2),0,o(M+.5))}}),s([[o(13.2),2.2],[o(13.2),5.25],[o(31),5.45],[o(33.9),4.2],[o(33.9),3]],3.45,Hn,.38,{b:.12}),t(0,5.32,o(22.3),7.1,.1,18.2,"#a8a59d",.8),r(_=>{s([[o(18.2),5.3],[o(16.9),7.75],[o(22.2),7.85],[o(23.2),5.3],[o(23.2),2.6],[o(18.2),2.5]],.55,"#b5100c",.3,{b:.08,cx:_*3}),a(_,3.565,5.9,o(20.5),3.4,1.7,pr.n119,"#b5100c"),a(_,3.47,3.95,o(27.2),5.4,.95,pr.inc,Hn);for(let M=0;M<3;M++)n([_*3,7.7,o(20.4-M*.62)],[_*3,10.1-M*.2,o(19.1-M*.62)],.2,.17,"#8c8f92",.25,0,.9,10);for(let M=0;M<9;M++){let v=14.2+M*.45;n([_*3.4,5.35,o(v)],[_*3.4,6.3,o(v)],.025,.025,"#c9150f",.5,0,0,4)}n([_*3.4,6.3,o(13.4)],[_*3.4,6.3,o(18.1)],.03,.03,"#c9150f",.5,0,0,4);for(let M=24;M<32;M+=.9)n([_*3.35,5.4,o(M)],[_*3.35,6.4,o(M)],.025,.025,"#c9150f",.5,0,0,4);n([_*3.35,6.4,o(23.3)],[_*3.35,6.45,o(32)],.03,.03,"#c9150f",.5,0,0,4)}),s([[o(21.5),5.3],[o(21.5),7.9],[o(27.6),7.95],[o(29),6.6],[o(29),5.3]],2.5,Hn,.38,{b:.12}),t(0,7.98,o(23.6),6.4,.1,9.6,"#a8a59d",.8),t(0,7.28,o(28.42),4.2,1.35,.06,dr,.06,0,0,-.8),t(0,4.86,o(32.65),6.1,1.9,.06,dr,.06,0,0,-1.14),s([[o(21.4),8],[o(21.1),10.3],[o(27.4),10.3],[o(26.6),8]],2.35,Hn,.38,{b:.15}),s([[o(21.25),8.95],[o(21.1),10.05],[o(27.42),10.05],[o(27.02),8.95]],2.4,dr,.05,{b:.15});for(let _=0;_<6;_++)r(M=>t(M*2.42,9.5,o(21.8+_*1),.05,1.15,.1,Hn,.4));for(let _=-2;_<3;_++)t(_*.9,9.5,o(27.28),.1,1.15,.06,Hn,.4,0,0,.35);s([[o(20.9),10.3],[o(21.1),10.75],[o(26.4),11.35],[o(27.9),11.2],[o(27.6),10.3]],2.6,Hn,.38,{b:.1}),s([[o(25.2),10.95],[o(26.5),11.45],[o(28.05),11.25],[o(27.75),10.5]],2.66,"#b5100c",.3,{b:.06}),n([0,10.9,o(22.6)],[0,15.2,o(21.7)],.14,.07,Hn,.4),n([-.9,13,o(22.1)],[.9,13,o(22.1)],.05,.05,Hn,.4),t(0,12.1,o(22.7),2.2,.16,.26,Hn,.4),e(new on(.45,12,9).translate(1.1,11.6,o(23.4)),Hn,.4),r(_=>{n([_*1.8,11,o(24.5)],[_*1.9,14,o(24.2)],.03,.02,Hn,.5,0,0,4),t(_*1.9,11.5,o(26),.4,.28,.28,Ts,.15,3.2),t(_*1.4,11.55,o(27.4),.3,.25,.2,"#f4faff",.2,1.7)}),n([0,2,o(5)],[0,4.6,o(5)],.5,.42,"#d9d9d5",.4,0,0,12),r(_=>{n([_*.35,4.7,o(4.6)],[_*.3,7,o(14.6)],.08,.07,"#dededa",.4),n([_*.35,5.3,o(4.8)],[_*.3,7.5,o(14.6)],.05,.05,"#dededa",.4);for(let M=0;M<9;M++){let v=M/9;n([_*.33,4.7+2.3*v,o(4.6+10*v)],[_*.33,5.3+2.2*(v+.05),o(4.8+9.8*(v+.05))],.03,.03,"#dededa",.5,0,0,4)}}),t(0,7.2,o(14.9),1.2,1,.9,"#dededa",.4);{let _=new on(1,14,8).scale(1.05,.62,2.6).translate(2.9,2.75,o(5.2));e(_,"#e0340f",.4)}let d=[l(0,3.5,o(35.8),2,.62),l(1.9,5.5,o(31.6),1.15,.7),l(-1.9,5.5,o(31.6),1.15,.7),l(3,7.85,o(17.3),1.15,.8),l(-3,7.85,o(17.3),1.15,.8),l(3.3,5,o(12.6),1.1,.8),l(-3.3,5,o(12.6),1.1,.8),l(4.4,2.8,o(2.4),.8,.5),l(-4.4,2.8,o(2.4),.8,.5)];return{g:c(),M:d}}var Ou=[[1,.62],[.62,1],[-.62,1],[-1,.62],[-1,-.62],[-.62,-1],[.62,-1],[1,-.62]].map(([i,e])=>[i*2.1,.32,e*2.1]);function Mp(){let{box:i,rod:e,P:t,both:n,end:s}=ls(5);t(new on(1,16,10).scale(.62,.3,.82),"#c9150f",.3),i(0,.18,0,.7,.16,.8,Nn,.5);for(let[r,a,l]of Ou)e([r*.2,.05,l*.2],[r,a-.1,l],.06,.045,"#24272a",.4,0,.3),e([r,a-.2,l],[r,a+.05,l],.11,.09,"#303438",.4,0,.5,10);return n(r=>{e([r*.45,-.1,.5],[r*.75,-.95,.6],.035,.035,"#24272a",.5),e([r*.45,-.1,-.5],[r*.75,-.95,-.6],.035,.035,"#24272a",.5),e([r*.75,-.95,-.9],[r*.75,-.95,.9],.04,.04,"#24272a",.5)}),e([0,-.3,.1],[0,-.3,2.3],.09,.06,"#8f9497",.3,0,.7,10),t(new on(.1,8,6).translate(0,.32,0),Ts,.2,3.1),s()}function Sp(){let{box:i,rod:e,P:t,both:n,decal:s,end:r}=ls(6);return i(0,1.24,-.16,.3,.42,.15,"#c9150f",.35,0,0,.18),i(0,1.24,-.245,.31,.05,.012,"#e8f25a",.4,.5,0,.18),i(0,1.12,-.262,.31,.05,.012,"#e8f25a",.4,.5,0,.18),n(a=>e([a*.085,1.03,-.28],[a*.085,1.42,-.21],.055,.055,"#e0b21c",.3,0,.3,10)),t(new on(.035,8,6).translate(0,1.5,-.15),Ts,.2,2.9),e([-.13,1.03,.02],[-.02,1.145,.52],.032,.03,"#b3130f",.35,0,.2,10),e([-.02,1.145,.52],[.025,1.19,.74],.036,.03,"#23262a",.35,0,.5,10),e([.022,1.187,.72],[.035,1.2,.78],.036,.046,"#c9a21c",.3,0,.5,10),r()}var bp=[.035,1.2,.78];function wp(){let{box:i,rod:e,P:t,both:n,decal:s,end:r}=ls(7);return n(a=>i(a*.135,.6,-.02,.05,.13,.52,"#c9150f",.35)),n(a=>i(a*.162,.6,-.02,.006,.035,.5,"#e8f25a",.4,.5)),e([0,.72,-.05],[0,.84,-.05],.05,.045,"#8f9497",.3,0,.7,10),e([0,.85,-.14],[0,.97,.26],.042,.034,"#b3130f",.35,0,.2,10),e([0,.965,.24],[0,.995,.34],.034,.048,"#23262a",.4,0,.5,10),t(new on(.03,8,6).translate(0,.76,-.36),Ts,.2,3),r()}var Ap=[0,.995,.34];function Tp(){let{box:i,rod:e,P:t,both:n,decal:s,end:r}=ls(8);return i(0,1.9,-.12,.92,.66,1.46,"#c9150f",.32),i(0,1.72,-.12,.94,.07,1.48,"#e8e8e4",.4),n(a=>{s(a,.475,2,-.12,1,.36,pr.n119)}),t(new ri(.26,.09,8,22).rotateY(Wn/2).translate(0,2.42,-.45),"#e6d9b8",.8),e([-.16,2.42,-.45],[.16,2.42,-.45],.06,.06,"#8f9497",.3,0,.7,10),n(a=>i(a*.17,2.34,-.45,.03,.42,.42,"#3a3d40",.5)),t(new on(.06,8,6).translate(.3,2.28,.5),Ts,.2,2.9),r()}function Ep(){let{box:i,end:e}=ls(0),t=5,n=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<16;s++){let r=n()*6.3,a=n()*1.5;i(fr(r)*a,.12+n()*.35,ua(r)*a,.5+n()*1.5,.05+n()*.1,.25+n()*.6,s%3?"#17130f":"#3c3936",.9,0,0,n()*1.2-.6,n()*6)}return e()}function Cp(){let{box:i,both:e,end:t}=ls(0);return i(0,2,1.5,6.4,4,.1,"#d9cba8",.6,.35),i(0,1.45,1.57,3.4,2.9,.06,"#fff1cf",.5,.9),e(n=>i(n*3.35,2.1,1.4,.5,4.2,5.2,"#8f9497",.45,0,.2)),i(0,4.45,1.2,8.2,.5,6.4,"#a9adaf",.4,0,.2),i(0,4.45,4.43,8.2,.34,.08,"#1f9d57",.3,1.6),e(n=>i(n*3.7,2.1,4,.26,4.2,.26,"#8f9497",.4,0,.4)),e(n=>i(n*3.08,2,2.92,.07,4,.07,"#1f9d57",.3,1.6)),i(0,4.1,3,5.2,.06,.3,"#fff4d6",.3,1.9),t()}var Ci=35,Ht={x:-102.5,z:-402,h:212,r:20},Un=108,ln={x:Ht.x+.217*44,z:Ht.z+.976*44,y:0},{min:d1,max:Ws,sin:jt,cos:p1,PI:mr,atan2:da,hypot:m1,asin:NS}=Math,Xs=(i,e,t)=>d1(t,Ws(e,i)),Yt=(i,e,t)=>{let n=Xs((t-i)/(e-i),0,1);return n*n*(3-2*n)},Rp=(i,e,t)=>i+(e-i)*t,Ip=(i,e,t)=>i+da(jt(e-i),p1(e-i))*t,Bu=i=>({fire:Yt(5,6.4,i)*.45+Yt(6.5,10,i)*.55-Yt(16.5,24.7,i),grow:Yt(5,10.5,i),char:Yt(5.6,13,i)*(1-Yt(27.4,29.9,i)),look:.62*(Yt(5.4,7.6,i)-Yt(8.8,10,i))+Yt(13.6,15.5,i)-Yt(25.9,29.4,i),yield:Yt(6.6,8.4,i)*(1-Yt(16.5,18,i)),alarm:Yt(5.8,7.4,i)*(1-Yt(26,28.4,i)),turn:Yt(5.4,7.6,i)*(1-Yt(26,29.4,i))}),Es=i=>i.toFixed(1),Pp=`if(Fi.z>.002&&abs(vW.x-(${Es(Ht.x)}))<31.&&abs(vW.z-(${Es(Ht.z)}))<31.){float fx=dot(vW.xz-vec2(${Es(Ht.x)},${Es(Ht.z)}),vec2(.976,-.217))/20.,fy=vW.y-${Es(Un)};float e=1.-length(vec2(fx*.85,(fy-4.)/(fy>0.?12.+34.*Fi.y:8.+15.*Fi.y)))+(nn(vW.xy*.11)-.5)*.9,so=smoothstep(-.45,.35,e+smoothstep(0.,50.,fy)*.3*smoothstep(1.1,.2,abs(fx)))*Fi.z;
 float bn=smoothstep(.0,.35,e-.25*hh(floor(vec2(vF.x/6.2,vF.y/3.6))))*Fi.x,fl=nn(vec2(vF.x*.35,vF.y*.3-T*3.1))*.7+nn(vec2(vF.x*.9+T,vF.y*.9-T*5.))*.45;diffuseColor.rgb*=mix(1.,.09,so*.94);gz*=1.-so;gE=mix(vec3(1.9,.34,.03),vec3(4.2,2.0,.55),smoothstep(.45,.95,fl))*bn*fl*fl*mix(1.,.25,clamp(wl,0.,1.))*2.;}`,It=(i,e,t)=>new N(Ht.x+.217*i+.976*e,t,Ht.z+.976*i-.217*e),cs=[[36,-11,1,21.2],[32,-3,1.15,20.9],[41,1,.7,20.4],[34,-22,1,21.8],[37,20,1,20.7]],fa=i=>ln.y+i,g1=[[7.6,10,i=>It(84-12*i,46-26*i,Un-6+14*i),()=>It(6,0,Un+12),50,0,1],[10,13,i=>new N(-24-3*i,3.4+.8*i,-26.9),i=>new N(2-12*i,1.2,-20.2),54,0,1],[13,17.2,(i,e)=>new N(e.x+17-5*i,5.5+2*i,e.z+30-4*i),(i,e)=>new N(e.x-12,20+8*i,e.z-40),56,0,1],[17.2,19.4,i=>It(88-9*i,-7+9*i,fa(5.5-2.6*i)),i=>It(20,1,fa(9-2*i)),56,1,0],[19.4,21.2,i=>It(64.5-i,4.2-1.6*i,fa(1.9)),(i,e,t)=>It(38,t?-12:-3,fa(1.5)),50,1,0],[21.2,23,i=>It(2.2,46.5+i,fa(1.7)),(i,e,t)=>It(t?-1:-1.5,30,fa(t?2.3:2)),46,1,0],[23,25,i=>It(74-4*i,-34+14*i,Un+22-6*i),()=>It(4,3,Un+2),56,1,1],[25,27.2,i=>It(104+12*i,34-18*i,54+12*i),()=>It(16,0,48),64,1,1]],Lp=i=>g1.find(e=>i>=e[0]&&i<e[1])||null,x1=`float s_,y_=vQ.y,ax=abs(vQ.x),k_=vG.z;vec3 wh=vec3(.76,.76,.74);bool red_=diffuseColor.r>.35&&diffuseColor.g<.08;
if(k_>8.5){float m=texture2D(Tx,vU).r;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.g>.4?vec3(.50,.006,.004):vec3(.90),m);}
else if(k_<1.5){s_=3.8-vQ.z;if(ax>1.165&&red_){float rb=abs(fract(y_*11.)-.5)*2.,fw=fwidth(y_*11.);if(s_>3.5&&s_<7.36&&y_<2.4)diffuseColor.rgb*=mix(.72+.38*rb,.91,smoothstep(.4,1.2,fw));float u=s_-(y_-.36)*.72;if((u>3.5&&u<3.95&&y_<1.13)||(u>4.2&&u<4.75&&y_<1.41)||(s_>4.9&&s_<7.38&&y_>1.25&&y_<1.41)||(s_>6.5&&s_<7.38&&y_>.76&&y_<.90))diffuseColor.rgb=wh;}}
else if(k_<2.5){s_=5.-vQ.z;if(red_&&y_<2.0&&s_<15.){float lo=.20+max(0.,s_-7.4)*.105;if(y_<lo)diffuseColor.rgb=wh;else if(y_<lo+.07)diffuseColor.rgb=vec3(.80,.42,.02);
 float g=step(.98+.05*s_,y_)*step(y_,1.80)*step(.80,s_)*step(s_,2.28)*step(.045,ax)*(1.-step(abs(ax-.94),.045));if(ax>.9){vec2 a=abs(vec2(s_-2.02,y_-1.30))-vec2(.40,.34),b=abs(vec2(s_-3.42,y_-1.28))-vec2(.40,.31),c=abs(vec2(s_-4.45,y_-1.28))-vec2(.40,.31),d=abs(vec2(s_-6.0,y_-1.28))-vec2(.52,.31);if(max(a.x,a.y)<0.||max(b.x,b.y)<0.||max(c.x,c.y)<0.||max(d.x,d.y)<0.)g=1.;}g=max(g,step(y_,.60)*step(.30,y_)*step(.42,s_)*step(s_,1.0)*step(.34,ax));if(g>.5){diffuseColor.rgb=vec3(.012,.020,.028);rg=.05;mt=.25;}}}
else if(k_<3.5){if(red_&&y_<.22&&ax>.02)diffuseColor.rgb=vec3(.015,.05,.045);if(!red_&&ax>3.44&&diffuseColor.r>.5&&y_>4.55&&y_<4.95)diffuseColor.rgb=y_<4.70?vec3(.80,.38,.02):y_<4.77?wh:vec3(.55,.012,.008);}`;function Dp({LG:i,put:e,keep:t,lit:n,T:s,NOISE:r,AIR:a,SG:l,env:c,WY:o,H:h,road:u,weak:f}){let m={value:0},g={value:0},b={value:new Gt(0,0,0,0)},x=11,d=()=>(x=x*16807%2147483647)/2147483647,_=(W,le)=>W+(le-W)*d(),M=W=>{let le=new ts;return le.setAttribute("position",new dt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),le.setIndex([0,1,2,0,2,3]),le.instanceCount=W,le},v=(W,le,te,Se,we)=>{let Be=new $n(te instanceof Float32Array?te:new Float32Array(te),Se);return we&&Be.setUsage(rs),W.setAttribute(le,Be),Be},E=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb*=K;}`,S="float fb(vec2 p){float s=nn(p)*.54;p=mat2(.8,.6,-.6,.8)*p*2.03;s+=nn(p)*.28;p=mat2(.8,.6,-.6,.8)*p*2.03;return s+nn(p)*.18;}float ss(float a,float b,float v){return smoothstep(a,b,v);}float fire(float c){return ss(5.,6.4,c)*.45+ss(6.5,10.,c)*.55-ss(16.5,24.7,c);}",p=(W,le,te,Se,we={})=>{let Be=new qt(W,t(new vn({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:Tn,uniforms:{T:s,C:m,...i},vertexShader:`uniform float T,C;${r}${S}`+le,fragmentShader:`uniform float T,C;float K=1.;${r}${a}${S}`+te+E,...we})));return Be.frustumCulled=!1,Be.renderOrder=Se,Be.visible=!1,e(Be,1)},w=(()=>{let W=f?24:36,le=M(W),te=[],Se=[];for(let we=0;we<W;we++){let Be=we/W,Lt=_(-1,1)*(8+10*Be),vt=It(Math.sqrt(Ws(0,441-Lt*Lt))+1.2,Lt,Un+_(-12,30)*(.25+.75*Be));te.push(vt.x,vt.y,vt.z),Se.push(_(8,14),_(13,27)*(1-.2*Be),Be,d()*50)}return cs.forEach(([we,Be,Lt,vt])=>{for(let St=0;St<4;St++){let kt=It(we+_(-1,1),Be+_(-1.6,1.6),ln.y+.1);te.push(kt.x,kt.y,kt.z),Se.push(_(1.9,2.8)*Lt,_(3.2,5)*Lt,-vt,d()*50)}}),le.instanceCount=W+cs.length*4,v(le,"iP",te,3),v(le,"iQ",Se,4),p(le,"attribute vec3 iP;attribute vec4 iQ;varying vec2 u;varying vec2 s;void main(){float k=iQ.z<0.?ss(8.,11.,C)*(1.-ss(-iQ.z-3.2,-iQ.z,C)):ss(iQ.z*.8,iQ.z*.8+.25,ss(5.,10.5,C))*clamp(fire(C)*1.35-iQ.z*.3,0.,1.);u=position.xy;s=vec2(iQ.w,k);vec4 v=viewMatrix*vec4(iP,1.);v.xy+=vec2(position.x*iQ.x*(.5+.5*k)+position.y*position.y*min(3.,iQ.y*.16),(position.y-.12)*iQ.y*k);if(iQ.z>=0.)v.xyz*=1.-16./length(v.xyz);gl_Position=k<.01?vec4(2.,2.,2.,1.):projectionMatrix*v;}",`varying vec2 u;varying vec2 s;
void main(){float y=u.y,A=T*1.25+s.x;if(abs(u.x)*2.-.25-.65*y>(1.4-.55*y)*max(pow(max(1.-y,0.),.65),.01))discard;vec2 q=vec2(u.x*1.9+s.x,y*1.5-A*1.3),w=vec2(nn(q),nn(q+5.2))-.5;float x=u.x*2.+w.x*(.5+1.3*y),n=fb(vec2(x*1.7+s.x,y*2.1-A*1.9)+w),r=1.-abs(2.*n-1.),W=pow(max(1.-y,0.),.65)*ss(-.02,.14,y),d=1.-abs(x)/max(W,.01)-y*.55+(n-.5)*1.5+(r-.6)*.5;float a=ss(.05,.6,d)*ss(1.,.72,y)*ss(0.,.1,y);if(a<.01)discard;float h=clamp(d*.72+r*.34-y*.45,0.,1.3);vec3 c=mix(vec3(1.3,.10,.008),vec3(2.6,.72,.05),ss(.1,.55,h));c=mix(c,vec3(3.8,2.1,.55),ss(.66,1.2,h));c=mix(c,vec3(.05,.03,.02),ss(.62,.95,y)*.55);K=a*s.y;gl_FragColor=vec4(c,K*.9);`,22)})(),D=`varying vec2 u;varying vec4 s;varying vec3 w;
void main(){float l=length(u)*2.;if(l>1.||ss(.16,.72,1.15*(1.-l*l)+.28*(1.-l))*s.z*1.12<.02)discard;vec2 q=u*2.3+s.x*3.1+vec2(0.,-T*.10),e=vec2(nn(q*1.3+T*.06),nn(q*1.3+9.))-.5;float n=fb(q+e*1.5),d=ss(.16,.72,n*1.15*(1.-l*l)+.28*(1.-l));float a=min(.97,d*s.z*1.12);if(a<.02)discard;vec2 L=mat2(cos(s.x),-sin(s.x),sin(s.x),cos(s.x))*vec2(-.10,.085);float li=clamp(.5+(n*.86-(nn(q+e*1.5+L*2.3)*.54+nn(mat2(.8,.6,-.6,.8)*(q+e*1.5+L*2.3)*2.03)*.28+.05))*2.9+dot(u,L)*4.,0.,1.);
 vec3 lg=mix(zU,zI,li),dk=mix(vec3(.030,.028,.028),vec3(.20,.175,.155),li)*lg,wt=mix(vec3(.50,.56,.64),vec3(1.35,1.27,1.15),li)*lg+glim(w)*.55;dk+=glim(w)*.10+vec3(.62,.16,.02)*(1.+1.6*zN)*exp(-s.y*8.)*clamp(fire(C),0.,1.)*(1.-li*.5);vec3 c=mix(dk,wt,s.w);c=haze(c,w-cameraPosition);K=a;gl_FragColor=vec4(c,a);`,I=f?21:30,B=(()=>{let W=M(I),le=[],te=[];for(let Se=0;Se<I;Se++){let we=Se%3===2;le.push(_(-13,13),_(-8,30),Se*.618%1,d()*40),te.push(we?1:0,we?_(4.2,5.4):9.5,we?_(9,14):_(11,16),we?_(26,42):_(66,108))}return v(W,"iP",le,4),v(W,"iQ",te,4),p(W,`attribute vec4 iP,iQ;varying vec2 u;varying vec4 s;varying vec3 w;void main(){float ta=mod(C+35.-iP.z*iQ.y,iQ.y),a=ta/iQ.y,tb=C-ta;float em=iQ.x<.5?max(clamp(fire(tb)*1.3,0.,1.),ss(15.8,16.6,tb)*ss(25.6,23.6,tb)*.55):ss(15.4,16.4,tb)*ss(26.4,24.4,tb);em*=ss(29.9,27.6,C)*step(0.,tb);float gr=ss(5.,10.5,tb);vec3 o=vec3(${Es(Ht.x)},${Es(Un)},${Es(Ht.z)})+vec3(.976,0.,-.217)*iP.x+vec3(.217,0.,.976)*(iQ.x<.5?19.:26.)+vec3(0.,iP.y*(.3+.7*gr),0.);float up=iQ.x<.5?15.5:8.;o+=vec3(.55,0.,-.10)*ta*ta*(iQ.x<.5?.62:.5)+vec3(0.,up*ta*(1.-.22*a),0.)+vec3(sin(iP.w+ta*.8),0.,0.)*3.*a;
 u=position.xy-vec2(0.,.5);s=vec4(iP.w,a,em*ss(0.,.10,a)*pow(max(1.-a,0.),.8),iQ.x<.5?ss(15.6,21.,tb):1.);float z=mix(iQ.z,iQ.w,pow(a,.75))*(iQ.x<.5?.72+.28*gr:1.),r=iP.w+ta*.10*(iP.x>0.?1.:-1.);w=o;vec4 v=viewMatrix*vec4(o,1.);v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*u*z;v.xyz*=1.-(iQ.x<.5?10.:16.)/length(v.xyz);gl_Position=s.z<.017?vec4(2.,2.,2.,1.):projectionMatrix*v;s.x=r;}`,D,24)})(),q=(()=>{let W=f?5:9,le=cs.length*W,te=M(le),Se=[],we=[];return cs.forEach(([Be,Lt,vt,St])=>{for(let kt=0;kt<W;kt++){let lt=It(Be+_(-.8,.8),Lt+_(-1,1),ln.y+.8);Se.push(lt.x,lt.y,lt.z,d()*40),we.push(kt/W,_(2.8,3.8),St,vt)}}),v(te,"iP",Se,4),v(te,"iQ",we,4),p(te,"attribute vec4 iP,iQ;varying vec2 u;varying vec4 s;varying vec3 w;void main(){float ta=mod(C+35.-iQ.x*iQ.y,iQ.y),a=ta/iQ.y,tb=C-ta,em=ss(8.,10.,tb)*(1.-ss(iQ.z+.6,iQ.z+2.4,tb));vec3 o=iP.xyz+vec3(.5*ta*ta*.35+sin(iP.w+ta)*.3,2.6*ta*(1.-.2*a),0.);u=position.xy-vec2(0.,.5);s=vec4(iP.w,a,em*ss(0.,.12,a)*pow(max(1.-a,0.),.9)*.75,ss(iQ.z-3.2,iQ.z-1.,tb));float r=iP.w+ta*.2,z=mix(1.6,6.5,a)*iQ.w;w=o;vec4 v=viewMatrix*vec4(o,1.);v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*u*z;gl_Position=s.z<.017||length(v.xyz)>190.?vec4(2.,2.,2.,1.):projectionMatrix*v;s.x=r;}",D,24)})(),k=38,G=new Float32Array(k*4),X=new Float32Array(k*4),ne=new Float32Array(k*4),$=(()=>{let W=new ts,le=[],te=[],Se=26;for(let we=0;we<=Se;we++)if(le.push(-.5,we/Se,0,.5,we/Se,0),we<Se){let Be=we*2;te.push(Be,Be+1,Be+2,Be+2,Be+1,Be+3)}return W.setAttribute("position",new dt(le,3)),W.setIndex(te),W.instanceCount=k,W.A=v(W,"iA",G,4,1),W.B=v(W,"iB",X,4,1),W.K=v(W,"iK",ne,4,1),p(W,"attribute vec4 iA,iB,iK;varying vec3 u;varying vec4 s;varying vec3 w;vec3 P(float t){return mix(iA.xyz,iB.xyz,iK.w>1.5?mix(t,1.-(1.-t)*(1.-t),.5):t)+vec3(0.,iK.x*4.*t*(1.-t),0.);}void main(){float t=position.y,tr=iK.w>1.5?1.5:.95;w=P(t);vec3 a=(viewMatrix*vec4(w,1.)).xyz,b=(viewMatrix*vec4(P(t+.02),1.)).xyz;vec2 d=normalize(b.xy/-b.z-a.xy/-a.z+1e-6);float W=mix(iK.y,iK.z,pow(t,iK.w>1.5?.6:1.6));a.xy+=vec2(-d.y,d.x)*position.x*W;u=vec3(position.x*2.,t,distance(iA.xyz,iB.xyz));s=vec4((C-iA.w)/tr,(C-iB.w)/tr,iK.w,iK.x+iA.x*.13);gl_Position=C<iA.w||C>iB.w+tr?vec4(2.,2.,2.,1.):projectionMatrix*vec4(a,1.);}",`varying vec3 u;varying vec4 s;varying vec3 w;
void main(){float t=u.y,vis=ss(s.x,s.x-.10,t)*ss(s.y-.10,s.y,t);if(s.z>.5&&s.z<1.5){K=ss(1.,.2,abs(u.x))*step(s.y,0.)*.8;gl_FragColor=vec4(haze(vec3(.20,.03,.02)*zI,w-cameraPosition),K);}else{float dr=s.z>1.5?1.:0.,ly=t*u.z*.05,sp=dr>.5?2.6:4.2;float n=fb(vec2(u.x*mix(1.2,3.4,dr)+s.w,ly*mix(1.,.8,dr)-T*sp)),m=nn(vec2(u.x*6.+s.w,ly*5.-T*sp*3.4)),e=abs(u.x)+(n-.5)*mix(.35,1.5,t);float a=ss(1.,.15,e)*mix(1.,ss(.28,.68,n*.75+m*.4),mix(.25,.95,t))*vis*mix(.95,.58,t)*mix(1.,.85,dr)*ss(0.,.015,t);if(a<.01)discard;vec3 c=mix(vec3(.55,.64,.74),vec3(1.45,1.38,1.26),ss(.30,.72,n*.6+m*.45))*mix(zU,zI,.7)+glim(w)*.45*(.4+n);K=a;gl_FragColor=vec4(haze(c,w-cameraPosition),a);}`,26)})(),ue=(W,le,te,Se,we,Be,Lt,vt,St=0)=>{G.set([le.x,le.y,le.z,Se],W*4),X.set([te.x,te.y,te.z,we],W*4),ne.set([Be,Lt,vt,St],W*4)},ie=36,me=new Float32Array(ie*16),Pe=new Float32Array(ie*2),Ge=(()=>{let W=new ts,le=new xi(2,2).rotateX(-mr/2);W.setAttribute("position",le.attributes.position),W.setIndex(le.index),W.instanceCount=ie;for(let te=0;te<4;te++){let Se=new Float32Array(ie*4);W["M"+te]=v(W,"m"+te,Se,4,1)}return W.K=v(W,"k",Pe,2,1),p(W,"attribute vec4 m0,m1,m2,m3;attribute vec2 k;varying vec2 u;varying vec2 s;varying vec3 w;void main(){u=position.xz;s=k;vec4 p=mat4(m0,m1,m2,m3)*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}","varying vec2 u;varying vec2 s;varying vec3 w;void main(){float r=length(u);if(r>1.||r<.04)discard;float a=atan(u.y,u.x)/6.28318*s.x-T*s.y,f=fract(a),wd=.16/max(r,.12)*s.x/4.;float bl=ss(wd,0.,f)*.62+ss(.0,.02,f)*ss(wd*.34,wd*.10,f)*.5;vec3 c=s.x<5.&&r>.34?mix(vec3(.85,.30,.04),vec3(.85),step(.5,fract(r*3.3))):vec3(.05);float A=clamp(bl+.05,0.,.9)*ss(1.,.985,r);K=A;gl_FragColor=vec4(haze(c*.9*zI,w-cameraPosition),A);",23)})(),xt=new wt,oe=new wt,ze=(W,le,te,Se,we,Be,Lt,vt,St=0)=>{oe.makeRotationFromEuler(new An(0,0,St)).scale(ot.set(Be,Be,Be)).setPosition(te,Se,we),xt.multiplyMatrices(le,oe);for(let kt=0;kt<4;kt++)Ge.geometry["M"+kt].array.set(xt.elements.slice(kt*4,kt*4+4),W*4);Pe.set([Lt,vt],W*2)},Ze=72,it=new Float32Array(Ze*4),Oe=new Float32Array(Ze*4),fe=0,st=(()=>{let W=M(Ze);return W.A=v(W,"iA",it,4,1),W.B=v(W,"iB",Oe,4,1),p(W,"attribute vec4 iA,iB;varying vec2 u;varying vec4 s;void main(){u=position.xy*2.-vec2(0.,1.);s=iB;vec4 v=viewMatrix*vec4(iA.xyz,1.);v.xy+=u*iA.w*min(1.,-v.z/32.);v.z+=.8;gl_Position=iB.w<.01?vec4(2.,2.,2.,1.):projectionMatrix*v;}","varying vec2 u;varying vec4 s;void main(){float l=length(u);if(l>1.)discard;float a=pow(1.-l,2.6)+.8*pow(max(0.,1.-l*3.2),2.);K=min(1.,s.w*a);gl_FragColor=vec4(s.rgb*1.6,0.);",28)})(),be=(W,le,te,Se,we,Be)=>{fe>=Ze||Be<.01||(it.set([W.x,W.y,W.z,le],fe*4),Oe.set([te,Se,we,Be],fe*4),fe++)},Ye=(W,le)=>{let te=(W*1.15+le)%1;return te<.12||te>.2&&te<.32?1:.06},Je=p(M(1),"uniform mat4 B;uniform float V;varying vec2 u;varying vec3 w;void main(){u=vec2(position.x*2.,position.y);vec4 p=B*vec4(position.x*34.,0.,18.-position.y*92.,1.);p.y="+Es(o)+"+.05;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}","uniform float V;varying vec2 u;varying vec3 w;void main(){float y=u.y,x=abs(u.x),n=fb(w.xz*.55+T*.3),m=nn(w.xz*2.1-T*.6),v=.10+.62*y,a=ss(.13,.0,abs(x-v)-(n-.5)*.12)*(1.-y)+ss(.20+.1*y,.03,x+(n-.5)*.2)*step(.36,y)*ss(1.,.5,y)*.9;a=clamp(a*ss(.30,.66,n*.6+m*.5)*1.5,0.,.9)*V*ss(0.,.04,y);if(a<.01)discard;K=a;gl_FragColor=vec4(haze(vec3(.95,1.,1.02)*mix(zU,zI,.6),w-cameraPosition),a);",18,{uniforms:{T:s,C:m,...i,B:{value:new wt},V:{value:0}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),j=4,ve=new Float32Array(j*4),ge=new Float32Array(j*4),he=(()=>{let W=M(j);return W.A=v(W,"iA",ve,4,1),W.B=v(W,"iB",ge,4,1),p(W,"attribute vec4 iA,iB;varying vec2 u;void main(){u=position.xy*2.-vec2(0.,1.);vec2 p=vec2(u.x*iB.x,u.y*iB.y);float c=cos(iA.w),s=sin(iA.w);gl_Position=iB.x<.1?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(iA.x+p.x*c+p.y*s+.9,.03,iA.z-p.x*s+p.y*c-.35,1.);}","varying vec2 u;void main(){vec2 a=1.-abs(u);float k=ss(0.,.28,a.x)*ss(0.,.10,a.y);gl_FragColor=vec4(0.,0.,0.,k*.62);",17,{polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})})(),se=document.createElement("canvas");se.width=512,se.height=256;{let W=se.getContext("2d");W.fillStyle="#000",W.fillRect(0,0,512,256),W.fillStyle="#fff",W.textAlign="center",W.textBaseline="middle";let le='"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';W.font="italic 900 112px "+le,W.fillText("119",126,70,236),W.font="900 104px "+le,W.fillText("\uC18C\uBC29",384,70,236),W.save(),W.translate(256,196),W.font="900 92px "+le;try{W.letterSpacing="26px"}catch{}W.fillText("\uC778\uCC9C\uC18C\uBC29",13,0,490),W.restore()}let qe=t(new Ss(se));qe.anisotropy=8;let Ve=n(new ki({vertexColors:!0,envMap:c,envMapIntensity:.75,side:Tn}),{key:"gear",u:{Tx:{value:qe}},vp:"attribute vec4 gm;varying vec4 vG;varying vec3 vQ;varying vec2 vU;",v:"vG=gm;vQ=position;vU=uv;",fp:"varying vec4 vG;varying vec3 vQ;varying vec2 vU;uniform sampler2D Tx;",c:`float rg=vG.x,mt=vG.w;{${x1}}`,more:W=>{W.fragmentShader=W.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=rg;").replace("#include <metalnessmap_fragment>","float metalnessFactor=mt;").replace("#include <emissivemap_fragment>","if(vG.y>0.)totalEmissiveRadiance+=diffuseColor.rgb*vG.y*1.5*(vG.y<2.?1.:.12+step(fract(T*1.15+vG.y*2.3),.34));")}}),Qe=(W,le)=>{let te=new mi(W,Ve,le);return te.frustumCulled=!1,te.visible=!1,te.renderOrder=1,te.instanceMatrix.setUsage(rs),e(te,1)},ht=yp(),pt=Qe(mp(),6),z=Qe(gp(),4),Vt=Qe(vp(),2),ut=Qe(ht.g,1),Ft=Qe(Mp(),4),Le=new xn,Zt=new An(0,0,0,"YXZ"),ot=new N,He=new N,P=new N,A=new wt,Y=(W,le,te=0,Se=0,we=1)=>A.compose(W,Le.setFromEuler(Zt.set(te,le,Se)),ot.set(we,we,we)).clone(),ye=(W,le=!1)=>{let te=new _n(W.map(Se=>Se.isVector3?Se:new N(...Se)),le);return te.arcLengthDivisions=120,te.L=te.getLength(),te},de=.8,Re=ye([[31,o,-88],[26,o,-120],[10,o,-156],[-10,o,-174],[-22,o,-160],[-16,o,-136],[-2,o,-112],[12,o,-89],[24,o,-78]],!0);u.L=u.getLength();let De=0;{let W=1e9;for(let le=0;le<200;le++){Re.getPointAt(le/200,He);let te=m1(He.x+8,He.z+173);te<W&&(W=te,De=le/200)}}let re=[It(104,52,122),It(50,10,186)],ce=[ye([[46,27,62],[17,27,-6],[-8,52,-130],re[0]]),ye([[74,40,76],[36,38,-24],[-4,92,-170],re[1]])],Ne=[ye([re[0],[-10,130,-250],[60,84,-70],[112,60,90]]),ye([re[1],[-70,190,-260],[-96,96,-60],[-120,70,90]])],Ke=[[12.5,16],[13,16.4]],U=[[40,-26,92],[46,22,84],[38,-14,134],[44,30,142]].map(([W,le,te])=>It(W,le,te)),ae=[[49,27],[53,-29],[36,37]].map(([W,le])=>{let te=It(W,le,0);return te.y=Ws(0,h(te.x,te.z)),te}),_e=It(57,-37,0);_e.y=Ws(0,h(_e.x,_e.z))+2;let Ae=(W,le,te)=>It(W,le,te),Ce=new N,ke=(W,le)=>{let te=W.getTangentAt(Xs(le,0,1),P);return[da(te.x,te.z),te.y]},mt=W=>{let le=Bu(W),te=W>5&&W<29.95,Se=s.value;m.value=W,b.value.set(Ws(0,le.fire),le.grow,le.char,0),fe=0,w.visible=le.fire>.01,B.visible=te,B.geometry.instanceCount=I,$.visible=W>14.5&&W<29,st.visible=q.visible=te,g.value=Yt(16,20,W)*(1-Yt(30,34,W));{let we=i.zN.value,Be=It(30,0,Un+4),Lt=.86+.14*jt(Se*9)*jt(Se*5.7);i.zF.value.set(Be.x,Be.y,Be.z,Ws(0,le.fire)*(.1+2.3*we)*Lt),i.zV.value.set(ln.x+9,ln.y+17,ln.z+9,Yt(14.5,16.5,W)*(1-Yt(30,34,W))*1.05*we*we)}if(le.fire>.02){let we=le.fire*(.85+.15*jt(Se*11)*jt(Se*7.3));be(It(26,0,Un+6),44+30*le.grow,1,.3,.05,.26*we),be(It(26,-4,Un-4),22,1,.42,.1,.22*we)}if(pt.visible=z.visible=he.visible=W>8&&W<29,pt.visible){let we=0,Be=52-26*(W-10);[[0,0],[10.6,0],[18.4,1],[26.4,0]].forEach(([Lt,vt],St)=>{let kt=Xs((105-(Be+Lt))/210,0,1);u.getPointAt(kt,He);let[lt]=ke(u,kt),rn=Math.abs(He.x)<98,Sn=Y(He,lt,jt(Se*9+St)*.004,jt(Se*7+St*2)*.006,rn?1:.001);if((vt?z:pt).setMatrixAt(vt?0:we++,Sn),ve.set([He.x,0,He.z,lt],St*4),ge.set(rn?vt?[1.25,2.1,0,0]:[1.55,4.3,0,0]:[0,0,0,0],St*4),rn){let Yn=(Ii,li,ci)=>Ce.set(Ii,li,ci).applyMatrix4(Sn);vt||(be(Yn(1,2.85,3.1),1.9,.12,.36,1,1.5*Ye(Se,St*.3)),be(Yn(-1,2.85,3.1),1.9,1,.08,.05,1.3*Ye(Se,St*.3+.5)),be(Yn(1,2.8,-3.5),1.5,.12,.36,1,1.2*Ye(Se,St*.3+.5))),be(Yn(.7,vt?1.1:1.23,vt?1.8:3.9),.9,1,.95,.85,.8)}}),[[46,-9],[43,3.5],[43,-18]].forEach(([Lt,vt],St)=>{let kt=Yt(13.6+St*.3,16.2+St*.3,W),lt=cs[[2,1,3][St]],rn=It(Lt+(1-kt)*26,vt,ln.y+.1),Sn=Y(rn,da(It(lt[0],lt[1],0).x-It(Lt,vt,0).x,It(lt[0],lt[1],0).z-It(Lt,vt,0).z),0,0,kt>.01&&W<28.2?1:.001);z.setMatrixAt(1+St,Sn),W>14&&W<28&&(ue(18+St,P.set(0,2.24,1.28).applyMatrix4(Sn),It(lt[0]+.8*jt(Se+St),lt[1]+jt(Se*1.3+St),ln.y+1.6),16.5+St*.3,lt[3]+.4,.5,.13,2.1),be(Ce.set(0,1.7,-1).applyMatrix4(Sn),.8,.12,.36,1,Ye(Se,St*.3)))}),ae.forEach((Lt,vt)=>{let St=Yt(12.2+vt*.3,14.4+vt*.3,W),kt=1-Yt(27.8,28.9,W);He.copy(Lt),He.x+=(1-St)*46,He.z+=(1-St)*8,He.y=Ws(0,h(He.x,He.z))+.05;let lt=Y(He,Ip(-mr/2,da(Ht.x-Lt.x,Ht.z-Lt.z),Yt(.75,1,St)),0,0,Ws(.001,St>.01?1.1*kt:0));pt.setMatrixAt(3+vt,lt),St>.01&&be(Ce.set(0,3.3,3).applyMatrix4(lt),3,.12,.36,1,1.5*Ye(Se,vt*.3)*kt),W>14&&ue(15+vt,P.set(0,3.9,3.4).applyMatrix4(lt),Ae(22,[9,0,-10][vt]+1.6*jt(Se*.8+vt*2),Un-46+vt*5),15+vt*.15,24.7,7,.6,5)}),pt.instanceMatrix.needsUpdate=z.instanceMatrix.needsUpdate=he.geometry.A.needsUpdate=he.geometry.B.needsUpdate=!0}{let we=Yt(12.5,16.2,W),Be=(W<12?W+Ci:W)-26,Lt=W>=12?W<26?we*De:Rp(De,1,Xs(Yt(0,9.4,Be),0,1)):Be<9.5?Rp(De,1,Xs(Yt(0,9.4,Be),0,1)):0,vt=Lt%1;Re.getPointAt(vt,He),He.y=o+.05*jt(Se*1.1);let St=W>12.4&&W<16.4?jt(Xs((W-12.5)/3.7,0,1)*mr):Be>0&&Be<9.4?.5*jt(Be/9.4*mr):0,[kt]=ke(Re,vt),lt=Y(He,kt,-.025*St,.012*jt(Se*.9),de);ut.visible=!0,ut.setMatrixAt(0,lt),ut.instanceMatrix.needsUpdate=!0,ut.M=lt,Je.visible=St>.03,Je.material.uniforms.B.value.copy(lt),Je.material.uniforms.V.value=Yt(0,.5,St),W>12.2&&W<29&&(be(Ce.set(1.9,11.6,5).applyMatrix4(lt),2.6,.12,.36,1,1.5*Ye(Se,.1)),be(Ce.set(-1.9,11.6,5).applyMatrix4(lt),2.6,1,.08,.05,1.3*Ye(Se,.6))),[[0,4,-8,13,1,9],[1,-7,-2,17,.6,6],[2,9,2,17,.6,6],[3,-2,-14,21,.55,5.5],[4,7,-18,21,.55,5.5]].forEach(([rn,Sn,Yn,Ii,li,ci],Fn)=>ue(Fn,He.set(...ht.M[rn]).applyMatrix4(lt),Ae(21,Sn+2.2*jt(Se*.9+Fn),Un+Yn+2*jt(Se*.7+Fn*2)),15+Fn*.1,24.6+Fn*.06,Ii,li,ci))}if(Vt.visible=W>12.4&&W<29.9,Vt.visible)for(let we=0;we<2;we++){let[Be,Lt]=Ke[we],vt=25.5+we*.35,St=Xs((W-Be)/(Lt-Be),0,1),kt=1-(1-St)**1.3,lt=Xs((W-vt)/(29.8-vt),0,1),rn=lt**1.8,Sn=lt>0?Ne[we]:ce[we],Yn=lt>0?rn:kt;Sn.getPointAt(Yn,He);let[Ii]=ke(Sn,Yn),li=da(Ht.x-re[we].x,Ht.z-re[we].z)+(we?1.35:-.25),ci=lt>0?Yt(0,.35,lt):1-Yt(.55,1,St),Fn=Ip(li,Ii,ci),Pi=1-ci;He.x+=jt(Se*.8+we)*.9*Pi,He.y+=jt(Se*1.1+we*2)*.8*Pi;let Li=Y(He,Fn,.17*ci*(lt>0,1)-.05*Pi,jt(Se*.9+we)*.03+(lt>0?.18*jt(lt*mr):-.1*jt(St*mr)));Vt.setMatrixAt(we,Li),ze(we*2,Li,...xp,8.18,4,4.3*4),ze(we*2+1,Li,..._p,1.67,4,13,mr/2-.35),be(Ce.set(0,3.2,-10.5).applyMatrix4(Li),1.6,1,.1,.06,1.4*Ye(Se,we*.4)),be(Ce.set(.3,-.2,3.8).applyMatrix4(Li),1.5,1,.96,.86,.9),we?ue(6,He.set(0,-.7,0).applyMatrix4(Li),Ae(25,-1,Un-14),15.6,24.4,0,3,19,2):ue(5,He.set(.7,-.4,4.2).applyMatrix4(Li),Ae(20.5,6+2*jt(Se),Un+9+3*jt(Se*.8)),15.2,24.8,3,.5,4.6)}if(Vt.visible&&(Vt.instanceMatrix.needsUpdate=!0),Ft.visible=W>12.6&&W<29.2,Ft.visible&&(U.forEach((we,Be)=>{let Lt=Yt(12.7+Be*.2,15.6+Be*.1,W)-Yt(25.6+Be*.15,28.9,W);He.lerpVectors(_e,we,Lt),He.x+=jt(Se*.9+Be*2)*.7,He.y+=jt(Se*1.3+Be)*.5;let vt=Y(He,da(Ht.x-we.x,Ht.z-we.z),.06,0,Lt>.01?1.4:.001);Ft.setMatrixAt(Be,vt),Ou.forEach((lt,rn)=>ze(4+Be*8+rn,vt,lt[0],lt[1]+.08,lt[2],.78,2,21+rn)),be(Ce.set(0,.5,0).applyMatrix4(vt),1.5,.12,.36,1,1.2*Ye(Se,Be*.25));let St=P.set(0,-.3,2.4).applyMatrix4(vt).clone(),kt=Ae(20.5,[-9,9,-5,8][Be]+1.5*jt(Se*1.1+Be),Un+[-10,-16,20,27][Be]);ue(7+Be,St,kt,15.2+Be*.1,24.8,1.5,.4,3.6),ue(11+Be,_e,P.set(0,-.3,0).applyMatrix4(vt),12.9,28.6,-5,.22,.22,1)}),Ft.instanceMatrix.needsUpdate=!0),$.visible=W>12.9&&W<29,Ge.visible=Vt.visible||Ft.visible,Ge.visible){if(!Vt.visible)for(let we=0;we<4;we++)Pe.set([0,0],we*2);for(let we=0;we<4;we++)Ge.geometry["M"+we].needsUpdate=!0;Ge.geometry.K.needsUpdate=!0}$.visible&&($.geometry.A.needsUpdate=$.geometry.B.needsUpdate=$.geometry.K.needsUpdate=!0),Me.hook?.(W);for(let we=fe;we<Ze;we++)Oe[we*4+3]=0;return st.visible=fe>0,st.geometry.A.needsUpdate=st.geometry.B.needsUpdate=!0,le};for(let W=0;W<k;W++)ue(W,Ce,Ce,99,99,0,0,0);let Me={mat:Ve,jet:ue,light:be,blink:Ye,hook:null,boat:ut};return{step:mt,Fi:b,wet:g,kit:Me,all:[w,B,q,$,Ge,st,Je,he,pt,z,Vt,ut,Ft]}}var{min:yo,max:Vc,sin:xo,cos:zu,atan2:gr,hypot:ku,PI:Gu}=Math,Vu=(i,e,t)=>{let n=yo(1,Vc(0,(t-i)/(e-i)));return n*n*(3-2*n)},Hu=(i,e,t)=>i+(e-i)*t,_o=.217,vo=.976,_1=8.4,v1=17,Np=(i,e,t)=>{let n=7.2+t.ph*5.7%1*1.3,s=l=>{let c=Vc(0,l-n);return _1*(c<1?c*c/2:c-.5)},r=s(v1),a=i<5?i+Ci:i;return a>25.5?e?[r*.5*(1-Vu(25.5,35.5,a)),-1]:[0,1]:[yo(r,s(i)),1]},Up=(i,e,t,n)=>{let s=i.x0,r=i.z0,a=s-5,l=3.7+i.ph*3.1%1*1.5,c=t(a)+l,o=ku(a-s,c-r);if(e<o){let f=e/o;n.x=Hu(s,a,f),n.z=Hu(r,c,f),n.ry=gr(a-s,c-r)}else n.x=a-(e-o),n.z=t(n.x)+l,n.ry=-Gu/2;let h=ku(n.x-4,n.z-17.5),u=yo(5.2,ku(s-4,r-17.5)+e);if(h<u){let f=u/Vc(h,.05);n.x=4+(n.x-4)*f,n.z=17.5+(n.z-17.5)*f}return n};function Fp({crowd:i,put:e,keep:t,lit:n,show:s,T:r,set:a,done:l,clips:c,weak:o}){let h=ln.y,{mat:u,jet:f,light:m,blink:g}=s.kit,b=[],x=new wt,d=new xn,_=new An(0,0,0,"YXZ"),M=new N(1,1,1),v=new N,E=new N,S=[[0,27.2],[0,34],[-4,46],[-12,62]].map(([fe,st])=>It(fe,st,h+.1));{let fe=[],be=[0,16,32,47,50];for(let j=0;j<4;j++)for(let ve=0;ve<72;ve++){let ge=(pt,z)=>[ln.x+zu(z)*pt,h+(pt>49?-.6:.1),ln.z+xo(z)*pt],he=ve/72*2*Gu,se=(ve+1)/72*2*Gu,qe=ge(be[j],he),Ve=ge(be[j+1],he),Qe=ge(be[j+1],se),ht=ge(be[j],se);fe.push(...qe,...Qe,...Ve,...qe,...ht,...Qe)}let Ye=new Bt;{let j=new _n(S),ve=(ge,he)=>{let se=j.getPointAt(ge),qe=j.getTangentAt(ge);return[se.x-qe.z*he,h+.12,se.z+qe.x*he]};for(let ge=0;ge<16;ge++){let he=ge/16,se=(ge+1)/16,qe=ve(he,-6),Ve=ve(he,6),Qe=ve(se,6),ht=ve(se,-6);fe.push(...qe,...Ve,...Qe,...qe,...Qe,...ht)}}Ye.setAttribute("position",new dt(fe,3)),Ye.computeVertexNormals(),Ye.setAttribute("color",new dt(new Float32Array(fe.length).fill(1),3));let Je=new qt(Ye,n(new Jn({vertexColors:!0}),{key:"yard",c:`vec2 p_=vW.xz-vec2(${ln.x.toFixed(2)},${ln.z.toFixed(2)});float l_=length(p_),a_=atan(p_.y,p_.x),f_=clamp(fwidth(l_)*2.,0.,1.);vec2 g_=abs(fract(vec2(vW.x*.5+step(.5,fract(vW.z*.5))*.5,vW.z))-.5);float j_=max(smoothstep(.47,.495,g_.x),smoothstep(.45,.49,g_.y))*(1.-f_);vec3 s_=mix(vec3(.30,.285,.26),vec3(.40,.385,.355),nn(vW.xz*.4)*.6+hh(floor(vec2(vW.x*.5+step(.5,fract(vW.z*.5))*.5,vW.z)))*.4);s_*=1.-.42*j_;s_=mix(s_,vec3(.17,.17,.175),smoothstep(.35,.1,abs(l_-45.))+smoothstep(.25,.05,abs(l_-20.)));s_=mix(s_,vec3(.60,.07,.04),smoothstep(.30,.1,abs(l_-43.6))*.9);
float w_=smoothstep(.35,.75,nn(vW.xz*.16+3.)*.7+nn(vW.xz*.5)*.3)*Wt;s_*=1.-.5*w_;diffuseColor.rgb=s_*(.86+.26*nn(vW.xz*6.));`,fp:"uniform float Wt;",u:{Wt:s.wet}}));e(Je),Je.renderOrder=2,b.push(Je)}let p=(fe,st)=>{let be=new mi(fe,u,st);return be.frustumCulled=!1,be.instanceMatrix.setUsage(rs),be.renderOrder=1,e(be),b.push(be),be};{let fe=p(Cp(),1);b.pop(),fe.setMatrixAt(0,x.compose(It(0,25.6,h+.1),d.setFromEuler(_.set(0,gr(.976,-.217),0)),M))}let w=[[57,-7.5,0],[60,.5,1],[55,9,1],[52,-15,3],[64,14,4],[66,-12,0],[45,21.5,4],[62,5.5,2],[49,-2.5,2],[58,-19,3]],D=[[61,-3.5,2],[68,-2.2,1],[53,4.5,2],[59,11,4],[63,-9.5,0],[67,8.5,4],[56,-12,3]],I=[[66,-17,0],[60,20,0],[70,12,0]],B=fe=>st=>{let[be,Ye,Je]=fe[st],j=It(be,Ye,h+.1),ve=cs[Je],ge=It(ve[0],ve[1],h+.1);return{p:j,ry:gr(ge.x-j.x,ge.z-j.z),k:Je,ph:st*.618%1,f:ge,t0:16.4+st*.37%1*.8,c:["#bbb","#555"]}},q=i("droid1",6,B(w)),k=i("droid2",4,fe=>B(w)(fe+6)),G=i("dogbot",D.length,B(D)),X=i("carrier",3,B(I)),ne=p(Sp(),10),$=p(wp(),D.length),ue=p(Tp(),3),ie=p(Ep(),cs.length);cs.forEach(([fe,st],be)=>{x.compose(It(fe,st,h+.1),d.setFromEuler(_.set(0,be*1.7,0)),M.set(1,1,1).multiplyScalar(be===2?.8:1)),ie.setMatrixAt(be,x)}),M.set(1,1,1);let me=["w1","m2","k1","w3","m3","k2"].map((fe,st)=>i(fe,1,()=>({j:st,ph:st*.17,c:[["#a8502f","#39424d"],["#50657a","#3a3a3c"],["#c9a13a","#4a5560"],["#7b8b5a","#50483f"],["#8e8a84","#2f3640"],["#b9605a","#44505c"]][st]}))),Pe=i("droid1",2,fe=>({j:fe?6.6:-1.3,ph:fe*.4})),Ge=new _n(S);Ge._L=Ge.getLength();let xt=(()=>{let fe=[],st=[It(50,22,h+.5),It(54,-24,h+.5)];[...q.U,...k.U].forEach((j,ve)=>{let ge=st[j.k===0||j.k===3?1:0],he=new N(-.13,1.03,.02).applyAxisAngle(new N(0,1,0),j.ry).add(j.p),se=new N(-.25,.06,-2.2).applyAxisAngle(new N(0,1,0),j.ry).add(j.p),qe=ge.clone().lerp(se,.35),Ve=ge.clone().lerp(se,.7);qe.y=Ve.y=h+.15,qe.x+=xo(ve*2.1)*2.4,Ve.z+=zu(ve*1.7)*2,fe.push(new bs(new _n([ge,qe,Ve,se,se.clone().lerp(he,.55).setY(h+.38),he]),o?20:34,.045,5))});let be=ur(fe),Ye=be.attributes.position.count;fe.forEach(j=>j.dispose()),be.setAttribute("color",new dt(Float32Array.from({length:Ye*3},(j,ve)=>[.55,.42,.2][ve%3]),3));let Je=e(new qt(be,n(new Jn({vertexColors:!0}),{key:"stone"})));return Je.renderOrder=1,b.push(Je),Je})(),oe=[q,k,G,X,...me,Pe],ze=c.droid1.run,Ze=c.droid1.aim,it=new N,Oe=(fe,st,be,Ye,Je,j,ve)=>{fe.b.setXYZW(st,be.y,be.f,Ye-Math.floor(Ye),ve),fe.c.setXYZW(st,Je.y,Je.f,j-Math.floor(j),0)};return{all:b,step(fe,st){let be=r.value,Ye=fe>14.8&&fe<28.4&&st;for(let he of b.slice(1))he.visible=Ye;ie.visible=fe>8&&fe<33;for(let he of oe)he.o.visible=Ye,he.shade&&(he.shade.visible=Ye);if(!Ye)return;let Je=(he,se,qe,Ve,Qe)=>{let ht=Vu(se.t0,se.t0+2.4,fe),pt=(1-ht)*17,z=ht<1&&ht>0?yo(1,(1-ht)*6):0;v.copy(se.p),v.x+=_o*pt,v.z+=vo*pt;let Vt=Qe.off[se.k],ut=Hu(se.ry,gr(-_o,-vo),z)+(z?0:xo(be*.7+se.ph*9)*.05);a(he.o,qe,v.x,v.y,v.z,ut,1);let Ft=fe*Qe.hz+se.ph,Le=Qe.hold;if(Oe(he,qe,Qe.run,Ft,Le,be/(Le.d||1)+se.ph,1-z),he.b.needsUpdate=he.c.needsUpdate=!0,Ve){if(x.compose(v,d.setFromEuler(_.set(Qe.lean*z,ut,0)),M),Ve.setMatrixAt(Qe.i0+qe,x),it.set(...Qe.noz).applyMatrix4(x),z<.05){let Zt=se.f,ot=1+.8*xo(be*1.3+se.ph*8);f(Qe.j0+qe,it,E.set(Zt.x+xo(be*1.7+se.ph*20)*1.1,Zt.y+ot,Zt.z+zu(be*1.4+se.ph*11)*.8),se.t0+2.3,Vt,1.1,.09,1.7)}m(E.set(...Qe.lamp).applyMatrix4(x),.55,.12,.36,1,1.1*g(be,se.ph))}},j=cs.map(he=>he[3]+.5),ve={run:ze,hold:Ze,hz:2.1,lean:.16,noz:bp,lamp:[0,1.5,-.15],off:j};q.U.forEach((he,se)=>Je(q,he,se,ne,{...ve,i0:0,j0:21})),k.U.forEach((he,se)=>Je(k,he,se,ne,{...ve,i0:6,j0:27})),G.U.forEach((he,se)=>Je(G,he,se,$,{run:c.dogbot.run,hold:c.dogbot.idle,hz:3.4,lean:0,noz:Ap,lamp:[0,.76,-.36],off:j,i0:0,j0:31})),X.U.forEach((he,se)=>{let qe=Vu(he.t0,he.t0+3,fe),Ve=(1-qe)*15;v.copy(he.p),v.x+=_o*Ve,v.z+=vo*Ve,a(X.o,se,v.x,v.y,v.z,gr(-_o,-vo)+.3*(se-1),1),Oe(X,se,c.carrier.walk,Ve*.5+.1,c.carrier.walk,.1,0),x.compose(v,d.setFromEuler(_.set(0,gr(-_o,-vo)+.3*(se-1),0)),M),ue.setMatrixAt(se,x)}),X.b.needsUpdate=X.c.needsUpdate=!0;let ge=(he,se,qe)=>{let Ve=(fe-17.6)*2.7-se.j*1.9+1,Qe=yo(.999,Vc(0,Ve/Ge._L));Ge.getPointAt(Qe,v);let ht=Ge.getTangentAt(Qe,E),pt=se.j%2?.6:-.5;a(he.o,qe,v.x+ht.z*pt,v.y,v.z-ht.x*pt,gr(ht.x,ht.z),Qe>0&&Qe<.998?he===me[2]||he===me[5]?.95:1:.001);let z=he.main;Oe(he,qe,z,Ve/1.75+se.ph,z,0,0),he.b.needsUpdate=he.c.needsUpdate=!0,he.o.instanceMatrix.needsUpdate=!0};me.forEach(he=>ge(he,he.U[0],0)),Pe.U.forEach((he,se)=>ge(Pe,he,se));for(let he of[q,k,G,X])he.o.instanceMatrix.needsUpdate=!0;ne.instanceMatrix.needsUpdate=$.instanceMatrix.needsUpdate=ue.instanceMatrix.needsUpdate=!0}}}Tt.tonemapping_pars_fragment=Tt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 color){vec3 c=pow(max(AgXToneMapping(color),0.),vec3(1./2.2));float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.22),0.);c=mix(c,c*c*(3.-2.*c),.62);return pow(c,vec3(2.2));}");var Op={alphaToCoverage:!0,blending:no,blendSrc:lr,blendDst:io,blendSrcAlpha:io,blendDstAlpha:lr},hn=Math.PI*2,{sin:ft,cos:Et,abs:oi,min:bi,max:qn,floor:wi,sqrt:y1,PI:Qn}=Math,us=(i,e,t)=>bi(t,qn(e,i)),En=(i,e,t)=>i+(e-i)*t,Wt=(i,e,t)=>{let n=us((t-i)/(e-i),0,1);return n*n*(3-2*n)},Wc=7,zt=()=>(Wc=Wc*16807%2147483647,Wc/2147483647),Ee=(i,e)=>i+(e-i)*zt(),sn=i=>i[wi(zt()*i.length)],wo=(i,e)=>{let t=ft(i*127.1+e*311.7)*43758.5453;return t-wi(t)},Xu=(i,e)=>{let t=wi(i),n=wi(e),s=i-t,r=e-n,a=s*s*(3-2*s),l=r*r*(3-2*r);return En(En(wo(t,n),wo(t+1,n),a),En(wo(t,n+1),wo(t+1,n+1),a),l)},Ri=(i,e,t=4)=>{let n=.5,s=0;for(let r=0;r<t;r++)s+=n*Xu(i,e),i=i*2.03+11.3,e=e*2.03+5.7,n*=.5;return s},jn=new Mt,Bp=i=>(jn.set(i),[jn.r,jn.g,jn.b]);var Mo="zS",Cs={value:0},So="float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}",xr=`${Du}vec3 air(vec3 n){float s=max(dot(n,zS),0.);return mix(zA,zB,s*s*s)+zG*exp(-abs(n.y)*7.);}
vec3 haze(vec3 c,vec3 d){float L=length(d),k=.0021*d.y,I=abs(k)>1e-3?(1.-exp(-k))/k:1.,f=1.-exp(-.00024*zD*exp(-.0021*max(cameraPosition.y-10.,0.))*L*I);return mix(c,air(d/L),f);}`,pa=`${Du}uniform highp sampler2D shA;uniform highp sampler2D shB;uniform mat4 mA;uniform mat4 mB;
float tap(highp sampler2D t,vec3 q,vec2 o){return step(q.z,texture2D(t,q.xy+o).r);}
float shade(vec3 w){vec3 q=(mA*vec4(w,1.)).xyz;if(q.x>.003&&q.x<.997&&q.y>.003&&q.y<.997&&q.z<1.){vec2 r=vec2(.00055,-.00022);return .25*(tap(shA,q,r)+tap(shA,q,-r)+tap(shA,q,r.yx)+tap(shA,q,-r.yx));}
 q=(mB*vec4(w,1.)).xyz;if(q.x<.003||q.x>.997||q.y<.003||q.y>.997||q.z>1.)return 1.;vec2 r=vec2(.0005,-.0002);return .25*(tap(shB,q,r)+tap(shB,q,-r)+tap(shB,q,r.yx)+tap(shB,q,-r.yx));}`,bo=-1.6,Gp=i=>ft(i*.014)*16,Vp=i=>En(64,30,Wt(-40,-210,i))+ft(i*.045)*5,Hp=(i,e)=>{let t=qn(e,-300),n=oi(i-Gp(t))-Vp(t),s=Wt(6,-10,n)*Wt(-33,-42,e)*Wt(-262,-240,e),r=Wt(0,190,n)*Wt(-20,-110,e)*Wt(-900,-420,e);return En(r*(8+34*Ri(i*.009,e*.009))+Ri(i*.05+9,e*.05)*2.4*Wt(-30,-60,e),-5,s)-Wt(-28,-34,e)*.1};ln.y=Hp(ln.x,ln.z)+.4;var Si=(i,e)=>En(Hp(i,e),ln.y,Wt(112,74,Math.hypot(i-ln.x,e-ln.z))),Xn=[[[-46,27],[-24,22],[-6,17],[10,18],[30,24],[50,21]],[[-52,2],[-30,6],[-10,1],[8,-4],[28,1],[54,8]],[[-13,44],[-9,30],[-4,16],[-7,2],[-5,-10],[-2,-18.4]],[[24,46],[17,30],[12,14],[16,-2],[11,-11],[7,-18.4]],[[-60,-19],[-34,-23],[-8,-25],[18,-24],[42,-20],[64,-17]]].map(i=>new _n(i.map(([e,t])=>new N(e,0,t)))),ma=new _n([[105,-12],[84,-15],[64,-17],[42,-20],[18,-24],[-8,-25],[-34,-23],[-60,-19],[-84,-16],[-105,-14]].map(([i,e])=>new N(i,0,e))),zp=[[[-20,24],[-12,27],[-14,36],[-24,30]],[[12,7],[22,9],[24,-3],[18,-7],[12,2]],[[-24,-2],[-14,-6],[-16,-16],[-27,-12]],[[-4,10],[-10,9],[-14,13],[-5,13]]].map(i=>new _n(i.map(([e,t])=>new N(e,0,t)),!0)),Hc=new _n([[-70,-29],[-30,-30],[0,-30.5],[34,-29.5],[72,-27]].map(([i,e])=>new N(i,0,e))),kp=[[[-260,52,-190],[-90,44,-150],[10,50,-170],[110,62,-210],[300,84,-260]],[[700,190,-900],[260,150,-560],[20,128,-430],[-180,140,-520],[-700,210,-860]],[[60,260,-1700],[40,220,-1150],[-10,120,-560],[-60,62,-200],[-190,46,-60]]].map(i=>new _n(i.map(e=>new N(...e)))),hs=(i,e,t,n=10,s=!1)=>new si(i,e,t,n,1,s),qs=(i,e,t)=>new es(i,e,t),_r=()=>new Promise(i=>setTimeout(i)),Wu=async(i,e={})=>{let t=await fetch(i);if(!t.ok)throw new Error("\uC720\uD1A0\uD53C\uC544 \uADF8\uB9BC "+t.status);let n=new Pn(await createImageBitmap(await t.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}));return n.flipY=!1,n.colorSpace=Rn,Object.assign(n,e),n.needsUpdate=!0,n};async function YS(i,e={}){let t=y=>new URL("../assets/utopia/"+y+"?v=2",import.meta.url).href,n=e.stop||(()=>!1),[s,r,a,l]=await Promise.all([hp(t("actors.bin")),Wu(t("sky.webp")),Wu(t("trees.webp"),{anisotropy:2}),Wu(t("leaf.webp"),{anisotropy:2})]);if(n())return null;let c=matchMedia("(pointer: coarse)").matches,o=(navigator.deviceMemory||8)<4,h=o?.6:1;Wc=7;let u=new Oc({canvas:i,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});u.outputColorSpace=Rn,u.toneMapping=sa,u.toneMappingExposure=1.42;let f=new $r,m=new kn(50,1,1.5,12e3),g=[s.tex,r,a,l],b=y=>(g.push(y),y),x=(y,L)=>(y.renderOrder=L,y),d=(y,...L)=>(L.forEach(F=>y.layers.enable(F)),f.add(y),y.updateMatrixWorld(),y),_=dp(),M=[],v=e.mood??up();Lu(_,kc[v]);let E=b(new Bi(new Uint8Array([255,255,255,255]),1,1));E.needsUpdate=!0;let S={shA:{value:E},shB:{value:E},mA:{value:new wt},mB:{value:new wt},..._},p=(y,L={})=>(y.onBeforeCompile=F=>{Object.assign(F.uniforms,S,{T:Cs},L.u),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float T;${L.vs?pa+"varying float vSd;":""}${L.vp||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${L.v||""}`).replace("#include <fog_vertex>",`vec4 w_=vec4(transformed,1.);
#ifdef USE_INSTANCING
w_=instanceMatrix*w_;
#endif
vW=(modelMatrix*w_).xyz;${L.vs?`vSd=shade(vW+${L.off||"vec3(0.)"});`:""}`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float T;${So}${xr}${L.vs?"varying float vSd;":pa}${L.fp||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${L.c||""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float sd=${L.vs?"vSd":`shade(vW+${L.off||"vec3(0.)"})`};reflectedLight.directDiffuse*=sd;reflectedLight.directSpecular*=sd;reflectedLight.directDiffuse+=diffuseColor.rgb*glim(vW);${L.l||""}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);`),L.flat&&(F.fragmentShader=F.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")),L.more?.(F)},y.envMap&&M.push(y),y.customProgramCacheKey=()=>L.key||"lit",b(y)),w=p(new Jn({vertexColors:!0}),{key:"stone",c:"diffuseColor.rgb*=.72+.34*nn(vW.xz*5.+vW.y*4.)+.24*nn(vW.xz*23.+vW.y*19.);",l:"totalEmissiveRadiance+=vec3(3.4,2.1,.95)*zN*step(.85,vColor.r)*step(.7,vColor.g);"}),D=b(new vn({side:Ln,depthWrite:!1,uniforms:{K:{value:r},T:Cs,..._},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D K;uniform float T;varying vec3 d;${So}${xr}
// \uD589\uC131\uC740 \uD558\uB298 \uB108\uBA38\uC5D0 \uC788\uC5B4 \uD558\uB298\uBE5B \uC704\uC5D0 \uBC1D\uC740 \uCABD\uB9CC \uB354\uD574\uC9C0\uACE0, \uC5B4\uB450\uC6B4 \uCABD\uC740 \uD558\uB298\uC0C9 \uADF8\uB300\uB85C\uB2E4
vec3 pl(vec3 c,vec3 v,vec3 at,float r,vec3 a,vec3 b,float ring,float sd){vec3 X=normalize(cross(at,vec3(0,1,0))),Y=cross(X,at);float z=dot(v,at);if(z<.5)return c;vec2 q=vec2(dot(v,X),dot(v,Y))/z/r;float l=length(q),e0=0.,bk=1.;vec2 w=mat2(.94,-.34,.34,.94)*q;
 if(ring>0.){float e=length(vec2(w.x,w.y*4.4));e0=smoothstep(1.32,1.38,e)*smoothstep(2.3,2.24,e)*(.35+.65*nn(vec2(e*26.,1.)))*(1.-.85*smoothstep(.035,.0,abs(e-1.88)));bk=step(w.y,0.);}
 if(l<1.02){vec3 N=vec3(q,sqrt(max(0.,1.-l*l)));float lt=max(0.,dot(N,normalize(vec3(-.74,.42,.42)))),s=nn(vec2(w.y*11.+nn(w*3.+sd)*1.1,sd)),k=nn(w*5.+sd)*.55+nn(w*13.)*.3+nn(w*31.)*.15;vec3 m=ring>0.?mix(a,b,s*.8+.2*k):mix(a,b,smoothstep(.3,.7,k));if(ring>0.)lt*=1.-.55*smoothstep(.10,.0,abs(w.y+.12))*step(abs(w.x),1.);c+=m*lt*(1.-.25*l*l)*smoothstep(1.02,.985,l);}
 if(ring>0.)c+=vec3(.80,.72,.60)*e0*.46*(l<1.?bk:1.);return c;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,${Mo}),0.);vec3 c=mix(air(v),zZ,1.-exp(-y*5.2));c=mix(c,zX,smoothstep(.12,.95,y));
 if(zN>.5){vec2 g=vec2(atan(v.x,-v.z)*95.,asin(clamp(v.y,-1.,1.))*95.),i=floor(g),f=fract(g)-.5;float r=hh(i+3.7),b=pow(fract(r*57.3),7.);vec2 o=(vec2(fract(r*31.7),fract(r*73.1))-.5)*.6;c+=mix(vec3(.72,.84,1.2),vec3(1.2,.95,.7),fract(r*19.))*smoothstep(.17,.0,length(f-o))*step(.80,r)*(.08+1.5*b)*(.8+.2*sin(T*2.+r*60.))*smoothstep(.02,.22,y);float mw=exp(-pow((v.y-.42-v.x*.55)*4.6,2.));c+=vec3(.030,.034,.060)*mw*(.35+1.1*nn(v.xy*9.)*nn(v.xy*23.+4.));}
 c=pl(c,v,normalize(vec3(.17,.335,-1.)),.082,vec3(.62,.50,.38),vec3(.42,.30,.22),1.,3.);c=pl(c,v,normalize(vec3(-.11,.40,-1.)),.021,vec3(.50,.50,.52),vec3(.28,.29,.33),0.,9.);c=pl(c,v,normalize(vec3(-.47,.30,-1.)),.034,vec3(.34,.46,.48),vec3(.20,.29,.36),0.,5.);
 float e=degrees(asin(clamp(v.y,0.,1.))),a=degrees(atan(v.x,-v.z));vec2 q=vec2(a/124.+.5+sin(T*.0035)*.035,pow(max(e-1.,0.)/49.,.8)),wq=q*vec2(46.,17.);float w1=nn(wq+T*.02),w2=nn(wq*2.7-T*.03),w3=nn(wq*6.1);q+=(vec2(w1,w2)-.5)*vec2(.016,.030);if(q.x>0.&&q.x<1.&&q.y<1.&&e>1.){vec4 k=texture2D(K,q);float wn=w1*.5+w2*.32+w3*.18;k.a=smoothstep(.05,.80,k.a-(1.-wn)*.62+k.a*.34);float g=k.r*1.5+(wn-.5)*.95*smoothstep(7.,16.,e);vec3 cc=mix(zC,zK,smoothstep(.42,1.12,g));cc+=zB*zH*.22*pow(s,5.)*(1.-k.a*.5);cc=mix(cc,air(v),.62*exp(-e*.16));c=mix(c,cc,k.a*.96*smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x)*smoothstep(1.,.9,q.y));}
 c+=vec3(1.,.86,.62)*zH*(pow(s,7.)*.16+pow(s,90.)*.35*zN*(1.-zN)*4.+pow(s,1400.)*9.);gl_FragColor=vec4(v.y<0.?mix(c,vec3(.17,.20,.12)*zU,smoothstep(0.,-.06,v.y)*step(length(d),900.)):c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),I=d(new qt(new on(9e3,40,24),D),1);I.renderOrder=9,I.frustumCulled=!1;let B=new la(u),q=new $r;q.add(new qt(new on(100,40,24),D));let k=B.fromScene(q,0,.1,200),G=k.texture,X=new Qa,ne=new Ja;if(X.layers.enableAll(),ne.layers.enableAll(),f.add(X,X.target,ne),await _r(),n())return Ls();let $=(y,L,F,C,O,R)=>{let H=new Float32Array((y+1)*(L+1)*3),Q=new Float32Array(H.length),ee=[];for(let Te=0;Te<=L;Te++)for(let Ue=0;Ue<=y;Ue++){let tt=C(Te/L),Pt=F(Ue/y*2-1,Te/L),rt=(Te*(y+1)+Ue)*3;if(H[rt]=Pt,H[rt+1]=O(Pt,tt),H[rt+2]=tt,Ue<y&&Te<L){let at=rt/3,bt=at+y+1;ee.push(at,at+1,bt,bt,at+1,bt+1)}}let pe=new Bt;pe.setAttribute("position",new Ut(H,3)),pe.setIndex(ee),pe.computeVertexNormals(),pe.attributes.normal.getY(0)<0&&(pe.setIndex(ee.map((Te,Ue)=>ee[Ue-Ue%3+[0,2,1][Ue%3]])),pe.computeVertexNormals());for(let Te=0;Te<H.length;Te+=3)R(jn,H[Te],H[Te+1],H[Te+2],pe.attributes.normal.getY(Te/3)),Q.set([jn.r,jn.g,jn.b],Te);return pe.setAttribute("color",new Ut(Q,3)),pe},ue=(y,L)=>{let F=1,C=0,O=y*88e-5+Ri(y*.0016,L*.0016,2)*.55,R=L*88e-5;for(let H=0;H<7;H++){let Q=1-oi(Xu(O,R)*2-1);C+=F*Q*Q*(H?.55+.6*C:1),O=O*2.07+3.1,R=R*2.07+7.7,F*=.44}return C/2.2},ie=(y,L)=>-12+(ue(y+700,L)*1900+60)*Wt(-1900,-4300,L)*En(.42,1.05,Wt(150,2100,oi(y+260))),me=new Mt("#4b5a34"),Pe=new Mt("#38472a"),Ge=new Mt("#6d6a68"),xt=new Mt("#dfe4ea"),oe=p(new Jn({vertexColors:!0}),{key:"rough",c:"float r_=nn(vW.xz*.018)*.5+nn(vW.xz*.061+vW.y*.02)*.3+nn(vW.xz*.19)*.2;diffuseColor.rgb*=.62+.76*r_;"});if(x(d(new qt($(o?110:170,o?44:64,y=>y*5600,y=>-1750-3900*y,ie,(y,L,F,C,O)=>{let R=Ri(L*.008,C*.008);y.copy(me).lerp(Pe,R).lerp(Ge,qn(Wt(.86,.7,O),Wt(420,760,F+R*200))).lerp(xt,Wt(640,900,F+R*420)*Wt(.5,.74,O))}),oe),1),8),x(d(new qt($(100,84,(y,L)=>Math.sign(y)*oi(y)**1.5*En(520,2600,L),y=>-18-2300*y**2,Si,(y,L,F,C,O)=>{let R=Ri(L*.06,C*.06),H=Ri(L*.013+4,C*.013);y.set("#62733e").lerp(new Mt("#46562f"),R).lerp(new Mt("#7d7d48"),H*.5).lerp(new Mt("#8b7d5d"),Wt(.15,-1.1,F))}),p(new Jn({vertexColors:!0}),{key:"land",c:"float r_=nn(vW.xz*.35)*.5+nn(vW.xz*1.3)*.3+nn(vW.xz*4.)*.2;diffuseColor.rgb*=.66+.68*r_;"})),2),5),await _r(),n())return Ls();let ze=b(new vn({transparent:!0,depthWrite:!1,side:Tn,uniforms:{T:Cs,..._},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=position;p.x*=mix(1.25,.72,uv.y);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`uniform float T;varying vec2 u;varying vec3 w;${So}${xr}
void main(){float k=nn(vec2(u.x*26.,u.y*3.+T*.42))*.45+nn(vec2(u.x*64.,u.y*9.+T*.9))*.35+nn(vec2(u.x*9.,u.y*1.4+T*.25))*.2,e=smoothstep(0.,.35,u.x+k*.18-.09)*smoothstep(1.,.65,u.x-k*.18+.09),m=smoothstep(.22,0.,u.y);vec3 c=mix(vec3(.42,.52,.62),vec3(1.,.96,.9),smoothstep(.25,.75,k))*mix(zU,zI,.55);c+=zN*zN*mix(vec3(.10,.42,.85),vec3(.55,.25,.85),.5+.5*sin(w.y*.018-T*.35))*(.25+k)*1.25;gl_FragColor=vec4(haze(c,w-cameraPosition),e*mix(.25+.75*smoothstep(.3,.62,k),.5,m)*smoothstep(0.,.1,u.y)*smoothstep(1.,.985,u.y)*.9);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),Ze=(y,L,F,C,O,R=0)=>{let H=new qt(new xi(C,O),ze);H.position.set(y,L,F),H.rotation.y=R,d(H,1)},it={value:new Gt(0,0,0,0)},Oe=p(new ki({vertexColors:!0,envMap:G,envMapIntensity:.62,roughness:.6,metalness:0}),{key:"fac",vp:"attribute vec3 fa;varying vec3 vF;",v:"vF=fa;",fp:"varying vec3 vF;float gz=0.,ga=0.,wl=0.;vec3 gE=vec3(0.);uniform vec4 Fi;",off:"vec3(0.)",c:`if(vF.z>.5){float v=vF.y/3.6,u=vF.x/3.1,fv=fwidth(v),fu=fwidth(u),f=fract(v),far=smoothstep(.35,.95,fv),id=hh(vec2(vF.z,3.));
  float slab=mix(smoothstep(.80-fv,.80+fv,f)+smoothstep(.05+fv,.05-fv,f),.24,far),fin=mix(smoothstep(.43-fu,.43+fu,abs(fract(u)-.5)),.14,smoothstep(.35,.95,fu)),under=mix(smoothstep(.80,.42,f),.72,far);
  float big=nn(vec2(u*.11,v*.07)+vF.z*7.),cell=hh(floor(vec2(u,v))+vF.z),g=smoothstep(.60,.66,nn(vec2(u*.10+vF.z*9.,floor(v/4.)*1.7)))*smoothstep(.12,.3,fract(v/4.))*(.55+.45*cell),tech=smoothstep(.93,.96,fract(v/17.+id));
  float wall=max(max(slab,fin*.6),tech*.85);
  if(zW>.001){float fl=hh(vec2(floor(v),vF.z*31.)),rm=hh(floor(vec2(u*.34,v))+vF.z*13.),on=step(1.-zW*(.35+1.3*fl),rm),av=zW*.8,lt=mix(on*(.12+1.5*cell*cell),av*(.45+.35*big),far);vec3 wm=mix(vec3(1.,.56,.24),vec3(.80,.88,1.),step(.80,hh(vec2(floor(v*.5),vF.z*7.))));gE+=wm*lt*(1.-wall)*(1.-g*.8)*mix(.55,1.55,zN)*mix(.35+.65*f,.7,far);gE+=vec3(.35,.75,1.)*zN*tech*.55*(1.-far*.5);}vec3 gl=mix(vec3(.10,.145,.17),vec3(.20,.26,.29),big)*(.72+.56*mix(cell,.5,far));gz=(1.-wall)*(1.-g);
  vec3 wc=diffuseColor.rgb*(.86+.2*big)*(1.-.25*tech);vec3 gr=mix(vec3(.030,.050,.016),vec3(.115,.155,.048),mix(cell,.5,far));diffuseColor.rgb=mix(mix(gl*under,wc,wall),gr,g);ga=max(.0,1.-under)*(1.-wall)+g*.3;wl=wall;${Pp}}
 else if(vF.z>.1){gE+=(vF.z<.25?vec3(.55,.85,1.15):vF.z<.35?mix(vec3(1.3,.28,1.05),vec3(.25,.75,1.35),smoothstep(.2,.9,.5+.5*sin(vW.x*.05+T*.4))):vec3(1.2,.85,.5))*smoothstep(.15,1.,zN)*1.5;}
 else{diffuseColor.rgb*=.84+.3*nn(vW.xz*.5+vW.y*.7);vec3 dn=normalize(cross(dFdx(vW),dFdy(vW)));if(dn.y<-.8){vec2 g_=abs(fract(vW.xz/3.2)-.5);float aa=fwidth(vW.x/3.2)+fwidth(vW.z/3.2),ln=max(smoothstep(.48-aa,.49,g_.x),smoothstep(.48-aa,.49,g_.y))*(1.-smoothstep(.2,.6,aa));diffuseColor.rgb=vec3(.50,.50,.60)*(1.-.45*ln);gE+=vec3(.9,.78,.55)*(.5+1.6*zN)*smoothstep(.07,.05,length(g_))*(1.-smoothstep(.1,.4,aa));}}`,l:"float oc=1.-.6*ga;reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=oc*mix(.55,1.,sd);reflectedLight.directDiffuse*=1.-.45*ga;totalEmissiveRadiance+=gE;",u:{Fi:it},more:y=>{y.fragmentShader=y.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.10,gz);").replace("#include <metalnessmap_fragment>","float metalnessFactor=gz*.82;")}}),fe=(y,L,F,C=1)=>{let O=y.attributes.position,R=y.attributes.uv,H=O.count,Q=new Float32Array(H*3),ee=new Float32Array(H*3);jn.set(L);for(let pe=0;pe<H;pe++)Q.set([(R?R.getX(pe):0)*C,O.getY(pe),F],pe*3),ee.set([jn.r,jn.g,jn.b],pe*3);return y.setAttribute("fa",new Ut(Q,3)),y.setAttribute("color",new Ut(ee,3)),y.deleteAttribute("uv"),y.index?y.toNonIndexed():y},st=[],be=[],Ye=(y,L,F,C,O=0)=>y.forEach(R=>{R.rotateY(O),R.translate(L,F,C),st.push(R)}),Je=(y,L,F,C,O,R=1)=>be.push([y,L,F,C,O,R]),j=(y,L,F,C,O,R)=>{let H=[],Q=[],ee=[];for(let xe=0;xe<=F;xe++){let Te=xe/F,Ue=C(Te),tt=O*Te;for(let Pt=0;Pt<=L;Pt++){let rt=Pt/L*hn,at=Ue*R(rt,Te);if(H.push(Et(rt+tt)*at,Te*y,ft(rt+tt)*at),Q.push(Pt/L,Te),xe<F&&Pt<L){let bt=xe*(L+1)+Pt;ee.push(bt,bt+L+1,bt+1,bt+1,bt+L+1,bt+L+2)}}}let pe=new Bt;return pe.setAttribute("position",new dt(H,3)),pe.setAttribute("uv",new dt(Q,2)),pe.setIndex(ee),pe.computeVertexNormals(),pe},ve=["#b4afa5","#a9a59d","#bdb9b0","#9f9a93","#b3aca0"],ge=()=>1+zt()*.9,he=(y,L,F,C=0,O=0)=>fe(hs(y,y*.86,L,26).translate(C,F,O),"#a8a399",0),se=(y,L,F,C,O,R,H,Q=.3)=>{for(let ee=0;ee<O;ee++){let pe=zt()*hn,xe=C*y1(Ee(Q,1));Je(y+Et(pe)*xe,L,F+ft(pe)*xe,Ee(R,H),sn([0,1,2,4,4,7,7,zt()<.25?5:0]))}},qe=(y,L,F,C,O,R=0)=>{let H=sn(ve),Q=ge(),ee=Ue=>1+.17*Et(Ue*3),pe=Ue=>C*(1.18-.62*Ue**1.3+.12*ft(Ue*Qn)),xe=[0,.24,.5,.74,1],Te=[];for(let Ue=0;Ue<4;Ue++){let tt=xe[Ue],Pt=xe[Ue+1],rt=j(F*(Pt-tt)-9,33,8,at=>pe(tt+(Pt-tt)*at),O*(Pt-tt),ee);rt.rotateY(-O*tt),rt.translate(0,F*tt+(Ue?4:0),0),Te.push(fe(rt,H,Q,hn*C)),Ue&&(Te.push(he(pe(tt)*1.13,1.6,F*tt+3.4),fe(hs(pe(tt)*.55,pe(tt)*.55,9,20).translate(0,F*tt-1,0),"#6f6b66",0),he(pe(tt)*1.04,1.2,F*tt-5)),se(y,F*tt+4,L,pe(tt)*1.02,16,6,12,.62))}Te.push(fe(new Oa(C*.12,F*.16,8).translate(0,F*1.05,0),"#8d8a86",0)),Ye(Te,y,0,L,R),se(y,F-5,L,pe(1)*.9,10,6,10)},Ve=(y,L,F,C)=>{let O=sn(ve),R=[],H=ge();[[0,0,1,1],[1.5,.5,.8,.82],[-.9,1.35,.64,.78]].forEach(([Q,ee,pe,xe],Te)=>{let Ue=C*xe,tt=F*pe,Pt=Q*C*1.25,rt=ee*C*1.25;R.push(fe(j(tt,24,9,at=>Ue*(1.02-.22*at*at+.07*ft(at*7+Te)),.3,at=>1+.05*Et(at*2+Te)).translate(Pt,0,rt),O,H+Te*.02,hn*Ue),he(Ue*.92,2,tt,Pt,rt)),se(y+Pt,tt+1,L+rt,Ue*.72,7,5,9)});for(let Q of[.22,.42,.6]){let ee=F*Q;R.push(fe(qs(C*3.1,4.2,C*.7).rotateY(-.32).translate(C*.9,ee,C*.35),"#8f8b85",1.2,80),fe(qs(C*2.4,4.2,C*.6).rotateY(.96).translate(-C*.55,ee+7,C*.9),"#8f8b85",1.2,60));for(let pe=0;pe<9;pe++){let xe=Ee(-1.3,1.3);Je(y+C*.9+xe*C*.95,ee+2,L+C*.35+xe*C*.32,Ee(5,8),sn([4,7,0]))}}Ye(R,y,0,L)},Qe=(y,L,F,C,O)=>{let R=sn(ve),H=[],Q=ge();for(let ee=0;ee<C;ee++){let pe=ee*2.1,xe=F*(1-ee/C*.74),Te=Et(pe)*F*.13,Ue=ft(pe)*F*.13,tt=ee*O;H.push(fe(hs(xe*.93,xe*.95,O-2.2,32,!0).translate(Te,tt+O/2-1,Ue),R,Q,hn*xe),he(xe*1.06,2.2,tt+O-1.1,Te,Ue));let Pt=wi(26*xe/F)+8;for(let rt=0;rt<Pt;rt++){let at=zt()*hn,bt=xe*Ee(.86,1.02);Je(y+Te+Et(at)*bt,tt+O,L+Ue+ft(at)*bt,Ee(5,11),sn([0,1,2,4,7,7,7,5]))}}Ye(H,y,0,L)};qe(Ht.x,Ht.z,Ht.h,Ht.r,2.1),Ve(262,-900,408,25),Qe(-430,-800,92,11,11),qe(372,-1180,452,37,-2.2,1),Ve(-372,-1120,486,27),Qe(560,-860,84,9,11.5),qe(-70,-1460,520,38,2.4),Ve(190,-1560,500,30),qe(-610,-1330,430,36,-1.8,2),Ve(690,-1330,440,28),qe(-900,-1180,360,34,2),qe(930,-1120,380,33,1.9),Ve(-500,-1880,540,31),qe(470,-1700,510,36,2.5,.5),Qe(-150,-1060,66,7,11),Qe(250,-1260,78,8,11);for(let y=0;y<(o?110:190);y++){let L=Ee(-760,-1950),F=Ee(-1,1)*(500-L*.55),C=oi(F-55);if(C<175&&L>-1200)continue;let O=(zt()<.2?Ee(110,230):Ee(16,78))*En(.55,1,Wt(60,420,C)),R=Ee(11,24),H=Si(F,L);st.push(fe(j(O,14,qn(2,wi(O/30)),Q=>R*(1-.15*Q),Ee(-.4,.4),Q=>1+.13*Et(Q*2+y)).translate(F,H-1,L),sn(ve),ge(),hn*R),he(R*.9,1.4,H+O-1,F,L));for(let Q=0;Q<4;Q++){let ee=zt()*hn;Je(F+Et(ee)*R*.6,H+O-.6,L+ft(ee)*R*.6,Ee(4,8),sn([4,7,7])),Je(F+Et(ee)*R*1.6,H-.5,L+ft(ee)*R*1.6,Ee(9,16),sn([0,1,2]))}}if(await _r(),n())return Ls();{Ye([fe(new ri(138,12.5,12,88),"#b9b4aa",1.37,860),fe(new ri(138-13.5,1,4,72),"#8b8781",.2),fe(new ri(138+13.5,1,4,72),"#8b8781",.2)],55,168,-1080,.2),Ye([fe(hs(30,40,34,40),"#aaa59b",1.5,220),he(46,2.4,34)],55,0,-1080),se(55,35,-1080,42,30,8,14,.45);for(let O=0;O<90;O++){let R=Ee(.12,Qn-.12),H=Ee(-6,6);Je(55+Et(R)*(138+11.5)*.98,168+ft(R)*(138+11.5)-1,-1080+H-Et(R)*26,Ee(5,10),sn([0,4,7,7,1]))}Ze(55,164,-1078,30,260,.2),Ye([fe(qs(36,5,9),"#8b8781",0)],55,293,-1080,.2)}let ht=(y,L,F,C)=>{let O=new sr(C,9),R=O.attributes.position;for(let xe=0;xe<R.count;xe++){let Te=R.getX(xe),Ue=R.getY(xe),tt=R.getZ(xe),Pt=Math.atan2(tt,Te),rt=Ri(Pt*2.4+20,Ue/C*2.2,5),at=1+.24*Ri(Et(Pt)*2+5,ft(Pt)*2,4);R.setXYZ(xe,Te*at*(Ue>0?1:1-.3*rt*(-Ue/C)),Ue>0?Ue*.07:Ue*(.55+rt*1.9),tt*at*(Ue>0?1:1-.3*rt*(-Ue/C)))}O.computeVertexNormals();let H=fe(O,"#746a60",0),Q=H.attributes.color,ee=H.attributes.position,pe=Bp("#4d5f33");for(let xe=0;xe<ee.count;xe++){let Te=ee.getY(xe)>-C*.03,Ue=.62+.7*Ri(ee.getX(xe)/C*6,ee.getY(xe)/C*9+ee.getZ(xe)/C*4,3);Q.setXYZ(xe,(Te?pe[0]:Q.getX(xe))*Ue,(Te?pe[1]:Q.getY(xe))*Ue,(Te?pe[2]:Q.getZ(xe))*Ue)}st.push(H.translate(y,L,F)),se(y,L+C*.05,F,C*.98,62,C*.13,C*.3,.02),Ye([fe(j(C*.9,20,12,xe=>C*.12*(1-xe*.6),1.2,xe=>1+.12*Et(xe*3)),"#b4afa5",1.3,C)],y-C*.25,L,F),Ze(y+C*.4,L-C*1.05,F+C*1.1,C*.2,C*2.2)};ht(-132,300,-930,36),ht(590,400,-1350,50);let pt=[[62,-128,15],[88,-152,11],[-90,-170,14]];for(let[y,L,F]of pt){let C=Si(y,L);st.push(fe(hs(F*1.05,F*1.08,2,44).translate(y,C+.6,L),"#a8a399",0)),se(y,C+1.6,L,F*.72,16,3,7,0)}Ye([fe(hs(2.2,3,4200,8).translate(0,2100,0),"#8d8a86",0),fe(j(70,32,8,y=>46-26*y**.6,0,()=>1),"#aaa59b",1.4,260)],430,0,-1560);let z=(y,L,F,C)=>{let O=Si(y,L),R=[fe(j(F,14,14,H=>C*(.15-.07*Wt(0,.5,H)+.07*Wt(.78,1,H)),1.2,H=>1+.12*Et(H*5)),"#6c6259",0)];for(let H=0;H<26;H++){let Q=H/26*hn;R.push(fe(new bs(new _n([[.09,.5],[.15,.78],[.48,.95],[1,1.03]].map(([ee,pe])=>new N(Et(Q+pe*.8)*ee*C,pe*F,ft(Q+pe*.8)*ee*C))),7,.07,3),"#5d4a4c",.3))}for(let H of[1,.74,.48])R.push(fe(new ri(C*H,.07,3,36).rotateX(Qn/2).translate(0,F*(.955+.075*H),0),"#5d4a4c",.3));Ye(R,y,O,L);for(let H=0;H<54;H++){let Q=Ee(.04,.8),ee=zt()*hn,pe=C*(.15-.07*Wt(0,.5,Q))*1.02;Je(y+Et(ee)*pe,O+Q*F,L+ft(ee)*pe,Ee(.8,1.7),7,Ee(.75,1.05))}for(let H=0;H<44;H++){let Q=zt()*hn,ee=C*Ee(.15,.92);Je(y+Et(Q)*ee,O+F*(.94+.07*ee/C),L+ft(Q)*ee,Ee(.7,1.6),7,Ee(.8,1.1))}},Vt=[[-37,-46,27,9],[-50,-66,36,12],[45,-50,31,10.5],[66,-74,38,13],[-78,-60,30,10.5]];Vt.forEach(y=>z(...y));let ut=new _n([[-330,34,-150],[-170,27,-112],[-70,19,-98],[0,16,-92],[70,19,-100],[170,28,-128],[330,36,-170]].map(y=>new N(...y)));st.push(fe(new bs(ut,90,.5,6),"#a39f98",0),fe(new bs(new _n(ut.points.map(y=>y.clone().setY(y.y-.58))),90,.09,4),"#a39f98",.2));for(let y=1;y<16;y++){let L=ut.getPoint(y/16),F=bi(Si(L.x,L.z),0)-2;st.push(fe(hs(.3,.62,L.y-F,9).translate(L.x,(L.y+F)/2,L.z),"#a09c95",0))}let Ft=x(d(new qt(ur(st),Oe),1,2),7);if(st.forEach(y=>y.dispose()),await _r(),n())return Ls();let Le=p(new ki({color:"#9fb4b8",envMap:G,envMapIntensity:1.3,roughness:.06,metalness:.3,transparent:!0,opacity:.3,depthWrite:!1})),Zt=b(new nr({color:"#8d9698",wireframe:!0,transparent:!0,opacity:.5}));for(let[y,L,F]of pt){let C=new qt(new on(F,28,9,0,hn,0,Qn/2),Le),O=new qt(new sr(F*1.003,4),Zt);C.position.set(y,Si(y,L)+1,L),C.scale.y=.82,O.position.copy(C.position),O.scale.y=.82,d(C),d(O)}for(let y=0;y<2100*h;y++){let L=-44-620*zt()**1.7,F=qn(L,-300),C=Gp(F)+(zt()<.5?1:-1)*(Vp(F)+4+zt()**1.5*(200-L*.5)),O=Si(C,L);if(O<-.3||pt.some(([H,Q,ee])=>(C-H)**2+(L-Q)**2<ee*ee*1.7))continue;let R=Ri(C*.016,L*.016)>.5;Je(C,O-.2,L,R?Ee(9,19):Ee(7,15),sn(R?[3,6]:[0,0,1,1,2,4,zt()<.3?5:2]),Ee(.82,1.12))}for(let y=0;y<700*h;y++){let L=Ee(-680,-1900),F=Ee(-1,1)*(420-L*.6);Je(F,Si(F,L)-.5,L,Ee(11,20),sn([0,1,2,3,4,6]),Ee(.8,1.05))}for(let y=0;y<620*h;y++){let L=Ee(-2600,2600),F=Ee(-1950,-2700);Je(L,ie(L,F)-1,F,Ee(18,32),sn([3,6,6]),Ee(.7,1))}for(let y=0;y<90;y++){let L=Ee(-64,64),F=-32-zt()*3,C=Si(L,F);Je(L,C-.15,F,Ee(.9,2.2),7,Ee(.8,1))}for(let[y,L,F]of[[-52,24,2],[-49,21,1.4],[51,30,1.9],[47,34,1.5],[-31,13,1.1],[29,9,1.2],[38,-4,1.3],[-37,-6,1.4],[-18,40,1.1],[36,41,1.3]])for(let C=0;C<5;C++)Je(y+Ee(-2,2),-.1,L+Ee(-1.4,1.4),F*Ee(.7,1.25),7,Ee(.85,1.05));let ot=[1.02,1.136,1.515,1.02,1.184,1.133,1.02,1.538];{let y=It(-2,46,0),L=It(18,0,0),F=It(118,4,0),C=L.distanceToSquared(F);for(let O of be){if(O[1]>40||O[2]>-262||O[2]<-460)continue;let R=us(((O[0]-L.x)*(F.x-L.x)+(O[2]-L.z)*(F.z-L.z))/C,0,1);(Math.hypot(O[0]-ln.x,O[2]-ln.z)<53||Math.hypot(O[0]-y.x,O[2]-y.z)<24||Math.hypot(O[0]-En(L.x,F.x,R),O[2]-En(L.z,F.z,R))<24)&&(O[3]=.001)}}be.sort((y,L)=>L[2]-y[2]);let He=new ts,P=be.length,A=new Float32Array(P*4),Y=new Float32Array(P*4);He.setAttribute("position",new dt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),He.setIndex([0,1,2,0,2,3]),be.forEach(([y,L,F,C,O,R],H)=>{A.set([y,L,F,C],H*4),Y.set([O,zt()<.5?-1:1,R,ot[O]],H*4)}),He.setAttribute("iP",new $n(A,4)),He.setAttribute("iQ",new $n(Y,4)),He.instanceCount=P,a.generateMipmaps=!0,a.minFilter=is;let ye=b(new vn({uniforms:{M:{value:a},T:Cs,...S},...Op,vertexShader:`attribute vec4 iP,iQ;varying vec2 u;varying vec3 w;varying vec3 L;varying float ys;${pa}uniform float T;
void main(){float s=iP.w*iQ.w;vec3 d=cameraPosition-iP.xyz;vec2 r=normalize(vec2(d.z,-d.x));float sw=sin(T*.9+iP.x*.3+iP.z*.2)*.006*position.y*position.y;w=iP.xyz+vec3(r.x,0.,r.y)*(position.x*iQ.y+sw)*s+vec3(0.,position.y*s-.01*s,0.);ys=position.y;
 u=vec2((mod(iQ.x,4.)+.5+position.x*.985)/4.,(iQ.x<3.5?.5:0.)+(.004+position.y*.99)*.5);vec3 b=iP.xyz+vec3(0.,iP.w*.55,0.)+${Mo}*iP.w*.75;float l=shade(b)*.6+.4*shade(b+vec3(0.,iP.w*.3,0.));L=mix(vec3(.34,.42,.58)*zU,vec3(1.22,1.16,1.04)*zI,l)*iQ.z+glim(w)*1.3;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform sampler2D M;varying vec2 u;varying vec3 w;varying vec3 L;varying float ys;${xr}
void main(){vec4 c=texture2D(M,u);float f=max(fwidth(c.a),.0001),a=clamp((c.a-.42)/f+.5,0.,1.);if(a<.04)discard;gl_FragColor=vec4(haze(c.rgb*L*(.55+.45*smoothstep(-.02,.14,ys)),w-cameraPosition),a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),de=x(d(new qt(He,ye),1,2),4);if(de.frustumCulled=!1,await _r(),n())return Ls();let Re=(y,L,F,...C)=>{let O=new mi(y,L,F.length),R=new xn,H=new An,Q=new wt,ee=new N,pe=new N;return F.forEach((xe,Te)=>{Q.compose(ee.set(xe[0],xe[1],xe[2]),R.setFromEuler(H.set(0,xe[4]??zt()*hn,0)),pe.setScalar(xe[3])),O.setMatrixAt(Te,Q),xe[5]&&O.setColorAt(Te,jn.set(xe[5]))}),O.frustumCulled=!1,d(O,...C)},De=[[-25,14,1],[-34,30,1.12],[-19.5,33.5,.85],[32,14,1.05],[23.5,36,.9],[38,33,1.15],[-40,12,1],[44,14,1.05],[-20,-11,.95],[25,-12,1],[-45,-9,1.1],[44,-7,.95],[-2,-18,.72],[-30,-15,.8],[33,-17,.8],[58,2,1],[-58,18,1.1],[-62,-5,1],[62,26,1.1]];l.generateMipmaps=!0,l.minFilter=is;let re=p(new Jn({vertexColors:!0,map:l,side:Tn,alphaTest:.4,...Op}),{key:"leaf",flat:1,vs:1,off:`${Mo}*1.6`,v:"{vec3 o_=instanceMatrix[3].xyz;float y_=max(position.y-2.,0.);transformed.xz+=vec2(sin(T*1.1+o_.x+position.y*.5),cos(T*.9+o_.z+position.x*.4))*y_*.006;transformed+=.018*sin(T*3.1+position.zxy*3.+o_.x)*step(2.,position.y);}",l:"{float b_=max(dot(geometryViewDir,-directionalLights[0].direction),0.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*(.035+.12*b_*b_)*sd*vec3(1.05,1.1,.55);}"}),ce=p(new Jn({color:"#5d5045"}),{key:"bark",c:"diffuseColor.rgb*=.55+.9*nn(vec2(vW.x*9.+vW.z*9.,vW.y*1.6));"}),Ne=[];for(let[y,L]of[["oak",De.filter((F,C)=>C%2)],["ash",De.filter((F,C)=>!(C%2))]]){let F=L.map(([O,R,H],Q)=>[O,0,R,H,Q*1.9+O]),C=[Re(s.trees[y].wood,ce,F,3),Re(s.trees[y].leaf,re,F,3)];Ne.push({L:F,o:C,M:F.map((O,R)=>{let H=new wt;return C[0].getMatrixAt(R,H),H})})}let Ke=150,U=92,ae=14,_e=document.createElement("canvas");_e.width=o?1024:2048,_e.height=_e.width*U/Ke;{let y=_e.getContext("2d"),L=_e.width/Ke;y.scale(L,L),y.translate(Ke/2,U/2-ae),y.fillStyle="#5c6b39",y.fillRect(-80,-40,170,110);for(let R=0;R<3400;R++)y.fillStyle=sn(["#4c5b2e2e","#74804530","#43532930","#8580492a","#6d7a3f2e"]),y.beginPath(),y.ellipse(Ee(-76,76),Ee(-34,62),Ee(.4,3.4),Ee(.25,1.5),zt()*3,0,hn),y.fill();for(let[R,H,Q]of De){let ee=y.createRadialGradient(R,H,.2,R,H,3.4*Q);ee.addColorStop(0,"#3d3322d8"),ee.addColorStop(.35,"#4a402a90"),ee.addColorStop(1,"#4a402a00"),y.fillStyle=ee,y.fillRect(R-4,H-4,8,8)}let F=R=>{y.beginPath(),R.getPoints(60).forEach((H,Q)=>Q?y.lineTo(H.x,H.z):y.moveTo(H.x,H.z)),y.stroke()},C=(R,H)=>{y.lineWidth=R,y.strokeStyle=H,y.lineCap="round",Xn.forEach(F)};C(6.2,"#4a432c55"),C(5.1,"#453d2b90"),C(4.55,"#77736a"),C(4.2,"#98938a"),y.lineCap="butt";for(let[R,H,Q]of[[7.8,"#453d2b90",0],[7.2,"#8d897f",0],[6.5,"#4b4b4a",0],[5.9,"#c9c6bd",0],[5.66,"#4b4b4a",0],[.14,"#d8c27a",[1.6,1.2]]])y.lineWidth=R,y.strokeStyle=H,y.setLineDash(Q||[]),F(ma);y.setLineDash([]),y.lineCap="round";let O=(R,H)=>{y.beginPath(),y.arc(4,17.5,R,0,hn),y.fillStyle=H,y.fill()};O(8,"#453d2b80"),O(7.5,"#77736a"),O(7.2,"#98938a"),y.save(),y.lineCap="butt",y.strokeStyle="#6b675f70",y.lineWidth=.05;for(let R=2.9;R<7.2;R+=.62)y.beginPath(),y.arc(4,17.5,R,0,hn),y.stroke();for(let R=0;R<40;R++){let H=R/40*hn;y.beginPath(),y.moveTo(4+Et(H)*2.6,17.5+ft(H)*2.6),y.lineTo(4+Et(H)*7.1,17.5+ft(H)*7.1),y.stroke()}for(let R of Xn){if(R===Xn[4])continue;let H=R.getLength(),Q=wi(H/.62);for(let ee=0;ee<Q;ee++){let pe=ee/Q,xe=R.getPointAt(pe),Te=R.getTangentAt(pe);(xe.x-4)**2+(xe.z-17.5)**2<53||(y.beginPath(),y.moveTo(xe.x-Te.z*2.05,xe.z+Te.x*2.05),y.lineTo(xe.x+Te.z*2.05,xe.z-Te.x*2.05),y.stroke())}}for(let R=0;R<5200;R++){let H=sn(Xn).getPoint(zt());y.fillStyle=sn(["#00000014","#ffffff12","#5a503a18"]),y.beginPath(),y.ellipse(H.x+Ee(-2,2),H.z+Ee(-2,2),Ee(.1,.7),Ee(.08,.4),zt()*3,0,hn),y.fill()}y.restore()}let Ae=b(new Ss(_e));Ae.colorSpace=Rn,Ae.anisotropy=8;let Ce=document.createElement("canvas");Ce.width=Ce.height=512;{let y=Ce.getContext("2d");y.fillStyle="#4a4a4a",y.fillRect(0,0,512,512),y.lineCap="round";for(let L=0;L<5200;L++){let F=zt()*512,C=zt()*512,O=zt()*hn,R=Ee(8,26),H=52+150*(L/5200)*Ee(.6,1.1)|0;y.strokeStyle=`rgb(${H},${H},${H})`,y.lineWidth=Ee(1,2.4);for(let[Q,ee]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]])F+Q<-30||F+Q>542||C+ee<-30||C+ee>542||(y.beginPath(),y.moveTo(F+Q,C+ee),y.quadraticCurveTo(F+Q+Et(O)*R*.5,C+ee+ft(O)*R*.5,F+Q+Et(O+.5)*R,C+ee+ft(O+.5)*R),y.stroke())}}let ke=b(new Ss(Ce));ke.wrapS=ke.wrapT=Hr,ke.anisotropy=4;let mt=new qt(new xi(Ke,U).rotateX(-Qn/2),p(new Jn({map:Ae}),{key:"park",u:{Bt:{value:ke}},fp:"uniform sampler2D Bt;",c:"{float gm=smoothstep(1.02,1.14,diffuseColor.g/max(diffuseColor.r,.001)),b1=texture2D(Bt,vW.xz*.55).r,b2=texture2D(Bt,vW.zx*.171+.3).r,bl=b1*.65+b2*.35,n1=nn(vW.xz*.22),n2=nn(vW.xz*14.);vec3 g_=diffuseColor.rgb*(.42+1.35*bl)*(.84+.34*n1);g_=mix(g_,g_*vec3(1.18,1.05,.72),smoothstep(.55,.8,nn(vW.xz*.09+7.)));diffuseColor.rgb=mix(diffuseColor.rgb*(.86+.2*n2+.12*n1),g_,gm);}"}));if(mt.position.set(0,.02,ae),x(d(mt),2),await _r(),n())return Ls();let Me=(y,L,F)=>(ma._p||=ma.getPoints(90)).some(C=>(C.x-y)**2+(C.z-L)**2<(F+1.35)**2)||Xn.some(C=>(C._p||=C.getPoints(80)).some(O=>(O.x-y)**2+(O.z-L)**2<F*F))||(y-4)**2+(L-17.5)**2<(5.2+F)**2,W=(()=>{let y=[],L=[],F=[];for(let O=0;O<12;O++){let R=zt()*hn,H=Ee(-.24,.24),Q=Ee(-.24,.24),ee=Ee(.09,.24),pe=.011,xe=Et(R)*pe,Te=ft(R)*pe;y.push(H-xe,0,Q-Te,H+xe,0,Q+Te,H+Ee(-.09,.09),ee,Q+Ee(-.09,.09));for(let Ue=0;Ue<3;Ue++){L.push(0,1,0);let tt=Ue===2?1.5:.42;F.push(tt,tt,tt*.9)}}let C=new Bt;return C.setAttribute("position",new dt(y,3)),C.setAttribute("normal",new dt(L,3)),C.setAttribute("color",new dt(F,3)),C})(),le=(()=>{let y=[],L=[],F=[];for(let O=0;O<9;O++){let R=Ee(-.34,.34),H=Ee(-.34,.34),Q=Ee(.14,.32),ee=Ee(.022,.042);for(let pe=0;pe<5;pe++){let xe=pe/5*hn,Te=xe+1.05;y.push(R,Q-.006,H,R+Et(Te)*ee,Q+ee*.35,H+ft(Te)*ee,R+Et(xe)*ee,Q+ee*.35,H+ft(xe)*ee);for(let Ue=0;Ue<3;Ue++){L.push(0,1,0);let tt=Ue?1:.55;F.push(tt,tt,tt)}}y.push(R-.005,0,H,R+.005,0,H,R,Q,H);for(let pe=0;pe<3;pe++)L.push(0,1,0),F.push(.1,.16,.05)}let C=new Bt;return C.setAttribute("position",new dt(y,3)),C.setAttribute("normal",new dt(L,3)),C.setAttribute("color",new dt(F,3)),C})(),te=[],Se=[];for(let y=0;y<4200*h;y++){let L=46-62*zt()**1.5,F=Ee(-1,1)*(12+(56-L)*.62);Me(F,L,2.35)||te.push([F,0,L,Ee(.7,1.35),,sn(["#64753c","#76854a","#56682f","#857f4b"])])}for(let y=0;y<5200*h;y++){let L=Ee(-50,50),F=Ee(-26,42);if(Me(L,F,2.5)||!Me(L,F,5.4)||Ri(L*.1+3,F*.1,2)<.46)continue;let O=Ri(L*.05,F*.05+8,2);Se.push([L,0,F,Ee(.8,1.4),,O>.42?sn(["#b8567c","#cf8ba3","#d9cfd0"]):O>.33?sn(["#d2a63e","#d9c98d"]):sn(["#6a5ca8","#8d82bd","#5479b0"])])}let we=y=>`{vec3 o_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(T*1.5+o_.x*.5+o_.z*.3),cos(T*1.2+o_.z*.5))*${y}*position.y;}`;Re(W,p(new Jn({vertexColors:!0,side:Tn}),{key:"tuft",flat:1,vs:1,v:we(".22")}),te),Re(le,p(new Jn({vertexColors:!0,side:Tn}),{key:"bloom",flat:1,vs:1,v:we(".10")}),Se);let Be=(y,L,F=0,C=0,O=0,R=0)=>{y.index&&(y=y.toNonIndexed()),y.deleteAttribute("uv"),y.rotateY(R),y.translate(F,C,O);let H=Bp(L),Q=y.attributes.position.count,ee=new Float32Array(Q*3);for(let pe=0;pe<Q;pe++)ee.set(H,pe*3);return y.setAttribute("color",new Ut(ee,3)),y},Lt=[];{let y=[Be(hs(2.45,2.55,.46,48,!0),"#8b867d",4,.23,17.5),Be(new ri(2.36,.15,6,48).rotateX(Qn/2),"#a09b91",4,.47,17.5),Be(hs(.34,.5,.5,16),"#8b867d",4,.5,17.5)];Xn.slice(0,4).forEach((L,F)=>{for(let C=0;C<6;C++){let O=(C+.5)/6,R=L.getPoint(O),H=L.getTangent(O).normalize(),Q=R.x-H.z*2.75,ee=R.z+H.x*2.75,pe=Math.atan2(H.x,H.z);if(!(Xn.some(xe=>xe!==L&&xe.getPoints(40).some(Te=>(Te.x-Q)**2+(Te.z-ee)**2<6))||(Q-4)**2+(ee-17.5)**2<64)&&(Lt.push([Q,ee]),y.push(Be(hs(.035,.055,3.7,7),"#2f3336",Q,1.85,ee),Be(qs(.09,.05,.85),"#2f3336",Q,3.7,ee,pe+Qn/2),Be(qs(.06,.018,.6),"#ffe9c4",Q,3.67,ee,pe+Qn/2)),C%2===F%2)){let xe=R.x+H.z*2.95,Te=R.z-H.x*2.95,Ue=(tt,Pt,rt,at,bt)=>y.push(Be(tt,Pt,xe+Et(pe)*rt+ft(pe)*bt,at,Te-ft(pe)*rt+Et(pe)*bt,pe));for(let tt=0;tt<4;tt++)Ue(qs(.1,.035,1.8),"#7c6247",-.18+tt*.125,.45,0);for(let tt=0;tt<2;tt++)Ue(qs(.03,.1,1.8),"#7c6247",.27,.62+tt*.15,0);for(let tt of[-.7,.7])Ue(qs(.5,.43,.06),"#34383b",.03,.215,tt)}}});for(let L=0;L<46;L++){let F=L<30,C=F?Ee(-62,62):Ee(-46,46),O=F?Ee(-30.5,-33):Ee(-26,38),R=F?Ee(.3,1.1):Ee(.2,.5);if(!F&&Me(C,O,3.2)||F&&Hc.getPoints(60).some(ee=>Math.hypot(ee.x-C,ee.z-O)<R+1.7))continue;let H=new sr(R,2),Q=H.attributes.position;for(let ee=0;ee<Q.count;ee++){let pe=.62+.7*Xu(Q.getX(ee)/R*1.4+L*3,Q.getY(ee)/R*1.4+Q.getZ(ee)/R*1.1);Q.setXYZ(ee,Q.getX(ee)*pe*1.25,Q.getY(ee)*pe*.75,Q.getZ(ee)*pe)}H.computeVertexNormals(),y.push(Be(H,sn(["#6f6a62","#7c766c","#5f5b55"]),C,qn(Si(C,O),F?-1.7:0)-R*.12,O,zt()*6))}d(new qt(ur(y),w),3)}{let y=new qt(new Fa(2.32,40).rotateX(-Qn/2),p(new ki({color:"#1d3a3c",envMap:G,envMapIntensity:1.5,roughness:.08,metalness:.35}),{key:"pool",more:L=>{L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>","vec2 p_=vW.xz-vec2(4.,17.5);float r_=length(p_);vec2 g_=p_/max(r_,.05)*sin(r_*15.-T*7.+nn(p_*3.)*3.)*.10*exp(-r_*.35)+(vec2(nn(p_*7.+T),nn(p_*7.-T+9.))-.5)*.22;vec3 normal=normalize((viewMatrix*vec4(g_.x,1.,g_.y,0.)).xyz);vec3 nonPerturbedNormal=normal;")}}));y.position.set(4,.4,17.5),d(y)}{let y=document.createElement("canvas");y.width=300,y.height=184;let L=y.getContext("2d");L.fillStyle="#000",L.fillRect(0,0,300,184),L.globalCompositeOperation="lighter";let F=(O,R,H,Q,ee)=>{let pe=(O+75)*2,xe=(R+32)*2,Te=L.createRadialGradient(pe,xe,0,pe,xe,H*2);Te.addColorStop(0,`rgba(${ee},${Q})`),Te.addColorStop(.35,`rgba(${ee},${Q*.42})`),Te.addColorStop(1,`rgba(${ee},0)`),L.fillStyle=Te,L.fillRect(pe-H*2,xe-H*2,H*4,H*4)};Lt.forEach(([O,R])=>F(O,R,10,.62,"255,176,92")),F(4,17.5,9,.55,"90,190,255");for(let O=-6;O<=6;O++)F(O*12,ma.getPoint(us((105-O*12)/210,0,1)).z,9,.3,"190,210,255");let C=b(new Ss(y));C.flipY=!1,_.zL.value=C}let vt=(()=>{let y=[],L=[],F=(R,H,Q,ee,pe,xe=1,Te=0)=>{y.push(R,H,Q,ee),L.push(...pe.map(Ue=>Ue*xe),Te)};Lt.forEach(([R,H])=>F(R,3.6,H,1.15,[1,.66,.3],.42));for(let[R,H,Q,ee]of Vt){let pe=Si(R,H);for(let xe=0;xe<18;xe++){let Te=xe/18*hn,Ue=xe%3?[1,.3,.85]:[.35,.75,1];F(R+Et(Te)*ee*.96,pe+Q*1.03,H+ft(Te)*ee*.96,1.2,Ue,.5)}for(let xe=0;xe<7;xe++)F(R,pe+Q*(.1+xe*.11),H+ee*.17,1.7,xe%2?[.9,.25,1]:[.3,.6,1],.3)}for(let[R,H,Q]of[[Ht.x,Ht.z,Ht.h],[372,-1180,452],[-70,-1460,520],[-610,-1330,430],[470,-1700,510],[-900,-1180,360],[930,-1120,380]])F(R,Q*1.13,H,6-H*.006,[1,.06,.03],.9,1);for(let[R,H,Q]of pt)F(R,Si(R,H)+Q*.35,H,Q*1.25,[1,.72,.36],.34);for(let R=0;R<60*(o?.5:1);R++)F(Ee(-34,34),Ee(.3,1.7),Ee(-26,34),.1,[.75,1,.25],1.5,2+zt()*8);let C=new ts;C.setAttribute("position",new dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),C.setIndex([0,1,2,0,2,3]),C.setAttribute("iP",new $n(new Float32Array(y),4)),C.setAttribute("iK",new $n(new Float32Array(L),4)),C.instanceCount=y.length/4;let O=new qt(C,b(new vn({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:no,blendSrc:lr,blendDst:lr,uniforms:{T:Cs,zN:_.zN},vertexShader:"attribute vec4 iP,iK;uniform float T,zN;varying vec2 u;varying vec3 c;void main(){u=position.xy;vec3 p=iP.xyz;float k=iK.b>iK.g*.9&&iK.w<.5?smoothstep(.15,1.,zN):zN*.8;if(iK.w>1.5){p+=vec3(sin(T*.5+iK.w*9.),.5*sin(T*.8+iK.w*5.),cos(T*.42+iK.w*7.))*vec3(1.6,.5,1.6);k*=smoothstep(.1,.9,sin(T*1.7+iK.w*11.))*step(.6,zN);}else if(iK.w>.5)k*=.25+.75*smoothstep(-.2,.6,sin(T*2.1+p.x));c=iK.rgb*k;vec4 v=viewMatrix*vec4(p,1.);float r=max(iP.w,-v.z*.0022);v.xy+=u*r;v.z+=min(r,1.);gl_Position=k<.02?vec4(2.,2.,2.,1.):projectionMatrix*v;}",fragmentShader:`varying vec2 u;varying vec3 c;void main(){float l=length(u);if(l>1.)discard;gl_FragColor=vec4(c*(pow(1.-l,2.6)+1.6*pow(max(0.,1.-l*3.4),2.)),0.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})));return O.frustumCulled=!1,O.renderOrder=27,d(O,1)})(),St=d(new mi(new on(.014,4,3).scale(1,8,1),b(new nr({color:"#dfeaf0",transparent:!0,opacity:.34,depthWrite:!1})),420));if(St.frustumCulled=!1,await _r(),n())return Ls();let kt=b(new Gn(256,256)),lt=new kn,rn=new wt;lt.layers.set(1);let Sn=b(new vn({uniforms:{R:{value:kt.texture},TM:{value:rn},T:Cs,P:{value:new Gt(0,0,-99,0)},...S},vertexShader:"uniform mat4 TM;varying vec3 w;varying vec4 q;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=TM*p;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D R;uniform float T;uniform vec4 P;varying vec3 w;varying vec4 q;${So}${xr}${pa}
vec2 wv(vec2 p){return vec2(nn(p)-.5,nn(p+37.2)-.5);}
void main(){vec2 p=w.xz;vec3 D=w-cameraPosition;float d=length(D);vec2 g=wv(p*vec2(.16,.42)+T*vec2(.10,.22))*.9+wv(p*vec2(.5,1.15)-T*vec2(.22,.30))*.55*smoothstep(260.,60.,d)+wv(p*vec2(1.7,3.1)+T*.7)*.4*smoothstep(95.,30.,d);g*=mix(.35,1.,smoothstep(.3,.7,nn(p*.021+T*.012)));
 float pr=length(p-P.xy),pa=T-P.z;g+=sin(pr*2.-pa*9.)*exp(-pr*.12-pa*1.1)*step(pr,pa*9.)*step(0.,pa)*.8;
 vec3 N=normalize(vec3(g.x*.16,1.,g.y*.16)),V=-D/d;float f=.025+.975*pow(1.-max(dot(N,V),0.),5.);vec2 u=q.xy/q.w+g*vec2(.010,.034)*(1.+22./d);vec3 rf=texture2D(R,u).rgb*.5+texture2D(R,u+vec2(0.,.012)).rgb*.3+texture2D(R,u+vec2(0.,.03)).rgb*.2;
 float s=shade(vec3(w.x,w.y+.4,w.z)),sp=(1.+zN*(1.-zN)*2.)*pow(max(dot(reflect(-${Mo},N),V),0.),240.)*s;vec3 deep=mix(vec3(.012,.040,.045),vec3(.030,.085,.080),.5+g.x)*mix(zU,zI,s)*(.55+.45*s);
 vec3 c=mix(deep,rf,clamp(f*1.25+.10,0.,.94))+sp*vec3(3.,2.5,1.8)*zH;gl_FragColor=vec4(haze(c,D),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),Yn=new qt(new xi(460,250).rotateX(-Qn/2),Sn);Yn.position.set(0,bo,-152),x(d(Yn),3);let Ii=()=>{lt.fov=m.fov,lt.aspect=m.aspect,lt.near=2,lt.far=12e3,lt.updateProjectionMatrix();let y=new N(0,0,-1).applyQuaternion(m.quaternion);lt.position.set(m.position.x,2*bo-m.position.y,m.position.z),lt.up.set(0,1,0),lt.lookAt(lt.position.x+y.x,lt.position.y-y.y,lt.position.z+y.z),lt.updateMatrixWorld(),rn.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(lt.projectionMatrix).multiply(lt.matrixWorldInverse),u.toneMapping=0,u.setRenderTarget(kt),u.clear(),u.render(f,lt),u.setRenderTarget(null),u.toneMapping=sa},li={},ci=(y,L,F,C,O,R,H,Q,ee)=>{let pe=new rr(-F,F,C,-C,1,R),xe=li[y];if(!xe){let Te=new zi(O,O,vi);xe=li[y]=b(new Gn(O,O,{depthTexture:Te})),Te.minFilter=Te.magFilter=nn}return H.value=E,pe.position.copy(_.zS.value).multiplyScalar(R/2).add(L),pe.lookAt(L),pe.layers.set(y),pe.updateMatrixWorld(),u.setRenderTarget(xe),u.clear(),u.render(f,pe),u.setRenderTarget(null),Q.value=new wt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-ee/R,0,0,0,1).multiply(pe.projectionMatrix).multiply(pe.matrixWorldInverse),()=>{H.value=xe.depthTexture}},Fn=()=>{for(let F of Ne)for(let C of F.o)F.M.forEach((O,R)=>C.setMatrixAt(R,O)),C.count=F.M.length,C.instanceMatrix.needsUpdate=!0;Jc="";let y=ci(3,new N(2,2,7),70,40,o?1024:2048,320,S.shA,{set value(F){Fn.a=F}},.22),L=ci(2,new N(0,120,-1e3),1250,720,2048,5200,S.shB,{set value(F){Fn.b=F}},5);y(),L(),S.mA.value.copy(Fn.a),S.mB.value.copy(Fn.b)},Pi=["#b9b7b0","#8c9198","#3f4954","#6b7466","#a08f78","#d6d3ca","#55606e","#7f6a5c","#9aa5a4","#a3483f","#c79a45","#3f7077"],Li=["#2c333d","#4a4f55","#7c7466","#3b4a60","#5a5148","#8b8980","#232629"],Ao=["#7d5a3c","#b3a07e","#33291f","#7a5636","#bfae94"],ga={value:s.tex},To={value:new Fe(s.W,s.H)},Xc="vec3 un(float v){vec3 c=vec3(floor(v/65536.),mod(floor(v/256.),256.),mod(v,256.))/255.;return pow(c,vec3(2.2));}",vr=b(new ki({roughness:.8,envMap:G,envMapIntensity:.45}));M.push(vr),vr.onBeforeCompile=y=>{Object.assign(y.uniforms,S,{tA:ga,tS:To}),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
${Pu}${pa}${Xc}attribute vec2 iT;varying vec3 vW;varying vec4 vC;varying vec2 vR;varying float vL;`).replace("#include <beginnormal_vertex>","vec3 P0=position,N0=normal;skin(P0,N0);vec3 cc=col.rgb*col.rgb;float rg=jw.w;if(rg>.5&&rg<1.5)cc*=2.*un(iT.x);else if(rg>1.5&&rg<2.5)cc*=2.*un(iT.y);vC=vec4(cc,col.a);vR=vec2(rg>6.5?.5:rg>5.5?.16:rg>4.5?.38:rg>3.5?.7:rg<.5?.6:.92,rg>6.5?1.:0.);vec3 o_=instanceMatrix[3].xyz+vec3(0.,.9,0.);vL=o_.y>6.?1.:.4*shade(o_)+.3*shade(o_+vec3(.3,.5,.2))+.3*shade(o_+vec3(-.3,-.3,-.2));vec3 objectNormal=N0;").replace("#include <begin_vertex>","vec3 transformed=P0;").replace("#include <fog_vertex>","vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
${xr}varying vec3 vW;varying vec4 vC;varying vec2 vR;varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC.rgb;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vR.x;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vC.rgb*vR.y*(1.6+3.*zN);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float ao=vC.a*vC.a;reflectedLight.directDiffuse*=vL*mix(.5,1.,vC.a);reflectedLight.directSpecular*=vL;reflectedLight.directDiffuse+=diffuseColor.rgb*glim(vW)*mix(.4,1.,vC.a);reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);`)},vr.customProgramCacheKey=()=>"act";let Eo=b(new vn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,stencilWrite:!0,stencilRef:1,stencilFunc:lu,stencilZPass:ou,uniforms:{...S,tA:ga,tS:To},vertexShader:`${Pu}${pa}varying float a;void main(){vec3 P0=position,N0=normal;skin(P0,N0);vec4 w=modelMatrix*instanceMatrix*vec4(P0,1.);vec3 o=instanceMatrix[3].xyz+vec3(0.,.6,0.);a=shade(o);float fl=instanceMatrix[3].y>1.5?instanceMatrix[3].y:0.;float h=max(w.y-fl,0.);w.xz-=zS.xz/max(zS.y,.2)*h;w.y=fl+.035;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"uniform float zN;varying float a;void main(){gl_FragColor=vec4(.018,.026,.035,.60*a*(1.-.35*zN));if(a<.02)discard;}"})),T=(y,L,F,C={})=>{let O=s.m[y],R=new Bt;for(let[at,bt]of Object.entries(O.g.attributes))R.setAttribute(at,bt);R.setIndex(O.g.index);let H=new mi(R,vr,L),Q=at=>{let bt=new $n(new Float32Array(L*4),4);return bt.setUsage(rs),R.setAttribute(at,bt),bt},ee=Q("iB"),pe=Q("iC"),xe=Array.from({length:L},(at,bt)=>F(bt)),Te=new Float32Array(L*2);xe.forEach((at,bt)=>{Te[bt*2]=jn.set(at.c?.[0]||"#999").getHex(),Te[bt*2+1]=jn.set(at.c?.[1]||"#555").getHex()});let Ue=new $n(Te.slice(),2);Ue.setUsage(rs),R.setAttribute("iT",Ue);let tt=null;if(H.instanceMatrix.setUsage(rs),H.frustumCulled=!1,d(H),C.sh!==0){let at=new Bt;for(let[wn,Zn]of Object.entries(R.attributes))at.setAttribute(wn,Zn);at.setIndex(O.low);let bt=new mi(at,Eo,L);bt.instanceMatrix=H.instanceMatrix,bt.frustumCulled=!1,bt.renderOrder=-1,d(bt),tt=bt}let Pt=O.c[C.a||"walk"],rt=O.c[C.b||"wave"]||O.c.idle;return xe.forEach((at,bt)=>{ee.setXYZW(bt,Pt?.y||0,Pt?.f||0,0,0),pe.setXYZW(bt,rt?.y||0,rt?.f||0,0,0)}),{o:H,b:ee,c:pe,U:xe,main:Pt,alt:rt,t:Te,tb:Ue,shade:tt,idle:(C.b||"wave")==="wave"&&O.c.idle}},V=()=>[sn(Pi),sn(Li)],J=(y={})=>({p:Xn[wi(zt()*5)],s:zt(),d:zt()<.5?1:-1,v:Ee(1.05,1.45),off:Ee(-1.5,1.5),k:1,w:0,ph:zt()*9,c:V(),...y}),Z=(y,L)=>J({mate:y,p:y.p,s:y.s,d:y.d,v:y.v,off:y.off>0?y.off-.78:y.off+.78,...L}),K={m1:1,m2:.95,m3:.9,w1:1.07,w2:1,w3:.95,k1:.94,k2:.96,droid1:1.02,droid2:.98},We={k1:1.02,k2:1},je=[],Ie=(y,L,F)=>{let C=T(y,qn(1,wi(L*h+.5)),O=>{let R=F(O);return R.k=K[y]*Ee(.97,1.03),R.st=(We[y]||1.42)*R.k,R});return C.hi=1,je.push(C),C},Xe=Ie("m1",8,()=>J()),ct=Ie("m2",6,()=>J()),gt=Ie("m3",6,()=>J()),Ct=Ie("w1",7,y=>y<4?Z(Xe.U[y%Xe.U.length]):J()),nt=Ie("w2",7,y=>y<3?Z(ct.U[y%ct.U.length]):J()),Rt=Ie("w3",6,y=>y<2?Z(gt.U[y%gt.U.length]):J()),en=Ie("k1",4,y=>Z(Ct.U[y%Ct.U.length],{off:Ct.U[y%Ct.U.length].off*.4})),Qt=Ie("k2",4,y=>Z(nt.U[(y+2)%nt.U.length])),$t=Ie("droid1",10,y=>y<4?Z(Rt.U[y%Rt.U.length]):J()),pn=Ie("droid2",7,y=>y<3?Z(Xe.U[(y+4)%Xe.U.length]):J()),et=T("dogbot",6,y=>y<3?Z(en.U[y%en.U.length],{st:.72}):J({st:.72,v:Ee(.9,1.3)})),mn=T("carrier",3,y=>J({st:1.5,v:.85,p:Xn[[4,1,0][y]],s:[.3,.62,.1][y],off:[1,-1.2,1][y]})),Xt=T("dog",6,y=>{let L=[Xe,ct,Ct,nt,Rt,gt][y].U.at(-1);return J({mate:L,c:[Ao[y%5],"#333"],k:Ee(.85,1.15),st:.72,p:L.p,s:L.s+.016*L.d,d:L.d,v:L.v,off:L.off+.5})}),Vi=y=>J({p:zp[y%4],loop:1,v:Ee(.5,.7),d:y%4===1?-1:1,s:y%4*.25+wi(y/4)*.11,off:Ee(-.9,.9),k:Ee(.95,1.05),st:.95,rest:1}),gn=T("stag",2,y=>Vi(y*2),{b:"idle"}),Ys=T("doe",7,y=>({...Vi(y+1),k:y>4?.62:Ee(.9,1),st:y>4?.6:.92}),{b:"idle"}),hi=T("eleph",3,y=>J({p:Hc,s:.36+y*.075,d:1,v:.62,off:0,k:[1.02,.94,.48][y],st:[1.94,1.8,.92][y]}),{b:"idle"}),Hi=T("m2",4,()=>J({v:Ee(3,4.2),off:Ee(-.6,.6),glide:1,k:.95}),{a:"idle"}),Nt=d(new mi(Be(new on(1,16,8).scale(.24,.035,.52),"#3b4043"),p(new ki({vertexColors:!0,roughness:.35,envMap:G,envMapIntensity:.6}),{key:"std"}),4));Nt.frustumCulled=!1;let un=(y,L,F,C,O,R,H)=>[y+Et(H)*C,L+ft(H*2+y)*R,F+ft(H)*O],ei=[[2,17,0,32,20,3,.1],[-16,30,-60,62,34,5,.066],[30,46,-120,92,50,8,.048],[0,66,-210,150,60,10,.034]],Jt=T("bird",wi(58*h)+8,y=>({f:ei[y%8<2?0:y%8<5?1:y%8<7?2:3],a:y%3*2.1+zt()*.5,o:[Ee(-4,4),Ee(-2,2),Ee(-4,4)],k:Ee(.85,1.1),ph:zt()*9,fl:Ee(1.3,1.8)}),{b:"idle",sh:0}),cn=T("drone",11,y=>({f:ei[y%3],a:y%3*2.1+.7+zt()*.6,o:[Ee(-3,3),Ee(-3,1),Ee(-3,3)],k:1}),{sh:0}),ti=T("pod",wi(13*h)+3,y=>({p:kp[y%3],s:zt(),v:[16,42,38][y%3]*Ee(.9,1.1),y:Ee(-2,2),k:[1,1.5,1.3][y%3]}),{sh:0}),yr=T("train",6,y=>({i:y}),{sh:0}),qu=T("ship",1,y=>({i:y}),{sh:0}),Co=T("swan",7,y=>({a:y*.9,r:6+y*1.6,k:Ee(1,1.15),ph:zt()}),{a:"idle",sh:0});[...Xn,...zp,Hc,...kp,ut].forEach(y=>{y.arcLengthDivisions=80,y._L=y.getLength()});let Di=Dp({LG:_,put:d,keep:b,lit:p,T:Cs,NOISE:So,AIR:xr,SG:Mo,env:G,WY:bo,H:Si,road:ma,weak:o}),bn=Ci-5,Mr=Bu(0),Ro=!1,On=null,Yu=!1,qc=matchMedia("(prefers-reduced-motion: reduce)").matches,Io=new Set([$t,pn,et,mn]),Wp=new Set(je.filter(y=>!Io.has(y))),Zu=ma.getPoints(160),Xp=y=>{let L=Zu[0],F=1e9;for(let C of Zu){let O=oi(C.x-y);O<F&&(F=O,L=C)}return L.z},Po={},Yc=[...je,et,mn,Xt,gn,Ys,hi,Hi],$u=new wt,qp=new xn,Yp=new An(0,0,0,"YXZ"),Lo=new N,fs=new N,Sr=new N,Ai=y=>y-wi(y),Wi=(y,L,F,C,O,R,H,Q=0,ee=0)=>{$u.compose(Lo.set(F,C,O),qp.setFromEuler(Yp.set(Q,R,ee)),Sr.set(H,H,H)),y.setMatrixAt(L,$u)},Zs=y=>{y.o.instanceMatrix.needsUpdate=y.b.needsUpdate=!0},Ju=Fp({crowd:T,put:d,keep:b,lit:p,show:Di,T:Cs,set:Wi,done:Zs,clips:{droid1:s.m.droid1.c,dogbot:s.m.dogbot.c,carrier:s.m.carrier.c},weak:o});Di.kit.hook=y=>Ju.step(y,!!On&&!!On[5]),Di.all.push(...Ju.all.slice(1));let Ku=new ji,Zc=new Qi,Zp=new wt,$c=(y,L,F,C)=>(Zc.center.set(y,L,F),Zc.radius=C,Ku.intersectsSphere(Zc)),Jc="",$p=()=>{Ku.setFromProjectionMatrix(Zp.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse));let y=Ne.map(L=>L.L.map(([F,,C,O])=>$c(F,5*O,C,8*O)?1:0).join("")).join("/");if(y!==Jc){Jc=y;for(let L of Ne)for(let F of L.o){let C=0;L.L.forEach(([O,,R,H],Q)=>{$c(O,5*H,R,8*H)&&F.setMatrixAt(C++,L.M[Q])}),F.count=C,F.instanceMatrix.needsUpdate=!0}}},Jp=(y,L,F)=>y+Math.atan2(ft(L-y),Et(L-y))*F,Qu=(y,L)=>{$p();for(let C of Yc){let O=0;C.U.forEach((R,H)=>{let Q=1,ee=0,pe=1;Io.has(C)&&([ee,pe]=Np(bn,Ro,R),ee>0&&(Q=0,pe<0&&R.mate&&(R.s=R.mate.s,R.d=R.mate.d))),R.rest&&(Q=Wt(-.15,.2,ft(y*.17+R.ph))),R.w=qn(0,R.w-L);let xe=Wt(0,.35,R.w),Te=Wp.has(C)?us(Mr.alarm*1.6-R.ph*7.3%1*.6,0,1):0;Q*=(1-xe)*(1-Te),R.p===Xn[2]||R.p===Xn[3]?(R.s+=R.d*R.v*Q*L/R.p._L,R.s>1?(R.s=2-R.s,R.d=-1):R.s<0&&(R.s=-R.s,R.d=1)):R.s=Ai(R.s+R.d*R.v*Q*L/R.p._L),R.p.getPointAt(R.s,fs);let Ue=R.p.getTangentAt(R.s,Sr),tt=Math.atan2(Ue.x*R.d,Ue.z*R.d),Pt=R.p===Xn[4]&&!R.loop?En(R.off*1.5,R.off<0?-4.5:6.3,Io.has(C)?0:Mr.yield):R.off,rt=fs.x-Ue.z*Pt,at=fs.z+Ue.x*Pt,bt=(rt-4)*Ue.x+(at-17.5)*Ue.z,wn=(at-17.5)*Ue.x-(rt-4)*Ue.z,Zn=R.off<0?-1:1,Ds=R.p===Xn[0]&&!R.loop?(Zn*qn(Zn*wn,3.7)-wn)*Wt(7,2.4,oi(bt)):0,Cn=rt-Ue.z*Ds,fn=at+Ue.x*Ds,ni=0;ee>0?((R.x0===void 0||pe<0&&R.mate)&&(R.x0=Cn,R.z0=fn),Up(R,ee,Xp,Po),Cn=Po.x,fn=Po.z,ni=Wt(0,1.5,ee)):R.x0=void 0;let ds=R.p===Hc||R.loop||R.p===Xn[2]||R.p===Xn[3]?1:Wt(0,.03,R.s)*Wt(1,.97,R.s),th=R.k*qn(ds,.001),nh=ni&&s.m[C===et?"dogbot":C===mn?"carrier":"droid1"].c.run;ni?(R.q=Ai((R.q??R.ph)+oi(ee-(R.aw??ee))/nh.l),R.aw=ee):(R.aw=void 0,R.q=Ai((R.q??R.ph)+R.v*Q*L/(R.st||1))),R.x=Cn,R.z=fn,R.ry??=tt;let Uo=(xe>0?0:Te>.5?Math.atan2(Ht.x-Cn,Ht.z-fn)+(R.ph*13%1-.5)*.3:ni?Po.ry+(pe<0?Qn:0):tt)-R.ry;if(Uo=Math.atan2(ft(Uo),Et(Uo)),R.ry+=Uo*bi(1,L*6),!(Do<.56&&H%2||!$c(Cn,1,fn,C===hi?7:4))){if(C.tb.setXY(O,C.t[H*2],C.t[H*2+1]),Wi(C.o,O,Cn,R.glide?.3+ft(y*2+R.ph)*.03:0,fn,R.ry,th,R.glide?.06:0),R.glide&&Wi(Nt,O,Cn,.27+ft(y*2+R.ph)*.03,fn,R.ry,1),ni){C.b.setX(O,nh.y),C.b.setY(O,nh.f),C.b.setZ(O,R.q),C.b.setW(O,0),O++;return}if(Io.has(C)&&(C.b.setX(O,C.main.y),C.b.setY(O,C.main.f)),C.b.setZ(O,R.glide?Ai(y/3.2+R.ph):R.q),C.b.setW(O,C.alt?R.rest?1-Q:qn(xe,Te):0),C.c.setZ(O,Te>xe&&C.idle?Ai(y/C.idle.d+R.ph):Ai(y/(C.alt?.d||1)+R.ph)),C.idle){let af=Te>xe?C.idle:C.alt;C.c.setX(O,af.y),C.c.setY(O,af.f)}O++}}),C.o.count=O,C.shade&&(C.shade.count=O),C===Hi&&(Nt.count=O),Zs(C),C.c.needsUpdate=C.tb.needsUpdate=!0}Nt.instanceMatrix.needsUpdate=!0;for(let C of[Jt,cn])C.U.forEach((O,R)=>{let[H,Q,ee,pe,xe,Te,Ue]=O.f,tt=y*Ue+O.a+Rs*.25,Pt=1+Rs*.8,rt=un(H,Q+Rs*6,ee,pe,xe,Te,tt),at=un(H,Q+Rs*6,ee,pe,xe,Te,tt+.02),bt=ft(y*1.3+R)*.4;if(C===cn){let wn=Wt(7.5+R*.2,14+R*.2,bn)-Wt(25.5+R*.15,33+R*.15,bn);if(wn>0){let Zn=y*.22+R*.571,Ds=36+R%3*7,Cn=Ht.x+Et(Zn)*Ds,fn=Un-44+R*9.5,ni=Ht.z+ft(Zn)*Ds,ds=ft(wn*Qn)*18;Wi(C.o,R,En(rt[0]+O.o[0],Cn,wn),En(rt[1]+O.o[1]+bt,fn,wn)+ds,En(rt[2]+O.o[2],ni,wn),Jp(Math.atan2(Ht.x-rt[0],Ht.z-rt[2])+(bn>20?Qn:0),Math.atan2(Ht.x-Cn,Ht.z-ni),Wt(.72,1,wn)),O.k*(1+wn),.1,0);return}}Wi(C.o,R,rt[0]+O.o[0]*Pt,rt[1]+O.o[1]*Pt+bt,rt[2]+O.o[2]*Pt,Math.atan2(at[0]-rt[0],at[2]-rt[2]),O.k,C===Jt?-Math.atan2(at[1]-rt[1],Math.hypot(at[0]-rt[0],at[2]-rt[2])):.1,-.22),C===Jt&&(O.q=Ai((O.q??O.ph)+L*O.fl*(1+Rs)),C.b.setZ(R,O.q),C.b.setW(R,(1-Wt(-.2,.4,ft(y*.5+O.ph)))*(1-Rs)),C.c.setZ(R,Ai(y*.25+O.ph)))}),Zs(C),C.c.needsUpdate=C===Jt;ti.U.forEach((C,O)=>{C.s=Ai(C.s+C.v*L/C.p._L),C.p.getPointAt(C.s,fs);let R=C.p.getTangentAt(C.s,Sr),H=R.x,Q=R.y,ee=R.z,pe=Wt(0,.04,C.s)*Wt(1,.96,C.s),xe=C.p.getTangentAt(bi(1,C.s+.03),Sr);Wi(ti.o,O,fs.x+C.y,fs.y+C.y+ft(y*.6+O)*.4,fs.z,Math.atan2(H,ee),C.k*qn(pe,.001),-Math.asin(us(Q,-1,1))*.6,us((ee*xe.x-H*xe.z)*-4,-.4,.4))}),Zs(ti);let F=Ai(y/26)*1.25-.1;yr.U.forEach((C,O)=>{let R=F-O*10.5/ut._L,H=us(R,0,1),Q=ut.getPointAt(H,fs),ee=ut.getTangentAt(H,Sr);Wi(yr.o,O,Q.x,Q.y+2.1,Q.z,Math.atan2(ee.x,ee.z),R>0&&R<1?1:.001,-Math.asin(ee.y))}),Zs(yr);{let C=y*.006+2.2;Wi(qu.o,0,Et(C)*420-40,236+ft(y*.2)*2,-760+ft(C)*130,Math.atan2(-ft(C)*420,Et(C)*130),1.15,0,ft(y*.2)*.02),Zs(qu)}Co.U.forEach((C,O)=>{let R=y*.03+C.a;Wi(Co.o,O,4+Et(R)*C.r*2.3,bo+.02+ft(y*1.3+O)*.015,-54+ft(R)*C.r*.8,Math.atan2(-ft(R)*2.3,Et(R)*.8),C.k),Co.b.setZ(O,Ai(y/5+C.ph))}),Zs(Co);for(let C=0;C<420;C++){let O=Ai(y*.62+wo(C,3)),R=C*2.4,H=C%3,Q=H?1.35:.3,ee=H?5.4:8.6;Wi(St,C,4+Et(R)*Q*O,.6+ee*O-ee*O*O,17.5+ft(R)*Q*O,0,1.3-O*.5)}St.instanceMatrix.needsUpdate=!0},ui={x:0,y:0,tx:0,ty:0},ju=46,Rs=0,Do=1,Is=20,ef=0,br=0,wr=0,Kc=()=>{br=i.clientWidth||innerWidth,wr=i.clientHeight||innerHeight,u.setPixelRatio(bi(devicePixelRatio||1,c?1.3:1.2,Math.sqrt(22e5/(br*wr)))*Do),u.setSize(br,wr,!1),m.aspect=br/wr,m.fov=ju=m.aspect<.8?58:46;let y=bi(1,352/qn(br,wr));kt.setSize(qn(64,br*y|0),qn(64,wr*y|0)),m.updateProjectionMatrix(),ef=0},Kp=(y,L,F,C,O,R)=>{let H=F-y,Q=C-L,ee=us(((O-y)*H+(R-L)*Q)/(H*H+Q*Q),0,1);return Math.hypot(y+H*ee-O,L+Q*ee-R)},Ar=(y,L,F,C,O,R=0,H=[0,.5,-.5,.95,-.95])=>{let Q=null,ee=new N,pe=new N,xe=()=>{let Te=-1e9;for(let[Ue,tt]of y())for(let Pt=0;Pt<bi(tt,Ue.length);Pt++){let rt=Ue[Pt];if(!(rt.x===void 0||oi(rt.x)>44||rt.z>36))for(let at of H){let bt=rt.x+ft(at)*L,wn=rt.z+Et(at)*L,Zn=9;for(let[Cn,fn,ni]of De){let ds=(bt-Cn)*ft(at)+(wn-fn)*Et(at),th=oi((Cn-bt)*Et(at)-(fn-wn)*ft(at));ds>-5*ni&&ds<L+8&&(Zn=bi(Zn,th-4.2*ni-qn(ds,0)*.42))}for(let Cn of Yc)for(let fn of Cn.U){if(fn===rt||fn.x===void 0)continue;let ni=(bt-fn.x)*ft(at)+(wn-fn.z)*Et(at),ds=oi((fn.x-bt)*Et(at)-(fn.z-wn)*ft(at));ni>-1.5&&ni<L-1&&(Zn=bi(Zn,ds-.7))}for(let[Cn,fn]of Lt)Zn=bi(Zn,Kp(bt,wn,rt.x,rt.z,Cn,fn)*2-1.4);let Ds=bi(Zn,3)*2-oi(at)*.8-oi(rt.x)*.03-(rt.rest&&ft(Is*.17+rt.ph)<0?.5:0);Ds>Te&&(Te=Ds,Q={u:rt,a:at})}}};return[O,0,R,Te=>{Q||xe();let Ue=L*(1.06-.14*Te),tt=Q.a+.1*(Te-.5);return ee.set(Q.u.x+ft(tt)*Ue,F,Q.u.z+Et(tt)*Ue)},(Te,Ue,tt)=>pe.set(Q.u.x-ft(Q.a)*2,C+(tt?L*.15:0),Q.u.z-Et(Q.a)*2)]},Tr=(y,L,F,C,O,R=0)=>{let H=new N,Q=new N,ee=(pe,xe,Te,Ue)=>pe.set(En(xe[0],Te[0],Ue),En(xe[1],Te[1],Ue),En(xe[2],Te[2],Ue));return[O,0,R,pe=>ee(H,y,L,pe),pe=>ee(Q,F,C,pe)]},tf=()=>[[$t.U,4],[pn.U,3]],Qp=[()=>[Tr([-9,-.75,-37.5],[-4,-.55,-38.5],[6,5.5,-76],[6,6.5,-76],46,1),Ar(()=>[[gn.U,2],[Ys.U,5]],7.5,1.25,1.5,38),Ar(()=>[[et.U,3]],5.2,.95,1.15,42)],()=>[Tr([-76,37,-12],[-66,41,-14],[-42,27,-66],[-40,28,-66],50,1),Ar(()=>[[hi.U,3]],15,2.3,3.4,42,1,[.12,.4,-.3]),Ar(tf,5.6,1.35,1.65,40)],()=>[Tr([-7,-.8,-37.5],[-3,-.6,-38.5],[1,12.5,-120],[3,13.5,-120],44,1),Ar(()=>[[hi.U,3]],17,1.9,4.4,40,1,[0,.2,-.2]),Tr([20,128,-520],[26,140,-570],[54,166,-1080],[54,168,-1080],34)],()=>[Tr([-25,2.2,-27.6],[-29,2.6,-28.4],[-43,22,-60],[-43,24,-60],62,1),Tr([12.5,1.25,27],[10.5,1.5,26],[1,4.6,0],[1,5,0],46),Ar(tf,5.6,1.35,1.75,42)]],nf=[[30,33.2],[33.2,36.6],[36.6,39.5]],Qc=null,sf=1,jp=y=>{let L=y<5?y+Ci:y,F=nf.findIndex(C=>L>=C[0]&&L<C[1]);return F<0?null:(Qc||=Qp[v]().map(([C,O,R,H,Q],ee)=>[...nf[ee],H,Q,C,O,R]),Qc[F])},jc=(y,L)=>{v=y,Qc=null;let F=kc[y];if(Lu(_,F),sf=F.e,X.color.set(F.sun[0]),X.intensity=F.sun[1],X.position.copy(_.zS.value).multiplyScalar(100),ne.color.set(F.hemi[0]),ne.groundColor.set(F.hemi[1]),ne.intensity=F.hemi[2],Zt.color.set("#8d9698").multiplyScalar(1-.82*F.N),St.material.color.set("#dfeaf0").multiplyScalar(1-.5*F.N),vt.visible=F.N>.05,!L){let C=B.fromScene(q,0,.1,200);for(let O of M)O.envMap=C.texture;k.dispose(),k=C}Fn()},rf=y=>{let L=1-Math.exp(-y*2.4);ui.x+=(ui.tx-ui.x)*L,ui.y+=(ui.ty-ui.y)*L;let F=ft(Is*.07)*1.6;m.position.set(ui.x*6+F,11-ui.y*2.2+ft(Is*.11)*.4,56);{let C=Mr.look,O=Lo.set(ui.x*-3+F*.3,18.5,-60).sub(m.position).normalize(),R=fs.set(Ht.x*(m.aspect<.8?.74:.6),m.aspect<.8?74:70,Ht.z).sub(m.position).normalize();if(m.aspect<.8&&O.lerp(Sr.set(-36,19.5,-60).sub(m.position).normalize(),Mr.turn*(1-C)),O.lerp(R,C).add(m.position),m.lookAt(O),m.fov=2*Math.atan(Math.tan(ju*Qn/360)/(1+.46*C))*180/Qn,On){let H=((On[1]>Ci&&bn<5||On[0]>Ci?bn+Ci:bn)-On[0])/(On[1]-On[0]),Q=Di.kit.boat.M?Lo.setFromMatrixPosition(Di.kit.boat.M):Lo.set(0,0,-120),ee=On[2](H,Q),pe=On[3](H,Q,m.aspect<.8);m.position.copy(ee),m.lookAt(pe),m.translateX(ui.x*.8),m.translateY(-ui.y*.3),m.fov=m.aspect<.8?bi(78,On[4]*1.3):On[4]}m.updateProjectionMatrix()}m.updateMatrixWorld(),I.position.copy(m.position),I.updateMatrixWorld()},em=y=>{let L=bi(y,.1);Is+=L,Cs.value=Is,Rs*=Math.exp(-L*.9);{let F=bn;bn=(bn+y)%Ci,F<5&&bn>=5&&(Ro=!0),!qc&&F<30&&F>5&&(bn>=30||bn<5)&&jc((v+1)%kc.length)}u.toneMappingExposure=sf*(qc?1:.02+.98*Wt(.02,.42,oi(bn-30)));{let F=qc?null:Lp(bn)||jp(bn);Yu=F!==On,On=F}Mr=Di.step(bn),it.value.copy(Di.Fi.value),rf(L),Qu(Is,L),(Yu||ef++%5===0)&&(!On||On[6])&&Ii(),u.render(f,m)};Kc();let eh=new ja,No=new pi(new N(0,1,0),0),Ps=new N;function Ls(){return f.traverse(y=>{y.geometry?.dispose(),y.isInstancedMesh&&y.dispose()}),k.dispose(),B.dispose(),g.forEach(y=>y.dispose?.()),[r,a,l].forEach(y=>y.image?.close?.()),u.dispose(),null}return{frame:em,size:Kc,ready:async()=>{Mr=Di.step(0),rf(0),Qu(Is,0);let y=Di.all.map(L=>L.visible);Di.all.forEach(L=>L.visible=!0),await u.compileAsync(f,m),Ii(),Di.all.forEach((L,F)=>L.visible=y[F]),jc(v,1)},mood:y=>jc(y),story:y=>{Ro=Ro||y>15,bn=(y+Ci-5)%Ci},quality:y=>{Do=y,Kc()},look:(y,L)=>{ui.tx=us(y,-1,1),ui.ty=us(L,-1,1)},info:()=>({...u.info.render,...u.info.memory,q:Do,w:i.width,h:i.height}),poke:(y,L)=>{if(eh.setFromCamera(new Fe(y,L),m),No.constant=0,eh.ray.intersectPlane(No,Ps)&&Ps.z>-32){for(let F of je)for(let C of F.U)(C.x-Ps.x)**2+(C.z-Ps.z)**2<90&&(C.w=2.8);for(let F of Yc)for(let C of F.U)C.mate&&(C.w=(C.mate.mate||C.mate).w)}else No.constant=-bo,eh.ray.intersectPlane(No,Ps)&&Ps.z>-270&&Sn.uniforms.P.value.set(Ps.x,Ps.z,Is,0);Rs=1},dispose:Ls}}export{YS as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

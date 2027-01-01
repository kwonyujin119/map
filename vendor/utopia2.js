var Sd=0,Ah=1,bd=2;var Ya=1,wd=2,Xr=3,Is=0,In=1,bn=2,nr=0,qr=1,Th=2,Eh=3,Ch=4,Ul=5;var ir=100,Ad=101,Td=102,Ed=103,Cd=104,Za=200,$a=201,Rd=202,Id=203,Rh=204,Ih=205,Pd=206,Ld=207,Dd=208,Nd=209,Ud=210,Fd=211,Od=212,Bd=213,zd=214,el=0,tl=1,nl=2,Pr=3,il=4,sl=5,rl=6,al=7,Fl=0,kd=1,Gd=2,qi=0,Ph=1,Lh=2,Dh=3,Nh=4,Yr=5,Uh=6,Fh=7;var Oh=300,ds=301,Ps=302,Ja=303,Ka=304,Lr=1e3,Bi=1001,ol=1002,tn=1003,Ol=1004;var Bh=1005;var En=1006,Vd=1007;var Yi=1008;var ei=1009,zh=1010,kh=1011,Zr=1012,Bl=1013,hi=1014,qn=1015,ui=1016,zl=1017,kl=1018,sr=1020,Gh=35902,Vh=35899,Hh=1021,Wh=1022,di=1023,ki=1026,Zi=1027,Gl=1028,Vl=1029,Ls=1030,Hl=1031;var Wl=1033,Qa=33776,ja=33777,eo=33778,to=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,$l=36196,Jl=37492,Kl=37496,Ql=37488,jl=37489,no=37490,ec=37491,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,xc=36495,_c=36283,vc=36284,io=36285,yc=36286;var _a=2300,ll=2301,Qo=2302,ph=2303,mh=2400,gh=2401,xh=2402;var Hd=3200;var so=0,Wd=1,fs="",Tn="srgb",va="srgb-linear",ya="linear",Zt="srgb";var jo=7680,Xh=7681;var qh=517;var Xd=519,qd=512,Yd=513,Zd=514,Yh=515,$d=516,Jd=517,Zh=518,$h=519,Kd=35044,$i=35048;var Jh="300 es",vi=2e3,Dr=2001;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lp.Float16Array=Float16Array);function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=Ma("canvas");return i.style.display="block",i}var ku={},Nr=null;function Kh(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function jd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pt(...i){i=jd(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=jd(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zi(...i){let e=i.join(" ");e in ku||(ku[e]=!0,pt(...i))}function ef(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tf={[el]:el,[nl]:rl,[il]:il,[Pr]:sl,[tl]:tl,[rl]:nl,[al]:al,[sl]:Pr},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,cl=180/Math.PI;function $r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function Np(i,e){return(i%e+e)%e}function Vc(i,e,t){return(1-t)*i+t*e}function Mc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],m=r[a+2],b=r[a+3];if(u!==b||c!==f||o!==p||h!==m){let x=c*f+o*p+h*m+u*b;x<0&&(f=-f,p=-p,m=-m,b=-b,x=-x);let d=1-l;if(x<.9995){let v=Math.acos(x),y=Math.sin(v);d=Math.sin(d*v)/y,l=Math.sin(l*v)/y,c=c*d+f*l,o=o*d+p*l,h=h*d+m*l,u=u*d+b*l}else{c=c*d+f*l,o=o*d+p*l,h=h*d+m*l,u=u*d+b*l;let v=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=v,o*=v,h*=v,u*=v}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return e[t]=l*m+h*u+c*p-o*f,e[t+1]=c*m+h*f+o*u-l*p,e[t+2]=o*m+h*p+l*f-c*u,e[t+3]=h*m-l*u-c*f-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),u=l(r/2),f=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+o*p*m,this._y=o*p*u-f*h*m,this._z=o*h*m+f*p*u,this._w=o*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+o*p*m,this._y=o*p*u-f*h*m,this._z=o*h*m-f*p*u,this._w=o*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-o*p*m,this._y=o*p*u+f*h*m,this._z=o*h*m+f*p*u,this._w=o*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-o*p*m,this._y=o*p*u+f*h*m,this._z=o*h*m-f*p*u,this._w=o*h*u+f*p*m;break;case"YZX":this._x=f*h*u+o*p*m,this._y=o*p*u+f*h*m,this._z=o*h*m-f*p*u,this._w=o*h*u-f*p*m;break;case"XZY":this._x=f*h*u-o*p*m,this._y=o*p*u-f*h*m,this._z=o*h*m+f*p*u,this._w=o*h*u+f*p*m;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],u=t[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),h=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+c*o+a*u-l*h,this.y=n+c*h+l*o-r*u,this.z=s+c*u+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new F,Gu=new xn,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],b=s[0],x=s[3],d=s[6],v=s[1],y=s[4],_=s[7],E=s[2],S=s[5],g=s[8];return r[0]=a*b+l*v+c*E,r[3]=a*x+l*y+c*S,r[6]=a*d+l*_+c*g,r[1]=o*b+h*v+u*E,r[4]=o*x+h*y+u*S,r[7]=o*d+h*_+u*g,r[2]=f*b+p*v+m*E,r[5]=f*x+p*y+m*S,r[8]=f*d+p*_+m*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=h*a-l*o,f=l*c-h*r,p=o*r-a*c,m=t*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(s*o-h*n)*b,e[2]=(l*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-l*t)*b,e[6]=p*b,e[7]=(n*c-o*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new St,Vu=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:Vu,fromXYZ:Hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var Ft=Op();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Ma("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bp=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var zp=0,qc=new F,Cn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=En,a=Yi,l=di,c=ei,o=i.DEFAULT_ANISOTROPY,h=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=$r(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Oh;Cn.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],h=c[4],u=c[8],f=c[1],p=c[5],m=c[9],b=c[2],x=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(m+x)<.1&&Math.abs(o+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(o+1)/2,_=(p+1)/2,E=(d+1)/2,S=(h+f)/4,g=(u+b)/4,w=(m+x)/4;return y>_&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=g/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((x-m)*(x-m)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-b)/v,this.z=(f-h)/v,this.w=Math.acos((o+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sa=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,o,h,u,f,p,m,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,h,u,f,p,m,b,x)}set(e,t,n,s,r,a,l,c,o,h,u,f,p,m,b,x){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=c,d[2]=o,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=b,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),a=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,m=l*h,b=l*u;t[0]=c*h,t[4]=-c*u,t[8]=o,t[1]=p+m*o,t[5]=f-b*o,t[9]=-l*c,t[2]=b-f*o,t[6]=m+p*o,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,m=o*h,b=o*u;t[0]=f+b*l,t[4]=m*l-p,t[8]=a*o,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=p*l-m,t[6]=b+f*l,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,m=o*h,b=o*u;t[0]=f-b*l,t[4]=-a*u,t[8]=m+p*l,t[1]=p+m*l,t[5]=a*h,t[9]=b-f*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*u,m=l*h,b=l*u;t[0]=c*h,t[4]=m*o-p,t[8]=f*o+b,t[1]=c*u,t[5]=b*o+f,t[9]=p*o-m,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*o,m=l*c,b=l*o;t[0]=c*h,t[4]=b-f*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=p*u+m,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*c,p=a*o,m=l*c,b=l*o;t[0]=c*h,t[4]=-u,t[8]=o*h,t[1]=f*u+b,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=l*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kp,e,Gp)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ms.crossVectors(n,ni),Ms.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ms.crossVectors(n,ni)),Ms.normalize(),wo.crossVectors(ni,Ms),s[0]=Ms.x,s[4]=wo.x,s[8]=ni.x,s[1]=Ms.y,s[5]=wo.y,s[9]=ni.y,s[2]=Ms.z,s[6]=wo.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],b=n[6],x=n[10],d=n[14],v=n[3],y=n[7],_=n[11],E=n[15],S=s[0],g=s[4],w=s[8],L=s[12],C=s[1],O=s[5],H=s[9],z=s[13],G=s[2],X=s[6],Q=s[10],Y=s[14],ue=s[3],ee=s[7],fe=s[11],we=s[15];return r[0]=a*S+l*C+c*G+o*ue,r[4]=a*g+l*O+c*X+o*ee,r[8]=a*w+l*H+c*Q+o*fe,r[12]=a*L+l*z+c*Y+o*we,r[1]=h*S+u*C+f*G+p*ue,r[5]=h*g+u*O+f*X+p*ee,r[9]=h*w+u*H+f*Q+p*fe,r[13]=h*L+u*z+f*Y+p*we,r[2]=m*S+b*C+x*G+d*ue,r[6]=m*g+b*O+x*X+d*ee,r[10]=m*w+b*H+x*Q+d*fe,r[14]=m*L+b*z+x*Y+d*we,r[3]=v*S+y*C+_*G+E*ue,r[7]=v*g+y*O+_*X+E*ee,r[11]=v*w+y*H+_*Q+E*fe,r[15]=v*L+y*z+_*Y+E*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],u=e[6],f=e[10],p=e[14],m=e[3],b=e[7],x=e[11],d=e[15],v=c*p-o*f,y=l*p-o*u,_=l*f-c*u,E=a*p-o*h,S=a*f-c*h,g=a*u-l*h;return t*(b*v-x*y+d*_)-n*(m*v-x*E+d*S)+s*(m*y-b*E+d*g)-r*(m*_-b*S+x*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=e[9],f=e[10],p=e[11],m=e[12],b=e[13],x=e[14],d=e[15],v=t*l-n*a,y=t*c-s*a,_=t*o-r*a,E=n*c-s*l,S=n*o-r*l,g=s*o-r*c,w=h*b-u*m,L=h*x-f*m,C=h*d-p*m,O=u*x-f*b,H=u*d-p*b,z=f*d-p*x,G=v*z-y*H+_*O+E*C-S*L+g*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=(l*z-c*H+o*O)*X,e[1]=(s*H-n*z-r*O)*X,e[2]=(b*g-x*S+d*E)*X,e[3]=(f*S-u*g-p*E)*X,e[4]=(c*C-a*z-o*L)*X,e[5]=(t*z-s*C+r*L)*X,e[6]=(x*_-m*g-d*y)*X,e[7]=(h*g-f*_+p*y)*X,e[8]=(a*H-l*C+o*w)*X,e[9]=(n*C-t*H-r*w)*X,e[10]=(m*S-b*_+d*v)*X,e[11]=(u*_-h*S-p*v)*X,e[12]=(l*L-a*O-c*w)*X,e[13]=(t*O-n*L+s*w)*X,e[14]=(b*y-m*E-x*v)*X,e[15]=(h*E-u*y+f*v)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,h=a+a,u=l+l,f=r*o,p=r*h,m=r*u,b=a*h,x=a*u,d=l*u,v=c*o,y=c*h,_=c*u,E=n.x,S=n.y,g=n.z;return s[0]=(1-(b+d))*E,s[1]=(p+_)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(f+d))*S,s[6]=(x+v)*S,s[7]=0,s[8]=(m+y)*g,s[9]=(x-v)*g,s[10]=(1-(f+b))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),l=xr.set(s[4],s[5],s[6]).length(),c=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let o=1/a,h=1/l,u=1/c;return bi.elements[0]*=o,bi.elements[1]*=o,bi.elements[2]*=o,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=vi,c=!1){let o=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),m,b;if(c)m=r/(a-r),b=a*r/(a-r);else if(l===vi)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===Dr)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=f,o[12]=0,o[1]=0,o[5]=u,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=b,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=vi,c=!1){let o=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),m,b;if(c)m=1/(a-r),b=a/(a-r);else if(l===vi)m=-2/(a-r),b=-(a+r)/(a-r);else if(l===Dr)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=f,o[1]=0,o[5]=u,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=m,o[14]=b,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new F,bi=new vt,kp=new F(0,0,0),Gp=new F(1,1,1),Ms=new F,wo=new F,ni=new F,Wu=new vt,Xu=new xn,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,o),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(It(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vp=0,qu=new F,_r=new xn,ns=new vt,Ao=new F,ca=new F,Hp=new F,Wp=new xn,Yu=new F(1,0,0),Zu=new F(0,1,0),$u=new F(0,0,1),Ju={type:"added"},Xp={type:"removed"},vr={type:"childadded",child:null},Yc={type:"childremoved",child:null},Zc=!0,$c=!0,Kn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Mn,n=new xn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new St}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Zc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Yu,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis($u,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yu,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis($u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(ca,Ao,this.up):ns.lookAt(Ao,ca,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(ns),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),vr.child=e,this.dispatchEvent(vr),vr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,Hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=e}};Kn.DEFAULT_UP=new F(0,1,0);var Js=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Js,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Js,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Js,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let b of e.hand.values()){let x=t.getJointPose(b,n),d=this._getHandJoint(o,b);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;o.inputState.pinching&&f>p+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&f<=p-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Js;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ft.workingColorSpace){if(e=Np(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jc(a,r,e+1/3),this.g=Jc(a,r,e),this.b=Jc(a,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Ft.workingToColorSpace(Dn.copy(this),e),Math.round(It(Dn.r*255,0,255))*65536+Math.round(It(Dn.g*255,0,255))*256+Math.round(It(Dn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Tn){Ft.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Xs),wi.s===0&&(wi.h=Xs.h),Xs.s===0&&(Xs.h=wi.h);let n=Vc(wi.h,Xs.h,t),s=Vc(wi.s,Xs.s,t),r=Vc(wi.l,Xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new mt;mt.NAMES=nf;var Br=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new F,is=new F,Kc=new F,ss=new F,yr=new F,Mr=new F,Ku=new F,Qc=new F,jc=new F,eh=new F,th=new Wt,nh=new Wt,ih=new Wt,ba=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),is.subVectors(n,t),Kc.subVectors(e,t);let a=Ai.dot(Ai),l=Ai.dot(is),c=Ai.dot(Kc),o=is.dot(is),h=is.dot(Kc),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(o*c-l*h)*f,m=(a*h-l*c)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(a,ss.y),c.addScaledVector(l,ss.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),is.subVectors(e,t),Ai.cross(is).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ai.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;yr.subVectors(s,n),Mr.subVectors(r,n),Qc.subVectors(e,n);let c=yr.dot(Qc),o=Mr.dot(Qc);if(c<=0&&o<=0)return t.copy(n);jc.subVectors(e,s);let h=yr.dot(jc),u=Mr.dot(jc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*o;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(yr,a);eh.subVectors(e,r);let p=yr.dot(eh),m=Mr.dot(eh);if(m>=0&&p<=m)return t.copy(r);let b=p*o-c*m;if(b<=0&&o>=0&&m<=0)return l=o/(o-m),t.copy(n).addScaledVector(Mr,l);let x=h*m-p*u;if(x<=0&&u-h>=0&&p-m>=0)return Ku.subVectors(r,s),l=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Ku,l);let d=1/(x+b+f);return a=b*d,l=f*d,t.copy(n).addScaledVector(yr,a).addScaledVector(Mr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Eo.subVectors(this.max,ha),Sr.subVectors(e.a,ha),br.subVectors(e.b,ha),wr.subVectors(e.c,ha),!sh(Yp,Sr,br,wr,Eo)))return!1;Ss.subVectors(br,Sr),bs.subVectors(wr,br),qs.subVectors(Sr,wr);let t=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-qs.z,qs.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,qs.z,0,-qs.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-qs.y,qs.x,0];return sh(t,Sr,br,wr,Eo)?(Co.crossVectors(Ss,bs),t=[Co.x,Co.y,Co.z],sh(t,Sr,br,wr,Eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new F,new F,new F,new F,new F,new F,new F,new F],Ti=new F,To=new Vi,Sr=new F,br=new F,wr=new F,Ss=new F,bs=new F,qs=new F,ha=new F,Eo=new F,Co=new F,Ys=new F,Yp=[1,0,0,0,1,0,0,0,1];function sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);let l=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=e.dot(Ys),o=t.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var pn=new F,Ro=new De,Zp=0,Dt=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kd,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?Qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Up(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.array)}};var zr=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kr=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$p=new Vi,ua=new F,rh=new F,Hi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(rh)),this.expandByPoint(ua.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jp=0,_i=new vt,ah=new Kn,Ar=new F,ii=new Vi,da=new Vi,Fi=new F,Io=new F,Po=new F,Ot=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?kr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,ii.min),Po.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Po)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];da.setFromBufferAttribute(l),this.morphTargetsRelative?(Io.addVectors(ii.min,da.min),Po.addVectors(ii.max,da.max),ii.expandByPoint(Io),ii.expandByPoint(Po)):(ii.expandByPoint(da.min),ii.expandByPoint(da.max))}ii.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)Fi.fromBufferAttribute(l,o),c&&(Ar.fromBufferAttribute(e,o),Fi.add(Ar)),s=Math.max(s,n.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new F,c[L]=new F;let h=new F,u=new F,f=new F,p=new De,m=new De,b=new De,x=new F,d=new F;function v(L,C,O){o[L]=o[C]=o[O]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,O),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),b.fromBufferAttribute(r,O),u.sub(h),f.sub(h),m.sub(p),b.sub(p);let H=1/(m.x*b.y-b.x*m.y);isFinite(H)&&(x.copy(u).multiplyScalar(b.y).addScaledVector(f,-m.y).multiplyScalar(H),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-b.x).multiplyScalar(H),l[L].add(x),l[C].add(x),l[O].add(x),c[L].add(d),c[C].add(d),c[O].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,C=y.length;L<C;++L){let O=y[L],H=O.start,z=O.count;for(let G=H,X=Math.min(e.count,H+z);G<X;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new F,E=new F,S=new F,g=new F;function w(L){S.fromBufferAttribute(s,L),g.copy(S);let C=l[L];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),E.crossVectors(g,C);let H=E.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,H)}for(let L=0,C=n.count;L<C;++L)o[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,l=new F,c=new F,o=new F,h=new F,u=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),b=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),o.fromBufferAttribute(n,x),l.add(h),c.add(h),o.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(x,o.x,o.y,o.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,u=l.normalized,f=new o.constructor(c.length*h),p=0,m=0;for(let b=0,x=c.length;b<x;b++){l.isInterleavedBufferAttribute?p=c[b]*l.data.stride+l.offset:p=c[b]*h;for(let d=0;d<h;d++)f[m++]=o[p++]}return new Dt(f,h,u)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let f=o[h],p=e(f,n);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,f=o.length;u<f;u++){let p=o[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],u=r[o];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new F,Kp=new F,Qp=new St,si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qp.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jp=0,cs=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=qr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ih,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var as=new F,lh=new F,Lo=new F,Do=new F,wa=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),l=Do.dot(this.direction),c=-Do.dot(Lo),o=Do.lengthSq(),h=Math.abs(1-a*a),u,f,p,m;if(h>0)if(u=a*c-l,f=a*l-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let b=1/h;u*=b,f*=b,p=u*(u+a*f+2*l)+f*(a*u+f+2*c)+o}else f=r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+o;else f=-r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+o;else f<=-m?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+o):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+o):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+o);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lh).addScaledVector(Lo,f),p}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return o>=0?(n=(e.min.x-f.x)*o,s=(e.max.x-f.x)*o):(n=(e.max.x-f.x)*o,s=(e.min.x-f.x)*o),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,b=t.y-a.y,x=t.z-a.z,d=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(c),E=Math.abs(o),S=Math.abs(h),g,w,L,C,O,H,z,G,X,Q,Y,ue;if(_>=E&&_>=S?(L=c,H=u,X=m,ue=d,c>=0?(g=o,w=h,C=f,O=p,z=b,G=x,Q=v,Y=y):(g=h,w=o,C=p,O=f,z=x,G=b,Q=y,Y=v)):E>=S?(L=o,H=f,X=b,ue=v,o>=0?(g=h,w=c,C=p,O=u,z=x,G=m,Q=y,Y=d):(g=c,w=h,C=u,O=p,z=m,G=x,Q=d,Y=y)):(L=h,H=p,X=x,ue=y,h>=0?(g=c,w=o,C=u,O=f,z=m,G=b,Q=d,Y=v):(g=o,w=c,C=f,O=u,z=b,G=m,Q=v,Y=d)),L===0)return null;let ee=g/L,fe=w/L,we=1/L,We=C-ee*H,ct=O-fe*H,re=z-ee*X,Ne=G-fe*X,Ae=Q-ee*ue,Ze=Y-fe*ue,ce=Ae*Ne-Ze*re,Le=We*Ze-ct*Ae,Ue=re*ct-Ne*We;if(s){if(ce<0||Le<0||Ue<0)return null}else if((ce<0||Le<0||Ue<0)&&(ce>0||Le>0||Ue>0))return null;let Fe=ce+Le+Ue;if(Fe===0)return null;let Ke=we*(ce*H+Le*X+Ue*ue);return(Fe>0?Ke<0:Ke>0)?null:this.at(Ke/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qs=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qu=new vt,Zs=new wa,No=new Hi,ju=new F,Uo=new F,Fo=new F,Oo=new F,ed=new F,td=new F,nd=new F,Bo=new De,zo=new De,ko=new De,ch=new Wt,Go=new Wt,id=new F,Vo=new F,Xt=class extends Kn{constructor(e=new Ot,t=new Qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Go.setScalar(0);for(let o=0,h=a.length;o<h;o++){let u=c[o];u!==0&&(ch.fromBufferAttribute(a[o],t),l?Go.addScaledVector(ch,u):Go.addScaledVector(ch.sub(n),u))}n.add(Go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(No.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(No,ju)===null||Zs.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,b=f.length;m<b;m++){let x=f[m],d=a[x.materialIndex],v=Math.max(x.start,p.start),y=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let _=v,E=y;_<E;_+=3){let S=l.getX(_),g=l.getX(_+1),w=l.getX(_+2);s=Ho(this,d,e,n,o,h,u,S,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let x=m,d=b;x<d;x+=3){let v=l.getX(x),y=l.getX(x+1),_=l.getX(x+2);s=Ho(this,a,e,n,o,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=f.length;m<b;m++){let x=f[m],d=a[x.materialIndex],v=Math.max(x.start,p.start),y=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let _=v,E=y;_<E;_+=3){let S=_,g=_+1,w=_+2;s=Ho(this,d,e,n,o,h,u,S,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let x=m,d=b;x<d;x+=3){let v=x,y=x+1,_=x+2;s=Ho(this,a,e,n,o,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function em(i,e,t,n,s,r,a,l){let c;if(e.side===In?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===Is,l),c===null)return null;Vo.copy(l),Vo.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(Vo);return o<t.near||o>t.far?null:{distance:o,point:Vo.clone(),object:i}}function Ho(i,e,t,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Uo),i.getVertexAttribute("position",c,Fo),i.getVertexAttribute("position",o,Oo);let h=em(i,e,t,n,Uo,Fo,Oo,id);if(h){let u=new F;ba.getBarycoord(id,Uo,Fo,Oo,u),s&&(i.getVertexAttribute("uv",l,Bo),i.getVertexAttribute("uv",c,zo),i.getVertexAttribute("uv",o,ko),h.uv=new De().addScaledVector(Bo,u.x).addScaledVector(zo,u.y).addScaledVector(ko,u.z)),r&&(i.getVertexAttribute("uv1",l,Bo),i.getVertexAttribute("uv1",c,zo),i.getVertexAttribute("uv1",o,ko),h.uv1=new De().addScaledVector(Bo,u.x).addScaledVector(zo,u.y).addScaledVector(ko,u.z)),a&&(i.getVertexAttribute("normal",l,ed),i.getVertexAttribute("normal",c,td),i.getVertexAttribute("normal",o,nd),h.normal=new F().addScaledVector(ed,u.x).addScaledVector(td,u.y).addScaledVector(nd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:c,c:o,normal:new F,materialIndex:0};ba.getNormal(Uo,Fo,Oo,f.normal),h.face=f,h.barycoord=u}return h}var hs=class extends Cn{constructor(e=null,t=1,n=1,s,r,a,l,c,o=tn,h=tn,u,f){super(null,a,l,c,o,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new vt,sd=new vt,Wo=[],rd=new Vi,tm=new vt,fa=new Xt,pa=new Hi,ai=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),rd.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(rd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),pa.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),sd.multiplyMatrices(n,Tr),fa.matrixWorld=sd,fa.raycast(e,Wo);for(let a=0,l=Wo.length;a<l;a++){let c=Wo[a];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Gl,qn));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$s=new Hi,nm=new De(.5,.5),Xo=new F,Wi=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],b=r[9],x=r[10],d=r[11],v=r[12],y=r[13],_=r[14],E=r[15];if(s[0].setComponents(o-a,p-h,d-m,E-v).normalize(),s[1].setComponents(o+a,p+h,d+m,E+v).normalize(),s[2].setComponents(o+l,p+u,d+b,E+y).normalize(),s[3].setComponents(o-l,p-u,d-b,E-y).normalize(),n)s[4].setComponents(c,f,x,_).normalize(),s[5].setComponents(o-c,p-f,d-x,E-_).normalize();else if(s[4].setComponents(o-c,p-f,d-x,E-_).normalize(),t===vi)s[5].setComponents(o+c,p+f,d+x,E+_).normalize();else if(t===Dr)s[5].setComponents(c,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=nm.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new vt,fl=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Aa=class extends Cn{constructor(e=[],t=ds,n,s,r,a,l,c,o,h){super(e,t,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends Cn{constructor(e,t,n,s,r,a,l,c,o){super(e,t,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends Cn{constructor(e,t,n=hi,s,r,a,l=tn,c=tn,o,h=ki,u=1){if(h!==ki&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends Ei{constructor(e,t=hi,n=ds,s,r,a=tn,l=tn,c,o=ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xi=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function m(b,x,d,v,y,_,E,S,g,w,L){let C=_/g,O=E/w,H=_/2,z=E/2,G=S/2,X=g+1,Q=w+1,Y=0,ue=0,ee=new F;for(let fe=0;fe<Q;fe++){let we=fe*O-z;for(let We=0;We<X;We++){let ct=We*C-H;ee[b]=ct*v,ee[x]=we*y,ee[d]=G,o.push(ee.x,ee.y,ee.z),ee[b]=0,ee[x]=0,ee[d]=S>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(We/g),u.push(1-fe/w),Y+=1}}for(let fe=0;fe<w;fe++)for(let we=0;we<g;we++){let We=f+we+X*fe,ct=f+we+X*(fe+1),re=f+(we+1)+X*(fe+1),Ne=f+(we+1)+X*fe;c.push(We,ct,Ne),c.push(ct,re,Ne),ue+=6}l.addGroup(p,ue,L),p+=ue,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ca=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],o=new F,h=new De;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;o.x=e*Math.cos(p),o.y=e*Math.sin(p),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,b=[],x=n/2,d=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function v(){let _=new F,E=new F,S=0,g=(t-e)/n;for(let w=0;w<=r;w++){let L=[],C=w/r,O=C*(t-e)+e;for(let H=0;H<=s;H++){let z=H/s,G=z*c+l,X=Math.sin(G),Q=Math.cos(G);E.x=O*X,E.y=-C*n+x,E.z=O*Q,u.push(E.x,E.y,E.z),_.set(X,g,Q).normalize(),f.push(_.x,_.y,_.z),p.push(z,1-C),L.push(m++)}b.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let C=b[L][w],O=b[L+1][w],H=b[L+1][w+1],z=b[L][w+1];(e>0||L!==0)&&(h.push(C,O,z),S+=3),(t>0||L!==r-1)&&(h.push(O,H,z),S+=3)}o.addGroup(d,S,0),d+=S}function y(_){let E=m,S=new De,g=new F,w=0,L=_===!0?e:t,C=_===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,x*C,0),f.push(0,C,0),p.push(.5,.5),m++;let O=m;for(let H=0;H<=s;H++){let G=H/s*c+l,X=Math.cos(G),Q=Math.sin(G);g.x=L*Q,g.y=x*C,g.z=L*X,u.push(g.x,g.y,g.z),f.push(0,C,0),S.x=X*.5+.5,S.y=Q*.5*C+.5,p.push(S.x,S.y),m++}for(let H=0;H<s;H++){let z=E+H,G=O+H;_===!0?h.push(G,G+1,z):h.push(G+1,G,z),w+=3}o.addGroup(d,w,_===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends Qn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pl=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),o(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let y=new F,_=new F,E=new F;for(let S=0;S<t.length;S+=3)p(t[S+0],y),p(t[S+1],_),p(t[S+2],E),c(y,_,E,v)}function c(v,y,_,E){let S=E+1,g=[];for(let w=0;w<=S;w++){g[w]=[];let L=v.clone().lerp(_,w/S),C=y.clone().lerp(_,w/S),O=S-w;for(let H=0;H<=O;H++)H===0&&w===S?g[w][H]=L:g[w][H]=L.clone().lerp(C,H/O)}for(let w=0;w<S;w++)for(let L=0;L<2*(S-w)-1;L++){let C=Math.floor(L/2);L%2===0?(f(g[w][C+1]),f(g[w+1][C]),f(g[w][C])):(f(g[w][C+1]),f(g[w+1][C+1]),f(g[w+1][C]))}}function o(v){let y=new F;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new F;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=x(v)/2/Math.PI+.5,E=d(v)/Math.PI+.5;a.push(_,1-E)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],E=a[v+4],S=Math.max(y,_,E),g=Math.min(y,_,E);S>.9&&g<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let v=new F,y=new F,_=new F,E=new F,S=new De,g=new De,w=new De;for(let L=0,C=0;L<r.length;L+=9,C+=6){v.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),S.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),E.copy(v).add(y).add(_).divideScalar(3);let O=x(E);b(S,C+0,v,O),b(g,C+2,y,O),b(w,C+4,_,O)}}function b(v,y,_,E){E<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=E/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new De:new F);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],l=new F,c=new vt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),f<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(It(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=o-this.aY;c=f*h-p*u+this.aX,o=f*u+p*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ml=class extends Gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,e=0,t=0,n=0;function s(r,a,l,c){i=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,u){let f=(a-r)/o-(l-r)/(o+h)+(l-a)/h,p=(l-a)/h-(c-a)/(h+u)+(c-l)/u;f*=h,p*=h,s(a,l,f,p)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var od=new F,ld=new F,hh=new jh,uh=new jh,dh=new jh,Rn=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),o=ld);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=od),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),b=Math.pow(u.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p);b<1e-4&&(b=1),m<1e-4&&(m=b),x<1e-4&&(x=b),hh.initNonuniformCatmullRom(o.x,u.x,f.x,h.x,m,b,x),uh.initNonuniformCatmullRom(o.y,u.y,f.y,h.y,m,b,x),dh.initNonuniformCatmullRom(o.z,u.z,f.z,h.z,m,b,x)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(o.x,u.x,f.x,h.x,this.tension),uh.initCatmullRom(o.y,u.y,f.y,h.y,this.tension),dh.initCatmullRom(o.z,u.z,f.z,h.z,this.tension));return n.set(hh.calc(c),uh.calc(c),dh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,c=i*l;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*l+r*i+t}function im(i,e){let t=1-i;return t*t*e}function sm(i,e){return 2*(1-i)*i*e}function rm(i,e){return i*i*e}function ga(i,e,t,n){return im(i,e)+sm(i,t)+rm(i,n)}function am(i,e){let t=1-i;return t*t*t*e}function om(i,e){let t=1-i;return 3*t*t*i*e}function lm(i,e){return 3*(1-i)*i*i*e}function cm(i,e){return i*i*i*e}function xa(i,e,t,n,s){return am(i,e)+om(i,t)+lm(i,n)+cm(i,s)}var Ia=class extends oi{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(xa(e,s.x,r.x,a.x,l.x),xa(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends oi{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(xa(e,s.x,r.x,a.x,l.x),xa(e,s.y,r.y,a.y,l.y),xa(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends oi{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends oi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends oi{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends oi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(e,s.x,r.x,a.x),ga(e,s.y,r.y,a.y),ga(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cd(l,c.x,o.x,h.x,u.x),cd(l,c.y,o.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},_l=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:Rn,CubicBezierCurve:Ia,CubicBezierCurve3:gl,EllipseCurve:Gr,LineCurve:Pa,LineCurve3:xl,QuadraticBezierCurve:La,QuadraticBezierCurve3:Da,SplineCurve:Na}),vl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ua=class extends vl{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Pa(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new La(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Ia(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,l,c),this}absellipse(e,t,n,s,r,a,l,c){let o=new Gr(e,t,n,s,r,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vr=class extends Ua{constructor(e){super(e),this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ua().fromJSON(s))}return this}};function hm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=sf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=mm(i,e,r,t)),i.length>80*t){l=i[0],c=i[1];let h=l,u=c;for(let f=t;f<s;f+=t){let p=i[f],m=i[f+1];p<l&&(l=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}o=Math.max(h-l,u-c),o=o!==0?32767/o:0}return Fa(r,a,t,l,c,o,0),a}function sf(i,e,t,n,s){let r;if(s===Tm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&Hr(r,r.next)&&(Ba(r),r=r.next),r}function js(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hr(t,t.next)||on(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ym(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?dm(i,n,s,r):um(i)){e.push(c.i,i.i,o.i),Ba(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=fm(js(i),e),Fa(i,e,t,n,s,r,2)):a===2&&pm(i,e,t,n,s,r):Fa(js(i),e,t,n,s,r,1);break}}}function um(i){let e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=Math.min(s,r,a),u=Math.min(l,c,o),f=Math.max(s,r,a),p=Math.max(l,c,o),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=p&&ma(s,l,r,c,a,o,m.x,m.y)&&on(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function dm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(on(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(l,c,o),m=Math.min(h,u,f),b=Math.max(l,c,o),x=Math.max(h,u,f),d=_h(p,m,e,t,n),v=_h(b,x,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=p&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&ma(l,h,c,u,o,f,y.x,y.y)&&on(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=b&&_.y>=m&&_.y<=x&&_!==s&&_!==a&&ma(l,h,c,u,o,f,_.x,_.y)&&on(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=b&&y.y>=m&&y.y<=x&&y!==s&&y!==a&&ma(l,h,c,u,o,f,y.x,y.y)&&on(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=b&&_.y>=m&&_.y<=x&&_!==s&&_!==a&&ma(l,h,c,u,o,f,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Hr(n,s)&&af(n,t,t.next,s)&&Oa(n,s)&&Oa(s,n)&&(e.push(n.i,t.i,s.i),Ba(t),Ba(t.next),t=i=s),t=t.next}while(t!==i);return js(t)}function pm(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&bm(a,l)){let c=of(a,l);a=js(a,a.next),c=js(c,c.next),Fa(a,e,t,n,s,r,0),Fa(c,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function mm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,c=r<a-1?e[r+1]*n:i.length,o=sf(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(Sm(o))}s.sort(gm);for(let r=0;r<s.length;r++)t=xm(s[r],t);return t}function gm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xm(i,e){let t=_m(i,e);if(!t)return e;let n=of(t,i);return js(n,n.next),js(t,t.next)}function _m(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Hr(i,t))return t;do{if(Hr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&rf(s<o?n:r,s,c,o,s<o?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Oa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&vm(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function vm(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function ym(i,e,t,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let o=0;o<t&&(l++,a=a.nextZ,!!a);o++);let c=t;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function _h(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rf(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function ma(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&rf(i,e,t,n,s,r,a,l)}function bm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wm(i,e)&&(Oa(i,e)&&Oa(e,i)&&Am(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||Hr(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hr(i,e){return i.x===e.x&&i.y===e.y}function af(i,e,t,n){let s=Yo(on(i,e,t)),r=Yo(on(i,e,n)),a=Yo(on(t,n,i)),l=Yo(on(t,n,e));return!!(s!==r&&a!==l||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||a===0&&qo(t,i,n)||l===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function wm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function Am(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function of(i,e){let t=vh(i.i,i.x,i.y),n=vh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function hd(i,e,t,n){let s=vh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yh=class{static triangulate(e,t,n=2){return hm(e,t,n)}},Ks=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ud(e),dd(n,e);let a=e.length;t.forEach(ud);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,dd(n,t[c]);let l=yh.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function ud(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var za=class i extends Ot{constructor(e=new Vr([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,c=e.length;l<c;l++){let o=e[l];a(o)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Em,y,_=!1,E,S,g,w;if(d){y=d.getSpacedPoints(h),_=!0,f=!1;let ne=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(h,ne),S=new F,g=new F,w=new F}f||(x=0,p=0,m=0,b=0);let L=l.extractPoints(o),C=L.shape,O=L.holes;!Ks.isClockWise(C)&&(C=C.reverse());for(let ne=0,_e=O.length;ne<_e;ne++){let j=O[ne];Ks.isClockWise(j)&&(O[ne]=j.reverse())}function z(ne){let j=10000000000000001e-36,me=ne[0];for(let Me=1;Me<=ne.length;Me++){let je=Me%ne.length,Oe=ne[je],st=Oe.x-me.x,it=Oe.y-me.y,ht=st*st+it*it,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(me.x),Math.abs(me.y)),Ht=j*B*B;if(ht<=Ht){ne.splice(je,1),Me--;continue}me=Oe}}z(C),O.forEach(z);let G=O.length,X=C;for(let ne=0;ne<G;ne++){let _e=O[ne];C=C.concat(_e)}function Q(ne,_e,j){return _e||ut("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(_e,j)}let Y=C.length;function ue(ne,_e,j){let me,Me,je,Oe=ne.x-_e.x,st=ne.y-_e.y,it=j.x-ne.x,ht=j.y-ne.y,B=Oe*Oe+st*st,Ht=Oe*ht-st*it;if(Math.abs(Ht)>Number.EPSILON){let gt=Math.sqrt(B),Rt=Math.sqrt(it*it+ht*ht),Te=_e.x-st/gt,Yt=_e.y+Oe/gt,ke=j.x-ht/Rt,at=j.y+it/Rt,R=((ke-Te)*ht-(at-Yt)*it)/(Oe*ht-st*it);me=Te+Oe*R-ne.x,Me=Yt+st*R-ne.y;let A=me*me+Me*Me;if(A<=2)return new De(me,Me);je=Math.sqrt(A/2)}else{let gt=!1;Oe>Number.EPSILON?it>Number.EPSILON&&(gt=!0):Oe<-Number.EPSILON?it<-Number.EPSILON&&(gt=!0):Math.sign(st)===Math.sign(ht)&&(gt=!0),gt?(me=-st,Me=Oe,je=Math.sqrt(B)):(me=Oe,Me=st,je=Math.sqrt(B/2))}return new De(me/je,Me/je)}let ee=[];for(let ne=0,_e=X.length,j=_e-1,me=ne+1;ne<_e;ne++,j++,me++)j===_e&&(j=0),me===_e&&(me=0),ee[ne]=ue(X[ne],X[j],X[me]);let fe=[],we,We=ee.concat();for(let ne=0,_e=G;ne<_e;ne++){let j=O[ne];we=[];for(let me=0,Me=j.length,je=Me-1,Oe=me+1;me<Me;me++,je++,Oe++)je===Me&&(je=0),Oe===Me&&(Oe=0),we[me]=ue(j[me],j[je],j[Oe]);fe.push(we),We=We.concat(we)}let ct;if(x===0)ct=Ks.triangulateShape(X,O);else{let ne=[],_e=[];for(let j=0;j<x;j++){let me=j/x,Me=p*Math.cos(me*Math.PI/2),je=m*Math.sin(me*Math.PI/2)+b;for(let Oe=0,st=X.length;Oe<st;Oe++){let it=Q(X[Oe],ee[Oe],je);Le(it.x,it.y,-Me),me===0&&ne.push(it)}for(let Oe=0,st=G;Oe<st;Oe++){let it=O[Oe];we=fe[Oe];let ht=[];for(let B=0,Ht=it.length;B<Ht;B++){let gt=Q(it[B],we[B],je);Le(gt.x,gt.y,-Me),me===0&&ht.push(gt)}me===0&&_e.push(ht)}}ct=Ks.triangulateShape(ne,_e)}let re=ct.length,Ne=m+b;for(let ne=0;ne<Y;ne++){let _e=f?Q(C[ne],We[ne],Ne):C[ne];_?(g.copy(E.normals[0]).multiplyScalar(_e.x),S.copy(E.binormals[0]).multiplyScalar(_e.y),w.copy(y[0]).add(g).add(S),Le(w.x,w.y,w.z)):Le(_e.x,_e.y,0)}for(let ne=1;ne<=h;ne++)for(let _e=0;_e<Y;_e++){let j=f?Q(C[_e],We[_e],Ne):C[_e];_?(g.copy(E.normals[ne]).multiplyScalar(j.x),S.copy(E.binormals[ne]).multiplyScalar(j.y),w.copy(y[ne]).add(g).add(S),Le(w.x,w.y,w.z)):Le(j.x,j.y,u/h*ne)}for(let ne=x-1;ne>=0;ne--){let _e=ne/x,j=p*Math.cos(_e*Math.PI/2),me=m*Math.sin(_e*Math.PI/2)+b;for(let Me=0,je=X.length;Me<je;Me++){let Oe=Q(X[Me],ee[Me],me);Le(Oe.x,Oe.y,u+j)}for(let Me=0,je=O.length;Me<je;Me++){let Oe=O[Me];we=fe[Me];for(let st=0,it=Oe.length;st<it;st++){let ht=Q(Oe[st],we[st],me);_?Le(ht.x,ht.y+y[h-1].y,y[h-1].x+j):Le(ht.x,ht.y,u+j)}}}Ae(),Ze();function Ae(){let ne=s.length/3;if(f){let _e=0,j=Y*_e;for(let me=0;me<re;me++){let Me=ct[me];Ue(Me[2]+j,Me[1]+j,Me[0]+j)}_e=h+x*2,j=Y*_e;for(let me=0;me<re;me++){let Me=ct[me];Ue(Me[0]+j,Me[1]+j,Me[2]+j)}}else{for(let _e=0;_e<re;_e++){let j=ct[_e];Ue(j[2],j[1],j[0])}for(let _e=0;_e<re;_e++){let j=ct[_e];Ue(j[0]+Y*h,j[1]+Y*h,j[2]+Y*h)}}n.addGroup(ne,s.length/3-ne,0)}function Ze(){let ne=s.length/3,_e=0;ce(X,_e),_e+=X.length;for(let j=0,me=O.length;j<me;j++){let Me=O[j];ce(Me,_e),_e+=Me.length}n.addGroup(ne,s.length/3-ne,1)}function ce(ne,_e){let j=ne.length;for(;--j>=0;){let me=j,Me=j-1;Me<0&&(Me=ne.length-1);for(let je=0,Oe=h+x*2;je<Oe;je++){let st=Y*je,it=Y*(je+1),ht=_e+me+st,B=_e+Me+st,Ht=_e+Me+it,gt=_e+me+it;Fe(ht,B,Ht,gt)}}}function Le(ne,_e,j){c.push(ne),c.push(_e),c.push(j)}function Ue(ne,_e,j){Ke(ne),Ke(_e),Ke(j);let me=s.length/3,Me=v.generateTopUV(n,s,me-3,me-2,me-1);$e(Me[0]),$e(Me[1]),$e(Me[2])}function Fe(ne,_e,j,me){Ke(ne),Ke(_e),Ke(me),Ke(_e),Ke(j),Ke(me);let Me=s.length/3,je=v.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);$e(je[0]),$e(je[1]),$e(je[3]),$e(je[1]),$e(je[2]),$e(je[3])}function Ke(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function $e(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _l[s.type]().fromJSON(s)),new i(n,e.options)}},Em={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],c=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new De(r,a),new De(l,c),new De(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],c=e[t*3+2],o=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],m=e[s*3+2],b=e[r*3],x=e[r*3+1],d=e[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new De(a,1-c),new De(o,1-u),new De(f,1-m),new De(b,1-d)]:[new De(l,1-c),new De(h,1-u),new De(p,1-m),new De(x,1-d)]}};function Cm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var er=class i extends pl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var li=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,u=e/l,f=t/c,p=[],m=[],b=[],x=[];for(let d=0;d<h;d++){let v=d*f-a;for(let y=0;y<o;y++){let _=y*u-r;m.push(_,-v,0),b.push(0,0,1),x.push(y/l),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<l;v++){let y=v+o*d,_=v+o*(d+1),E=v+1+o*(d+1),S=v+1+o*d;p.push(y,_,S),p.push(_,E,S)}this.setIndex(p),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ln=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new F,f=new F,p=[],m=[],b=[],x=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=a+y*l,E=e*Math.cos(_),S=Math.sqrt(e*e-E*E),g=0;d===0&&a===0?g=.5/t:d===n&&c===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let L=w/t,C=s+L*r;u.x=-S*Math.cos(C),u.y=E,u.z=S*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),x.push(L+g,1-y),v.push(o++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let y=h[d][v+1],_=h[d][v],E=h[d+1][v],S=h[d+1][v+1];(d!==0||a>0)&&p.push(y,_,S),(d!==n-1||c<Math.PI)&&p.push(_,E,S)}this.setIndex(p),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],u=[],f=new F,p=new F,m=new F;for(let b=0;b<=n;b++){let x=a+b/n*l;for(let d=0;d<=s;d++){let v=d/s*r;p.x=(e+t*Math.cos(x))*Math.cos(v),p.y=(e+t*Math.cos(x))*Math.sin(v),p.z=t*Math.sin(x),o.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(d/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let x=1;x<=s;x++){let d=(s+1)*b+x-1,v=(s+1)*(b-1)+x-1,y=(s+1)*(b-1)+x,_=(s+1)*b+x;c.push(d,v,_),c.push(v,y,_)}this.setIndex(c),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ts=class i extends Ot{constructor(e=new Da(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new F,c=new F,o=new De,h=new F,u=[],f=[],p=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(f,3)),this.setAttribute("uv",new lt(p,2));function b(){for(let y=0;y<t;y++)x(y);x(r===!1?t:0),v(),d()}function x(y){h=e.getPointAt(y/t,h);let _=a.normals[y],E=a.binormals[y];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,w=Math.sin(g),L=-Math.cos(g);c.x=L*_.x+w*E.x,c.y=L*_.y+w*E.y,c.z=L*_.z+w*E.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}function d(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let E=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),g=(s+1)*y+_,w=(s+1)*(y-1)+_;m.push(E,S,w),m.push(S,g,w)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)o.x=y/t,o.y=_/s,p.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new _l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fd(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let s in n)e[s]=n[s]}return e}function fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var lf={clone:rr,merge:Fn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=Rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yl=class extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ci=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Xn=class extends cs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ml=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bl=class extends Es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case gh:r=e,l=2*t-n;break;case xh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gh:a=e,c=2*n-t;break;case xh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),b=m*m,x=b*m,d=-f*x+2*f*b-f*m,v=(1+f)*x+(-1.5-2*f)*b+(-.5+f)*m+1,y=(-1-p)*x+(1.5+p)*b+.5*m,_=p*x-p*b;for(let E=0;E!==l;++E)r[E]=d*a[h+E]+v*a[o+E]+y*a[c+E]+_*a[u+E];return r}},wl=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==l;++f)r[f]=a[o+f]*u+a[c+f]*h;return r}},Al=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends Es{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),b=1-m;for(let x=0;x!==l;++x)r[x]=a[o+x]*b+a[c+x]*m;return r}let f=l*2,p=e-1;for(let m=0;m!==l;++m){let b=a[o+m],x=a[c+m],d=p*f+m*2,v=u[d],y=u[d+1],_=e*f+m*2,E=h[_],S=h[_+1],g=Dm(n,t,v,E,s);r[m]=cf(g,b,y,S,x)}return r}};function cf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Lm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Dm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=cf(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Lm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zo(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zo(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zo(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ut("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){ut("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&Dp(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){ut("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let u=l*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[f+m]||b!==t[p+m]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let u=l*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=ll;var Cs=class extends ci{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=_a;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};El.prototype.ValueTypeName="color";var Cl=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="number";var Rl=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)xn.slerpFlat(r,0,a,o-l,a,o,c);return r}},ka=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ci{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=_a;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Il.prototype.ValueTypeName="vector";var Pl=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=o.length;u<f;u+=2){let p=o[u],m=o[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Pl,Ll=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=class extends Kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Va=class extends Ga{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new vt,gd=new F,xd=new F,Dl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$o=new F,Jo=new xn,Oi=new F,Ha=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($o,Jo,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($o,Jo,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,Oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ws=new F,_d=new De,vd=new De,Nn=class extends Ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,_d,vd),t.subVectors(vd,_d)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tr=class extends Ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends Dl{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wa=class extends Ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.target=new Kn,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var us=class extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Cr=-90,Rr=1,Wr=class extends Kn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Cr,Rr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Cr,Rr,e,t);r.layers=this.layers,this.add(r);let a=new Nn(Cr,Rr,e,t);a.layers=this.layers,this.add(a);let l=new Nn(Cr,Rr,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Cr,Rr,e,t);c.layers=this.layers,this.add(c);let o=new Nn(Cr,Rr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Nl=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",Nm=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",Um="[^"+tu.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",nu),Om=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),km=new RegExp("^"+Fm+Om+Bm+zm+"$"),Gm=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],Sh=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=km.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(t.objectIndex)||Ko.includes(s)||Ko.includes(r)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Sh;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kv=new Float32Array(1);var yd=new vt,Xa=class{constructor(e,t,n=0,s=1/0){this.ray=new wa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(Md),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(Md),n}};function Md(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)bh(r[a],e,t,!0)}}var wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var os=Vm();function Vm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):o<-14?(n[c]=1024>>-o-14,n[c|256]=1024>>-o-14|32768,s[c]=-o-1,s[c|256]=-o-1):o<=15?(n[c]=o+15<<10,n[c|256]=o+15<<10|32768,s[c]=13,s[c|256]=13):o<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[c]=o|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Hm(i){Math.abs(i)>65504&&pt("DataUtils.toHalfFloat(): Value out of range."),i=It(i,-65504,65504),os.floatView[0]=i;let e=os.uint32View[0],t=e>>23&511;return os.baseTable[t]+((e&8388607)>>os.shiftTable[t])}function Wm(i){let e=i>>10;return os.uint32View[0]=os.mantissaTable[os.offsetTable[e]+(i&1023)]+os.exponentTable[e],os.floatView[0]}var qa=class{static toHalfFloat(e){return Hm(e)}static fromHalfFloat(e){return Wm(e)}};function iu(i,e,t,n){let s=Xm(n);switch(t){case Hh:return i*e;case Gl:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case Ls:return i*e*2/s.components*s.byteLength;case Hl:return i*e*2/s.components*s.byteLength;case Wh:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case Wl:return i*e*4/s.components*s.byteLength;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:case Zl:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(e,8)/2;case $l:case Jl:case Ql:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case no:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xm(i){switch(i){case ei:case zh:return{byteLength:1,components:1};case Zr:case kh:case ui:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case hi:case Bl:case qn:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jm(i){let e=new WeakMap;function t(c,o){let h=c.array,u=c.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(o,p),i.bufferData(o,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,o,h){let u=o.array,f=o.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let b=f[p],x=f[m];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++p,f[p]=x)}f.length=p+1;for(let m=0,b=f.length;m<b;m++){let x=f[m];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(i.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:r,remove:a,update:l}}var e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,Q0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,ox=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Tx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:e0,alphahash_pars_fragment:t0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:a0,aomap_pars_fragment:o0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:_0,color_fragment:v0,color_pars_fragment:y0,color_pars_vertex:M0,color_vertex:S0,common:b0,defaultnormal_vertex:w0,displacementmap_pars_vertex:A0,displacementmap_vertex:T0,emissivemap_fragment:E0,emissivemap_pars_fragment:C0,colorspace_fragment:R0,colorspace_pars_fragment:I0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:H0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:$0,lights_physical_fragment:J0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:j0,lights_fragment_end:eg,lightprobes_pars_fragment:tg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:ag,map_pars_fragment:og,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:xg,normal_fragment_maps:_g,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Tg,opaque_fragment:Eg,packing:Cg,premultiplied_alpha_fragment:Rg,project_vertex:Ig,dithering_fragment:Pg,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:kg,skinning_vertex:Gg,skinnormal_vertex:Vg,specularmap_fragment:Hg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:Yg,transmission_pars_fragment:Zg,uv_pars_fragment:$g,uv_pars_vertex:Jg,uv_vertex:Kg,worldpos_vertex:Qg,background_vert:jg,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ax,distance_vert:ox,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:bx,meshphysical_frag:wx,meshtoon_vert:Ax,meshtoon_frag:Tx,points_vert:Ex,points_frag:Cx,shadow_vert:Rx,shadow_frag:Ix,sprite_vert:Px,sprite_frag:Lx},oo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:nr});r.uniforms.tEquirect.value=t;let a=new Xt(s,r),l=t.minFilter;return t.minFilter===Yi&&(t.minFilter=En),new Wr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new Xt(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ds||e.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(i,e,t){return new oo(i,{minFilter:Yi,generateMipmaps:e,type:ui,colorSpace:va,depthBuffer:t})}function Qr(i,e,t){return new Sn({name:i,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:In,blending:nr,depthTest:!1,depthWrite:!1})}function uf(i){return Qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function df(i){return Qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,ff=256,Nx=512,au=class{constructor(e){this._cubeMapGenerator=new wc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Mc(6/r),16),Dx),l=Math.min(2*a,ff),c=2/l,o=2/a,h=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ac(a,!1,!1),n.texture.minFilter=En);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ux());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ds||e.mapping===Ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Mc(s),ff),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ux(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ki={basic:{uniforms:Fn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Fn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Fn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Fn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Fn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new mt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Fn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Fn([Xe.points,Xe.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Fn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Fn([Xe.common,Xe.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Fn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Fn([Xe.sprite,Xe.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Fn([Xe.common,Xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Fn([Xe.lights,Xe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Ki.physical={uniforms:Fn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Sc={r:0,b:0,g:0},Fx=new vt,Df=new St;Df.set(-1,0,0,0,1,0,0,0,1);function Ox(i,e,t,n,s,r){let a=new mt(0),l=s===!0?0:1,c,o,h=null,u=0,f=null,p=new WeakMap,m=null;function b(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let g=S.mapping;(g===ds||g===Ps||g===Ja||g===Ka)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(E):S=e.get(S)}return S}function x(E){let S=E.background,g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));let w=E.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==w){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new au(i)),g.renderTarget=m.fromTexture(S,w,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function d(E){let S=!1,g=b(E);g===null?y(a,l):g&&g.isColor&&(y(g,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){let g=b(S);g&&g.isCubeTexture?(o===void 0&&(o=new Xt(new Xi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:rr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(w,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Df),o.material.toneMapped=Ft.getTransfer(g.colorSpace)!==Zt,(h!==g||u!==g.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Xt(new li(2,2),new Sn({name:"BackgroundMaterial",uniforms:rr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(g.colorSpace)!==Zt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function y(E,S){E.getRGB(Sc,eu(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,S,r)}function _(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,y(a,l)},render:d,addToRenderList:v,dispose:_}}function Bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(O,H,z,G,X){let Q=!1,Y=u(O,G,z,H);r!==Y&&(r=Y,o(r.object)),Q=p(O,G,z,X),Q&&m(O,G,z,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,_(O,H,z,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function o(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,H,z,G){let X=G.wireframe===!0,Q=n[H.id];Q===void 0&&(Q={},n[H.id]=Q);let Y=O.isInstancedMesh===!0?O.id:0,ue=Q[Y];ue===void 0&&(ue={},Q[Y]=ue);let ee=ue[z.id];ee===void 0&&(ee={},ue[z.id]=ee);let fe=ee[X];return fe===void 0&&(fe=f(c()),ee[X]=fe),fe}function f(O){let H=[],z=[],G=[];for(let X=0;X<t;X++)H[X]=0,z[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:G,object:O,attributes:{},index:null}}function p(O,H,z,G){let X=r.attributes,Q=H.attributes,Y=0,ue=z.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let we=X[ee],We=Q[ee];if(We===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(We=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(We=O.instanceColor)),we===void 0||we.attribute!==We||We&&we.data!==We.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function m(O,H,z,G){let X={},Q=H.attributes,Y=0,ue=z.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let we=Q[ee];we===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(we=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(we=O.instanceColor));let We={};We.attribute=we,we&&we.data&&(We.data=we.data),X[ee]=We,Y++}r.attributes=X,r.attributesNum=Y,r.index=G}function b(){let O=r.newAttributes;for(let H=0,z=O.length;H<z;H++)O[H]=0}function x(O){d(O,0)}function d(O,H){let z=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;z[O]=1,G[O]===0&&(i.enableVertexAttribArray(O),G[O]=1),X[O]!==H&&(i.vertexAttribDivisor(O,H),X[O]=H)}function v(){let O=r.newAttributes,H=r.enabledAttributes;for(let z=0,G=H.length;z<G;z++)H[z]!==O[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function y(O,H,z,G,X,Q,Y){Y===!0?i.vertexAttribIPointer(O,H,z,X,Q):i.vertexAttribPointer(O,H,z,G,X,Q)}function _(O,H,z,G){b();let X=G.attributes,Q=z.getAttributes(),Y=H.defaultAttributeValues;for(let ue in Q){let ee=Q[ue];if(ee.location>=0){let fe=X[ue];if(fe===void 0&&(ue==="instanceMatrix"&&O.instanceMatrix&&(fe=O.instanceMatrix),ue==="instanceColor"&&O.instanceColor&&(fe=O.instanceColor)),fe!==void 0){let we=fe.normalized,We=fe.itemSize,ct=e.get(fe);if(ct===void 0)continue;let re=ct.buffer,Ne=ct.type,Ae=ct.bytesPerElement,Ze=Ne===i.INT||Ne===i.UNSIGNED_INT||fe.gpuType===Bl;if(fe.isInterleavedBufferAttribute){let ce=fe.data,Le=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Ue=fe.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Fe=0;Fe<ee.locationSize;Fe++)d(ee.location+Fe,ce.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Fe=0;Fe<ee.locationSize;Fe++)x(ee.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Fe=0;Fe<ee.locationSize;Fe++)y(ee.location+Fe,We/ee.locationSize,Ne,we,Le*Ae,(Ue+We/ee.locationSize*Fe)*Ae,Ze)}else{if(fe.isInstancedBufferAttribute){for(let ce=0;ce<ee.locationSize;ce++)d(ee.location+ce,fe.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ce=0;ce<ee.locationSize;ce++)x(ee.location+ce);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ce=0;ce<ee.locationSize;ce++)y(ee.location+ce,We/ee.locationSize,Ne,we,We*Ae,We/ee.locationSize*ce*Ae,Ze)}}else if(Y!==void 0){let we=Y[ue];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(ee.location,we);break;case 3:i.vertexAttrib3fv(ee.location,we);break;case 4:i.vertexAttrib4fv(ee.location,we);break;default:i.vertexAttrib1fv(ee.location,we)}}}}v()}function E(){L();for(let O in n){let H=n[O];for(let z in H){let G=H[z];for(let X in G){let Q=G[X];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete G[X]}}delete n[O]}}function S(O){if(n[O.id]===void 0)return;let H=n[O.id];for(let z in H){let G=H[z];for(let X in G){let Q=G[X];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete G[X]}}delete n[O.id]}function g(O){for(let H in n){let z=n[H];for(let G in z){let X=z[G];if(X[O.id]===void 0)continue;let Q=X[O.id];for(let Y in Q)h(Q[Y].object),delete Q[Y];delete X[O.id]}}}function w(O){for(let H in n){let z=n[H],G=O.isInstancedMesh===!0?O.id:0,X=z[G];if(X!==void 0){for(let Q in X){let Y=X[Q];for(let ue in Y)h(Y[ue].object),delete Y[ue];delete X[Q]}delete z[G],Object.keys(z).length===0&&delete n[H]}}}function L(){C(),a=!0,r!==s&&(r=s,o(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:x,disableUnusedAttributes:v}}function zx(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let f=0;for(let p=0;p<h;p++)f+=o[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function kx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==di&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let w=g===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ei&&g!==qn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(pt("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Gx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,l=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,b=u.clipIntersection,x=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):o();else{let v=r?0:n,y=v*4,_=d.clippingState||null;c.value=_,_=h(m,f,y,p);for(let E=0;E!==y;++E)_[E]=t[E];d.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,m){let b=u!==null?u.length:0,x=null;if(b!==0){if(x=c.value,m!==!0||x===null){let d=p+b*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(x===null||x.length<d)&&(x=new Float32Array(d));for(let y=0,_=p;y!==b;++y,_+=4)a.copy(u[y]).applyMatrix4(v,l),a.normal.toArray(x,_),x[_+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}var pf=256,Vx=3,Hx=20,Nf=256,Uf=16,Wx=3,Xx=new F,qx=new mt,Kr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Xx}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(qx));let x=new Wr(n,s,h);return x.position.copy(l),x.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pf,Mc(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Ps?this._setSize(e.image.length===0?pf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ac(e,!1,!1),n=Math.log2(e)-Vx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Zx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Wx)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Yx(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function Zx(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function $x(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hx}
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
	`)}function Jx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ja||p===Ka)if(e.has(f)){let m=e.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let b=new oo(m.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",o),l(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Ja||p===Ka,b=p===ds||p===Ps;if(m||b){let x=t.get(f),d=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Kr(i)),x=m?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let v=f.image;return m&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new Kr(i)),x=m?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function l(f,p){return p===Ja?f.mapping=ds:p===Ka&&(f.mapping=Ps),f}function c(f){let p=0,m=6;for(let b=0;b<m;b++)f[b]!==void 0&&p++;return p===m}function o(f){let p=f.target;p.removeEventListener("dispose",o);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Kx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zi("WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function o(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(m){let b=m.attributes;for(let x in b)e.update(b[x],i.ARRAY_BUFFER)}function u(m){let b=m.index,x=m.attributes.position,d=0;if(x===void 0)return;let v=b!==null?b.count:x.count-1,y=x.count>=65535?kr:zr,_=new y(Math.ceil(v/3)*6,1),E=_.array;if(b!==null){let g=b.array;d=b.version;for(let w=0,L=0;w<v;w+=3){let C=g[w+0],O=g[w+1],H=g[w+2];E[L++]=C,E[L++]=O,E[L++]=O,E[L++]=H,E[L++]=H,E[L++]=C}}else{d=x.version;for(let g=0,w=0;g<v;g+=3){let L=g+0,C=g+1,O=g+2;E[w++]=L,E[w++]=C,E[w++]=C,E[w++]=O,E[w++]=O,E[w++]=L}}_.version=d;let S=r.get(m);S&&e.remove(S),r.set(m,_)}function f(m){let b=r.get(m);if(b){let x=m.index;x!==null&&b.version<x.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let b=s[m].deref();b!==void 0&&c(b)}}return{get:o,update:h,getWireframeAttribute:f,dispose:p}}function jx(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function o(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let b=0;for(let x=0;x<p;x++)b+=f[x];t.update(b,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function e_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,e,t){let n=new WeakMap,s=new Wt;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let L=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),b===!0&&(y=3);let _=l.attributes.position.count*y,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*E*4*u),g=new Sa(S,_,E,u);g.type=qn,g.needsUpdate=!0;let w=y*4;for(let C=0;C<u;C++){let O=x[C],H=d[C],z=v[C],G=_*E*4*C;for(let X=0;X<O.count;X++){let Q=X*w;p===!0&&(s.fromBufferAttribute(O,X),S[G+Q+0]=s.x,S[G+Q+1]=s.y,S[G+Q+2]=s.z,S[G+Q+3]=0),m===!0&&(s.fromBufferAttribute(H,X),S[G+Q+4]=s.x,S[G+Q+5]=s.y,S[G+Q+6]=s.z,S[G+Q+7]=0),b===!0&&(s.fromBufferAttribute(z,X),S[G+Q+8]=s.x,S[G+Q+9]=s.y,S[G+Q+10]=s.z,S[G+Q+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new De(_,E)},n.set(l,f),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<o.length;b++)p+=o[b];let m=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function n_(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,u=o.geometry,f=e.get(o,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let p=o.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var i_={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Yr]:"CUSTOM_TONE_MAPPING"};function s_(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new Ot;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xt(h,u),p=new tr(-1,1,1,-1,0,1),m=null,b=null,x=!1,d,v=null,y=[],_=!1,E=performance.now();this.setSize=function(S,g){a.setSize(S,g),l!==null&&l.setSize(S,g),c!==null&&c.setSize(S,g);for(let w=0;w<y.length;w++){let L=y[w];L.setSize&&L.setSize(S,g)}},this.setEffects=function(S){y=S,_=y.length>0&&y[0].isRenderPass===!0;let g=a.width,w=a.height;y.length>0&&l===null&&(l=new Un(g,w,{type:ui,depthBuffer:!1,stencilBuffer:!1}),c=new Un(g,w,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&y.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&o===null&&(o=new Ei(g,w),r===!0&&(o.format=Zi,o.type=sr)),a.dispose(),a.depthTexture=L?o:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<y.length;C++){let O=y[C];O.setSize&&O.setSize(g,w),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(o)}},this.begin=function(S,g){if(x||S.toneMapping===qi&&y.length===0)return!1;if(v=g,g!==null){let w=g.width,L=g.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return _===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=qi,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=d,x=!0;let g=performance.now(),w=(g-E)/1e3;E=g;let L=a,C=l;for(let O=0;O<y.length;O++){let H=y[O];H.enabled!==!1&&(H.render(S,C,L,w),H.needsSwap!==!1&&(L=C,C=C===l?c:l))}if(m!==S.outputColorSpace||b!==S.toneMapping){m=S.outputColorSpace,b=S.toneMapping,u.defines={},Ft.getTransfer(m)===Zt&&(u.defines.SRGB_TRANSFER="");let O=i_[b];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(v),S.render(f,p),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}var Ff=new Cn,Of=new Ei(1,1),Bf=new Ta(1),zf=new Sa,kf=new dl,Gf=new Aa,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ec(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function c_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;vf.set(n),i.uniformMatrix2fv(this.addr,!1,vf),vn(t,n)}}function h_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),vn(t,n)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),vn(t,n)}}function d_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function g_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Cc(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(Of):r=Ff,t.setTexture2D(e||r,s)}function M_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kf,s)}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(Bf):r=Gf,t.setTextureCube(e||r,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function w_(i){switch(i){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}function A_(i,e){i.uniform1fv(this.addr,e)}function T_(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function E_(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function C_(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function R_(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I_(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P_(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function L_(i,e){i.uniform1iv(this.addr,e)}function D_(i,e){i.uniform2iv(this.addr,e)}function N_(i,e){i.uniform3iv(this.addr,e)}function U_(i,e){i.uniform4iv(this.addr,e)}function F_(i,e){i.uniform1uiv(this.addr,e)}function O_(i,e){i.uniform2uiv(this.addr,e)}function B_(i,e){i.uniform3uiv(this.addr,e)}function z_(i,e){i.uniform4uiv(this.addr,e)}function k_(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cc(Of):a=Ff;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function G_(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kf,r[a])}function V_(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cc(Bf):a=Gf;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function H_(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zf,r[a])}function W_(i){switch(i){case 5126:return A_;case 35664:return T_;case 35665:return E_;case 35666:return C_;case 35674:return R_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return H_}}var ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W_(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function yf(i,e){i.seq.push(e),i.map[e.id]=e}function X_(i,e,t){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),a=su.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){yf(t,o===void 0?new ou(l,i,e):new lu(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new cu(l),yf(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);X_(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q_=37297,Y_=0;function Z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Sf=new St;function $_(i){Ft._getMatrix(Sf,Ft.workingColorSpace,i);let e=`mat3( ${Sf.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(i)){case ya:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Z_(i.getShaderSource(e),l)}else return r}function J_(i,e){let t=$_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Nh]:"ACESFilmic",[Uh]:"AgX",[Fh]:"Neutral",[Yr]:"Custom"};function Q_(i,e){let t=K_[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new F;function j_(){Ft.getLuminanceCoefficients(bc);let i=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function tv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function ao(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(iv,sv)}function sv(i,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hu(t)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(rv,av)}function av(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ov={[Ya]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function lv(i){return ov[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[Ps]:"ENVMAP_MODE_REFRACTION"};function hv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function dv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function fv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=lv(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hv(t),u=dv(t),f=ev(t),p=tv(r),m=s.createProgram(),b,x,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ao).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ao).join(`
`),x.length>0&&(x+=`
`)):(b=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),x=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?At.tonemapping_pars_fragment:"",t.toneMapping!==qi?Q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,J_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=hu(a),a=wf(a,t),a=Af(a,t),l=hu(l),l=wf(l,t),l=Af(l,t),a=Tf(a),l=Tf(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=d+b+a,y=d+x+l,_=Mf(s,s.VERTEX_SHADER,v),E=Mf(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(E)||"",G=O.trim(),X=H.trim(),Q=z.trim(),Y=!0,ue=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,E);else{let ee=bf(s,_,"vertex"),fe=bf(s,E,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+ee+`
`+fe)}else G!==""?pt("WebGLProgram: Program Info Log:",G):(X===""||Q==="")&&(ue=!1);ue&&(C.diagnostics={runnable:Y,programLog:G,vertexShader:{log:X,prefix:b},fragmentShader:{log:Q,prefix:x}})}s.deleteShader(_),s.deleteShader(E),g=new Jr(s,m),w=nv(s,m)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,q_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var pv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=pv++,this.code=e,this.usedTimes=0}};function mv(i){return i===Ls||i===no||i===io}function gv(i,e,t,n,s,r){let a=new Fr,l=new uu,c=new Set,o=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,w,L,C,O,H){let z=C.fog,G=O.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=e.get(g.envMap||X,Q),ue=f[g.type],ee=n.precision;g.precision!==null&&(ee=n.getMaxPrecision(g.precision),ee!==g.precision&&pt("WebGLProgram.getParameters:",g.precision,"not supported, using",ee,"instead."));let fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,we=fe!==void 0?fe.length:0,We=0;G.morphAttributes.position!==void 0&&(We=1),G.morphAttributes.normal!==void 0&&(We=2),G.morphAttributes.color!==void 0&&(We=3);let ct,re,Ne,Ae;if(ue){let te=Ki[ue];ct=te.vertexShader,re=te.fragmentShader}else{ct=g.vertexShader,re=g.fragmentShader;let te=l.getVertexShaderStage(g),pe=l.getFragmentShaderStage(g);l.update(g,te,pe),Ne=te.id,Ae=pe.id}let Ze=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,Fe=!!g.map,Ke=!!g.matcap,$e=!!Y,ne=$e&&Y.isPMREMTexture===!0,_e=!!g.aoMap,j=!!g.lightMap,me=!!g.bumpMap&&g.wireframe===!1,Me=!!g.normalMap,je=!!g.displacementMap,Oe=!!g.emissiveMap,st=!!g.metalnessMap,it=!!g.roughnessMap,ht=g.anisotropy>0,B=g.clearcoat>0,Ht=g.diffuseRoughness>0,gt=g.dispersion>0,Rt=g.retroreflectivity>0,Te=g.iridescence>0,Yt=g.sheen>0,ke=g.transmission>0,at=ht&&!!g.anisotropyMap,R=B&&!!g.clearcoatMap,A=B&&!!g.clearcoatNormalMap,q=B&&!!g.clearcoatRoughnessMap,ve=Ht&&!!g.diffuseRoughnessMap,he=Te&&!!g.iridescenceMap,Ee=Te&&!!g.iridescenceThicknessMap,Ie=Yt&&!!g.sheenColorMap,ae=Yt&&!!g.sheenRoughnessMap,oe=!!g.specularMap,Pe=!!g.specularColorMap,Je=!!g.specularIntensityMap,U=ke&&!!g.transmissionMap,ie=ke&&!!g.thicknessMap,xe=!!g.gradientMap,Se=!!g.alphaMap,Be=g.alphaTest>0,Ve=!!g.alphaHash,ot=!!g.extensions,D=qi;g.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(D=i.toneMapping);let ge=ne?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,se={shaderID:ue,shaderType:g.type,shaderName:g.name,vertexShader:ct,fragmentShader:re,defines:g.defines,customVertexShaderID:Ne,customFragmentShaderID:Ae,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ee,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Fe,matcap:Ke,envMap:$e,envMapMode:$e&&Y.mapping,envMapPMREM:ne,envMapMaxLod:ne?ge.length-1:null,envMapSize:ne?ge[0].width:null,aoMap:_e,lightMap:j,bumpMap:me,normalMap:Me,displacementMap:je,emissiveMap:Oe,normalMapObjectSpace:Me&&g.normalMapType===Wd,normalMapTangentSpace:Me&&g.normalMapType===so,packedNormalMap:Me&&g.normalMapType===so&&mv(g.normalMap.format),metalnessMap:st,roughnessMap:it,anisotropy:ht,anisotropyMap:at,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:Ht,diffuseRoughnessMap:ve,dispersion:gt,retroreflection:Rt,iridescence:Te,iridescenceMap:he,iridescenceThicknessMap:Ee,sheen:Yt,sheenColorMap:Ie,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:Pe,specularIntensityMap:Je,transmission:ke,transmissionMap:U,thicknessMap:ie,gradientMap:xe,opaque:g.transparent===!1&&g.blending===qr&&g.alphaToCoverage===!1,alphaMap:Se,alphaTest:Be,alphaHash:Ve,combine:g.combine,mapUv:Fe&&p(g.map.channel),aoMapUv:_e&&p(g.aoMap.channel),lightMapUv:j&&p(g.lightMap.channel),bumpMapUv:me&&p(g.bumpMap.channel),normalMapUv:Me&&p(g.normalMap.channel),displacementMapUv:je&&p(g.displacementMap.channel),emissiveMapUv:Oe&&p(g.emissiveMap.channel),metalnessMapUv:st&&p(g.metalnessMap.channel),roughnessMapUv:it&&p(g.roughnessMap.channel),anisotropyMapUv:at&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ae&&p(g.sheenRoughnessMap.channel),specularMapUv:oe&&p(g.specularMap.channel),specularColorMapUv:Pe&&p(g.specularColorMap.channel),specularIntensityMapUv:Je&&p(g.specularIntensityMap.channel),transmissionMapUv:U&&p(g.transmissionMap.channel),thicknessMapUv:ie&&p(g.thicknessMap.channel),alphaMapUv:Se&&p(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Me||ht),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Fe||Se),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&Me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:We,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(te=>te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:D,decodeVideoTexture:Fe&&g.map.isVideoTexture===!0&&Ft.getTransfer(g.map.colorSpace)===Zt,decodeVideoTextureEmissive:Oe&&g.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(g.emissiveMap.colorSpace)===Zt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===bn,flipSided:g.side===In,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ot&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&g.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function b(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)w.push(L),w.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(x(w,g),d(w,g)),w.push(g.customProgramCacheKey),w.join()}function x(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function d(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let w=f[g.type],L;if(w){let C=Ki[w];L=lf.clone(C.uniforms)}else L=g.uniforms;return L}function y(g,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new fv(i,w,g,s),o.push(L),h.set(w,L)),L}function _(g){if(--g.usedTimes===0){let w=o.indexOf(g);o[w]=o[o.length-1],o.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:E,programs:o,dispose:S}}function xv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _v(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,m,b,x,d){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:x,group:d},i[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=x,v.group=d),e++,v}function c(f,p,m,b,x,d,v){v.reversedDepth===!0&&(x=-x);let y=l(f,p,m,b,x,d);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function o(f,p,m,b,x,d){let v=l(f,p,m,b,x,d);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,p){t.length>1&&t.sort(f||_v),n.length>1&&n.sort(p||Cf),s.length>1&&s.sort(p||Cf)}function u(){for(let f=e,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:h}}function vv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rf,i.set(n,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new mt};break;case"SpotLight":t={position:new F,direction:new F,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Sv=0;function bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wv(i){let e=new yv,t=Mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new vt,a=new vt;function l(o){let h=0,u=0,f=0,p=0,m=0,b=0,x=0,d=0,v=0,y=0,_=0,E=0,S=0,g=0,w=0,L=0;o.sort(bv);for(let O=0,H=o.length;O<H;O++){let z=o[O],G=z.color,X=z.intensity,Q=z.distance,Y=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ls?Y=z.shadow.map.texture:Y=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=G.r*X,u+=G.g*X,f+=G.b*X;else if(z.isSunLight){let ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ee=z.shadow,fe=t.get(z);fe.shadowIntensity=ee.intensity,fe.shadowBias=ee.bias,fe.shadowNormalBias=ee.normalBias,fe.shadowRadius=ee.radius,fe.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[m]=fe,n.sunShadowMap[m]=Y;let we=ee.getViewportCount();for(let We=0;We<we;We++)n.sunShadowMatrix[b+We]=ee.getMatrix(We),n.sunShadowCascade[b+We]=ee._cascadeData[We];b+=we,m++}n.sun[p]=ue,p++}else if(z.isDirectionalLight){let ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ee=z.shadow,fe=t.get(z);fe.shadowIntensity=ee.intensity,fe.shadowBias=ee.bias,fe.shadowNormalBias=ee.normalBias,fe.shadowRadius=ee.radius,fe.shadowMapSize=ee.mapSize,n.directionalShadow[x]=fe,n.directionalShadowMap[x]=Y,n.directionalShadowMatrix[x]=z.shadow.matrix,E++}n.directional[x]=ue,x++}else if(z.isSpotLight){let ue=e.get(z);ue.position.setFromMatrixPosition(z.matrixWorld),ue.color.copy(G).multiplyScalar(X),ue.distance=Q,ue.coneCos=Math.cos(z.angle),ue.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ue.decay=z.decay,n.spot[v]=ue;let ee=z.shadow;if(z.map&&(n.spotLightMap[w]=z.map,w++,ee.updateMatrices(z),z.castShadow&&L++),n.spotLightMatrix[v]=ee.matrix,z.castShadow){let fe=t.get(z);fe.shadowIntensity=ee.intensity,fe.shadowBias=ee.bias,fe.shadowNormalBias=ee.normalBias,fe.shadowRadius=ee.radius,fe.shadowMapSize=ee.mapSize,n.spotShadow[v]=fe,n.spotShadowMap[v]=Y,g++}v++}else if(z.isRectAreaLight){let ue=e.get(z);ue.color.copy(G).multiplyScalar(X),ue.halfWidth.set(z.width*.5,0,0),ue.halfHeight.set(0,z.height*.5,0),n.rectArea[y]=ue,y++}else if(z.isPointLight){let ue=e.get(z);if(ue.color.copy(z.color).multiplyScalar(z.intensity),ue.distance=z.distance,ue.decay=z.decay,z.castShadow){let ee=z.shadow,fe=t.get(z);fe.shadowIntensity=ee.intensity,fe.shadowBias=ee.bias,fe.shadowNormalBias=ee.normalBias,fe.shadowRadius=ee.radius,fe.shadowMapSize=ee.mapSize,fe.shadowCameraNear=ee.camera.near,fe.shadowCameraFar=ee.camera.far,n.pointShadow[d]=fe,n.pointShadowMap[d]=Y,n.pointShadowMatrix[d]=z.shadow.matrix,S++}n.point[d]=ue,d++}else if(z.isHemisphereLight){let ue=e.get(z);ue.skyColor.copy(z.color).multiplyScalar(X),ue.groundColor.copy(z.groundColor).multiplyScalar(X),n.hemi[_]=ue,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==d||C.spotLength!==v||C.rectAreaLength!==y||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==g||C.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=x,n.spot.length=v,n.rectArea.length=y,n.point.length=d,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=x,C.pointLength=d,C.spotLength=v,C.rectAreaLength=y,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=g,C.numSpotMaps=w,n.version=Sv++)}function c(o,h){let u=0,f=0,p=0,m=0,b=0,x=0,d=h.matrixWorldInverse;for(let v=0,y=o.length;v<y;v++){let _=o[v];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(d),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),f++}else if(_.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(_.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(d),x++}}}return{setup:l,setupView:c,state:n}}function If(i){let e=new wv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function o(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Av(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new If(i),e.set(s,[l])):r>=a.length?(l=new If(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,Cv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Rv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Pf=new vt,ro=new F,ru=new F;function Iv(i,e,t){let n=new Wi,s=new De,r=new De,a=new Wt,l=new Ml,c=new Sl,o={},h=t.maxTextureSize,u={[Is]:In,[In]:Is,[bn]:bn},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Tv,fragmentShader:Ev}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ot;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Xt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let d=this.type;this.render=function(S,g,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===wd&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ya);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(nr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=d!==this.type;z&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=S.length;G<X;G++){let Q=S[G],Y=Q.shadow;if(Y===void 0){pt("WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();s.multiply(ue),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=ee,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Xr){if(Q.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Un(s.x,s.y,{format:Ls,type:ui,minFilter:En,magFilter:En,generateMipmaps:!1}),Y.map.texture.name=Q.name+".shadowMap",Y.map.depthTexture=new Ei(s.x,s.y,qn),Y.map.depthTexture.name=Q.name+".shadowMapDepth",Y.map.depthTexture.format=ki,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=tn,Y.map.depthTexture.magFilter=tn}else Q.isPointLight?(Y.map=new oo(s.x),Y.map.depthTexture=new Ta(s.x,hi)):(Y.map=new Un(s.x,s.y),Y.map.depthTexture=new Ei(s.x,s.y,hi)),Y.map.depthTexture.name=Q.name+".shadowMap",Y.map.depthTexture.format=ki,this.type===Ya?(Y.map.depthTexture.compareFunction=ee?Zh:Yh,Y.map.depthTexture.minFilter=En,Y.map.depthTexture.magFilter=En):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=tn,Y.map.depthTexture.magFilter=tn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let fe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Q.isPointLight!==!0&&Y.updateMatrices(Q,w);let we=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:w.layers;for(let We=0;We<fe;We++){let ct=Y.getCamera(We);if(Q.isPointLight){let re=Y.camera,Ne=Y.matrix,Ae=Q.distance||re.far;Ae!==re.far&&(re.far=Ae,re.updateProjectionMatrix()),ro.setFromMatrixPosition(Q.matrixWorld),re.position.copy(ro),ru.copy(re.position),ru.add(Cv[We]),re.up.copy(Rv[We]),re.lookAt(ru),re.updateMatrixWorld(),Ne.makeTranslation(-ro.x,-ro.y,-ro.z),Pf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Pf,re.coordinateSystem,re.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,We),i.clear();else{We===0&&(i.setRenderTarget(Y.map),i.clear());let re=Y.getViewport(We);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),H.viewport(a)}n=Y.getFrustum(We),_(g,w,ct,Q,we,this.type)}Y.isPointLightShadow!==!0&&this.type===Xr&&v(Y,w),Y.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(L,C,O)};function v(S,g){let w=e.update(b);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Un(s.x,s.y,{format:Ls,type:ui}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,w,f,b,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,w,p,b,null)}function y(S,g,w,L){let C=null,O=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)C=O;else if(C=w.isPointLight===!0?c:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let H=C.uuid,z=g.uuid,G=o[H];G===void 0&&(G={},o[H]=G);let X=G[z];X===void 0&&(X=C.clone(),G[z]=X,g.addEventListener("dispose",E)),C=X}if(C.visible=g.visible,C.wireframe=g.wireframe,L===Xr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=i.properties.get(C);H.light=w}return C}function _(S,g,w,L,C,O){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===Xr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let G=e.update(S),X=S.material;if(Array.isArray(X)){let Q=G.groups;for(let Y=0,ue=Q.length;Y<ue;Y++){let ee=Q[Y],fe=X[ee.materialIndex];if(fe&&fe.visible){let we=y(S,fe,L,O);S.onBeforeShadow(i,S,g,w,G,we,ee),i.renderBufferDirect(w,null,G,we,S,ee),S.onAfterShadow(i,S,g,w,G,we,ee)}}}else if(X.visible){let Q=y(S,X,L,O);S.onBeforeShadow(i,S,g,w,G,Q,null),i.renderBufferDirect(w,null,G,Q,S,null),S.onAfterShadow(i,S,g,w,G,Q,null)}}let z=S.children;for(let G=0,X=z.length;G<X;G++)_(z[G],g,w,L,C,O)}function E(S){S.target.removeEventListener("dispose",E);for(let w in o){let L=o[w],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Pv(i,e){function t(){let U=!1,ie=new Wt,xe=null,Se=new Wt(0,0,0,0);return{setMask:function(Be){xe!==Be&&!U&&(i.colorMask(Be,Be,Be,Be),xe=Be)},setLocked:function(Be){U=Be},setClear:function(Be,Ve,ot,D,ge){ge===!0&&(Be*=D,Ve*=D,ot*=D),ie.set(Be,Ve,ot,D),Se.equals(ie)===!1&&(i.clearColor(Be,Ve,ot,D),Se.copy(ie))},reset:function(){U=!1,xe=null,Se.set(-1,0,0,0)}}}function n(){let U=!1,ie=!1,xe=null,Se=null,Be=null;return{setReversed:function(Ve){if(ie!==Ve){let ot=e.get("EXT_clip_control");Ve?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),ie=Ve;let D=Be;Be=null,this.setClear(D)}},getReversed:function(){return ie},setTest:function(Ve){Ve?ce(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Ve){xe!==Ve&&!U&&(i.depthMask(Ve),xe=Ve)},setFunc:function(Ve){if(ie&&(Ve=tf[Ve]),Se!==Ve){switch(Ve){case el:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Ve}},setLocked:function(Ve){U=Ve},setClear:function(Ve){Be!==Ve&&(Be=Ve,ie&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){U=!1,xe=null,Se=null,Be=null,ie=!1}}}function s(){let U=!1,ie=null,xe=null,Se=null,Be=null,Ve=null,ot=null,D=null,ge=null;return{setTest:function(se){U||(se?ce(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(se){ie!==se&&!U&&(i.stencilMask(se),ie=se)},setFunc:function(se,te,pe){(xe!==se||Se!==te||Be!==pe)&&(i.stencilFunc(se,te,pe),xe=se,Se=te,Be=pe)},setOp:function(se,te,pe){(Ve!==se||ot!==te||D!==pe)&&(i.stencilOp(se,te,pe),Ve=se,ot=te,D=pe)},setLocked:function(se){U=se},setClear:function(se){ge!==se&&(i.clearStencil(se),ge=se)},reset:function(){U=!1,ie=null,xe=null,Se=null,Be=null,Ve=null,ot=null,D=null,ge=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],b=null,x=!1,d=null,v=null,y=null,_=null,E=null,S=null,g=null,w=new mt(0,0,0),L=0,C=!1,O=null,H=null,z=null,G=null,X=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Y=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Y=ue>=2);let fe=null,we={},We=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),re=new Wt().fromArray(We),Ne=new Wt().fromArray(ct);function Ae(U,ie,xe,Se){let Be=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(U,Ve),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<xe;ot++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(ie+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Ve}let Ze={};Ze[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Pr),Me(!1),je(Ah),ce(i.CULL_FACE),j(nr);function ce(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Le(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ue(U,ie){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ie&&f[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),f[i.DRAW_FRAMEBUFFER]=ie,f[i.READ_FRAMEBUFFER]=ie,!0):f[U]===ie?!1:(i.bindFramebuffer(U,ie),f[U]=ie,!0)}function Fe(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function Ke(U,ie){let xe=m,Se=!1;if(U){xe=p.get(ie),xe===void 0&&(xe=[],p.set(ie,xe));let Be=U.textures;if(xe.length!==Be.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,ot=Be.length;Ve<ot;Ve++)xe[Ve]=i.COLOR_ATTACHMENT0+Ve;xe.length=Be.length,Se=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(xe)}function $e(U){return b!==U?(i.useProgram(U),b=U,!0):!1}let ne={[ir]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};ne[Ed]=i.MIN,ne[Cd]=i.MAX;let _e={[Za]:i.ZERO,[$a]:i.ONE,[Rd]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[Ud]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function j(U,ie,xe,Se,Be,Ve,ot,D,ge,se){if(U===nr){x===!0&&(Le(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),U!==Ul){if(U!==d||se!==C){if((v!==ir||E!==ir)&&(i.blendEquation(i.FUNC_ADD),v=ir,E=ir),se)switch(U){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",U);break}else switch(U){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eh:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",U);break}y=null,_=null,S=null,g=null,w.set(0,0,0),L=0,d=U,C=se}return}Be=Be||ie,Ve=Ve||xe,ot=ot||Se,(ie!==v||Be!==E)&&(i.blendEquationSeparate(ne[ie],ne[Be]),v=ie,E=Be),(xe!==y||Se!==_||Ve!==S||ot!==g)&&(i.blendFuncSeparate(_e[xe],_e[Se],_e[Ve],_e[ot]),y=xe,_=Se,S=Ve,g=ot),(D.equals(w)===!1||ge!==L)&&(i.blendColor(D.r,D.g,D.b,ge),w.copy(D),L=ge),d=U,C=!1}function me(U,ie){U.side===bn?Le(i.CULL_FACE):ce(i.CULL_FACE);let xe=U.side===In;ie&&(xe=!xe),Me(xe),U.blending===qr&&U.transparent===!1?j(nr):j(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Se=U.stencilWrite;l.setTest(Se),Se&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(U){O!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),O=U)}function je(U){U!==Sd?(ce(i.CULL_FACE),U!==H&&(U===Ah?i.cullFace(i.BACK):U===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),H=U}function Oe(U){U!==z&&(Y&&i.lineWidth(U),z=U)}function st(U,ie,xe){U?(ce(i.POLYGON_OFFSET_FILL),(G!==ie||X!==xe)&&(G=ie,X=xe,a.getReversed()&&(ie=-ie,xe=-xe),i.polygonOffset(ie,xe))):Le(i.POLYGON_OFFSET_FILL)}function it(U){U?ce(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function ht(U){U===void 0&&(U=i.TEXTURE0+Q-1),fe!==U&&(i.activeTexture(U),fe=U)}function B(U,ie,xe){xe===void 0&&(fe===null?xe=i.TEXTURE0+Q-1:xe=fe);let Se=we[xe];Se===void 0&&(Se={type:void 0,texture:void 0},we[xe]=Se),(Se.type!==U||Se.texture!==ie)&&(fe!==xe&&(i.activeTexture(xe),fe=xe),i.bindTexture(U,ie||Ze[U]),Se.type=U,Se.texture=ie)}function Ht(){let U=we[fe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function Te(){try{i.texSubImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function A(){try{i.texStorage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function q(){try{i.texImage2D(...arguments)}catch(U){ut("WebGLState:",U)}}function ve(){try{i.texImage3D(...arguments)}catch(U){ut("WebGLState:",U)}}function he(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function Ee(U,ie){u[U]!==ie&&(i.pixelStorei(U,ie),u[U]=ie)}function Ie(U){re.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),re.copy(U))}function ae(U){Ne.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ne.copy(U))}function oe(U,ie){let xe=o.get(ie);xe===void 0&&(xe=new WeakMap,o.set(ie,xe));let Se=xe.get(U);Se===void 0&&(Se=i.getUniformBlockIndex(ie,U.name),i.uniformBlockBinding(ie,Se,Se),xe.set(U,Se))}function Pe(U,ie,xe){let Be=o.get(ie).get(U);c[Be]!==xe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Be,xe),c[Be]=xe)}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},fe=null,we={},f={},c={},p=new WeakMap,m=[],b=null,x=!1,d=null,v=null,y=null,_=null,E=null,S=null,g=null,w=new mt(0,0,0),L=0,C=!1,O=null,H=null,z=null,G=null,X=null,re.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ce,disable:Le,bindFramebuffer:Ue,getBoundFramebuffer:Fe,drawBuffers:Ke,useProgram:$e,setBlending:j,setMaterial:me,setFlipSided:Me,setCullFace:je,setLineWidth:Oe,setPolygonOffset:st,setScissorTest:it,activeTexture:ht,bindTexture:B,unbindTexture:Ht,compressedTexImage2D:gt,compressedTexImage3D:Rt,texImage2D:q,texImage3D:ve,pixelStorei:Ee,getParameter:he,updateUBOMapping:oe,uniformBlockBinding:Pe,texStorage2D:R,texStorage3D:A,texSubImage2D:Te,texSubImage3D:Yt,compressedTexSubImage2D:ke,compressedTexSubImage3D:at,scissor:Ie,viewport:ae,reset:Je}}function Lv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new De,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,b=new FinalizationRegistry(R=>m.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,A){return x?new OffscreenCanvas(R,A):Ma("canvas")}function v(R,A,q){let ve=1,he=at(R);if((he.width>q||he.height>q)&&(ve=q/Math.max(he.width,he.height)),ve<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ee=Math.floor(ve*he.width),Ie=Math.floor(ve*he.height);f===void 0&&(f=d(Ee,Ie));let ae=A?d(Ee,Ie):f;return ae.width=Ee,ae.height=Ie,ae.getContext("2d").drawImage(R,0,0,Ee,Ie),pt("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ee+"x"+Ie+")."),ae}else return"data"in R&&pt("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function y(R){return R.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,A,q,ve,he,Ee=!1){if(R!==null){if(i[R]!==void 0)return i[R];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ie;ve&&(Ie=e.get("EXT_texture_norm16"),Ie||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=A;if(A===i.RED&&(q===i.FLOAT&&(ae=i.R32F),q===i.HALF_FLOAT&&(ae=i.R16F),q===i.UNSIGNED_BYTE&&(ae=i.R8),q===i.UNSIGNED_SHORT&&Ie&&(ae=Ie.R16_EXT),q===i.SHORT&&Ie&&(ae=Ie.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.R8UI),q===i.UNSIGNED_SHORT&&(ae=i.R16UI),q===i.UNSIGNED_INT&&(ae=i.R32UI),q===i.BYTE&&(ae=i.R8I),q===i.SHORT&&(ae=i.R16I),q===i.INT&&(ae=i.R32I)),A===i.RG&&(q===i.FLOAT&&(ae=i.RG32F),q===i.HALF_FLOAT&&(ae=i.RG16F),q===i.UNSIGNED_BYTE&&(ae=i.RG8),q===i.UNSIGNED_SHORT&&Ie&&(ae=Ie.RG16_EXT),q===i.SHORT&&Ie&&(ae=Ie.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RG8UI),q===i.UNSIGNED_SHORT&&(ae=i.RG16UI),q===i.UNSIGNED_INT&&(ae=i.RG32UI),q===i.BYTE&&(ae=i.RG8I),q===i.SHORT&&(ae=i.RG16I),q===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),q===i.UNSIGNED_INT&&(ae=i.RGB32UI),q===i.BYTE&&(ae=i.RGB8I),q===i.SHORT&&(ae=i.RGB16I),q===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),q===i.UNSIGNED_INT&&(ae=i.RGBA32UI),q===i.BYTE&&(ae=i.RGBA8I),q===i.SHORT&&(ae=i.RGBA16I),q===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&Ie&&(ae=Ie.RGB16_EXT),q===i.SHORT&&Ie&&(ae=Ie.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),A===i.RGBA){let oe=Ee?ya:Ft.getTransfer(he);q===i.FLOAT&&(ae=i.RGBA32F),q===i.HALF_FLOAT&&(ae=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ae=oe===Zt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ie&&(ae=Ie.RGBA16_EXT),q===i.SHORT&&Ie&&(ae=Ie.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function g(R,A){let q;return R?A===null||A===hi||A===sr?q=i.DEPTH24_STENCIL8:A===qn?q=i.DEPTH32F_STENCIL8:A===Zr&&(q=i.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hi||A===sr?q=i.DEPTH_COMPONENT24:A===qn?q=i.DEPTH_COMPONENT32F:A===Zr&&(q=i.DEPTH_COMPONENT16),q}function w(R,A){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function L(R){let A=new WeakRef(R);n.get(R).__ref=A,m.add(A),b.register(R,A,A)}function C(R){let A=n.get(R).__ref;A!==void 0&&(m.delete(A),b.unregister(A))}function O(R){z(R.target)}function H(R){G(R.target)}function z(R){R.removeEventListener("dispose",O),C(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function G(R){R.removeEventListener("dispose",H),C(R),ue(R)}function X(){for(let R of m){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):z(A))}m.clear(),u.clear()}function Q(R){let A=n.get(R);if(A.__webglInit===void 0)return;let q=R.source,ve=p.get(q);if(ve){let he=ve[A.__cacheKey];he.usedTimes--,he.usedTimes===0&&Y(R),Object.keys(ve).length===0&&p.delete(q)}n.remove(R)}function Y(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let q=R.source,ve=p.get(q);delete ve[A.__cacheKey],a.memory.textures--}function ue(R){let A=n.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&z(q),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(A.__webglFramebuffer[he]))for(let Ee=0;Ee<A.__webglFramebuffer[he].length;Ee++)i.deleteFramebuffer(A.__webglFramebuffer[he][Ee]);else i.deleteFramebuffer(A.__webglFramebuffer[he]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[he])}else{if(Array.isArray(A.__webglFramebuffer))for(let he=0;he<A.__webglFramebuffer.length;he++)i.deleteFramebuffer(A.__webglFramebuffer[he]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let he=0;he<A.__webglColorRenderbuffer.length;he++)A.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[he]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ve=R.textures;for(let he=0,Ee=ve.length;he<Ee;he++){let Ie=n.get(ve[he]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ve[he])}n.remove(R)}let ee=0;function fe(){ee=0}function we(){return ee}function We(R){ee=R}function ct(){let R=ee;return R>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,R}function re(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function Ne(R,A){let q=n.get(R);if(R.isVideoTexture&&Yt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ve=R.image;if(ve===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,R,A);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function Ae(R,A){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){j(q,R,A);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function Ze(R,A){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){j(q,R,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function ce(R,A){let q=n.get(R);if(R.version>0&&q.__version!==R.version){me(q,R,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let Le={[Lr]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},Ue={[tn]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[Bh]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Vd]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Fe={[qd]:i.NEVER,[$h]:i.ALWAYS,[Yd]:i.LESS,[Yh]:i.LEQUAL,[Zd]:i.EQUAL,[Zh]:i.GEQUAL,[$d]:i.GREATER,[Jd]:i.NOTEQUAL};function Ke(R,A){let q=A.magFilter,ve=A.minFilter;if(A.type===qn&&A.format!==ki&&A.format!==Zi&&e.has("OES_texture_float_linear")===!1&&((q!==tn||ve!==tn&&ve!==Ol)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=tn,ve=ve!==tn&&ve!==En&&A.mipmaps.length>0?Ol:tn),i.texParameteri(R,i.TEXTURE_WRAP_S,Le[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Le[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Le[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ue[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ue[ve]),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===tn||A.minFilter!==Bh&&A.minFilter!==Yi||A.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function $e(R,A){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",O),L(A));let ve=A.source,he=p.get(ve);he===void 0&&(he={},p.set(ve,he));let Ee=re(A);if(Ee!==R.__cacheKey){he[Ee]===void 0&&(he[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),he[Ee].usedTimes++;let Ie=he[R.__cacheKey];Ie!==void 0&&(he[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&Y(A)),R.__cacheKey=Ee,R.__webglTexture=he[Ee].texture}return q}function ne(R,A,q){return Math.floor(Math.floor(R/q)/A)}function _e(R,A,q,ve){let Ee=R.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,ve,A.data);else{Ee.sort((Je,U)=>Je.start-U.start);let Ie=0;for(let Je=1;Je<Ee.length;Je++){let U=Ee[Ie],ie=Ee[Je],xe=U.start+U.count,Se=ne(ie.start,A.width,4),Be=ne(U.start,A.width,4);ie.start<=xe+1&&Se===Be&&ne(ie.start+ie.count-1,A.width,4)===Se?U.count=Math.max(U.count,ie.start+ie.count-U.start):(++Ie,Ee[Ie]=ie)}Ee.length=Ie+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Je=0,U=Ee.length;Je<U;Je++){let ie=Ee[Je],xe=Math.floor(ie.start/4),Se=Math.ceil(ie.count/4),Be=xe%A.width,Ve=Math.floor(xe/A.width),ot=Se,D=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Be,Ve,ot,D,q,ve,A.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function j(R,A,q){let ve=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ve=i.TEXTURE_3D);let he=$e(R,A),Ee=A.source;t.bindTexture(ve,R.__webglTexture,i.TEXTURE0+q);let Ie=n.get(Ee);if(Ee.version!==Ie.__version||he===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let D=Ft.getPrimaries(Ft.workingColorSpace),ge=A.colorSpace===fs?null:Ft.getPrimaries(A.colorSpace),se=A.colorSpace===fs||D===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=v(A.image,!1,s.maxTextureSize);oe=ke(A,oe);let Pe=r.convert(A.format,A.colorSpace),Je=r.convert(A.type),U=S(A.internalFormat,Pe,Je,A.normalized,A.colorSpace,A.isVideoTexture);Ke(ve,A);let ie,xe=A.mipmaps,Se=A.isVideoTexture!==!0,Be=Ie.__version===void 0||he===!0,Ve=Ee.dataReady,ot=w(A,oe);if(A.isDepthTexture)U=g(A.format===Zi,A.type),Be&&(Se?t.texStorage2D(i.TEXTURE_2D,1,U,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,U,oe.width,oe.height,0,Pe,Je,null));else if(A.isDataTexture)if(xe.length>0){Se&&Be&&t.texStorage2D(i.TEXTURE_2D,ot,U,xe[0].width,xe[0].height);for(let D=0,ge=xe.length;D<ge;D++)ie=xe[D],Se?Ve&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,ie.width,ie.height,Pe,Je,ie.data):t.texImage2D(i.TEXTURE_2D,D,U,ie.width,ie.height,0,Pe,Je,ie.data);A.generateMipmaps=!1}else Se?(Be&&t.texStorage2D(i.TEXTURE_2D,ot,U,oe.width,oe.height),Ve&&_e(A,oe,Pe,Je)):t.texImage2D(i.TEXTURE_2D,0,U,oe.width,oe.height,0,Pe,Je,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Se&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,U,xe[0].width,xe[0].height,oe.depth);for(let D=0,ge=xe.length;D<ge;D++)if(ie=xe[D],A.format!==di)if(Pe!==null)if(Se){if(Ve)if(A.layerUpdates.size>0){let se=iu(ie.width,ie.height,A.format,A.type);for(let te of A.layerUpdates){let pe=ie.data.subarray(te*se/ie.data.BYTES_PER_ELEMENT,(te+1)*se/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,te,ie.width,ie.height,1,Pe,pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,ie.width,ie.height,oe.depth,Pe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,D,U,ie.width,ie.height,oe.depth,0,ie.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,ie.width,ie.height,oe.depth,Pe,Je,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,D,U,ie.width,ie.height,oe.depth,0,Pe,Je,ie.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Se&&Be&&t.texStorage2D(i.TEXTURE_2D,ot,U,xe[0].width,xe[0].height);for(let D=0,ge=xe.length;D<ge;D++)ie=xe[D],A.format!==di?Pe!==null?Se?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,D,0,0,ie.width,ie.height,Pe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,D,U,ie.width,ie.height,0,ie.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ve&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,ie.width,ie.height,Pe,Je,ie.data):t.texImage2D(i.TEXTURE_2D,D,U,ie.width,ie.height,0,Pe,Je,ie.data)}else if(A.isDataArrayTexture)if(Se){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,U,oe.width,oe.height,oe.depth),Ve)if(A.layerUpdates.size>0){let D=iu(oe.width,oe.height,A.format,A.type);for(let ge of A.layerUpdates){let se=oe.data.subarray(ge*D/oe.data.BYTES_PER_ELEMENT,(ge+1)*D/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,oe.width,oe.height,1,Pe,Je,se)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Pe,Je,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,oe.width,oe.height,oe.depth,0,Pe,Je,oe.data);else if(A.isData3DTexture)Se?(Be&&t.texStorage3D(i.TEXTURE_3D,ot,U,oe.width,oe.height,oe.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Pe,Je,oe.data)):t.texImage3D(i.TEXTURE_3D,0,U,oe.width,oe.height,oe.depth,0,Pe,Je,oe.data);else if(A.isFramebufferTexture){if(Be)if(Se)t.texStorage2D(i.TEXTURE_2D,ot,U,oe.width,oe.height);else{let D=oe.width,ge=oe.height;for(let se=0;se<ot;se++)t.texImage2D(i.TEXTURE_2D,se,U,D,ge,0,Pe,Je,null),D>>=1,ge>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let D=i.canvas;if(D.getAttribute("content")!=="drawable"&&D.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==D){D.appendChild(oe),u.add(A),D.onpaint=pe=>{let be=pe.changedElements;for(let bt of u)be.includes(bt.image)&&(bt.needsUpdate=!0)},D.requestPaint();return}let ge;try{ge=D.getElementImageDefaultSize(oe)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;D.requestPaint();return}let se=Math.ceil(ge.width),te=Math.ceil(ge.height);if(se===0||te===0)return;(Be||R.__width!==se||R.__height!==te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,se,te,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=se,R.__height=te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:se,height:te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Se&&Be){let D=at(xe[0]);t.texStorage2D(i.TEXTURE_2D,ot,U,D.width,D.height)}for(let D=0,ge=xe.length;D<ge;D++)ie=xe[D],Se?Ve&&t.texSubImage2D(i.TEXTURE_2D,D,0,0,Pe,Je,ie):t.texImage2D(i.TEXTURE_2D,D,U,Pe,Je,ie);A.generateMipmaps=!1}else if(Se){if(Be){let D=at(oe);t.texStorage2D(i.TEXTURE_2D,ot,U,D.width,D.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,Je,oe)}else t.texImage2D(i.TEXTURE_2D,0,U,Pe,Je,oe);y(A)&&A.mipmapsAutoUpdate===!0&&_(ve),Ie.__version=Ee.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function me(R,A,q){if(A.image.length!==6)return;let ve=$e(R,A),he=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let Ee=n.get(he);if(he.version!==Ee.__version||ve===!0){t.activeTexture(i.TEXTURE0+q);let Ie=Ft.getPrimaries(Ft.workingColorSpace),ae=A.colorSpace===fs?null:Ft.getPrimaries(A.colorSpace),oe=A.colorSpace===fs||Ie===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Pe=A.isCompressedTexture||A.image[0].isCompressedTexture,Je=A.image[0]&&A.image[0].isDataTexture,U=[];for(let te=0;te<6;te++)!Pe&&!Je?U[te]=v(A.image[te],!0,s.maxCubemapSize):U[te]=Je?A.image[te].image:A.image[te],U[te]=ke(A,U[te]);let ie=U[0],xe=r.convert(A.format,A.colorSpace),Se=r.convert(A.type),Be=S(A.internalFormat,xe,Se,A.normalized,A.colorSpace),Ve=A.isVideoTexture!==!0,ot=Ee.__version===void 0||ve===!0,D=he.dataReady,ge=w(A,ie);Ke(i.TEXTURE_CUBE_MAP,A);let se;if(A.isDepthTexture){if(Be=g(A.format===Zi,A.type),ot)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,ie.width,ie.height);else for(let te=0;te<6;te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Be,ie.width,ie.height,0,xe,Se,null)}else if(Pe){Ve&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Be,ie.width,ie.height);for(let te=0;te<6;te++){se=U[te].mipmaps;for(let pe=0;pe<se.length;pe++){let be=se[pe];A.format!==di?xe!==null?Ve?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,0,0,be.width,be.height,xe,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,Be,be.width,be.height,0,be.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,0,0,be.width,be.height,xe,Se,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,Be,be.width,be.height,0,xe,Se,be.data)}}}else{if(se=A.mipmaps,Ve&&ot){se.length>0&&ge++;let te=at(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Be,te.width,te.height)}for(let te=0;te<6;te++)if(Je){Ve?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,U[te].width,U[te].height,xe,Se,U[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Be,U[te].width,U[te].height,0,xe,Se,U[te].data);for(let pe=0;pe<se.length;pe++){let bt=se[pe].image[te].image;Ve?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,0,0,bt.width,bt.height,xe,Se,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,Be,bt.width,bt.height,0,xe,Se,bt.data)}}else{Ve?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,xe,Se,U[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Be,xe,Se,U[te]);for(let pe=0;pe<se.length;pe++){let be=se[pe];Ve?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,0,0,xe,Se,be.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,Be,xe,Se,be.image[te])}}}y(A)&&A.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ee.__version=he.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Me(R,A,q,ve,he,Ee){let Ie=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),oe=S(q.internalFormat,Ie,ae,q.normalized,q.colorSpace),Pe=n.get(A),Je=n.get(q);if(Je.__renderTarget=A,!Pe.__hasExternalTextures){let U=Math.max(1,A.width>>Ee),ie=Math.max(1,A.height>>Ee);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Ee,oe,U,ie,A.depth,0,Ie,ae,null):t.texImage2D(he,Ee,oe,U,ie,0,Ie,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Te(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,he,Je.__webglTexture,0,Rt(A)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,he,Je.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(R,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer){let ve=A.depthTexture,he=ve&&ve.isDepthTexture?ve.type:null,Ee=g(A.stencilBuffer,he),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),Ee,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),Ee,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,R)}else{let ve=A.textures;for(let he=0;he<ve.length;he++){let Ee=ve[he],Ie=r.convert(Ee.format,Ee.colorSpace),ae=r.convert(Ee.type),oe=S(Ee.internalFormat,Ie,ae,Ee.normalized,Ee.colorSpace);Te(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),oe,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(R,A,q){let ve=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(A.depthTexture);he.__renderTarget=A;let Ee=ve?A.depthTexture.image[0]:A.depthTexture.image;(!he.__webglTexture||Ee.width!==A.width||Ee.height!==A.height)&&(Ee.width=A.width,Ee.height=A.height,A.depthTexture.needsUpdate=!0),ve?ce(A.depthTexture,0):Ne(A.depthTexture,0);let Ie=he.__webglTexture,ae=Rt(A),oe=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Pe=A.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ki)Te(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,oe,Ie,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,oe,Ie,0);else if(A.depthTexture.format===Zi)Te(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,oe,Ie,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,oe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(R){let A=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let ve=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ve){let he=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ve.removeEventListener("dispose",he)};ve.addEventListener("dispose",he),A.__depthDisposeCallback=he}A.__boundDepthTexture=ve}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let ve=0;ve<6;ve++)Oe(A.__webglFramebuffer[ve],R,ve);else R.texture.mipmaps.length>0?Oe(A.__webglFramebuffer[0],R,0):Oe(A.__webglFramebuffer,R,0);else if(q){A.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ve]),A.__webglDepthbuffer[ve]===void 0)A.__webglDepthbuffer[ve]=i.createRenderbuffer(),je(A.__webglDepthbuffer[ve],R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=A.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ee)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),je(A.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(R,A,q){let ve=n.get(R);A!==void 0&&Me(ve.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&st(R)}function ht(R){let A=R.texture,q=n.get(R),ve=n.get(A);R.addEventListener("dispose",H),L(R);let he=R.textures,Ee=R.isWebGLCubeRenderTarget===!0,Ie=he.length>1;if(Ie||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=A.version,a.memory.textures++),Ee){q.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0){q.__webglFramebuffer[ae]=[];for(let oe=0;oe<A.mipmaps.length;oe++)q.__webglFramebuffer[ae][oe]=i.createFramebuffer()}else q.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)q.__webglFramebuffer[ae]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ae=0,oe=he.length;ae<oe;ae++){let Pe=n.get(he[ae]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Te(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ae=0;ae<he.length;ae++){let oe=he[ae];q.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ae]);let Pe=r.convert(oe.format,oe.colorSpace),Je=r.convert(oe.type),U=S(oe.internalFormat,Pe,Je,oe.normalized,oe.colorSpace,R.isXRRenderTarget===!0),ie=Rt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,q.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),je(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Me(q.__webglFramebuffer[ae][oe],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else Me(q.__webglFramebuffer[ae],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);y(A)?_(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ae=0,oe=he.length;ae<oe;ae++){let Pe=he[ae],Je=n.get(Pe),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Je.__webglTexture),Ke(U,Pe),Me(q.__webglFramebuffer,R,Pe,i.COLOR_ATTACHMENT0+ae,U,0),y(Pe)&&_(U)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ae=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ve.__webglTexture),Ke(ae,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Me(q.__webglFramebuffer[oe],R,A,i.COLOR_ATTACHMENT0,ae,oe);else Me(q.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,ae,0);y(A)?_(ae):A.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&st(R)}function B(R){let A=R.textures;for(let q=0,ve=A.length;q<ve;q++){let he=A[q];if(y(he)&&he.mipmapsAutoUpdate===!0){let Ee=E(R),Ie=n.get(he).__webglTexture;t.bindTexture(Ee,Ie),_(Ee),t.unbindTexture()}}}let Ht=[];function gt(R){if(R.samples>0){if(Te(R)===!1){let A=R.textures,q=R.width,ve=R.height,he=i.COLOR_BUFFER_BIT,Ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(R),ae=A.length>1;if(ae)for(let Pe=0;Pe<A.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Pe=0;Pe<A.length;Pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);let Je=n.get(A[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,q,ve,0,0,q,ve,he,i.NEAREST),c===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+Pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ht.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Pe=0;Pe<A.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);let Je=n.get(A[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let A=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Rt(R){return Math.min(s.maxSamples,R.samples)}function Te(R){let A=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Yt(R){let A=a.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function ke(R,A){let q=R.colorSpace,ve=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==va&&q!==fs&&(Ft.getTransfer(q)===Zt?(ve!==di||he!==ei)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",q)),A}function at(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(o.width=R.naturalWidth||R.width,o.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(o.width=R.displayWidth,o.height=R.displayHeight):(o.width=R.width,o.height=R.height),o}this.allocateTextureUnit=ct,this.resetTextureUnits=fe,this.getTextureUnits=we,this.setTextureUnits=We,this.setTexture2D=Ne,this.setTexture2DArray=Ae,this.setTexture3D=Ze,this.setTextureCube=ce,this.rebindTextures=it,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Te,this.dispose=X}function Dv(i,e){function t(n,s=fs){let r,a=Ft.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===di)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===Qa||n===ja||n===eo||n===to)if(a===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Jl||n===Kl||n===Ql||n===jl||n===no||n===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Jl)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===vc||n===io||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,f=null,p=null,m=null,b=typeof XRWebGLBinding<"u",x=new fu,d={},v=t.getContextAttributes(),y=null,_=null,E=[],S=[],g=new De,w=null,L=null,C=new Nn;C.viewport=new Wt;let O=new Nn;O.viewport=new Wt;let H=[C,O],z=new Nl,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ne=E[re];return Ne===void 0&&(Ne=new Or,E[re]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(re){let Ne=E[re];return Ne===void 0&&(Ne=new Or,E[re]=Ne),Ne.getGripSpace()},this.getHand=function(re){let Ne=E[re];return Ne===void 0&&(Ne=new Or,E[re]=Ne),Ne.getHandSpace()};function Q(re){let Ne=S.indexOf(re.inputSource);if(Ne===-1)return;let Ae=E[Ne];Ae!==void 0&&(Ae.update(re.inputSource,re.frame,o||a),Ae.dispatchEvent({type:re.type,data:re.inputSource}))}function Y(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ue);for(let re=0;re<E.length;re++){let Ne=S[re];Ne!==null&&(S[re]=null,E[re].disconnect(Ne))}G=null,X=null,x.reset();for(let re in d)delete d[re];if(e.setRenderTarget(y),p=null,f=null,u=null,s=null,_=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),L!==null){let re=L.camera;re.fov=L.fov,re.zoom=L.zoom,re.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){l=re,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(re){o=re},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ue),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ze=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?Zi:ki,Ze=v.stencil?sr:hi);let Le={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Un(f.textureWidth,f.textureHeight,{format:di,type:ei,depthTexture:new Ei(f.textureWidth,f.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Un(p.framebufferWidth,p.framebufferHeight,{format:di,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ue(re){for(let Ne=0;Ne<re.removed.length;Ne++){let Ae=re.removed[Ne],Ze=S.indexOf(Ae);Ze>=0&&(S[Ze]=null,E[Ze].disconnect(Ae))}for(let Ne=0;Ne<re.added.length;Ne++){let Ae=re.added[Ne],Ze=S.indexOf(Ae);if(Ze===-1){for(let Le=0;Le<E.length;Le++)if(Le>=S.length){S.push(Ae),Ze=Le;break}else if(S[Le]===null){S[Le]=Ae,Ze=Le;break}if(Ze===-1)break}let ce=E[Ze];ce&&ce.connect(Ae)}}function ee(re,Ne){Ne===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ne.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ne=re.near,Ae=re.far;x.texture!==null&&(x.depthNear>0&&(Ne=x.depthNear),x.depthFar>0&&(Ae=x.depthFar)),z.near=O.near=C.near=Ne,z.far=O.far=C.far=Ae,(G!==z.near||X!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,X=z.far),z.layers.mask=re.layers.mask|6,C.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let Ze=re.parent,ce=z.cameras;ee(z,Ze);for(let Le=0;Le<ce.length;Le++)ee(ce[Le],Ze);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&re.isPerspectiveCamera&&(L={camera:re,fov:re.fov,zoom:re.zoom}),fe(re,z,Ze)};function fe(re,Ne,Ae){Ae===null?re.matrix.copy(Ne.matrixWorld):(re.matrix.copy(Ae.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ne.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ne.projectionMatrix),re.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=cl*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(re){c=re,f!==null&&(f.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(re){return d[re]};let we=null;function We(re,Ne){if(h=Ne.getViewerPose(o||a),m=Ne,h!==null){let Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ze=!1;Ae.length!==z.cameras.length&&(z.cameras.length=0,Ze=!0);for(let Fe=0;Fe<Ae.length;Fe++){let Ke=Ae[Fe],$e=null;if(p!==null)$e=p.getViewport(Ke);else{let _e=u.getViewSubImage(f,Ke);$e=_e.viewport,Fe===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let ne=H[Fe];ne===void 0&&(ne=new Nn,ne.layers.enable(Fe),ne.viewport=new Wt,H[Fe]=ne),ne.matrix.fromArray(Ke.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ke.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set($e.x,$e.y,$e.width,$e.height),Fe===0&&(z.matrix.copy(ne.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ze===!0&&z.cameras.push(ne)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let Fe=u.getDepthInformation(Ae[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(Fe,s.renderState)}if(ce&&ce.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let Fe=0;Fe<Ae.length;Fe++){let Ke=Ae[Fe].camera;if(Ke){let $e=d[Ke];$e||($e=new Ea,d[Ke]=$e);let ne=u.getCameraImage(Ke);$e.sourceTexture=ne}}}}for(let Ae=0;Ae<E.length;Ae++){let Ze=S[Ae],ce=E[Ae];Ze!==null&&ce!==void 0&&ce.update(Ze,Ne,o||a)}we&&we(re,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),m=null}let ct=new Lf;ct.setAnimationLoop(We),this.setAnimationLoop=function(re){we=re},this.dispose=function(){}}},Fv=new vt,Vf=new St;Vf.set(-1,0,0,0,1,0,0,0,1);function Ov(i,e){function t(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,eu(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,v,y,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(x,d):d.isMeshLambertMaterial?(r(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(x,d),u(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(x,d),f(x,d),d.isMeshPhysicalMaterial&&p(x,d,_)):d.isMeshMatcapMaterial?(r(x,d),m(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),b(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&l(x,d)):d.isPointsMaterial?c(x,d,v,y):d.isSpriteMaterial?o(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,t(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===In&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,t(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===In&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,t(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,t(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let v=e.get(d),y=v.envMap,_=v.envMapRotation;y&&(x.envMap.value=y,x.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Vf),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform))}function l(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,v,y){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*v,x.scale.value=y*.5,d.map&&(x.map.value=d.map,t(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,t(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,t(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function u(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function f(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function p(x,d,v){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===In&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,d){d.matcap&&(x.matcap.value=d.matcap)}function b(x,d){let v=e.get(d).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bv(i,e,t,n){let s={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function l(v,y){let _=s[v.id];_===void 0&&(m(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",x));let E=y.program;n.updateUBOMapping(v,E);let S=e.render.frame;r[v.id]!==S&&(o(v),r[v.id]=S)}function c(v){let y=i.createBuffer(),_=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function o(v){let y=s[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,g=_.length;S<g;S++){let w=_[S];if(Array.isArray(w))for(let L=0,C=w.length;L<C;L++)h(w[L],S,L,E);else h(w,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,E){if(f(v,y,_,E)===!0){let S=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let L=0;L<g.length;L++){let C=g[L],O=b(C,!0);u(C,v.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function f(v,y,_,E){let S=v.value,g=y+"_"+_;if(Array.isArray(S)){E[g]===void 0&&(E[g]=[]);let w=E[g],L=!1;for(let C=0;C<S.length;C++)p(S[C],w,C)===!0&&(L=!0);return L}return p(S,E,g)}function p(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let E=y[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let y=v.uniforms,_=0,E=16;for(let g=0,w=y.length;g<w;g++){let L=Array.isArray(y[g])?y[g]:[y[g]];for(let C=0,O=L.length;C<O;C++){let H=L[C],z=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(y[g])||Array.isArray(H.value),X=_;for(let Y=0,ue=z.length;Y<ue;Y++){let ee=z[Y],fe=b(ee,G),we=_%E,We=we%fe.boundary,ct=we+We;_+=We,ct!==0&&E-ct<fe.storage&&(_+=E-ct),Y===0&&(X=_),_+=fe.storage}let Q=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Q((_-X)/Float32Array.BYTES_PER_ELEMENT),H.__offset=X}}let S=_%E;return S>0&&(_+=E-S),v.__size=_,v.__cache={},this}function b(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(v){let y=v.target;y.removeEventListener("dispose",x),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:d}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function kv(){return Ji===null&&(Ji=new hs(zv,16,16,Ls,ui),Ji.name="DFG_LUT",Ji.minFilter=En,Ji.magFilter=En,Ji.wrapS=Bi,Ji.wrapT=Bi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Tc=class{constructor(e={}){let{canvas:t=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ei}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let b=p,x=new Set([Wl,Hl,Vl]),d=new Set([ei,hi,Zr,sr,zl,kl]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,g=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,H=null,z=null,G=null,X=null;this._outputColorSpace=Tn;let Q=0,Y=0,ue=null,ee=-1,fe=null,we=new Wt,We=new Wt,ct=null,re=new mt(0),Ne=0,Ae=t.width,Ze=t.height,ce=1,Le=null,Ue=null,Fe=new Wt(0,0,Ae,Ze),Ke=new Wt(0,0,Ae,Ze),$e=!1,ne=new Wi,_e=new fl,j=!1,me=!1,Me=new vt,je=new F,Oe=new Wt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ht(){return ue===null?ce:1}let B=n;function Ht(T,k){return t.getContext(T,k)}let gt,Rt,Te,Yt,ke,at,R,A,q,ve,he,Ee,Ie,ae,oe,Pe,Je,U,ie,xe,Se,Be,Ve;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",te,!1),B===null){let k="webgl2";if(B=Ht(k,T),B===null)throw Ht(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(T){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",te,!1),ut("WebGLRenderer: "+T.message),T}function ot(){gt=new Kx(B),gt.init(),Se=new Dv(B,gt),Rt=new kx(B,gt,e,Se),Te=new Pv(B,gt),Rt.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),z=B.createFramebuffer(),G=B.createFramebuffer(),X=B.createFramebuffer(),Yt=new e_(B),ke=new xv,at=new Lv(B,gt,Te,ke,Rt,Se,Yt),R=new Jx(C),A=new jm(B),Be=new Bx(B,A),q=new Qx(B,A,Yt,Be),ve=new n_(B,q,A,Be,Yt),U=new t_(B,Rt,at),oe=new Gx(ke),he=new gv(C,R,gt,Rt,Be,oe),Ee=new Ov(C,ke),Ie=new vv,ae=new Av(gt),Je=new Ox(C,R,Te,ve,m,c),Pe=new Iv(C,ve,Rt),Ve=new Bv(B,Yt,Rt,Te),ie=new zx(B,gt,Yt),xe=new jx(B,gt,Yt),Yt.programs=he.programs,C.capabilities=Rt,C.extensions=gt,C.properties=ke,C.renderLists=Ie,C.shadowMap=Pe,C.state=Te,C.info=Yt}b!==ei&&(L=new s_(b,t.width,t.height,l,s,r));let D=new pu(C,B);this.xr=D,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T===void 0||T===ce||(ce=T,this.setSize(Ae,Ze,!1))},this.getSize=function(T){return T.set(Ae,Ze)},this.setSize=function(T,k,K=!0){if(D.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=T,Ze=k,t.width=Math.floor(T*ce),t.height=Math.floor(k*ce),K===!0&&(t.style.width=T+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Ae*ce,Ze*ce).floor()},this.setDrawingBufferSize=function(T,k,K){Ae=T,Ze=k,ce=K,t.width=Math.floor(T*K),t.height=Math.floor(k*K),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(b===ei){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(we)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,k,K,Z){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,k,K,Z),Te.viewport(we.copy(Fe).multiplyScalar(ht()).round())},this.getScissor=function(T){return T.copy(Ke)},this.setScissor=function(T,k,K,Z){T.isVector4?Ke.set(T.x,T.y,T.z,T.w):Ke.set(T,k,K,Z),Te.scissor(We.copy(Ke).multiplyScalar(ht()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){Te.setScissorTest($e=T)},this.setOpaqueSort=function(T){Le=T},this.setTransparentSort=function(T){Ue=T},this.getClearColor=function(T){return T.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,K=!0){let Z=0;if(T){let J=!1;if(ue!==null){let ze=ue.texture.format;J=x.has(ze)}if(J){let ze=ue.texture.type,Qe=d.has(ze),Ge=Je.getClearColor(),qe=Je.getClearAlpha(),rt=Ge.r,ft=Ge.g,Et=Ge.b;Qe?(v[0]=rt,v[1]=ft,v[2]=Et,v[3]=qe,B.clearBufferuiv(B.COLOR,0,v)):(y[0]=rt,y[1]=ft,y[2]=Et,y[3]=qe,B.clearBufferiv(B.COLOR,0,y))}else Z|=B.COLOR_BUFFER_BIT}k&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",te,!1),L!==null&&L.dispose(),Je.dispose(),Ie.dispose(),ae.dispose(),at.dispose(),ke.dispose(),R.dispose(),ve.dispose(),q.dispose(),Be.dispose(),Ve.dispose(),he.dispose(),D.dispose(),D.removeEventListener("sessionstart",wt),D.removeEventListener("sessionend",cn),hn.stop()};function ge(T){T.preventDefault(),Kh("WebGLRenderer: Context Lost."),O=!0}function se(){Kh("WebGLRenderer: Context Restored."),O=!1;let T=Yt.autoReset,k=Pe.enabled,K=Pe.autoUpdate,Z=Pe.needsUpdate,J=Pe.type;ot(),Yt.autoReset=T,Pe.enabled=k,Pe.autoUpdate=K,Pe.needsUpdate=Z,Pe.type=J}function te(T){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){let k=T.target;k.removeEventListener("dispose",pe),be(k)}function be(T){bt(T),ke.remove(T)}function bt(T){let k=ke.get(T).programs;k!==void 0&&(k.forEach(function(K){he.releaseProgram(K)}),(T.isShaderMaterial||T.isNodeMaterial)&&he.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,K,Z,J,ze){k===null&&(k=st);let Qe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ge=Li(T,k,K,Z,J);Te.setMaterial(Z,Qe);let qe=K.index,rt=1;if(Z.wireframe===!0){if(qe=q.getWireframeAttribute(K),qe===void 0)return;rt=2}let ft=K.drawRange,Et=K.attributes.position,tt=ft.start*rt,Ct=(ft.start+ft.count)*rt;ze!==null&&(tt=Math.max(tt,ze.start*rt),Ct=Math.min(Ct,(ze.start+ze.count)*rt)),qe!==null?(tt=Math.max(tt,0),Ct=Math.min(Ct,qe.count)):Et!=null&&(tt=Math.max(tt,0),Ct=Math.min(Ct,Et.count));let jt=Ct-tt;if(jt<0||jt===1/0)return;Be.setup(J,Z,Ge,K,qe);let Kt,Jt=ie;if(qe!==null&&(Kt=A.get(qe),Jt=xe,Jt.setIndex(Kt)),J.isMesh)Z.wireframe===!0?(Te.setLineWidth(Z.wireframeLinewidth*ht()),Jt.setMode(B.LINES)):Jt.setMode(B.TRIANGLES);else if(J.isLine){let gn=Z.linewidth;gn===void 0&&(gn=1),Te.setLineWidth(gn*ht()),J.isLineSegments?Jt.setMode(B.LINES):J.isLineLoop?Jt.setMode(B.LINE_LOOP):Jt.setMode(B.LINE_STRIP)}else J.isPoints?Jt.setMode(B.POINTS):J.isSprite&&Jt.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let gn=J._multiDrawStarts,et=J._multiDrawCounts,fn=J._multiDrawCount,kt=qe?A.get(qe).bytesPerElement:1,Di=ke.get(Z).currentProgram.getUniforms();for(let un=0;un<fn;un++)Di.setValue(B,"_gl_DrawID",un),Jt.render(gn[un]/kt,et[un])}else if(J.isInstancedMesh)Jt.renderInstances(tt,jt,J.count);else if(K.isInstancedBufferGeometry){let gn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,et=Math.min(K.instanceCount,gn);Jt.renderInstances(tt,jt,et)}else Jt.render(tt,jt)};function dt(T,k,K,Z){H!==null&&T.isNodeMaterial&&H.setObject(Z,T),j===!0&&oe.setState(T,K,!1),T.transparent===!0&&T.side===bn&&T.forceSinglePass===!1?(T.side=In,T.needsUpdate=!0,Hn(T,k,Z),T.side=Is,T.needsUpdate=!0,Hn(T,k,Z),T.side=bn):Hn(T,k,Z)}this.compile=function(T,k,K=null){K===null&&(K=T),H!==null&&H.renderStart(T,k,K),S=ae.get(K),S.init(k),w.push(S),K.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),T!==K&&T.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),me=this.localClippingEnabled,j=oe.init(this.clippingPlanes,me),j===!0&&oe.setGlobalState(this.clippingPlanes,k),H!==null&&Pe.render(S.state.shadowsArray,K,k);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ze=J.material;if(ze)if(Array.isArray(ze))for(let Qe=0;Qe<ze.length;Qe++){let Ge=ze[Qe];dt(Ge,K,k,J),Z.add(Ge)}else dt(ze,K,k,J),Z.add(ze)}),S=w.pop(),H!==null&&H.renderEnd(),Z},this.compileAsync=function(T,k,K=null){let Z=this.compile(T,k,K);return new Promise(J=>{function ze(){if(Z.forEach(function(Qe){let qe=ke.get(Qe).currentProgram;(qe===void 0||qe.isReady())&&Z.delete(Qe)}),Z.size===0){J(T);return}setTimeout(ze,10)}gt.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let xt=null;function Gt(T){xt&&xt(T)}function wt(){hn.stop()}function cn(){hn.start()}let hn=new Lf;hn.setAnimationLoop(Gt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(T){xt=T,D.setAnimationLoop(T),T===null?hn.stop():hn.start()},D.addEventListener("sessionstart",wt),D.addEventListener("sessionend",cn),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(T,k);let K=D.enabled===!0&&D.isPresenting===!0,Z=L!==null&&(ue===null||K)&&L.begin(C,ue);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),D.enabled===!0&&D.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(D.cameraAutoUpdate===!0&&D.updateCamera(k),k=D.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,k,ue),S=ae.get(T,w.length),S.init(k),S.state.textureUnits=at.getTextureUnits(),w.push(S),Me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?_e.setFromArrayCamera(k):ne.setFromProjectionMatrix(Me,vi,k.reversedDepth),me=this.localClippingEnabled,j=oe.init(this.clippingPlanes,me),E=Ie.get(T,g.length),E.init(),g.push(E),this.info.render.frame++,D.enabled===!0&&D.isPresenting===!0){let Qe=C.xr.getDepthSensingMesh();Qe!==null&&Gn(Qe,k,-1/0,C.sortObjects)}Gn(T,k,0,C.sortObjects),E.finish(),H!==null&&H.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(Le,Ue),it=D.enabled===!1||D.isPresenting===!1||D.hasDepthSensing()===!1,it&&Je.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),j===!0&&oe.beginShadows();let J=S.state.shadowsArray;if(Pe.render(J,T,k),j===!0&&oe.endShadows(),(Z&&L.hasRenderPass())===!1){let Qe=E.opaque,Ge=E.transmissive;if(S.setupLights(),k.isArrayCamera){let qe=k.cameras;if(Ge.length>0)for(let rt=0,ft=qe.length;rt<ft;rt++){let Et=qe[rt];Mi(Qe,Ge,T,Et)}it&&Je.render(T);for(let rt=0,ft=qe.length;rt<ft;rt++){let Et=qe[rt];Ii(E,T,Et,Et.viewport)}}else Ge.length>0&&Mi(Qe,Ge,T,k),it&&Je.render(T),Ii(E,T,k)}ue!==null&&Y===0&&(at.updateMultisampleRenderTarget(ue),at.updateRenderTargetMipmap(ue)),Z&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,k),Be.resetDefaultState(),ee=-1,fe=null,w.pop(),w.length>0?(S=w[w.length-1],at.setTextureUnits(S.state.textureUnits),j===!0&&oe.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,H!==null&&H.renderEnd()};function Gn(T,k,K,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Qe=k.isArrayCamera?_e:ne;if(!T.frustumCulled||T.intersectsFrustum(Qe)){Z&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let Ge=ve.update(T),qe=T.material;qe.visible&&E.push(T,Ge,qe,K,Oe.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Qe=k.isArrayCamera?_e:ne;if(!T.frustumCulled||T.intersectsFrustum(Qe)){let Ge=ve.update(T),qe=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Oe.copy(Ge.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(qe)){let rt=Ge.groups;for(let ft=0,Et=rt.length;ft<Et;ft++){let tt=rt[ft],Ct=qe[tt.materialIndex];Ct&&Ct.visible&&E.push(T,Ge,Ct,K,Oe.z,tt,k)}}else qe.visible&&E.push(T,Ge,qe,K,Oe.z,null,k)}}}let ze=T.children;for(let Qe=0,Ge=ze.length;Qe<Ge;Qe++)Gn(ze[Qe],k,K,Z)}function Ii(T,k,K,Z){let{opaque:J,transmissive:ze,transparent:Qe}=T;S.setupLightsView(K),j===!0&&oe.setGlobalState(C.clippingPlanes,K),Z&&Te.viewport(we.copy(Z)),J.length>0&&Vn(J,k,K),ze.length>0&&Vn(ze,k,K),Qe.length>0&&Vn(Qe,k,K),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Mi(T,k,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let tt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Un(1,1,{generateMipmaps:!0,type:tt?ui:ei,minFilter:Yi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let ze=S.state.transmissionRenderTarget[Z.id],Qe=Z.viewport||we;ze.setSize(Qe.z*C.transmissionResolutionScale,Qe.w*C.transmissionResolutionScale);let Ge=C.getRenderTarget(),qe=C.getActiveCubeFace(),rt=C.getActiveMipmapLevel();C.setRenderTarget(ze),C.getClearColor(re),Ne=C.getClearAlpha(),Ne<1&&C.setClearColor(16777215,.5),C.clear(),it&&Je.render(K);let ft=C.toneMapping;C.toneMapping=qi;let Et=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),j===!0&&oe.setGlobalState(C.clippingPlanes,Z),Vn(T,K,Z),at.updateMultisampleRenderTarget(ze),at.updateRenderTargetMipmap(ze),gt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ct=0,jt=k.length;Ct<jt;Ct++){let Kt=k[Ct],{object:Jt,geometry:gn,material:et,group:fn}=Kt;if(et.side===bn&&Jt.layers.test(Z.layers)){let kt=et.side;et.side=In,et.needsUpdate=!0,pi(Jt,K,Z,gn,et,fn),et.side=kt,et.needsUpdate=!0,tt=!0}}tt===!0&&(at.updateMultisampleRenderTarget(ze),at.updateRenderTargetMipmap(ze))}C.setRenderTarget(Ge,qe,rt),C.setClearColor(re,Ne),Et!==void 0&&(Z.viewport=Et),C.toneMapping=ft}function Vn(T,k,K){let Z=k.isScene===!0?k.overrideMaterial:null;for(let J=0,ze=T.length;J<ze;J++){let Qe=T[J],{object:Ge,geometry:qe,group:rt}=Qe,ft=Qe.material;ft.allowOverride===!0&&Z!==null&&(ft=Z),Ge.layers.test(K.layers)&&pi(Ge,k,K,qe,ft,rt)}}function pi(T,k,K,Z,J,ze){H!==null&&J.isNodeMaterial&&H.setObject(T,J),T.onBeforeRender(C,k,K,Z,J,ze),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(C,k,K,Z,T,ze),J.transparent===!0&&J.side===bn&&J.forceSinglePass===!1?(J.side=In,J.needsUpdate=!0,C.renderBufferDirect(K,k,Z,J,T,ze),J.side=Is,J.needsUpdate=!0,C.renderBufferDirect(K,k,Z,J,T,ze),J.side=bn):C.renderBufferDirect(K,k,Z,J,T,ze),T.onAfterRender(C,k,K,Z,J,ze)}function Pi(T){let k=0;for(let K of T)K.texture!==null&&k++;return k}function Hn(T,k,K){k.isScene!==!0&&(k=st);let Z=ke.get(T),J=S.state.lights,ze=S.state.shadowsArray,Qe=J.state.version,Ge=he.getParameters(T,J.state,ze,k,K,S.state.lightProbeGridArray),qe=he.getProgramCacheKey(Ge),rt=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let ft=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=R.get(T.envMap||Z.environment,ft),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,rt===void 0&&(T.addEventListener("dispose",pe),rt=new Map,Z.programs=rt,Z.programVariants=new Map);let Et=rt.get(qe);if(Et!==void 0){if(Z.currentProgram===Et&&Z.lightsStateVersion===Qe)return yn(T,Ge),Et}else Ge.uniforms=he.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,K,Ge),T.onBeforeCompile(Ge,C),Et=he.acquireProgram(Ge,qe),rt.set(qe,Et),Z.uniforms=Ge.uniforms;let tt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(tt.clippingPlanes=oe.uniform),yn(T,Ge),Z.needsLights=Dc(T),Z.lightsStateVersion=Qe,Z.needsLights&&(tt.ambientLightColor.value=J.state.ambient,tt.sunLights.value=J.state.sun,tt.sunLightShadows.value=J.state.sunShadow,tt.directionalLights.value=J.state.directional,tt.directionalLightShadows.value=J.state.directionalShadow,tt.spotLights.value=J.state.spot,tt.spotLightShadows.value=J.state.spotShadow,tt.rectAreaLights.value=J.state.rectArea,tt.ltc_1.value=J.state.rectAreaLTC1,tt.ltc_2.value=J.state.rectAreaLTC2,tt.pointLights.value=J.state.point,tt.pointLightShadows.value=J.state.pointShadow,tt.hemisphereLights.value=J.state.hemi,tt.sunShadowMatrix.value=J.state.sunShadowMatrix,tt.sunShadowCascade.value=J.state.sunShadowCascade,tt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,tt.spotLightMatrix.value=J.state.spotLightMatrix,tt.spotLightMap.value=J.state.spotLightMap,tt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Pi(S.state.lightProbeGridArray),Z.currentProgram=Et,Z.uniformsList=null,Et}function wn(T,k,K,Z,J){let ze=ke.get(T),Qe=ze.currentProgram.id+","+Z+","+J,Ge=ze.programVariants.get(Qe);return Ge===void 0?(Ge=Hn(T,k,K),ze.programVariants.set(Qe,Ge)):(ze.currentProgram=Ge,ze.uniformsList=null,ze.outputColorSpace=Z,ze.toneMapping=J),Ge}function xo(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Jr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function yn(T,k){let K=ke.get(T);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Li(T,k,K,Z,J){k.isScene!==!0&&(k=st),at.resetTextureUnits();let ze=k.fog,Qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Ge=ue===null?C.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ft.workingColorSpace,qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,rt=R.get(Z.envMap||Qe,qe),ft=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Et=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),tt=!!K.morphAttributes.position,Ct=!!K.morphAttributes.normal,jt=!!K.morphAttributes.color,Kt=qi;Z.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Kt=C.toneMapping);let Jt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,gn=Jt!==void 0?Jt.length:0,et=ke.get(Z),fn=S.state.lights;if(j===!0&&(me===!0||T!==fe)){let Lt=T===fe&&Z.id===ee;oe.setState(Z,T,Lt)}let kt=!1,Di=!1;Z.version===et.__version?et.needsLights&&et.lightsStateVersion!==fn.state.version||J.isBatchedMesh&&et.batching===!1||!J.isBatchedMesh&&et.batching===!0||J.isBatchedMesh&&et.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&et.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&et.instancing===!1||!J.isInstancedMesh&&et.instancing===!0||J.isSkinnedMesh&&et.skinning===!1||!J.isSkinnedMesh&&et.skinning===!0||J.isInstancedMesh&&et.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&et.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&et.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&et.instancingMorph===!1&&J.morphTexture!==null||et.envMap!==rt||Z.fog===!0&&et.fog!==ze||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==oe.numPlanes||et.numIntersection!==oe.numIntersection)||et.vertexAlphas!==ft||et.vertexTangents!==Et||et.morphTargets!==tt||et.morphNormals!==Ct||et.morphColors!==jt||et.morphTargetsCount!==gn||et.numLightProbeGrids!==Pi(S.state.lightProbeGridArray)?kt=!0:(et.outputColorSpace!==Ge||et.toneMapping!==Kt)&&(Di=!0):(kt=!0,et.__version=Z.version);let un=et.currentProgram;(kt===!0||Di===!0)&&(un=Di===!0?wn(Z,k,J,Ge,Kt):Hn(Z,k,J),H&&Z.isNodeMaterial&&H.onUpdateProgram(Z,un,et));let Gs=!1,mi=!1,Si=!1,Nt=un.getUniforms(),rn=et.uniforms;if(Te.useProgram(un.program)&&(Gs=!0,mi=!0,Si=!0),Z.id!==ee&&(ee=Z.id,mi=!0),Gs||fe!==T){Te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Nt.setValue(B,"projectionMatrix",T.projectionMatrix),Nt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Qt=Nt.map.cameraPosition;Qt!==void 0&&Qt.setValue(B,je.setFromMatrixPosition(T.matrixWorld)),Rt.logarithmicDepthBuffer&&Nt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Nt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),fe!==T&&(fe=T,mi=!0,Si=!0)}if(et.needsLights&&(fn.state.sunShadowMap.length>0&&Nt.setValue(B,"sunShadowMap",fn.state.sunShadowMap,at),fn.state.directionalShadowMap.length>0&&Nt.setValue(B,"directionalShadowMap",fn.state.directionalShadowMap,at),fn.state.spotShadowMap.length>0&&Nt.setValue(B,"spotShadowMap",fn.state.spotShadowMap,at),fn.state.pointShadowMap.length>0&&Nt.setValue(B,"pointShadowMap",fn.state.pointShadowMap,at)),J.isSkinnedMesh){Nt.setOptional(B,J,"bindMatrix"),Nt.setOptional(B,J,"bindMatrixInverse");let Lt=J.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Nt.setValue(B,"boneTexture",Lt.boneTexture,at))}J.isBatchedMesh&&(Nt.setOptional(B,J,"batchingTexture"),Nt.setValue(B,"batchingTexture",J._matricesTexture,at),Nt.setOptional(B,J,"batchingIdTexture"),Nt.setValue(B,"batchingIdTexture",J._indirectTexture,at),Nt.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&Nt.setValue(B,"batchingColorTexture",J._colorsTexture,at));let an=K.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&U.update(J,K,un),(mi||et.receiveShadow!==J.receiveShadow)&&(et.receiveShadow=J.receiveShadow,Nt.setValue(B,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(rn.envMapIntensity.value=k.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=kv()),mi){if(Nt.setValue(B,"toneMappingExposure",C.toneMappingExposure),et.needsLights&&Lc(rn,Si),ze&&Z.fog===!0&&Ee.refreshFogUniforms(rn,ze),Ee.refreshMaterialUniforms(rn,Z,ce,Ze,S.state.transmissionRenderTarget[T.id]),et.needsLights&&et.numLightProbeGrids>0){let Lt=_,Qt=0;for(let Wn of S.state.lightProbeGridArray)Wn.texture!==null&&(Lt.textures[Qt]=Wn.texture,Lt.min[Qt]=Wn.boundingBox.min,Lt.max[Qt]=Wn.boundingBox.max,Lt.resolution[Qt]=Wn.resolution,Lt.intensity[Qt]=Wn.intensity,Qt++);for(let Wn in Lt)Lt[Wn].length=Qt;rn.probesSH.value=Lt.textures,rn.probesMin.value=Lt.min,rn.probesMax.value=Lt.max,rn.probesResolution.value=Lt.resolution,rn.probesIntensity.value=Lt.intensity}Jr.upload(B,xo(et),rn,at)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Jr.upload(B,xo(et),rn,at),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Nt.setValue(B,"center",J.center),Nt.setValue(B,"modelViewMatrix",J.modelViewMatrix),Nt.setValue(B,"normalMatrix",J.normalMatrix),Nt.setValue(B,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Lt=Z.uniformsGroups;for(let Qt=0,Wn=Lt.length;Qt<Wn;Qt++){let An=Lt[Qt];Ve.update(An,un),Ve.bind(An,un)}}return un}function Lc(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Dc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(T,k,K){let Z=ke.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ke.get(T.texture).__webglTexture=k,ke.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let K=ke.get(T);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,K=0){ue=T,Q=k,Y=K;let Z=null,J=!1,ze=!1;if(T){let Ge=ke.get(T);if(Ge.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(B.FRAMEBUFFER,Ge.__webglFramebuffer),we.copy(T.viewport),We.copy(T.scissor),ct=T.scissorTest,Te.viewport(we),Te.scissor(We),Te.setScissorTest(ct),ee=-1;return}else if(Ge.__webglFramebuffer===void 0)at.setupRenderTarget(T);else if(Ge.__hasExternalTextures)at.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ft=T.depthTexture;if(Ge.__boundDepthTexture!==ft){if(ft!==null&&ke.has(ft)&&(T.width!==ft.image.width||T.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(T)}}let qe=T.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ze=!0);let rt=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(rt[k])?Z=rt[k][K]:Z=rt[k],J=!0):T.samples>0&&at.useMultisampledRTT(T)===!1?Z=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(rt)?Z=rt[K]:Z=rt,we.copy(T.viewport),We.copy(T.scissor),ct=T.scissorTest}else we.copy(Fe).multiplyScalar(ce).round(),We.copy(Ke).multiplyScalar(ce).round(),ct=$e;if(K!==0&&(Z=z),Te.bindFramebuffer(B.FRAMEBUFFER,Z)&&Te.drawBuffers(T,Z),Te.viewport(we),Te.scissor(We),Te.setScissorTest(ct),J){let Ge=ke.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ge.__webglTexture,K)}else if(ze){let Ge=k;for(let qe=0;qe<T.textures.length;qe++){let rt=ke.get(T.textures[qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qe,rt.__webglTexture,K,Ge)}}else if(T!==null&&K!==0){let Ge=ke.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,K)}ee=-1};function ks(T){let k=ke.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Rt.textureFormatReadable(T.format),k.__typeReadable=Rt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,K,Z,J,ze,Qe,Ge=0){if(!(T&&T.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Qe!==void 0&&(qe=qe[Qe]),Array.isArray(qe)&&(qe=qe[0]),qe){let rt=Te.getBoundFramebuffer(B.READ_FRAMEBUFFER);Te.bindFramebuffer(B.READ_FRAMEBUFFER,qe);try{let ft=T.textures[Ge],Et=ft.format,tt=ft.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ge);let Ct=ks(ft);if(Ct.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&K>=0&&K<=T.height-J&&B.readPixels(k,K,Z,J,Se.convert(Et),Se.convert(tt),ze)}finally{Te.bindFramebuffer(B.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(T,k,K,Z,J,ze,Qe,Ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Qe!==void 0&&(qe=qe[Qe]),Array.isArray(qe)&&(qe=qe[0]),qe)if(k>=0&&k<=T.width-Z&&K>=0&&K<=T.height-J){let rt=Te.getBoundFramebuffer(B.READ_FRAMEBUFFER);Te.bindFramebuffer(B.READ_FRAMEBUFFER,qe);let ft=T.textures[Ge],Et=ft.format,tt=ft.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ge);let Ct=ks(ft);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.bufferData(B.PIXEL_PACK_BUFFER,ze.byteLength,B.STREAM_READ),B.readPixels(k,K,Z,J,Se.convert(Et),Se.convert(tt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(B.READ_FRAMEBUFFER,rt);let Kt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ef(B,Kt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ze),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(jt),B.deleteSync(Kt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,K=0){let Z=Math.pow(2,-K),J=Math.floor(T.image.width*Z),ze=Math.floor(T.image.height*Z),Qe=k!==null?k.x:0,Ge=k!==null?k.y:0;at.setTexture2D(T,0),Te.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Qe,Ge,J,ze),Te.unbindTexture()},this.copyTextureToTexture=function(T,k,K=null,Z=null,J=0,ze=0){let Qe,Ge,qe,rt,ft,Et,tt,Ct,jt,Kt=T.isCompressedTexture?T.mipmaps[ze]:T.image;if(K!==null)Qe=K.max.x-K.min.x,Ge=K.max.y-K.min.y,qe=K.isBox3?K.max.z-K.min.z:1,rt=K.min.x,ft=K.min.y,Et=K.isBox3?K.min.z:0;else{let Nt=Math.pow(2,-J);Qe=Math.floor(T.width*Nt),Ge=Math.floor(T.height*Nt),T.isDataArrayTexture?qe=Kt.depth:T.isData3DTexture?qe=Math.floor(Kt.depth*Nt):qe=1,rt=0,ft=0,Et=0}Z!==null?(tt=Z.x,Ct=Z.y,jt=Z.z):(tt=0,Ct=0,jt=0);let Jt=Se.convert(k.format),gn=Se.convert(k.type),et;k.isData3DTexture?(at.setTexture3D(k,0),et=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(at.setTexture2DArray(k,0),et=B.TEXTURE_2D_ARRAY):(at.setTexture2D(k,0),et=B.TEXTURE_2D),Te.activeTexture(B.TEXTURE0),Te.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),Te.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Te.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let fn=Te.getParameter(B.UNPACK_ROW_LENGTH),kt=Te.getParameter(B.UNPACK_IMAGE_HEIGHT),Di=Te.getParameter(B.UNPACK_SKIP_PIXELS),un=Te.getParameter(B.UNPACK_SKIP_ROWS),Gs=Te.getParameter(B.UNPACK_SKIP_IMAGES);Te.pixelStorei(B.UNPACK_ROW_LENGTH,Kt.width),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Kt.height),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,rt),Te.pixelStorei(B.UNPACK_SKIP_ROWS,ft),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Et);let mi=T.isDataArrayTexture||T.isData3DTexture,Si=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Nt=ke.get(T),rn=ke.get(k),an=ke.get(Nt.__renderTarget),Lt=ke.get(rn.__renderTarget);Te.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Qt=0;Qt<qe;Qt++)mi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,J,Et+Qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(k).__webglTexture,ze,jt+Qt)),B.blitFramebuffer(rt,ft,rt+Qe,ft+Ge,tt,Ct,tt+Qe,Ct+Ge,B.DEPTH_BUFFER_BIT,B.NEAREST);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||ke.has(T)){let Nt=ke.get(T),rn=ke.get(k);Te.bindFramebuffer(B.READ_FRAMEBUFFER,G),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,X);for(let an=0;an<qe;an++)mi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,J,Et+an):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,J),Si?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,ze,jt+an):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,ze),J!==0?B.blitFramebuffer(rt,ft,rt+Qe,ft+Ge,tt,Ct,tt+Qe,Ct+Ge,B.COLOR_BUFFER_BIT,B.NEAREST):Si?B.copyTexSubImage3D(et,ze,tt,Ct,jt+an,rt,ft,Qe,Ge):B.copyTexSubImage2D(et,ze,tt,Ct,rt,ft,Qe,Ge);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Si?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(et,ze,tt,Ct,jt,Qe,Ge,qe,Jt,gn,Kt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(et,ze,tt,Ct,jt,Kt.width,Kt.height,qe,Jt,Kt.data):B.texSubImage3D(et,ze,tt,Ct,jt,Qe,Ge,qe,Jt,gn,Kt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ze,tt,Ct,Qe,Ge,Jt,gn,Kt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ze,tt,Ct,Kt.width,Kt.height,Jt,Kt.data):B.texSubImage2D(B.TEXTURE_2D,ze,tt,Ct,Qe,Ge,Jt,gn,Kt);Te.pixelStorei(B.UNPACK_ROW_LENGTH,fn),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,Di),Te.pixelStorei(B.UNPACK_SKIP_ROWS,un),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Gs),ze===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(et),Te.unbindTexture()},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&at.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?at.setTextureCube(T,0):T.isData3DTexture?at.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?at.setTexture2DArray(T,0):at.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){Q=0,Y=0,ue=null,Te.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};function ar(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new Ot;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,m,h),o+=m}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let b=0;b<a[h].length;++b)p.push(a[h][b][f]);let m=Hf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Hf(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?qn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new Dt(a,t,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,p=h.count;f<p;f++)for(let m=0;m<t;m++){let b=h.getComponent(f,m);l.setComponent(f+u,m,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var Gv=new Float64Array(1),QM=new Int32Array(Gv.buffer);async function Wf(i){let e=await fetch(i);if(!e.ok)throw new Error("\uC720\uD1A0\uD53C\uC544 \uB0B4\uB824\uBC1B\uAE30 "+e.status);let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new Uint32Array(t,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n,a={},l=[],c=x=>x<<16>>16;for(let[x,d]of Object.entries(s.m)){let v=new Int16Array(t,r+d.v,d.n*3),y=new Uint8Array(t,r+d.u,d.n*12),_=new Int16Array(t,r+d.x,d.i),E=new Float32Array(d.n*3),S=new Int8Array(d.n*4),g=new Uint8Array(d.n*4),w=new Uint8Array(d.n*4),L=new Uint16Array(d.i),C=[S,S,S,S,g,g,g,g,w,w,w,w];for(let G=0;G<3;G++)for(let X=0,Q=0;X<d.n;X++)E[X*3+G]=(Q=c(Q+v[G*d.n+X]))/32767*d.e;for(let G=0;G<12;G++)for(let X=0,Q=0;X<d.n;X++)Q=Q+y[G*d.n+X]&255,C[G][X*4+G%4]=Q;for(let G=0,X=0;G<d.i;G++)L[G]=X+=_[G];let O=new Ot;O.setAttribute("position",new Dt(E,3)),O.setAttribute("normal",new Dt(S,4,!0)),O.setAttribute("col",new Dt(g,4,!0)),O.setAttribute("jw",new Dt(w,4)),O.setIndex(new Dt(L,1));let H=new Int16Array(t,r+d.z,d.y),z=new Uint16Array(d.y);for(let G=0,X=0;G<d.y;G++)z[G]=X+=H[G];a[x]={g:O,low:new Dt(z,1),c:{},s:d.s};for(let[G,X]of Object.entries(d.c||{}))l.push([a[x].c[G]={f:X.f,d:X.d,l:X.l},X])}let o=64,h=l.reduce((x,[,d])=>x+d.f+2,0),u=new Uint16Array(o*h*4),f=qa.toHalfFloat,p=0;for(let[x,d]of l){let v=new Int16Array(t,r+d.o,d.f*d.b*7).slice(),y=(_,E,S)=>v[(_*7+E)*d.f+S]/32767;for(let _=0;_<d.b*7;_++)for(let E=1;E<d.f;E++)v[_*d.f+E]+=v[_*d.f+E-1];for(let _=-1;_<=d.f;_++)for(let E=0;E<d.b;E++){let S=(_+d.f)%d.f,g=((p+_+1)*o+E*2)*4,w=1;if(S!==_){let L=_<0?0:d.f-1,C=0;for(let O=0;O<4;O++)C+=y(E,O,S)*y(E,O,L);w=C<0?-1:1}for(let L=0;L<4;L++)u[g+L]=f(y(E,L,S)*w);for(let L=0;L<3;L++)u[g+4+L]=f(y(E,4+L,S)*d.t)}x.y=p+1,p+=d.f+2}let m=new hs(u,o,h,di,ui);m.minFilter=m.magFilter=En,m.needsUpdate=!0;for(let x of Object.values(a))x.s&&(x.c=a[x.s].c);let b={};for(let[x,d]of Object.entries(s.t)){let v=(L,C)=>{let O=new Int16Array(t,r+L,C*3),H=new Float32Array(C*3);for(let z=0;z<3;z++)for(let G=0,X=0;G<C;G++)H[G*3+z]=(X=c(X+O[z*C+G]))/32767*d.E;return H},y=new Ot;y.setAttribute("position",new Dt(v(d.p,d.bn),3)),y.setAttribute("normal",new Dt(new Int8Array(t,r+d.n,d.bn*3).slice(),3,!0)),y.setIndex(new Dt(new Uint16Array(t,r+d.x,d.bi).slice(),1));let _=new Ot,E=new Uint8Array(t,r+d.s,d.q),S=new Float32Array(d.q*12),g=new Float32Array(d.q*8),w=new Uint16Array(d.q*6);for(let L=0;L<d.q;L++){S.fill(E[L]/255*1.3,L*12,L*12+12),g.set(d.uv,L*8);let C=L*4;w.set([C,C+1,C+2,C,C+2,C+3],L*6)}_.setAttribute("position",new Dt(v(d.a,d.q*4),3)),_.setAttribute("normal",new Dt(new Int8Array(t,r+d.m,d.q*12).slice(),3,!0)),_.setAttribute("uv",new Dt(g,2)),_.setAttribute("color",new Dt(S,3)),_.setIndex(new Dt(w,1)),b[x]={wood:y,leaf:_}}return{m:a,trees:b,tex:m,W:o,H:h}}var mu=`attribute vec4 col;attribute vec4 jw;attribute vec4 iB;attribute vec4 iC;uniform highp sampler2D tA;uniform vec2 tS;
vec3 qv(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void bone(float j,float y,out vec4 q,out vec3 t){vec2 u=vec2((j*2.+.5)/tS.x,y/tS.y);q=normalize(texture2D(tA,u));t=texture2D(tA,u+vec2(1./tS.x,0.)).xyz;}
void pose(float y,vec3 p,vec3 n,out vec3 P,out vec3 N){vec4 q;vec3 t;bone(jw.x,y,q,t);P=qv(q,p)+t;N=qv(q,n);if(jw.z<254.){vec4 r;vec3 s;bone(jw.y,y,r,s);float w=jw.z/255.;P=mix(qv(r,p)+s,P,w);N=mix(qv(r,n),N,w);}}
void skin(inout vec3 p,inout vec3 n){if(iB.y<.5)return;vec3 a=p,b=n;pose(iB.x+iB.z*iB.y+.5,a,b,p,n);if(iB.w>.01){vec3 c,d;pose(iC.x+iC.z*iC.y+.5,a,b,c,d);p=mix(p,c,iB.w);n=mix(n,d,iB.w);}}`;var Rc=new mt,Bn=Math.PI,{sin:ea,cos:or,abs:Xf,sign:gu,max:xu,min:sS}=Math,Vv=new F(0,1,0),cr={n119:[0,.5,.5,1],inc:[0,0,1,.5],sobang:[.5,.5,1,1]},ms=i=>{let e=[],t=(u,f,p=.45,m=0,b=0,x=null,d=i)=>{u.index&&(u=u.toNonIndexed());let v=u.attributes.position.count,y=new Float32Array(v*3),_=new Float32Array(v*4),E=new Float32Array(v*2);Rc.set(f);for(let g=0;g<v;g++)if(y.set([Rc.r,Rc.g,Rc.b],g*3),_.set([p,m,d,b],g*4),x){let w=u.attributes.uv;E.set([x[0]+(x[2]-x[0])*w.getX(g),x[1]+(x[3]-x[1])*w.getY(g)],g*2)}else E.set([.999,.001],g*2);let S=new Ot;return S.setAttribute("position",u.attributes.position),S.setAttribute("normal",u.attributes.normal),S.setAttribute("uv",new Dt(E,2)),S.setAttribute("color",new Dt(y,3)),S.setAttribute("gm",new Dt(_,4)),e.push(S),S},n=(u,f,p,m,b,x,d,v,y,_,E=0,S=0)=>t(new Xi(m,b,x).rotateX(E).rotateY(S).translate(u,f,p),d,v,y,_),s=(u,f,p,m,b,x,d,v,y=8)=>{let _=new F(...u),E=new F(...f),S=E.clone().sub(_),g=new Qn(m,p,S.length(),y);return g.applyMatrix4(new vt().compose(_.add(E).multiplyScalar(.5),new xn().setFromUnitVectors(Vv,S.normalize()),new F(1,1,1))),t(g,b,x,d,v)},r=(u,f,p,m,{b=.05,cx:x=0,m:d=0,e:v=0,k:y}={})=>{let _=new Vr;u.forEach(([S,g],w)=>w?_.lineTo(-S,g):_.moveTo(-S,g));let E=new za(_,{depth:xu(.001,f*2-b*2),bevelEnabled:b>0,bevelThickness:b,bevelSize:b*.8,bevelOffset:-b*.8,bevelSegments:2,curveSegments:4});return E.translate(0,0,-f+b),E.rotateY(Bn/2),E.translate(x,0,0),t(E,p,m,v,d,null,y)},a=u=>{u(1),u(-1)};return{G:e,P:t,box:n,rod:s,prism:r,both:a,decal:(u,f,p,m,b,x,d,v=_u)=>t(new li(b,x).rotateY(u*Bn/2).translate(u*f,p,m),v,.35,0,0,d,9),wheel:(u,f,p,m,b,x="#9fa3a6",d=gu(u))=>{t(new Qn(m*.93,m*.93,b,26).rotateZ(Bn/2).translate(u,f,p),"#131315",.9,0,0),a(v=>t(new jn(m*.86,m*.13,6,26).rotateY(Bn/2).translate(u+v*(b/2-.03),f,p),"#151517",.9)),t(new Qn(m*.6,m*.55,.05,20).rotateZ(-d*Bn/2).translate(u+d*(b/2+.005),f,p),x,.32,0,.7),t(new Qn(m*.2,m*.24,.1,10).rotateZ(-d*Bn/2).translate(u+d*(b/2+.03),f,p),"#3a3d40",.4,0,.6);for(let v=0;v<8;v++){let y=v/8*2*Bn;t(new ln(m*.07,5,4).translate(u+d*(b/2+.03),f+ea(y)*m*.42,p+or(y)*m*.42),"#26282a",.6)}},gun:(u,f,p,m,b,x=0,d="#b3130f")=>{s([u,f,p],[u,f+.55*m,p],.17*m,.14*m,d,.35,0,.2,10),t(new jn(.2*m,.085*m,7,12,Bn).rotateY(Bn/2+x).translate(u,f+.6*m,p),d,.35,0,.2);let v=[ea(x)*or(b),ea(b),or(x)*or(b)],y=[u,f+.78*m,p];return s([y[0]-v[0]*.3*m,y[1]-v[1]*.3*m,y[2]-v[2]*.3*m],[y[0]+v[0]*1.25*m,y[1]+v[1]*1.25*m,y[2]+v[2]*1.25*m],.12*m,.075*m,d,.3,0,.2,10),s([y[0]+v[0]*1.2*m,y[1]+v[1]*1.2*m,y[2]+v[2]*1.2*m],[y[0]+v[0]*1.5*m,y[1]+v[1]*1.5*m,y[2]+v[2]*1.5*m],.085*m,.13*m,"#26292c",.4,0,.5,10),[y[0]+v[0]*1.5*m,y[1]+v[1]*1.5*m,y[2]+v[2]*1.5*m]},loft:(u,f,p,m=30,b=0)=>{let x=[],d=[],v=[];u.forEach(([S,g,w,L,C])=>{for(let O=0;O<=m;O++){let H=O/m*2*Bn,z=ea(H),G=or(H);x.push(gu(G)*Xf(G)**(2/C)*L,(g+w)/2+gu(z)*Xf(z)**(2/C)*(w-g)/2,S)}});for(let S=0;S<u.length-1;S++)for(let g=0;g<m;g++){let w=S*(m+1)+g,L=w+m+1;d.push(w,w+1,L,L,w+1,L+1)}let y=new Ot;y.setAttribute("position",new lt(x,3)),y.setIndex(d),y.computeVertexNormals();let _=y.attributes.normal,E=u.length*(m+1)/2|0;_.getX(E-E%(m+1))*x[(E-E%(m+1))*3]<0&&(y.setIndex(d.map((S,g)=>d[g-g%3+2-g%3])),y.computeVertexNormals());for(let S=0;S<u.length;S++){let g=S*(m+1),w=g+m,L=y.attributes.normal;for(let C of["X","Y","Z"]){let O=L["get"+C](g)+L["get"+C](w);L["set"+C](g,O/2),L["set"+C](w,O/2)}}return t(y,f,p,0,b)},end:()=>{let u=ar(e);return e.forEach(f=>f.dispose()),u}}},_u="#c3130d",On="#e4e4e1",Pn="#1b1d20",lr="#0c1116",ps="#1f5cff";function qf(){let{box:i,rod:e,prism:t,both:n,decal:s,wheel:r,gun:a,P:l,end:c}=ms(1),o=u=>3.8-u,h=(u,f)=>Array.from({length:9},(p,m)=>{let b=Bn-m/8*Bn;return[o(u-or(b)*-f),.42+ea(b)*f]});t([[o(.1),.34],[o(0),1],[o(.13),1.47],[o(.45),2.45],[o(.6),2.7],[o(7.1),2.74],[o(7.56),2.42],[o(7.54),.62],[o(7),.3],...h(5.77,.66),...h(1.67,.66)],1.175,_u,.26,{b:.07}),n(u=>{let p=(m,b,x,d,v,y=.12,_=.012)=>i(u*(1.178+_/2),(x+d)/2,o((m+b)/2),_,d-x,b-m,v,y,0,0);t([[o(.34),1.58],[o(.6),2.4],[o(1.28),2.42],[o(1.28),1.62]],.008,lr,.06,{b:0,cx:u*1.178}),p(1.42,2.06,1.98,2.42,lr,.06),p(1.31,1.39,1.98,2.42,Pn,.7),p(2.44,3.42,.24,2.44,Pn,.35),p(2.56,3.3,1.45,2.34,lr,.05,.03),p(2.6,3.26,.45,1.3,"#131619",.15,.03),e([u*1.22,.9,o(3.34)],[u*1.22,2.1,o(3.34)],.018,.018,"#c9a21c",.4);for(let[m,b,x]of[[3.5,4.98,.28],[5.05,6.44,1.16],[6.5,7.36,.72]])p(m,b,x,2.4,_u,.3,.02),i(u*1.2,x+.05,o((m+b)/2),.03,.05,(b-m)*.86,"#aeb2b4",.3,0,.8);for(let m of[3.46,5.01,6.47,7.39])p(m-.03,m+.03,.3,2.44,Pn,.6,.026);for(let m of[1.67,5.77])l(new jn(.69,.075,6,20,Bn).rotateY(Bn/2).translate(u*1.17,.42,o(m)),Pn,.8);p(6.46,7.5,.3,.68,Pn,.8,.03),p(2.36,5.06,.18,.27,Pn,.8,.03),p(.14,.98,.34,.74,Pn,.8,.05),i(u*1.1,2.8,o(4.1),.1,.14,5.9,Pn,.5),i(u*1.155,2.8,o(4.1),.02,.045,5.7,ps,.2,2.6),t([[o(.5),2.58],[o(.62),2.86],[o(1.35),2.88],[o(1.35),2.7]],.09,ps,.15,{b:.02,cx:u*1.06,e:2.9}),t([[o(6.95),2.72],[o(6.95),2.9],[o(7.3),2.88],[o(7.62),2.5],[o(7.5),2.44]],.09,ps,.15,{b:.02,cx:u*1.06,e:3.4}),i(u*1.33,2.28,o(.4),.26,.1,.12,Pn,.5),r(u*1,.47,o(1.67),.47,.32),r(u*.96,.47,o(5.77),.47,.4),s(u,1.206,2.06,o(5),3.5,.44,cr.inc),s(u,1.192,1.2,o(1.86),1.05,.5,cr.n119),i(u*.8,1.23,o(.03),.52,.07,.1,"#eef6ff",.2,1.7,0,.1),i(u*.86,.62,o(.03),.22,.12,.08,"#dfeaf5",.2,1.2),i(u*1,1.5,o(7.58),.1,.7,.03,"#ff2a18",.3,1.2)}),i(0,1.97,o(.285),2.14,1,.03,lr,.05,0,0,-.315),i(0,1.2,o(.02),1.5,.17,.06,Pn,.4),i(0,.6,o(.04),2.3,.5,.2,Pn,.75),i(0,2.62,o(.5),1.2,.16,.2,Pn,.5);for(let u=-2;u<3;u++)l(new ln(.075,8,6).translate(u*.17,2.68,o(.4)),"#f3f8ff",.15,1.3);i(0,1.5,o(7.56),1.5,1.7,.03,"#b3120d",.35),i(0,.48,o(7.5),2.3,.22,.2,Pn,.8),i(-.35,2.9,o(4.9),.9,.3,2.6,"#b9bcbd",.35,0,.6),n(u=>e([.45+u*.2,2.98,o(2.6)],[.45+u*.2,2.98,o(7.1)],.035,.035,"#c6c9ca",.3,0,.8));for(let u=0;u<12;u++)e([.25,2.98,o(2.8+u*.36)],[.65,2.98,o(2.8+u*.36)],.02,.02,"#c6c9ca",.3,0,.8,5);return a(0,2.72,o(1.5),.62,.35),c()}function Yf(){let{box:i,rod:e,prism:t,both:n,wheel:s,decal:r,P:a,end:l}=ms(4),c="#e0410f",o="#55585b";return t([[1.62,.62],[1.7,1.02],[1.25,1.42],[-1.45,1.42],[-1.68,1.1],[-1.55,.58]],.66,c,.3,{b:.08}),n(h=>{t([[1.55,.74],[1.6,1.04],[1.1,1.38],[-1.35,1.38],[-1.58,1.08],[-1.5,.74]],.15,c,.3,{b:.07,cx:h*.78});for(let u of[1.08,0,-1.08])s(h*.8,.44,u,.44,.3,"#b9bdbf");e([h*1,1.1,1.5],[h*1,1.16,-1.5],.035,.035,On,.35);for(let u=0;u<5;u++)a(new ln(.05,6,5).translate(h*1.02,1.12,1.2-u*.6),"#9da1a3",.3,0,.8);i(h*.55,1.02,1.69,.3,.05,.04,"#f2f8ff",.2,1.8),r(h,.965,1,-.2,1,.36,cr.n119,c)}),e([-1,1.1,1.66],[1,1.1,1.66],.035,.035,On,.35),i(0,1.47,-.1,1.3,.1,2.4,o,.55),e([0,1.5,.35],[0,1.95,.35],.15,.12,"#8f9497",.3,0,.7,10),e([0,1.95,.25],[0,2.18,1.05],.1,.08,"#8f9497",.3,0,.7,10),e([0,2.16,1],[0,2.24,1.28],.1,.15,"#23262a",.4,0,.4,10),e([.32,1.5,-.2],[.32,2.25,-.2],.05,.05,Pn,.5),i(.32,2.3,-.15,.55,.16,.2,Pn,.3),n(h=>i(.32+h*.2,2.3,-.04,.12,.1,.03,"#e9f4ff",.2,1.6)),a(new Qn(.12,.12,.16,12).translate(0,1.6,-1),ps,.2,2.9),l()}var Zf=[0,3.52,0],$f=[-.42,2.95,-10.35];function Jf(){let{box:i,rod:e,loft:t,both:n,wheel:s,decal:r,P:a,prism:l,end:c}=ms(2),o=h=>5-h;return t([[o(-.02),.68,.74,.03,2],[o(.1),.48,.95,.3,2.1],[o(.35),.3,1.1,.56,2.3],[o(.8),.14,1.24,.82,2.6],[o(1.35),.05,1.5,1,2.8],[o(1.9),.01,1.78,1.12,3],[o(2.5),0,1.92,1.17,3.6],[o(4),0,1.94,1.18,4.4],[o(6),0,1.94,1.18,4.4],[o(7.4),.03,1.92,1.14,3.8],[o(8.4),.15,1.84,.96,3],[o(9.6),.32,1.66,.68,2.5],[o(11.2),.48,1.42,.47,2.3],[o(13),.62,1.24,.32,2.2],[o(14.2),.74,1.16,.22,2],[o(14.7),.85,1.06,.08,2]],"#c2150e",.28,34),t([[o(2.35),1.72,1.86,.3,2],[o(2.9),1.68,2.3,.62,2.6],[o(3.7),1.6,2.74,.8,2.8],[o(4.7),1.6,2.98,.84,3],[o(5.7),1.6,2.94,.84,3],[o(7),1.55,2.66,.74,2.6],[o(8.4),1.5,2.2,.52,2.3],[o(9.6),1.45,1.74,.26,2]],"#c2150e",.3,24),n(h=>{t([[o(3.55),1.92,2.5,.3,2],[o(3.8),1.84,2.62,.4,2.2],[o(5.6),1.84,2.62,.42,2.3],[o(6.9),1.9,2.56,.34,2],[o(7.3),1.98,2.48,.26,2]],"#dcdcd8",.35,16).translate(h*1.02,0,0),a(new Qn(.25,.22,.04,16).rotateX(Bn/2).translate(h*1.02,2.21,o(3.54)),"#0b0c0d",.6),e([h*1.03,2.22,o(7.1)],[h*1.16,2.28,o(7.75)],.25,.22,"#3a3432",.5,0,.6,12),e([h*.95,.25,o(3.5)],[h*1.42,-.95,o(3.75)],.09,.07,"#d8d8d4",.4),e([h*.95,.35,o(5.1)],[h*1.4,-.9,o(3.8)],.06,.05,"#d8d8d4",.4),s(h*1.5,-1.02,o(3.75),.36,.22),r(h,1.196,.5,o(6),2.5,.62,cr.sobang,"#c2150e"),e([h*.35,2,o(12.2)],[h*.35,2,o(12.2)],.01,.01,Pn,.5)}),i(0,-.27,o(5.1),1.9,.5,4.1,"#dededa",.4),i(0,-.56,o(5.1),1.5,.1,3.3,"#a9abab",.45),n(h=>i(h*.97,-.3,o(5.1),.03,.07,3.9,"#c2150e",.4)),e([.7,-.45,o(3.2)],[.7,-.42,o(.9)],.1,.07,"#8b9094",.3,0,.7,10),e([-.6,-.5,o(6.9)],[-.6,-1.5,o(7.1)],.07,.07,"#26292c",.7),l([[o(13.4),1],[o(14.4),1.15],[o(15.75),3.05],[o(15.1),3.12]],.13,"#c2150e",.3,{b:.05}),i(0,.98,o(14.5),4.38,.09,1.05,"#c2150e",.3),e([0,.7,o(12.1)],[0,-.3,o(12.4)],.06,.05,"#d8d8d4",.4),s(.06,-.42,o(12.45),.24,.16,"#9fa3a6",1),e([0,2.9,0],[0,3.5,0],.22,.17,"#2b2e31",.4,0,.5,12),a(new Qn(.52,.6,.2,16).translate(0,3.5,0),"#25282b",.45,0,.5),e([0,2.95,o(15.4)],[-.44,2.95,o(15.35)],.13,.11,"#2b2e31",.4),a(new ln(.17,10,8).translate(0,.02,o(.75)),"#121416",.2),a(new ln(.09,8,6).translate(0,3.16,o(15.45)),"#ff2a18",.2,2.9),a(new ln(.1,8,6).translate(.3,-.15,o(1.4)),"#f6fbff",.2,1.9),c()}function Kf(){let{G:i,P:e,box:t,rod:n,prism:s,both:r,decal:a,gun:l,end:c}=ms(3),o=v=>v-21.3,h=(v,y)=>{for(let _=1;_<v.length;_++)if(y<=v[_][0]){let[E,S]=v[_-1],[g,w]=v[_];return S+(w-S)*(y-E)/(g-E)}return v.at(-1)[1]},u=[[0,5.2],[3,5.46],[26,5.48],[30,5.25],[33.6,4.75],[36.5,4],[39,2.95],[41,1.72],[42.2,.7],[42.67,.05]],f=[[0,1.85],[20,2.45],[33.6,3.3],[42.67,3.95]],p=[],m=[],b=40,x=7;for(let v=0;v<=b;v++){let y=v/b,_=y<.6?y/.6*28:28+(y-.6)/.4*14.67;for(let E=0;E<=x;E++){let S=E/x,g=h(u,_),w=xu(0,(_-24)/18.67),L=-1.1+(h(f,_)+1.1)*S,C=xu(0,(L+1.1)/(h(f,_)+1.1));p.push(g*(1-w*.62*(1-C)**1.1)*(.9+.1*C),L,o(_-w**2*3.9*(1-C)+(_<2.4?(1-C)*-.2:0)))}}for(let v=0;v<b;v++)for(let y=0;y<x;y++){let _=v*(x+1)+y,E=_+x+1;m.push(_,_+1,E,E,_+1,E+1)}r(v=>{let y=new Ot;if(y.setAttribute("position",new lt(p.map((_,E)=>E%3?_:_*v),3)),y.setIndex(v>0?m.map((_,E)=>m[E-E%3+2-E%3]):m),y.computeVertexNormals(),y.attributes.normal.getX(3*(x+1)+3)*v<0){let _=[...y.index.array];y.setIndex(_.map((E,S)=>_[S-S%3+2-S%3])),y.computeVertexNormals()}e(y,"#b5100c",.25)});{let v=[],y=[];for(let E=0;E<=30;E++){let S=E/30*42.5,g=h(u,S)-.1,w=h(f,S)-.12;if(v.push(-g,w,o(S),g,w,o(S)),E<30){let L=E*2;y.push(L,L+2,L+1,L+1,L+2,L+3)}}let _=new Ot;_.setAttribute("position",new lt(v,3)),_.setIndex(y),_.computeVertexNormals(),e(_,"#8f8d88",.85)}t(0,.9,o(.1),10.2,1.9,.2,"#b5100c",.3),t(0,.35,o(-.5),10,.25,1.3,"#4c4e50",.8),r(v=>{for(let[y,_]of[[2.6,7.6],[8.6,12.6],[14,22.4],[25.2,34.4]]){let E=h(f,y),S=h(f,_),g=h(u,(y+_)/2),w=Math.atan2(h(u,_)-h(u,y),_-y),L=s([[y-(y+_)/2,E-.1],[y+.8-(y+_)/2,E+.95],[_-.8-(y+_)/2,S+.95],[_-(y+_)/2,S-.1]],.09,On,.4,{b:.03});L.rotateY(v*w),L.translate(v*(g-.16),0,o((y+_)/2))}for(let y=35;y<42;y+=1){let _=h(u,y),E=h(u,y+1),S=h(f,y),g=s([[-.55,S-.1],[-.55,S+.95],[.55,S+1],[.55,S-.1]],.08,On,.4,{b:.02});g.rotateY(Math.atan2((E-_)*v,1)),g.translate(v*((_+E)/2-.12),0,o(y+.5));let w=s([[-.55,S-.55],[-.55,S+.05],[.55,S+.1],[.55,S-.5]],.14,"#161719",.9,{b:.02});w.rotateY(Math.atan2((E-_)*v,1)),w.translate(v*((_+E)/2),0,o(y+.5))}}),s([[o(13.2),2.2],[o(13.2),5.25],[o(31),5.45],[o(33.9),4.2],[o(33.9),3]],3.45,On,.38,{b:.12}),t(0,5.32,o(22.3),7.1,.1,18.2,"#a8a59d",.8),r(v=>{s([[o(18.2),5.3],[o(16.9),7.75],[o(22.2),7.85],[o(23.2),5.3],[o(23.2),2.6],[o(18.2),2.5]],.55,"#b5100c",.3,{b:.08,cx:v*3}),a(v,3.565,5.9,o(20.5),3.4,1.7,cr.n119,"#b5100c"),a(v,3.47,3.95,o(27.2),5.4,.95,cr.inc,On);for(let y=0;y<3;y++)n([v*3,7.7,o(20.4-y*.62)],[v*3,10.1-y*.2,o(19.1-y*.62)],.2,.17,"#8c8f92",.25,0,.9,10);for(let y=0;y<9;y++){let _=14.2+y*.45;n([v*3.4,5.35,o(_)],[v*3.4,6.3,o(_)],.025,.025,"#c9150f",.5,0,0,4)}n([v*3.4,6.3,o(13.4)],[v*3.4,6.3,o(18.1)],.03,.03,"#c9150f",.5,0,0,4);for(let y=24;y<32;y+=.9)n([v*3.35,5.4,o(y)],[v*3.35,6.4,o(y)],.025,.025,"#c9150f",.5,0,0,4);n([v*3.35,6.4,o(23.3)],[v*3.35,6.45,o(32)],.03,.03,"#c9150f",.5,0,0,4)}),s([[o(21.5),5.3],[o(21.5),7.9],[o(27.6),7.95],[o(29),6.6],[o(29),5.3]],2.5,On,.38,{b:.12}),t(0,7.98,o(23.6),6.4,.1,9.6,"#a8a59d",.8),t(0,7.28,o(28.42),4.2,1.35,.06,lr,.06,0,0,-.8),t(0,4.86,o(32.65),6.1,1.9,.06,lr,.06,0,0,-1.14),s([[o(21.4),8],[o(21.1),10.3],[o(27.4),10.3],[o(26.6),8]],2.35,On,.38,{b:.15}),s([[o(21.25),8.95],[o(21.1),10.05],[o(27.42),10.05],[o(27.02),8.95]],2.4,lr,.05,{b:.15});for(let v=0;v<6;v++)r(y=>t(y*2.42,9.5,o(21.8+v*1),.05,1.15,.1,On,.4));for(let v=-2;v<3;v++)t(v*.9,9.5,o(27.28),.1,1.15,.06,On,.4,0,0,.35);s([[o(20.9),10.3],[o(21.1),10.75],[o(26.4),11.35],[o(27.9),11.2],[o(27.6),10.3]],2.6,On,.38,{b:.1}),s([[o(25.2),10.95],[o(26.5),11.45],[o(28.05),11.25],[o(27.75),10.5]],2.66,"#b5100c",.3,{b:.06}),n([0,10.9,o(22.6)],[0,15.2,o(21.7)],.14,.07,On,.4),n([-.9,13,o(22.1)],[.9,13,o(22.1)],.05,.05,On,.4),t(0,12.1,o(22.7),2.2,.16,.26,On,.4),e(new ln(.45,12,9).translate(1.1,11.6,o(23.4)),On,.4),r(v=>{n([v*1.8,11,o(24.5)],[v*1.9,14,o(24.2)],.03,.02,On,.5,0,0,4),t(v*1.9,11.5,o(26),.4,.28,.28,ps,.15,3.2),t(v*1.4,11.55,o(27.4),.3,.25,.2,"#f4faff",.2,1.7)}),n([0,2,o(5)],[0,4.6,o(5)],.5,.42,"#d9d9d5",.4,0,0,12),r(v=>{n([v*.35,4.7,o(4.6)],[v*.3,7,o(14.6)],.08,.07,"#dededa",.4),n([v*.35,5.3,o(4.8)],[v*.3,7.5,o(14.6)],.05,.05,"#dededa",.4);for(let y=0;y<9;y++){let _=y/9;n([v*.33,4.7+2.3*_,o(4.6+10*_)],[v*.33,5.3+2.2*(_+.05),o(4.8+9.8*(_+.05))],.03,.03,"#dededa",.5,0,0,4)}}),t(0,7.2,o(14.9),1.2,1,.9,"#dededa",.4);{let v=new ln(1,14,8).scale(1.05,.62,2.6).translate(2.9,2.75,o(5.2));e(v,"#e0340f",.4)}let d=[l(0,3.5,o(35.8),2,.62),l(1.9,5.5,o(31.6),1.15,.7),l(-1.9,5.5,o(31.6),1.15,.7),l(3,7.85,o(17.3),1.15,.8),l(-3,7.85,o(17.3),1.15,.8),l(3.3,5,o(12.6),1.1,.8),l(-3.3,5,o(12.6),1.1,.8),l(4.4,2.8,o(2.4),.8,.5),l(-4.4,2.8,o(2.4),.8,.5)];return{g:c(),M:d}}var vu=[[1,.62],[.62,1],[-.62,1],[-1,.62],[-1,-.62],[-.62,-1],[.62,-1],[1,-.62]].map(([i,e])=>[i*2.1,.32,e*2.1]);function Qf(){let{box:i,rod:e,P:t,both:n,end:s}=ms(5);t(new ln(1,16,10).scale(.62,.3,.82),"#c9150f",.3),i(0,.18,0,.7,.16,.8,Pn,.5);for(let[r,a,l]of vu)e([r*.2,.05,l*.2],[r,a-.1,l],.06,.045,"#24272a",.4,0,.3),e([r,a-.2,l],[r,a+.05,l],.11,.09,"#303438",.4,0,.5,10);return n(r=>{e([r*.45,-.1,.5],[r*.75,-.95,.6],.035,.035,"#24272a",.5),e([r*.45,-.1,-.5],[r*.75,-.95,-.6],.035,.035,"#24272a",.5),e([r*.75,-.95,-.9],[r*.75,-.95,.9],.04,.04,"#24272a",.5)}),e([0,-.3,.1],[0,-.3,2.3],.09,.06,"#8f9497",.3,0,.7,10),t(new ln(.1,8,6).translate(0,.32,0),ps,.2,3.1),s()}function jf(){let{box:i,rod:e,P:t,both:n,decal:s,end:r}=ms(6);return i(0,1.24,-.16,.3,.42,.15,"#c9150f",.35,0,0,.18),i(0,1.24,-.245,.31,.05,.012,"#e8f25a",.4,.5,0,.18),i(0,1.12,-.262,.31,.05,.012,"#e8f25a",.4,.5,0,.18),n(a=>e([a*.085,1.03,-.28],[a*.085,1.42,-.21],.055,.055,"#e0b21c",.3,0,.3,10)),t(new ln(.035,8,6).translate(0,1.5,-.15),ps,.2,2.9),e([-.13,1.03,.02],[-.02,1.145,.52],.032,.03,"#b3130f",.35,0,.2,10),e([-.02,1.145,.52],[.025,1.19,.74],.036,.03,"#23262a",.35,0,.5,10),e([.022,1.187,.72],[.035,1.2,.78],.036,.046,"#c9a21c",.3,0,.5,10),r()}var ep=[.035,1.2,.78];function tp(){let{box:i,rod:e,P:t,both:n,decal:s,end:r}=ms(7);return n(a=>i(a*.135,.6,-.02,.05,.13,.52,"#c9150f",.35)),n(a=>i(a*.162,.6,-.02,.006,.035,.5,"#e8f25a",.4,.5)),e([0,.72,-.05],[0,.84,-.05],.05,.045,"#8f9497",.3,0,.7,10),e([0,.85,-.14],[0,.97,.26],.042,.034,"#b3130f",.35,0,.2,10),e([0,.965,.24],[0,.995,.34],.034,.048,"#23262a",.4,0,.5,10),t(new ln(.03,8,6).translate(0,.76,-.36),ps,.2,3),r()}var np=[0,.995,.34];function ip(){let{box:i,rod:e,P:t,both:n,decal:s,end:r}=ms(8);return i(0,1.9,-.12,.92,.66,1.46,"#c9150f",.32),i(0,1.72,-.12,.94,.07,1.48,"#e8e8e4",.4),n(a=>{s(a,.475,2,-.12,1,.36,cr.n119)}),t(new jn(.26,.09,8,22).rotateY(Bn/2).translate(0,2.42,-.45),"#e6d9b8",.8),e([-.16,2.42,-.45],[.16,2.42,-.45],.06,.06,"#8f9497",.3,0,.7,10),n(a=>i(a*.17,2.34,-.45,.03,.42,.42,"#3a3d40",.5)),t(new ln(.06,8,6).translate(.3,2.28,.5),ps,.2,2.9),r()}function sp(){let{box:i,end:e}=ms(0),t=5,n=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<16;s++){let r=n()*6.3,a=n()*1.5;i(or(r)*a,.12+n()*.35,ea(r)*a,.5+n()*1.5,.05+n()*.1,.25+n()*.6,s%3?"#17130f":"#3c3936",.9,0,0,n()*1.2-.6,n()*6)}return e()}var Ns=35,qt={x:-102.5,z:-402,h:212,r:20},zn=108,mn={x:qt.x+.217*44,z:qt.z+.976*44,y:0},{min:Hv,max:ur,sin:nn,cos:Wv,PI:hr,atan2:na,hypot:Xv,asin:lS}=Math,Ds=(i,e,t)=>Hv(t,ur(e,i)),$t=(i,e,t)=>{let n=Ds((t-i)/(e-i),0,1);return n*n*(3-2*n)},rp=(i,e,t)=>i+(e-i)*t,ap=(i,e,t)=>i+na(nn(e-i),Wv(e-i))*t,yu=i=>({fire:$t(5,6.4,i)*.45+$t(6.5,10,i)*.55-$t(16.5,24.7,i),grow:$t(5,10.5,i),char:$t(5.6,13,i)*(1-$t(27.4,29.9,i)),look:.62*($t(5.4,7.6,i)-$t(8.8,10,i))+$t(13.6,15.5,i)-$t(25.9,29.4,i),yield:$t(6.6,8.4,i)*(1-$t(16.5,18,i)),alarm:$t(5.8,7.4,i)*(1-$t(26,28.4,i)),turn:$t(5.4,7.6,i)*(1-$t(26,29.4,i))}),gs=i=>i.toFixed(1),op=`if(Fi.z>.002&&abs(vW.x-(${gs(qt.x)}))<31.&&abs(vW.z-(${gs(qt.z)}))<31.){float fx=dot(vW.xz-vec2(${gs(qt.x)},${gs(qt.z)}),vec2(.976,-.217))/20.,fy=vW.y-${gs(zn)};float e=1.-length(vec2(fx*.85,(fy-4.)/(fy>0.?12.+34.*Fi.y:8.+15.*Fi.y)))+(nn(vW.xy*.11)-.5)*.9,so=smoothstep(-.45,.35,e+smoothstep(0.,50.,fy)*.3*smoothstep(1.1,.2,abs(fx)))*Fi.z;
 float bn=smoothstep(.0,.35,e-.25*hh(floor(vec2(vF.x/6.2,vF.y/3.6))))*Fi.x,fl=nn(vec2(vF.x*.35,vF.y*.3-T*3.1))*.7+nn(vec2(vF.x*.9+T,vF.y*.9-T*5.))*.45;diffuseColor.rgb*=mix(1.,.09,so*.94);gz*=1.-so;gE=mix(vec3(1.9,.34,.03),vec3(4.2,2.0,.55),smoothstep(.45,.95,fl))*bn*fl*fl*mix(1.,.25,clamp(wl,0.,1.))*2.;}`,Pt=(i,e,t)=>new F(qt.x+.217*i+.976*e,t,qt.z+.976*i-.217*e),Qi=[[36,-11,1,21.2],[32,-3,1.15,20.9],[41,1,.7,20.4],[34,-22,1,21.8],[37,20,1,20.7]],ta=i=>mn.y+i,qv=[[7.6,10,i=>Pt(84-12*i,46-26*i,zn-6+14*i),()=>Pt(6,0,zn+12),50,0,1],[10,13,i=>new F(-24-3*i,3.4+.8*i,-26.9),i=>new F(2-12*i,1.2,-20.2),54,0,1],[13,17.2,(i,e)=>new F(e.x+17-5*i,5.5+2*i,e.z+30-4*i),(i,e)=>new F(e.x-12,20+8*i,e.z-40),56,0,1],[17.2,19.4,i=>Pt(88-9*i,-7+9*i,ta(5.5-2.6*i)),i=>Pt(20,1,ta(9-2*i)),56,1,0],[19.4,21.2,i=>Pt(64.5-i,4.2-1.6*i,ta(1.9)),(i,e,t)=>Pt(38,t?-12:-3,ta(1.5)),50,1,0],[21.2,23,i=>Pt(43.5+i,6.2-.6*i,ta(1.65)),(i,e,t)=>Pt(31+3*i,t?10.6:8.6,ta(1.25)),46,1,0],[23,25,i=>Pt(74-4*i,-34+14*i,zn+22-6*i),()=>Pt(4,3,zn+2),56,1,1],[25,27.2,i=>Pt(104+12*i,34-18*i,54+12*i),()=>Pt(16,0,48),64,1,1]],lp=i=>qv.find(e=>i>=e[0]&&i<e[1])||null,Yv=`float s_,y_=vQ.y,ax=abs(vQ.x),k_=vG.z;vec3 wh=vec3(.76,.76,.74);bool red_=diffuseColor.r>.35&&diffuseColor.g<.08;
if(k_>8.5){float m=texture2D(Tx,vU).r;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.g>.4?vec3(.50,.006,.004):vec3(.90),m);}
else if(k_<1.5){s_=3.8-vQ.z;if(ax>1.165&&red_){float rb=abs(fract(y_*11.)-.5)*2.,fw=fwidth(y_*11.);if(s_>3.5&&s_<7.36&&y_<2.4)diffuseColor.rgb*=mix(.72+.38*rb,.91,smoothstep(.4,1.2,fw));float u=s_-(y_-.36)*.72;if((u>3.5&&u<3.95&&y_<1.13)||(u>4.2&&u<4.75&&y_<1.41)||(s_>4.9&&s_<7.38&&y_>1.25&&y_<1.41)||(s_>6.5&&s_<7.38&&y_>.76&&y_<.90))diffuseColor.rgb=wh;}}
else if(k_<2.5){s_=5.-vQ.z;if(red_&&y_<2.0&&s_<15.){float lo=.20+max(0.,s_-7.4)*.105;if(y_<lo)diffuseColor.rgb=wh;else if(y_<lo+.07)diffuseColor.rgb=vec3(.80,.42,.02);
 float g=step(.98+.05*s_,y_)*step(y_,1.80)*step(.80,s_)*step(s_,2.28)*step(.045,ax)*(1.-step(abs(ax-.94),.045));if(ax>.9){vec2 a=abs(vec2(s_-2.02,y_-1.30))-vec2(.40,.34),b=abs(vec2(s_-3.42,y_-1.28))-vec2(.40,.31),c=abs(vec2(s_-4.45,y_-1.28))-vec2(.40,.31),d=abs(vec2(s_-6.0,y_-1.28))-vec2(.52,.31);if(max(a.x,a.y)<0.||max(b.x,b.y)<0.||max(c.x,c.y)<0.||max(d.x,d.y)<0.)g=1.;}g=max(g,step(y_,.60)*step(.30,y_)*step(.42,s_)*step(s_,1.0)*step(.34,ax));if(g>.5){diffuseColor.rgb=vec3(.012,.020,.028);rg=.05;mt=.25;}}}
else if(k_<3.5){if(red_&&y_<.22&&ax>.02)diffuseColor.rgb=vec3(.015,.05,.045);if(!red_&&ax>3.44&&diffuseColor.r>.5&&y_>4.55&&y_<4.95)diffuseColor.rgb=y_<4.70?vec3(.80,.38,.02):y_<4.77?wh:vec3(.55,.012,.008);}`;function cp({put:i,keep:e,lit:t,T:n,NOISE:s,AIR:r,SG:a,env:l,WY:c,H:o,road:h,weak:u}){let f={value:0},p={value:0},m={value:new Wt(0,0,0,0)},b=11,x=()=>(b=b*16807%2147483647)/2147483647,d=(D,ge)=>D+(ge-D)*x(),v=D=>{let ge=new us;return ge.setAttribute("position",new lt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),ge.setIndex([0,1,2,0,2,3]),ge.instanceCount=D,ge},y=(D,ge,se,te,pe)=>{let be=new ri(se instanceof Float32Array?se:new Float32Array(se),te);return pe&&be.setUsage($i),D.setAttribute(ge,be),be},_=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb*=K;}`,E="float fb(vec2 p){float s=nn(p)*.54;p=mat2(.8,.6,-.6,.8)*p*2.03;s+=nn(p)*.28;p=mat2(.8,.6,-.6,.8)*p*2.03;return s+nn(p)*.18;}float ss(float a,float b,float v){return smoothstep(a,b,v);}float fire(float c){return ss(5.,6.4,c)*.45+ss(6.5,10.,c)*.55-ss(16.5,24.7,c);}",S=(D,ge,se,te,pe={})=>{let be=new Xt(D,e(new Sn({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:bn,uniforms:{T:n,C:f},vertexShader:`uniform float T,C;${s}${E}`+ge,fragmentShader:`uniform float T,C;float K=1.;${s}${r}${E}`+se+_,...pe})));return be.frustumCulled=!1,be.renderOrder=te,be.visible=!1,i(be,1)},g=(()=>{let D=u?24:36,ge=v(D),se=[],te=[];for(let pe=0;pe<D;pe++){let be=pe/D,bt=d(-1,1)*(8+10*be),dt=Pt(Math.sqrt(ur(0,441-bt*bt))+1.2,bt,zn+d(-12,30)*(.25+.75*be));se.push(dt.x,dt.y,dt.z),te.push(d(8,14),d(13,27)*(1-.2*be),be,x()*50)}return Qi.forEach(([pe,be,bt,dt])=>{for(let xt=0;xt<4;xt++){let Gt=Pt(pe+d(-1,1),be+d(-1.6,1.6),mn.y+.1);se.push(Gt.x,Gt.y,Gt.z),te.push(d(1.9,2.8)*bt,d(3.2,5)*bt,-dt,x()*50)}}),ge.instanceCount=D+Qi.length*4,y(ge,"iP",se,3),y(ge,"iQ",te,4),S(ge,"attribute vec3 iP;attribute vec4 iQ;varying vec2 u;varying vec2 s;void main(){float k=iQ.z<0.?ss(8.,11.,C)*(1.-ss(-iQ.z-3.2,-iQ.z,C)):ss(iQ.z*.8,iQ.z*.8+.25,ss(5.,10.5,C))*clamp(fire(C)*1.35-iQ.z*.3,0.,1.);u=position.xy;s=vec2(iQ.w,k);vec4 v=viewMatrix*vec4(iP,1.);v.xy+=vec2(position.x*iQ.x*(.5+.5*k)+position.y*position.y*min(3.,iQ.y*.16),(position.y-.12)*iQ.y*k);if(iQ.z>=0.)v.xyz*=1.-16./length(v.xyz);gl_Position=k<.01?vec4(2.,2.,2.,1.):projectionMatrix*v;}",`varying vec2 u;varying vec2 s;
void main(){float y=u.y,A=T*1.25+s.x;vec2 q=vec2(u.x*1.9+s.x,y*1.5-A*1.3),w=vec2(nn(q),nn(q+5.2))-.5;float x=u.x*2.+w.x*(.5+1.3*y),n=fb(vec2(x*1.7+s.x,y*2.1-A*1.9)+w),r=1.-abs(2.*n-1.),W=pow(max(1.-y,0.),.65)*ss(-.02,.14,y),d=1.-abs(x)/max(W,.01)-y*.55+(n-.5)*1.5+(r-.6)*.5;float a=ss(.05,.6,d)*ss(1.,.72,y)*ss(0.,.1,y);if(a<.01)discard;float h=clamp(d*.72+r*.34-y*.45,0.,1.3);vec3 c=mix(vec3(1.3,.10,.008),vec3(2.6,.72,.05),ss(.1,.55,h));c=mix(c,vec3(3.8,2.1,.55),ss(.66,1.2,h));c=mix(c,vec3(.05,.03,.02),ss(.62,.95,y)*.55);K=a*s.y;gl_FragColor=vec4(c,K*.9);`,22)})(),w=`varying vec2 u;varying vec4 s;varying vec3 w;
void main(){float l=length(u)*2.;if(l>1.)discard;vec2 q=u*2.3+s.x*3.1+vec2(0.,-T*.10),e=vec2(nn(q*1.3+T*.06),nn(q*1.3+9.))-.5;float n=fb(q+e*1.5),d=ss(.16,.72,n*1.15*(1.-l*l)+.28*(1.-l));float a=min(.97,d*s.z*1.12);if(a<.02)discard;vec2 L=mat2(cos(s.x),-sin(s.x),sin(s.x),cos(s.x))*vec2(-.10,.085);float li=clamp(.5+(n*.86-(nn(q+e*1.5+L*2.3)*.54+nn(mat2(.8,.6,-.6,.8)*(q+e*1.5+L*2.3)*2.03)*.28+.05))*2.9+dot(u,L)*4.,0.,1.);
 vec3 dk=mix(vec3(.030,.028,.028),vec3(.20,.175,.155),li),wt=mix(vec3(.50,.56,.64),vec3(1.35,1.27,1.15),li);dk+=vec3(.62,.16,.02)*exp(-s.y*8.)*clamp(fire(C),0.,1.)*(1.-li*.5);vec3 c=mix(dk,wt,s.w);c=haze(c,w-cameraPosition);K=a;gl_FragColor=vec4(c,a);`,L=u?24:39,C=(()=>{let D=v(L),ge=[],se=[];for(let te=0;te<L;te++){let pe=te%3===2;ge.push(d(-13,13),d(-8,30),te*.618%1,x()*40),se.push(pe?1:0,pe?d(4.2,5.4):9.5,pe?d(9,14):d(11,16),pe?d(26,42):d(66,108))}return y(D,"iP",ge,4),y(D,"iQ",se,4),S(D,`attribute vec4 iP,iQ;varying vec2 u;varying vec4 s;varying vec3 w;void main(){float ta=mod(C+35.-iP.z*iQ.y,iQ.y),a=ta/iQ.y,tb=C-ta;float em=iQ.x<.5?max(clamp(fire(tb)*1.3,0.,1.),ss(15.8,16.6,tb)*ss(25.6,23.6,tb)*.55):ss(15.4,16.4,tb)*ss(26.4,24.4,tb);em*=ss(29.9,27.6,C)*step(0.,tb);float gr=ss(5.,10.5,tb);vec3 o=vec3(${gs(qt.x)},${gs(zn)},${gs(qt.z)})+vec3(.976,0.,-.217)*iP.x+vec3(.217,0.,.976)*(iQ.x<.5?19.:26.)+vec3(0.,iP.y*(.3+.7*gr),0.);float up=iQ.x<.5?15.5:8.;o+=vec3(.55,0.,-.10)*ta*ta*(iQ.x<.5?.62:.5)+vec3(0.,up*ta*(1.-.22*a),0.)+vec3(sin(iP.w+ta*.8),0.,0.)*3.*a;
 u=position.xy-vec2(0.,.5);s=vec4(iP.w,a,em*ss(0.,.10,a)*pow(max(1.-a,0.),.8),iQ.x<.5?ss(15.6,21.,tb):1.);float z=mix(iQ.z,iQ.w,pow(a,.75))*(iQ.x<.5?.72+.28*gr:1.),r=iP.w+ta*.10*(iP.x>0.?1.:-1.);w=o;vec4 v=viewMatrix*vec4(o,1.);v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*u*z;v.xyz*=1.-(iQ.x<.5?10.:16.)/length(v.xyz);gl_Position=s.z<.004?vec4(2.,2.,2.,1.):projectionMatrix*v;s.x=r;}`,w,24)})(),O=(()=>{let D=u?5:9,ge=Qi.length*D,se=v(ge),te=[],pe=[];return Qi.forEach(([be,bt,dt,xt])=>{for(let Gt=0;Gt<D;Gt++){let wt=Pt(be+d(-.8,.8),bt+d(-1,1),mn.y+.8);te.push(wt.x,wt.y,wt.z,x()*40),pe.push(Gt/D,d(2.8,3.8),xt,dt)}}),y(se,"iP",te,4),y(se,"iQ",pe,4),S(se,"attribute vec4 iP,iQ;varying vec2 u;varying vec4 s;varying vec3 w;void main(){float ta=mod(C+35.-iQ.x*iQ.y,iQ.y),a=ta/iQ.y,tb=C-ta,em=ss(8.,10.,tb)*(1.-ss(iQ.z+.6,iQ.z+2.4,tb));vec3 o=iP.xyz+vec3(.5*ta*ta*.35+sin(iP.w+ta)*.3,2.6*ta*(1.-.2*a),0.);u=position.xy-vec2(0.,.5);s=vec4(iP.w,a,em*ss(0.,.12,a)*pow(max(1.-a,0.),.9)*.75,ss(iQ.z-3.2,iQ.z-1.,tb));float r=iP.w+ta*.2,z=mix(1.6,6.5,a)*iQ.w;w=o;vec4 v=viewMatrix*vec4(o,1.);v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*u*z;gl_Position=s.z<.004||length(v.xyz)>190.?vec4(2.,2.,2.,1.):projectionMatrix*v;s.x=r;}",w,24)})(),H=38,z=new Float32Array(H*4),G=new Float32Array(H*4),X=new Float32Array(H*4),Q=(()=>{let D=new us,ge=[],se=[],te=26;for(let pe=0;pe<=te;pe++)if(ge.push(-.5,pe/te,0,.5,pe/te,0),pe<te){let be=pe*2;se.push(be,be+1,be+2,be+2,be+1,be+3)}return D.setAttribute("position",new lt(ge,3)),D.setIndex(se),D.instanceCount=H,D.A=y(D,"iA",z,4,1),D.B=y(D,"iB",G,4,1),D.K=y(D,"iK",X,4,1),S(D,"attribute vec4 iA,iB,iK;varying vec3 u;varying vec4 s;varying vec3 w;vec3 P(float t){return mix(iA.xyz,iB.xyz,iK.w>1.5?mix(t,1.-(1.-t)*(1.-t),.5):t)+vec3(0.,iK.x*4.*t*(1.-t),0.);}void main(){float t=position.y,tr=iK.w>1.5?1.5:.95;w=P(t);vec3 a=(viewMatrix*vec4(w,1.)).xyz,b=(viewMatrix*vec4(P(t+.02),1.)).xyz;vec2 d=normalize(b.xy/-b.z-a.xy/-a.z+1e-6);float W=mix(iK.y,iK.z,pow(t,iK.w>1.5?.6:1.6));a.xy+=vec2(-d.y,d.x)*position.x*W;u=vec3(position.x*2.,t,distance(iA.xyz,iB.xyz));s=vec4((C-iA.w)/tr,(C-iB.w)/tr,iK.w,iK.x+iA.x*.13);gl_Position=C<iA.w||C>iB.w+tr?vec4(2.,2.,2.,1.):projectionMatrix*vec4(a,1.);}",`varying vec3 u;varying vec4 s;varying vec3 w;
void main(){float t=u.y,vis=ss(s.x,s.x-.10,t)*ss(s.y-.10,s.y,t);if(s.z>.5&&s.z<1.5){K=ss(1.,.2,abs(u.x))*step(s.y,0.)*.8;gl_FragColor=vec4(haze(vec3(.20,.03,.02),w-cameraPosition),K);}else{float dr=s.z>1.5?1.:0.,ly=t*u.z*.05,sp=dr>.5?2.6:4.2;float n=fb(vec2(u.x*mix(1.2,3.4,dr)+s.w,ly*mix(1.,.8,dr)-T*sp)),m=nn(vec2(u.x*6.+s.w,ly*5.-T*sp*3.4)),e=abs(u.x)+(n-.5)*mix(.35,1.5,t);float a=ss(1.,.15,e)*mix(1.,ss(.28,.68,n*.75+m*.4),mix(.25,.95,t))*vis*mix(.95,.58,t)*mix(1.,.85,dr)*ss(0.,.015,t);if(a<.01)discard;vec3 c=mix(vec3(.55,.64,.74),vec3(1.45,1.38,1.26),ss(.30,.72,n*.6+m*.45));K=a;gl_FragColor=vec4(haze(c,w-cameraPosition),a);}`,26)})(),Y=(D,ge,se,te,pe,be,bt,dt,xt=0)=>{z.set([ge.x,ge.y,ge.z,te],D*4),G.set([se.x,se.y,se.z,pe],D*4),X.set([be,bt,dt,xt],D*4)},ue=36,ee=new Float32Array(ue*16),fe=new Float32Array(ue*2),we=(()=>{let D=new us,ge=new li(2,2).rotateX(-hr/2);D.setAttribute("position",ge.attributes.position),D.setIndex(ge.index),D.instanceCount=ue;for(let se=0;se<4;se++){let te=new Float32Array(ue*4);D["M"+se]=y(D,"m"+se,te,4,1)}return D.K=y(D,"k",fe,2,1),S(D,"attribute vec4 m0,m1,m2,m3;attribute vec2 k;varying vec2 u;varying vec2 s;varying vec3 w;void main(){u=position.xz;s=k;vec4 p=mat4(m0,m1,m2,m3)*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}","varying vec2 u;varying vec2 s;varying vec3 w;void main(){float r=length(u);if(r>1.||r<.04)discard;float a=atan(u.y,u.x)/6.28318*s.x-T*s.y,f=fract(a),wd=.16/max(r,.12)*s.x/4.;float bl=ss(wd,0.,f)*.62+ss(.0,.02,f)*ss(wd*.34,wd*.10,f)*.5;vec3 c=s.x<5.&&r>.34?mix(vec3(.85,.30,.04),vec3(.85),step(.5,fract(r*3.3))):vec3(.05);float A=clamp(bl+.05,0.,.9)*ss(1.,.985,r);K=A;gl_FragColor=vec4(haze(c*.9,w-cameraPosition),A);",23)})(),We=new vt,ct=new vt,re=(D,ge,se,te,pe,be,bt,dt,xt=0)=>{ct.makeRotationFromEuler(new Mn(0,0,xt)).scale(Yt.set(be,be,be)).setPosition(se,te,pe),We.multiplyMatrices(ge,ct);for(let Gt=0;Gt<4;Gt++)we.geometry["M"+Gt].array.set(We.elements.slice(Gt*4,Gt*4+4),D*4);fe.set([bt,dt],D*2)},Ne=72,Ae=new Float32Array(Ne*4),Ze=new Float32Array(Ne*4),ce=0,Le=(()=>{let D=v(Ne);return D.A=y(D,"iA",Ae,4,1),D.B=y(D,"iB",Ze,4,1),S(D,"attribute vec4 iA,iB;varying vec2 u;varying vec4 s;void main(){u=position.xy*2.-vec2(0.,1.);s=iB;vec4 v=viewMatrix*vec4(iA.xyz,1.);v.xy+=u*iA.w*min(1.,-v.z/32.);v.z+=.8;gl_Position=iB.w<.01?vec4(2.,2.,2.,1.):projectionMatrix*v;}","varying vec2 u;varying vec4 s;void main(){float l=length(u);if(l>1.)discard;float a=pow(1.-l,2.6)+.8*pow(max(0.,1.-l*3.2),2.);K=min(1.,s.w*a);gl_FragColor=vec4(s.rgb*1.6,0.);",28)})(),Ue=(D,ge,se,te,pe,be)=>{ce>=Ne||be<.01||(Ae.set([D.x,D.y,D.z,ge],ce*4),Ze.set([se,te,pe,be],ce*4),ce++)},Fe=(D,ge)=>{let se=(D*1.15+ge)%1;return se<.12||se>.2&&se<.32?1:.06},Ke=S(v(1),"uniform mat4 B;uniform float V;varying vec2 u;varying vec3 w;void main(){u=vec2(position.x*2.,position.y);vec4 p=B*vec4(position.x*34.,0.,18.-position.y*92.,1.);p.y="+gs(c)+"+.05;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}","uniform float V;varying vec2 u;varying vec3 w;void main(){float y=u.y,x=abs(u.x),n=fb(w.xz*.55+T*.3),m=nn(w.xz*2.1-T*.6),v=.10+.62*y,a=ss(.13,.0,abs(x-v)-(n-.5)*.12)*(1.-y)+ss(.20+.1*y,.03,x+(n-.5)*.2)*step(.36,y)*ss(1.,.5,y)*.9;a=clamp(a*ss(.30,.66,n*.6+m*.5)*1.5,0.,.9)*V*ss(0.,.04,y);if(a<.01)discard;K=a;gl_FragColor=vec4(haze(vec3(.95,1.,1.02),w-cameraPosition),a);",18,{uniforms:{T:n,C:f,B:{value:new vt},V:{value:0}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),$e=4,ne=new Float32Array($e*4),_e=new Float32Array($e*4),j=(()=>{let D=v($e);return D.A=y(D,"iA",ne,4,1),D.B=y(D,"iB",_e,4,1),S(D,"attribute vec4 iA,iB;varying vec2 u;void main(){u=position.xy*2.-vec2(0.,1.);vec2 p=vec2(u.x*iB.x,u.y*iB.y);float c=cos(iA.w),s=sin(iA.w);gl_Position=iB.x<.1?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(iA.x+p.x*c+p.y*s+.9,.03,iA.z-p.x*s+p.y*c-.35,1.);}","varying vec2 u;void main(){vec2 a=1.-abs(u);float k=ss(0.,.28,a.x)*ss(0.,.10,a.y);gl_FragColor=vec4(0.,0.,0.,k*.62);",17,{polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})})(),me=document.createElement("canvas");me.width=512,me.height=256;{let D=me.getContext("2d");D.fillStyle="#000",D.fillRect(0,0,512,256),D.fillStyle="#fff",D.textAlign="center",D.textBaseline="middle";let ge='"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';D.font="italic 900 112px "+ge,D.fillText("119",126,70,236),D.font="900 104px "+ge,D.fillText("\uC18C\uBC29",384,70,236),D.save(),D.translate(256,196),D.font="900 92px "+ge;try{D.letterSpacing="26px"}catch{}D.fillText("\uC778\uCC9C\uC18C\uBC29",13,0,490),D.restore()}let Me=e(new As(me));Me.anisotropy=8;let je=t(new Ci({vertexColors:!0,envMap:l,envMapIntensity:.75,side:bn}),{key:"gear",u:{Tx:{value:Me}},vp:"attribute vec4 gm;varying vec4 vG;varying vec3 vQ;varying vec2 vU;",v:"vG=gm;vQ=position;vU=uv;",fp:"varying vec4 vG;varying vec3 vQ;varying vec2 vU;uniform sampler2D Tx;",c:`float rg=vG.x,mt=vG.w;{${Yv}}`,more:D=>{D.fragmentShader=D.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=rg;").replace("#include <metalnessmap_fragment>","float metalnessFactor=mt;").replace("#include <emissivemap_fragment>","if(vG.y>0.)totalEmissiveRadiance+=diffuseColor.rgb*vG.y*1.5*(vG.y<2.?1.:.12+step(fract(T*1.15+vG.y*2.3),.34));")}}),Oe=(D,ge)=>{let se=new ai(D,je,ge);return se.frustumCulled=!1,se.visible=!1,se.renderOrder=1,se.instanceMatrix.setUsage($i),i(se,1)},st=Kf(),it=Oe(qf(),6),ht=Oe(Yf(),4),B=Oe(Jf(),2),Ht=Oe(st.g,1),gt=Oe(Qf(),4),Rt=new xn,Te=new Mn(0,0,0,"YXZ"),Yt=new F,ke=new F,at=new F,R=new vt,A=(D,ge,se=0,te=0,pe=1)=>R.compose(D,Rt.setFromEuler(Te.set(se,ge,te)),Yt.set(pe,pe,pe)).clone(),q=(D,ge=!1)=>{let se=new Rn(D.map(te=>te.isVector3?te:new F(...te)),ge);return se.arcLengthDivisions=120,se.L=se.getLength(),se},ve=.8,he=q([[31,c,-88],[26,c,-120],[10,c,-156],[-10,c,-174],[-22,c,-160],[-16,c,-136],[-2,c,-112],[12,c,-89],[24,c,-78]],!0);h.L=h.getLength();let Ee=0;{let D=1e9;for(let ge=0;ge<200;ge++){he.getPointAt(ge/200,ke);let se=Xv(ke.x+8,ke.z+173);se<D&&(D=se,Ee=ge/200)}}let Ie=[Pt(104,52,122),Pt(50,10,186)],ae=[q([[46,27,62],[17,27,-6],[-8,52,-130],Ie[0]]),q([[74,40,76],[36,38,-24],[-4,92,-170],Ie[1]])],oe=[q([Ie[0],[-10,130,-250],[60,84,-70],[112,60,90]]),q([Ie[1],[-70,190,-260],[-96,96,-60],[-120,70,90]])],Pe=[[12.5,16],[13,16.4]],Je=[[40,-26,92],[46,22,84],[38,-14,134],[44,30,142]].map(([D,ge,se])=>Pt(D,ge,se)),U=[[49,27],[53,-29],[36,37]].map(([D,ge])=>{let se=Pt(D,ge,0);return se.y=ur(0,o(se.x,se.z)),se}),ie=Pt(57,-37,0);ie.y=ur(0,o(ie.x,ie.z))+2;let xe=(D,ge,se)=>Pt(D,ge,se),Se=new F,Be=(D,ge)=>{let se=D.getTangentAt(Ds(ge,0,1),at);return[na(se.x,se.z),se.y]},Ve=D=>{let ge=yu(D),se=D>5&&D<29.95,te=n.value;if(f.value=D,m.value.set(ur(0,ge.fire),ge.grow,ge.char,0),ce=0,g.visible=ge.fire>.01,C.visible=se,C.geometry.instanceCount=L,Q.visible=D>14.5&&D<29,Le.visible=O.visible=se,p.value=$t(16,20,D)*(1-$t(30,34,D)),ge.fire>.02){let pe=ge.fire*(.85+.15*nn(te*11)*nn(te*7.3));Ue(Pt(26,0,zn+6),44+30*ge.grow,1,.3,.05,.26*pe),Ue(Pt(26,-4,zn-4),22,1,.42,.1,.22*pe)}if(it.visible=ht.visible=j.visible=D>8&&D<29,it.visible){let pe=0,be=52-26*(D-10);[[0,0],[10.6,0],[18.4,1],[26.4,0]].forEach(([bt,dt],xt)=>{let Gt=Ds((105-(be+bt))/210,0,1);h.getPointAt(Gt,ke);let[wt]=Be(h,Gt),cn=Math.abs(ke.x)<98,hn=A(ke,wt,nn(te*9+xt)*.004,nn(te*7+xt*2)*.006,cn?1:.001);if((dt?ht:it).setMatrixAt(dt?0:pe++,hn),ne.set([ke.x,0,ke.z,wt],xt*4),_e.set(cn?dt?[1.25,2.1,0,0]:[1.55,4.3,0,0]:[0,0,0,0],xt*4),cn){let Gn=(Ii,Mi,Vn)=>Se.set(Ii,Mi,Vn).applyMatrix4(hn);dt||(Ue(Gn(1,2.85,3.1),1.9,.12,.36,1,1.5*Fe(te,xt*.3)),Ue(Gn(-1,2.85,3.1),1.9,1,.08,.05,1.3*Fe(te,xt*.3+.5)),Ue(Gn(1,2.8,-3.5),1.5,.12,.36,1,1.2*Fe(te,xt*.3+.5))),Ue(Gn(.7,dt?1.1:1.23,dt?1.8:3.9),.9,1,.95,.85,.8)}}),[[46,-9],[43,3.5],[43,-18]].forEach(([bt,dt],xt)=>{let Gt=$t(13.6+xt*.3,16.2+xt*.3,D),wt=Qi[[2,1,3][xt]],cn=Pt(bt+(1-Gt)*26,dt,mn.y+.1),hn=A(cn,na(Pt(wt[0],wt[1],0).x-Pt(bt,dt,0).x,Pt(wt[0],wt[1],0).z-Pt(bt,dt,0).z),0,0,Gt>.01&&D<28.2?1:.001);ht.setMatrixAt(1+xt,hn),D>14&&D<28&&(Y(18+xt,at.set(0,2.24,1.28).applyMatrix4(hn),Pt(wt[0]+.8*nn(te+xt),wt[1]+nn(te*1.3+xt),mn.y+1.6),16.5+xt*.3,wt[3]+.4,.5,.13,2.1),Ue(Se.set(0,1.7,-1).applyMatrix4(hn),.8,.12,.36,1,Fe(te,xt*.3)))}),U.forEach((bt,dt)=>{let xt=$t(12.2+dt*.3,14.4+dt*.3,D),Gt=1-$t(27.8,28.9,D);ke.copy(bt),ke.x+=(1-xt)*46,ke.z+=(1-xt)*8,ke.y=ur(0,o(ke.x,ke.z))+.05;let wt=A(ke,ap(-hr/2,na(qt.x-bt.x,qt.z-bt.z),$t(.75,1,xt)),0,0,ur(.001,xt>.01?1.1*Gt:0));it.setMatrixAt(3+dt,wt),xt>.01&&Ue(Se.set(0,3.3,3).applyMatrix4(wt),3,.12,.36,1,1.5*Fe(te,dt*.3)*Gt),D>14&&Y(15+dt,at.set(0,3.9,3.4).applyMatrix4(wt),xe(22,[9,0,-10][dt]+1.6*nn(te*.8+dt*2),zn-46+dt*5),15+dt*.15,24.7,7,.6,5)}),it.instanceMatrix.needsUpdate=ht.instanceMatrix.needsUpdate=j.geometry.A.needsUpdate=j.geometry.B.needsUpdate=!0}{let pe=$t(12.5,16.2,D),be=(D<12?D+Ns:D)-26,bt=D>=12?D<26?pe*Ee:rp(Ee,1,Ds($t(0,9.4,be),0,1)):be<9.5?rp(Ee,1,Ds($t(0,9.4,be),0,1)):0,dt=bt%1;he.getPointAt(dt,ke),ke.y=c+.05*nn(te*1.1);let xt=D>12.4&&D<16.4?nn(Ds((D-12.5)/3.7,0,1)*hr):be>0&&be<9.4?.5*nn(be/9.4*hr):0,[Gt]=Be(he,dt),wt=A(ke,Gt,-.025*xt,.012*nn(te*.9),ve);Ht.visible=!0,Ht.setMatrixAt(0,wt),Ht.instanceMatrix.needsUpdate=!0,Ht.M=wt,Ke.visible=xt>.03,Ke.material.uniforms.B.value.copy(wt),Ke.material.uniforms.V.value=$t(0,.5,xt),D>12.2&&D<29&&(Ue(Se.set(1.9,11.6,5).applyMatrix4(wt),2.6,.12,.36,1,1.5*Fe(te,.1)),Ue(Se.set(-1.9,11.6,5).applyMatrix4(wt),2.6,1,.08,.05,1.3*Fe(te,.6))),[[0,4,-8,13,1,9],[1,-7,-2,17,.6,6],[2,9,2,17,.6,6],[3,-2,-14,21,.55,5.5],[4,7,-18,21,.55,5.5]].forEach(([cn,hn,Gn,Ii,Mi,Vn],pi)=>Y(pi,ke.set(...st.M[cn]).applyMatrix4(wt),xe(21,hn+2.2*nn(te*.9+pi),zn+Gn+2*nn(te*.7+pi*2)),15+pi*.1,24.6+pi*.06,Ii,Mi,Vn))}if(B.visible=D>12.4&&D<29.9,B.visible)for(let pe=0;pe<2;pe++){let[be,bt]=Pe[pe],dt=25.5+pe*.35,xt=Ds((D-be)/(bt-be),0,1),Gt=1-(1-xt)**1.3,wt=Ds((D-dt)/(29.8-dt),0,1),cn=wt**1.8,hn=wt>0?oe[pe]:ae[pe],Gn=wt>0?cn:Gt;hn.getPointAt(Gn,ke);let[Ii]=Be(hn,Gn),Mi=na(qt.x-Ie[pe].x,qt.z-Ie[pe].z)+(pe?1.35:-.25),Vn=wt>0?$t(0,.35,wt):1-$t(.55,1,xt),pi=ap(Mi,Ii,Vn),Pi=1-Vn;ke.x+=nn(te*.8+pe)*.9*Pi,ke.y+=nn(te*1.1+pe*2)*.8*Pi;let Hn=A(ke,pi,.17*Vn*(wt>0,1)-.05*Pi,nn(te*.9+pe)*.03+(wt>0?.18*nn(wt*hr):-.1*nn(xt*hr)));B.setMatrixAt(pe,Hn),re(pe*2,Hn,...Zf,8.18,4,4.3*4),re(pe*2+1,Hn,...$f,1.67,4,13,hr/2-.35),Ue(Se.set(0,3.2,-10.5).applyMatrix4(Hn),1.6,1,.1,.06,1.4*Fe(te,pe*.4)),Ue(Se.set(.3,-.2,3.8).applyMatrix4(Hn),1.5,1,.96,.86,.9),pe?Y(6,ke.set(0,-.7,0).applyMatrix4(Hn),xe(25,-1,zn-14),15.6,24.4,0,3,19,2):Y(5,ke.set(.7,-.4,4.2).applyMatrix4(Hn),xe(20.5,6+2*nn(te),zn+9+3*nn(te*.8)),15.2,24.8,3,.5,4.6)}if(B.visible&&(B.instanceMatrix.needsUpdate=!0),gt.visible=D>12.6&&D<29.2,gt.visible&&(Je.forEach((pe,be)=>{let bt=$t(12.7+be*.2,15.6+be*.1,D)-$t(25.6+be*.15,28.9,D);ke.lerpVectors(ie,pe,bt),ke.x+=nn(te*.9+be*2)*.7,ke.y+=nn(te*1.3+be)*.5;let dt=A(ke,na(qt.x-pe.x,qt.z-pe.z),.06,0,bt>.01?1.4:.001);gt.setMatrixAt(be,dt),vu.forEach((wt,cn)=>re(4+be*8+cn,dt,wt[0],wt[1]+.08,wt[2],.78,2,21+cn)),Ue(Se.set(0,.5,0).applyMatrix4(dt),1.5,.12,.36,1,1.2*Fe(te,be*.25));let xt=at.set(0,-.3,2.4).applyMatrix4(dt).clone(),Gt=xe(20.5,[-9,9,-5,8][be]+1.5*nn(te*1.1+be),zn+[-10,-16,20,27][be]);Y(7+be,xt,Gt,15.2+be*.1,24.8,1.5,.4,3.6),Y(11+be,ie,at.set(0,-.3,0).applyMatrix4(dt),12.9,28.6,-5,.22,.22,1)}),gt.instanceMatrix.needsUpdate=!0),Q.visible=D>12.9&&D<29,we.visible=B.visible||gt.visible,we.visible){if(!B.visible)for(let pe=0;pe<4;pe++)fe.set([0,0],pe*2);for(let pe=0;pe<4;pe++)we.geometry["M"+pe].needsUpdate=!0;we.geometry.K.needsUpdate=!0}Q.visible&&(Q.geometry.A.needsUpdate=Q.geometry.B.needsUpdate=Q.geometry.K.needsUpdate=!0),ot.hook?.(D);for(let pe=ce;pe<Ne;pe++)Ze[pe*4+3]=0;return Le.visible=ce>0,Le.geometry.A.needsUpdate=Le.geometry.B.needsUpdate=!0,ge};for(let D=0;D<H;D++)Y(D,Se,Se,99,99,0,0,0);let ot={mat:je,jet:Y,light:Ue,blink:Fe,hook:null,boat:Ht};return{step:Ve,Fi:m,wet:p,kit:ot,all:[g,C,O,Q,we,Le,Ke,j,it,ht,B,Ht,gt]}}var{min:uo,max:Ic,sin:lo,cos:Mu,atan2:ia,hypot:Su,PI:bu}=Math,wu=(i,e,t)=>{let n=uo(1,Ic(0,(t-i)/(e-i)));return n*n*(3-2*n)},Au=(i,e,t)=>i+(e-i)*t,co=.217,ho=.976,Zv=8.4,$v=17,hp=(i,e,t)=>{let n=7.2+t.ph*5.7%1*1.3,s=l=>{let c=Ic(0,l-n);return Zv*(c<1?c*c/2:c-.5)},r=s($v),a=i<5?i+Ns:i;return a>25.5?e?[r*.5*(1-wu(25.5,35.5,a)),-1]:[0,1]:[uo(r,s(i)),1]},up=(i,e,t,n)=>{let s=i.x0,r=i.z0,a=s-5,l=3.7+i.ph*3.1%1*1.5,c=t(a)+l,o=Su(a-s,c-r);if(e<o){let f=e/o;n.x=Au(s,a,f),n.z=Au(r,c,f),n.ry=ia(a-s,c-r)}else n.x=a-(e-o),n.z=t(n.x)+l,n.ry=-bu/2;let h=Su(n.x-4,n.z-17.5),u=uo(5.2,Su(s-4,r-17.5)+e);if(h<u){let f=u/Ic(h,.05);n.x=4+(n.x-4)*f,n.z=17.5+(n.z-17.5)*f}return n};function dp({crowd:i,put:e,keep:t,lit:n,show:s,T:r,set:a,done:l,clips:c,weak:o}){let h=mn.y,{mat:u,jet:f,light:p,blink:m}=s.kit,b=[],x=new vt,d=new xn,v=new Mn(0,0,0,"YXZ"),y=new F(1,1,1),_=new F,E=new F;{let ce=[],Ue=[0,16,32,47,50];for(let $e=0;$e<4;$e++)for(let ne=0;ne<72;ne++){let _e=(it,ht)=>[mn.x+Mu(ht)*it,h+(it>49?-.6:.1),mn.z+lo(ht)*it],j=ne/72*2*bu,me=(ne+1)/72*2*bu,Me=_e(Ue[$e],j),je=_e(Ue[$e+1],j),Oe=_e(Ue[$e+1],me),st=_e(Ue[$e],me);ce.push(...Me,...Oe,...je,...Me,...st,...Oe)}let Fe=new Ot;Fe.setAttribute("position",new lt(ce,3)),Fe.computeVertexNormals(),Fe.setAttribute("color",new lt(new Float32Array(ce.length).fill(1),3));let Ke=new Xt(Fe,n(new Xn({vertexColors:!0}),{key:"yard",c:`vec2 p_=vW.xz-vec2(${mn.x.toFixed(2)},${mn.z.toFixed(2)});float l_=length(p_),a_=atan(p_.y,p_.x),f_=clamp(fwidth(l_)*2.,0.,1.);vec2 g_=abs(fract(vec2(vW.x*.5+step(.5,fract(vW.z*.5))*.5,vW.z))-.5);float j_=max(smoothstep(.47,.495,g_.x),smoothstep(.45,.49,g_.y))*(1.-f_);vec3 s_=mix(vec3(.30,.285,.26),vec3(.40,.385,.355),nn(vW.xz*.4)*.6+hh(floor(vec2(vW.x*.5+step(.5,fract(vW.z*.5))*.5,vW.z)))*.4);s_*=1.-.42*j_;s_=mix(s_,vec3(.17,.17,.175),smoothstep(.35,.1,abs(l_-45.))+smoothstep(.25,.05,abs(l_-20.)));s_=mix(s_,vec3(.60,.07,.04),smoothstep(.30,.1,abs(l_-43.6))*.9);
float w_=smoothstep(.35,.75,nn(vW.xz*.16+3.)*.7+nn(vW.xz*.5)*.3)*Wt;s_*=1.-.5*w_;diffuseColor.rgb=s_*(.86+.26*nn(vW.xz*6.));`,fp:"uniform float Wt;",u:{Wt:s.wet}}));e(Ke),Ke.renderOrder=2,b.push(Ke)}let S=(ce,Le)=>{let Ue=new ai(ce,u,Le);return Ue.frustumCulled=!1,Ue.instanceMatrix.setUsage($i),Ue.renderOrder=1,e(Ue),b.push(Ue),Ue},g=[[57,-7.5,0],[60,.5,1],[55,9,1],[52,-15,3],[64,14,4],[66,-12,0],[45,21.5,4],[62,5.5,2],[49,-2.5,2],[58,-19,3]],w=[[61,-3.5,2],[68,-2.2,1],[53,4.5,2],[59,11,4],[63,-9.5,0],[67,8.5,4],[56,-12,3]],L=[[66,-17,0],[60,20,0],[70,12,0]],C=ce=>Le=>{let[Ue,Fe,Ke]=ce[Le],$e=Pt(Ue,Fe,h+.1),ne=Qi[Ke],_e=Pt(ne[0],ne[1],h+.1);return{p:$e,ry:ia(_e.x-$e.x,_e.z-$e.z),k:Ke,ph:Le*.618%1,f:_e,t0:16.4+Le*.37%1*.8,c:["#bbb","#555"]}},O=i("droid1",6,C(g)),H=i("droid2",4,ce=>C(g)(ce+6)),z=i("dogbot",w.length,C(w)),G=i("carrier",3,C(L)),X=S(jf(),10),Q=S(tp(),w.length),Y=S(ip(),3),ue=S(sp(),Qi.length);Qi.forEach(([ce,Le],Ue)=>{x.compose(Pt(ce,Le,h+.1),d.setFromEuler(v.set(0,Ue*1.7,0)),y.set(1,1,1).multiplyScalar(Ue===2?.8:1)),ue.setMatrixAt(Ue,x)}),y.set(1,1,1);let ee=["w1","m2","k1","w3","m3","k2"].map((ce,Le)=>i(ce,1,()=>({j:Le,ph:Le*.17,c:[["#a8502f","#39424d"],["#50657a","#3a3a3c"],["#c9a13a","#4a5560"],["#7b8b5a","#50483f"],["#8e8a84","#2f3640"],["#b9605a","#44505c"]][Le]}))),fe=i("droid1",2,ce=>({j:ce?6.6:-1.3,ph:ce*.4})),we=new Rn([[21,9],[33,7.5],[46,12.5],[60,24],[78,34]].map(([ce,Le])=>Pt(ce,Le,h+.1)));we._L=we.getLength();let We=(()=>{let ce=[],Le=[Pt(50,22,h+.5),Pt(54,-24,h+.5)];[...O.U,...H.U].forEach(($e,ne)=>{let _e=Le[$e.k===0||$e.k===3?1:0],j=new F(-.13,1.03,.02).applyAxisAngle(new F(0,1,0),$e.ry).add($e.p),me=new F(-.25,.06,-2.2).applyAxisAngle(new F(0,1,0),$e.ry).add($e.p),Me=_e.clone().lerp(me,.35),je=_e.clone().lerp(me,.7);Me.y=je.y=h+.15,Me.x+=lo(ne*2.1)*2.4,je.z+=Mu(ne*1.7)*2,ce.push(new Ts(new Rn([_e,Me,je,me,me.clone().lerp(j,.55).setY(h+.38),j]),o?20:34,.045,5))});let Ue=ar(ce),Fe=Ue.attributes.position.count;ce.forEach($e=>$e.dispose()),Ue.setAttribute("color",new lt(Float32Array.from({length:Fe*3},($e,ne)=>[.55,.42,.2][ne%3]),3));let Ke=e(new Xt(Ue,n(new Xn({vertexColors:!0}),{key:"stone"})));return Ke.renderOrder=1,b.push(Ke),Ke})(),ct=[O,H,z,G,...ee,fe],re=c.droid1.run,Ne=c.droid1.aim,Ae=new F,Ze=(ce,Le,Ue,Fe,Ke,$e,ne)=>{ce.b.setXYZW(Le,Ue.y,Ue.f,Fe-Math.floor(Fe),ne),ce.c.setXYZW(Le,Ke.y,Ke.f,$e-Math.floor($e),0)};return{all:b,step(ce,Le){let Ue=r.value,Fe=ce>14.8&&ce<28.4&&Le;for(let j of b.slice(1))j.visible=Fe;ue.visible=ce>8&&ce<33;for(let j of ct)j.o.visible=Fe,j.shade&&(j.shade.visible=Fe);if(!Fe)return;let Ke=(j,me,Me,je,Oe)=>{let st=wu(me.t0,me.t0+2.4,ce),it=(1-st)*17,ht=st<1&&st>0?uo(1,(1-st)*6):0;_.copy(me.p),_.x+=co*it,_.z+=ho*it;let B=Oe.off[me.k],Ht=Au(me.ry,ia(-co,-ho),ht)+(ht?0:lo(Ue*.7+me.ph*9)*.05);a(j.o,Me,_.x,_.y,_.z,Ht,1);let gt=ce*Oe.hz+me.ph,Rt=Oe.hold;if(Ze(j,Me,Oe.run,gt,Rt,Ue/(Rt.d||1)+me.ph,1-ht),j.b.needsUpdate=j.c.needsUpdate=!0,je){if(x.compose(_,d.setFromEuler(v.set(Oe.lean*ht,Ht,0)),y),je.setMatrixAt(Oe.i0+Me,x),Ae.set(...Oe.noz).applyMatrix4(x),ht<.05){let Te=me.f,Yt=1+.8*lo(Ue*1.3+me.ph*8);f(Oe.j0+Me,Ae,E.set(Te.x+lo(Ue*1.7+me.ph*20)*1.1,Te.y+Yt,Te.z+Mu(Ue*1.4+me.ph*11)*.8),me.t0+2.3,B,1.1,.09,1.7)}p(E.set(...Oe.lamp).applyMatrix4(x),.55,.12,.36,1,1.1*m(Ue,me.ph))}},$e=Qi.map(j=>j[3]+.5),ne={run:re,hold:Ne,hz:2.1,lean:.16,noz:ep,lamp:[0,1.5,-.15],off:$e};O.U.forEach((j,me)=>Ke(O,j,me,X,{...ne,i0:0,j0:21})),H.U.forEach((j,me)=>Ke(H,j,me,X,{...ne,i0:6,j0:27})),z.U.forEach((j,me)=>Ke(z,j,me,Q,{run:c.dogbot.run,hold:c.dogbot.idle,hz:3.4,lean:0,noz:np,lamp:[0,.76,-.36],off:$e,i0:0,j0:31})),G.U.forEach((j,me)=>{let Me=wu(j.t0,j.t0+3,ce),je=(1-Me)*15;_.copy(j.p),_.x+=co*je,_.z+=ho*je,a(G.o,me,_.x,_.y,_.z,ia(-co,-ho)+.3*(me-1),1),Ze(G,me,c.carrier.walk,je*.5+.1,c.carrier.walk,.1,0),x.compose(_,d.setFromEuler(v.set(0,ia(-co,-ho)+.3*(me-1),0)),y),Y.setMatrixAt(me,x)}),G.b.needsUpdate=G.c.needsUpdate=!0;let _e=(j,me,Me)=>{let je=(ce-17.6)*2.7-me.j*1.9+3,Oe=uo(.999,Ic(0,je/we._L));we.getPointAt(Oe,_);let st=we.getTangentAt(Oe,E),it=me.j%2?.6:-.5;a(j.o,Me,_.x+st.z*it,_.y,_.z-st.x*it,ia(st.x,st.z),Oe>0&&Oe<.998?j===ee[2]||j===ee[5]?.95:1:.001);let ht=j.main;Ze(j,Me,ht,je/1.75+me.ph,ht,0,0),j.b.needsUpdate=j.c.needsUpdate=!0,j.o.instanceMatrix.needsUpdate=!0};ee.forEach(j=>_e(j,j.U[0],0)),fe.U.forEach((j,me)=>_e(fe,j,me));for(let j of[O,H,z,G])j.o.instanceMatrix.needsUpdate=!0;X.instanceMatrix.needsUpdate=Q.instanceMatrix.needsUpdate=Y.instanceMatrix.needsUpdate=!0}}}At.tonemapping_pars_fragment=At.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 color){vec3 c=pow(max(AgXToneMapping(color),0.),vec3(1./2.2));float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.22),0.);c=mix(c,c*c*(3.-2.*c),.62);return pow(c,vec3(2.2));}");var fp={alphaToCoverage:!0,blending:Ul,blendSrc:$a,blendDst:Za,blendSrcAlpha:Za,blendDstAlpha:$a},dn=Math.PI*2,{sin:yt,cos:Bt,abs:Os,min:Bs,max:Zn,floor:fi,sqrt:Jv,PI:Yn}=Math,zs=(i,e,t)=>Bs(t,Zn(e,i)),Jn=(i,e,t)=>i+(e-i)*t,Vt=(i,e,t)=>{let n=zs((t-i)/(e-i),0,1);return n*n*(3-2*n)},Pc=7,zt=()=>(Pc=Pc*16807%2147483647,Pc/2147483647),Re=(i,e)=>i+(e-i)*zt(),sn=i=>i[fi(zt()*i.length)],go=(i,e)=>{let t=yt(i*127.1+e*311.7)*43758.5453;return t-fi(t)},Cu=(i,e)=>{let t=fi(i),n=fi(e),s=i-t,r=e-n,a=s*s*(3-2*s),l=r*r*(3-2*r);return Jn(Jn(go(t,n),go(t+1,n),a),Jn(go(t,n+1),go(t+1,n+1),a),l)},yi=(i,e,t=4)=>{let n=.5,s=0;for(let r=0;r<t;r++)s+=n*Cu(i,e),i=i*2.03+11.3,e=e*2.03+5.7,n*=.5;return s},$n=new mt,pp=i=>($n.set(i),[$n.r,$n.g,$n.b]),xp=i=>`vec3(${i.map(e=>e.toFixed(4)).join()})`,pr=new F(-.8,.46,.3).normalize(),ra=xp(pr.toArray()),Us={value:0},fo="float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}",dr=`vec3 air(vec3 n){float s=max(dot(n,${ra}),0.);return mix(vec3(.50,.66,.86),vec3(1.02,.90,.72),s*s*s);}
vec3 haze(vec3 c,vec3 d){float L=length(d),k=.0021*d.y,I=abs(k)>1e-3?(1.-exp(-k))/k:1.,f=1.-exp(-.00024*L*I);return mix(c,air(d/L),f);}`,sa=`uniform highp sampler2D shA;uniform highp sampler2D shB;uniform mat4 mA;uniform mat4 mB;
float tap(highp sampler2D t,vec3 q,vec2 o){return step(q.z,texture2D(t,q.xy+o).r);}
float shade(vec3 w){vec3 q=(mA*vec4(w,1.)).xyz;if(q.x>.003&&q.x<.997&&q.y>.003&&q.y<.997&&q.z<1.){vec2 r=vec2(.00055,-.00022);return .25*(tap(shA,q,r)+tap(shA,q,-r)+tap(shA,q,r.yx)+tap(shA,q,-r.yx));}
 q=(mB*vec4(w,1.)).xyz;if(q.x<.003||q.x>.997||q.y<.003||q.y>.997||q.z>1.)return 1.;vec2 r=vec2(.0005,-.0002);return .25*(tap(shB,q,r)+tap(shB,q,-r)+tap(shB,q,r.yx)+tap(shB,q,-r.yx));}`,po=-1.6,_p=i=>yt(i*.014)*16,vp=i=>Jn(64,30,Vt(-40,-210,i))+yt(i*.045)*5,yp=(i,e)=>{let t=Zn(e,-300),n=Os(i-_p(t))-vp(t),s=Vt(6,-10,n)*Vt(-33,-42,e)*Vt(-262,-240,e),r=Vt(0,190,n)*Vt(-20,-110,e)*Vt(-900,-420,e);return Jn(r*(8+34*yi(i*.009,e*.009))+yi(i*.05+9,e*.05)*2.4*Vt(-30,-60,e),-5,s)-Vt(-28,-34,e)*.1};mn.y=yp(mn.x,mn.z)+.4;var Ri=(i,e)=>Jn(yp(i,e),mn.y,Vt(112,74,Math.hypot(i-mn.x,e-mn.z))),kn=[[[-46,27],[-24,22],[-6,17],[10,18],[30,24],[50,21]],[[-52,2],[-30,6],[-10,1],[8,-4],[28,1],[54,8]],[[-13,44],[-9,30],[-4,16],[-7,2],[-5,-10],[-2,-18.4]],[[24,46],[17,30],[12,14],[16,-2],[11,-11],[7,-18.4]],[[-60,-19],[-34,-23],[-8,-25],[18,-24],[42,-20],[64,-17]]].map(i=>new Rn(i.map(([e,t])=>new F(e,0,t)))),mo=new Rn([[105,-12],[84,-15],[64,-17],[42,-20],[18,-24],[-8,-25],[-34,-23],[-60,-19],[-84,-16],[-105,-14]].map(([i,e])=>new F(i,0,e))),mp=[[[-20,24],[-12,27],[-14,36],[-24,30]],[[12,7],[22,9],[24,-3],[18,-7],[12,2]],[[-24,-2],[-14,-6],[-16,-16],[-27,-12]],[[-4,10],[-10,9],[-14,13],[-5,13]]].map(i=>new Rn(i.map(([e,t])=>new F(e,0,t)),!0)),Tu=new Rn([[-70,-29],[-30,-30],[0,-30.5],[34,-29.5],[72,-27]].map(([i,e])=>new F(i,0,e))),gp=[[[-260,52,-190],[-90,44,-150],[10,50,-170],[110,62,-210],[300,84,-260]],[[700,190,-900],[260,150,-560],[20,128,-430],[-180,140,-520],[-700,210,-860]],[[60,260,-1700],[40,220,-1150],[-10,120,-560],[-60,62,-200],[-190,46,-60]]].map(i=>new Rn(i.map(e=>new F(...e)))),ji=(i,e,t,n=10,s=!1)=>new Qn(i,e,t,n,1,s),Fs=(i,e,t)=>new Xi(i,e,t),fr=()=>new Promise(i=>setTimeout(i)),Eu=async(i,e={})=>{let t=await fetch(i);if(!t.ok)throw new Error("\uC720\uD1A0\uD53C\uC544 \uADF8\uB9BC "+t.status);let n=new Cn(await createImageBitmap(await t.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}));return n.flipY=!1,n.colorSpace=Tn,Object.assign(n,e),n.needsUpdate=!0,n};async function yS(i,e={}){let t=M=>new URL("../assets/utopia/"+M+"?v=2",import.meta.url).href,n=e.stop||(()=>!1),[s,r,a,l]=await Promise.all([Wf(t("actors.bin")),Eu(t("sky.webp")),Eu(t("trees.webp"),{anisotropy:2}),Eu(t("leaf.webp"),{anisotropy:2})]);if(n())return null;let c=matchMedia("(pointer: coarse)").matches,o=(navigator.deviceMemory||8)<4,h=o?.6:1;Pc=7;let u=new Tc({canvas:i,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});u.outputColorSpace=Tn,u.toneMapping=Yr,u.toneMappingExposure=1.42;let f=new Br,p=new Nn(50,1,1.5,12e3),m=[s.tex,r,a,l],b=M=>(m.push(M),M),x=(M,N)=>(M.renderOrder=N,M),d=(M,...N)=>(N.forEach(V=>M.layers.enable(V)),f.add(M),M.updateMatrixWorld(),M),v=b(new hs(new Uint8Array([255,255,255,255]),1,1));v.needsUpdate=!0;let y={shA:{value:v},shB:{value:v},mA:{value:new vt},mB:{value:new vt}},_=(M,N={})=>(M.onBeforeCompile=V=>{Object.assign(V.uniforms,y,{T:Us},N.u),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float T;${N.vs?sa+"varying float vSd;":""}${N.vp||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${N.v||""}`).replace("#include <fog_vertex>",`vec4 w_=vec4(transformed,1.);
#ifdef USE_INSTANCING
w_=instanceMatrix*w_;
#endif
vW=(modelMatrix*w_).xyz;${N.vs?`vSd=shade(vW+${N.off||"vec3(0.)"});`:""}`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float T;${fo}${dr}${N.vs?"varying float vSd;":sa}${N.fp||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${N.c||""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float sd=${N.vs?"vSd":`shade(vW+${N.off||"vec3(0.)"})`};reflectedLight.directDiffuse*=sd;reflectedLight.directSpecular*=sd;${N.l||""}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);`),N.flat&&(V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")),N.more?.(V)},M.customProgramCacheKey=()=>N.key||"lit",b(M)),E=_(new Xn({vertexColors:!0}),{key:"stone",c:"diffuseColor.rgb*=.72+.34*nn(vW.xz*5.+vW.y*4.)+.24*nn(vW.xz*23.+vW.y*19.);"}),S=b(new Sn({side:In,depthWrite:!1,uniforms:{K:{value:r},T:Us},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D K;uniform float T;varying vec3 d;${fo}${dr}
// \uD589\uC131\uC740 \uD558\uB298 \uB108\uBA38\uC5D0 \uC788\uC5B4 \uD558\uB298\uBE5B \uC704\uC5D0 \uBC1D\uC740 \uCABD\uB9CC \uB354\uD574\uC9C0\uACE0, \uC5B4\uB450\uC6B4 \uCABD\uC740 \uD558\uB298\uC0C9 \uADF8\uB300\uB85C\uB2E4
vec3 pl(vec3 c,vec3 v,vec3 at,float r,vec3 a,vec3 b,float ring,float sd){vec3 X=normalize(cross(at,vec3(0,1,0))),Y=cross(X,at);float z=dot(v,at);if(z<.5)return c;vec2 q=vec2(dot(v,X),dot(v,Y))/z/r;float l=length(q),e0=0.,bk=1.;vec2 w=mat2(.94,-.34,.34,.94)*q;
 if(ring>0.){float e=length(vec2(w.x,w.y*4.4));e0=smoothstep(1.32,1.38,e)*smoothstep(2.3,2.24,e)*(.35+.65*nn(vec2(e*26.,1.)))*(1.-.85*smoothstep(.035,.0,abs(e-1.88)));bk=step(w.y,0.);}
 if(l<1.02){vec3 N=vec3(q,sqrt(max(0.,1.-l*l)));float lt=max(0.,dot(N,normalize(vec3(-.74,.42,.42)))),s=nn(vec2(w.y*11.+nn(w*3.+sd)*1.1,sd)),k=nn(w*5.+sd)*.55+nn(w*13.)*.3+nn(w*31.)*.15;vec3 m=ring>0.?mix(a,b,s*.8+.2*k):mix(a,b,smoothstep(.3,.7,k));if(ring>0.)lt*=1.-.55*smoothstep(.10,.0,abs(w.y+.12))*step(abs(w.x),1.);c+=m*lt*(1.-.25*l*l)*smoothstep(1.02,.985,l);}
 if(ring>0.)c+=vec3(.80,.72,.60)*e0*.46*(l<1.?bk:1.);return c;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,${ra}),0.);vec3 c=mix(air(v),vec3(.235,.44,.80),1.-exp(-y*5.2));c=mix(c,vec3(.055,.17,.47),smoothstep(.12,.95,y));
 c=pl(c,v,normalize(vec3(.17,.335,-1.)),.082,vec3(.62,.50,.38),vec3(.42,.30,.22),1.,3.);c=pl(c,v,normalize(vec3(-.11,.40,-1.)),.021,vec3(.50,.50,.52),vec3(.28,.29,.33),0.,9.);c=pl(c,v,normalize(vec3(-.47,.30,-1.)),.034,vec3(.34,.46,.48),vec3(.20,.29,.36),0.,5.);
 float e=degrees(asin(clamp(v.y,0.,1.))),a=degrees(atan(v.x,-v.z));vec2 q=vec2(a/124.+.5+sin(T*.0035)*.035,pow(max(e-1.,0.)/49.,.8));if(q.x>0.&&q.x<1.&&q.y<1.&&e>1.){vec4 k=texture2D(K,q);float g=k.r*1.5;vec3 cc=mix(vec3(.34,.42,.56),vec3(1.34,1.26,1.13),smoothstep(.42,1.12,g));cc=mix(cc,air(v),.62*exp(-e*.16));c=mix(c,cc,k.a*.96*smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x)*smoothstep(1.,.9,q.y));}
 c+=vec3(1.,.86,.62)*(pow(s,7.)*.16+pow(s,420.)*3.);gl_FragColor=vec4(v.y<0.?mix(c,vec3(.17,.20,.12),smoothstep(0.,-.06,v.y)*step(length(d),900.)):c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),g=d(new Xt(new ln(9e3,40,24),S),1);g.renderOrder=9,g.frustumCulled=!1;let w=new Kr(u),L=new Br;L.add(new Xt(new ln(100,40,24),S));let C=b(w.fromScene(L,0,.1,200)),O=C.texture;w.dispose();let H=new Wa("#ffe4bd",4.3);H.position.copy(pr).multiplyScalar(100);let z=new Va("#a6c6f2","#66683f",1.35);if(H.layers.enableAll(),z.layers.enableAll(),f.add(H,H.target,z),await fr(),n())return vs();let G=(M,N,V,I,W,P)=>{let $=new Float32Array((M+1)*(N+1)*3),de=new Float32Array($.length),le=[];for(let He=0;He<=N;He++)for(let Ye=0;Ye<=M;Ye++){let nt=I(He/N),Ut=V(Ye/M*2-1,He/N),_t=(He*(M+1)+Ye)*3;if($[_t]=Ut,$[_t+1]=W(Ut,nt),$[_t+2]=nt,Ye<M&&He<N){let Mt=_t/3,Tt=Mt+M+1;le.push(Mt,Mt+1,Tt,Tt,Mt+1,Tt+1)}}let ye=new Ot;ye.setAttribute("position",new Dt($,3)),ye.setIndex(le),ye.computeVertexNormals(),ye.attributes.normal.getY(0)<0&&(ye.setIndex(le.map((He,Ye)=>le[Ye-Ye%3+[0,2,1][Ye%3]])),ye.computeVertexNormals());for(let He=0;He<$.length;He+=3)P($n,$[He],$[He+1],$[He+2],ye.attributes.normal.getY(He/3)),de.set([$n.r,$n.g,$n.b],He);return ye.setAttribute("color",new Dt(de,3)),ye},X=(M,N)=>{let V=1,I=0,W=M*88e-5+yi(M*.0016,N*.0016,2)*.55,P=N*88e-5;for(let $=0;$<7;$++){let de=1-Os(Cu(W,P)*2-1);I+=V*de*de*($?.55+.6*I:1),W=W*2.07+3.1,P=P*2.07+7.7,V*=.44}return I/2.2},Q=(M,N)=>-12+(X(M+700,N)*1900+60)*Vt(-1900,-4300,N)*Jn(.42,1.05,Vt(150,2100,Os(M+260))),Y=new mt("#4b5a34"),ue=new mt("#38472a"),ee=new mt("#6d6a68"),fe=new mt("#dfe4ea"),we=_(new Xn({vertexColors:!0}),{key:"rough",c:"float r_=nn(vW.xz*.018)*.5+nn(vW.xz*.061+vW.y*.02)*.3+nn(vW.xz*.19)*.2;diffuseColor.rgb*=.62+.76*r_;"});if(x(d(new Xt(G(o?110:170,o?44:64,M=>M*5600,M=>-1750-3900*M,Q,(M,N,V,I,W)=>{let P=yi(N*.008,I*.008);M.copy(Y).lerp(ue,P).lerp(ee,Zn(Vt(.86,.7,W),Vt(420,760,V+P*200))).lerp(fe,Vt(640,900,V+P*420)*Vt(.5,.74,W))}),we),1),8),x(d(new Xt(G(100,84,(M,N)=>Math.sign(M)*Os(M)**1.5*Jn(520,2600,N),M=>-18-2300*M**2,Ri,(M,N,V,I,W)=>{let P=yi(N*.06,I*.06),$=yi(N*.013+4,I*.013);M.set("#62733e").lerp(new mt("#46562f"),P).lerp(new mt("#7d7d48"),$*.5).lerp(new mt("#8b7d5d"),Vt(.15,-1.1,V))}),_(new Xn({vertexColors:!0}),{key:"land",c:"float r_=nn(vW.xz*.35)*.5+nn(vW.xz*1.3)*.3+nn(vW.xz*4.)*.2;diffuseColor.rgb*=.66+.68*r_;"})),2),5),await fr(),n())return vs();let We=b(new Sn({transparent:!0,depthWrite:!1,side:bn,uniforms:{T:Us},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=position;p.x*=mix(1.25,.72,uv.y);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`uniform float T;varying vec2 u;varying vec3 w;${fo}${dr}
void main(){float k=nn(vec2(u.x*26.,u.y*3.+T*.42))*.45+nn(vec2(u.x*64.,u.y*9.+T*.9))*.35+nn(vec2(u.x*9.,u.y*1.4+T*.25))*.2,e=smoothstep(0.,.35,u.x+k*.18-.09)*smoothstep(1.,.65,u.x-k*.18+.09),m=smoothstep(.22,0.,u.y);vec3 c=mix(vec3(.42,.52,.62),vec3(1.,.96,.9),smoothstep(.25,.75,k));gl_FragColor=vec4(haze(c,w-cameraPosition),e*mix(.25+.75*smoothstep(.3,.62,k),.5,m)*smoothstep(0.,.1,u.y)*smoothstep(1.,.985,u.y)*.9);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),ct=(M,N,V,I,W,P=0)=>{let $=new Xt(new li(I,W),We);$.position.set(M,N,V),$.rotation.y=P,d($,1)},re={value:new Wt(0,0,0,0)},Ne=_(new Ci({vertexColors:!0,envMap:O,envMapIntensity:.62,roughness:.6,metalness:0}),{key:"fac",vp:"attribute vec3 fa;varying vec3 vF;",v:"vF=fa;",fp:"varying vec3 vF;float gz=0.,ga=0.,wl=0.;vec3 gE=vec3(0.);uniform vec4 Fi;",off:"vec3(0.)",c:`if(vF.z>.5){float v=vF.y/3.6,u=vF.x/3.1,fv=fwidth(v),fu=fwidth(u),f=fract(v),far=smoothstep(.35,.95,fv),id=hh(vec2(vF.z,3.));
  float slab=mix(smoothstep(.80-fv,.80+fv,f)+smoothstep(.05+fv,.05-fv,f),.24,far),fin=mix(smoothstep(.43-fu,.43+fu,abs(fract(u)-.5)),.14,smoothstep(.35,.95,fu)),under=mix(smoothstep(.80,.42,f),.72,far);
  float big=nn(vec2(u*.11,v*.07)+vF.z*7.),cell=hh(floor(vec2(u,v))+vF.z),g=smoothstep(.60,.66,nn(vec2(u*.10+vF.z*9.,floor(v/4.)*1.7)))*smoothstep(.12,.3,fract(v/4.))*(.55+.45*cell),tech=smoothstep(.93,.96,fract(v/17.+id));
  float wall=max(max(slab,fin*.6),tech*.85);vec3 gl=mix(vec3(.10,.145,.17),vec3(.20,.26,.29),big)*(.72+.56*mix(cell,.5,far));gz=(1.-wall)*(1.-g);
  vec3 wc=diffuseColor.rgb*(.86+.2*big)*(1.-.25*tech);vec3 gr=mix(vec3(.030,.050,.016),vec3(.115,.155,.048),mix(cell,.5,far));diffuseColor.rgb=mix(mix(gl*under,wc,wall),gr,g);ga=max(.0,1.-under)*(1.-wall)+g*.3;wl=wall;${op}}
 else{diffuseColor.rgb*=.84+.3*nn(vW.xz*.5+vW.y*.7);vec3 dn=normalize(cross(dFdx(vW),dFdy(vW)));if(dn.y<-.8){vec2 g_=abs(fract(vW.xz/3.2)-.5);float aa=fwidth(vW.x/3.2)+fwidth(vW.z/3.2),ln=max(smoothstep(.48-aa,.49,g_.x),smoothstep(.48-aa,.49,g_.y))*(1.-smoothstep(.2,.6,aa));diffuseColor.rgb=vec3(.50,.50,.60)*(1.-.45*ln);gE+=vec3(.9,.78,.55)*.5*smoothstep(.07,.05,length(g_))*(1.-smoothstep(.1,.4,aa));}}`,l:"float oc=1.-.6*ga;reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=oc*mix(.55,1.,sd);reflectedLight.directDiffuse*=1.-.45*ga;totalEmissiveRadiance+=gE;",u:{Fi:re},more:M=>{M.fragmentShader=M.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.10,gz);").replace("#include <metalnessmap_fragment>","float metalnessFactor=gz*.82;")}}),Ae=(M,N,V,I=1)=>{let W=M.attributes.position,P=M.attributes.uv,$=W.count,de=new Float32Array($*3),le=new Float32Array($*3);$n.set(N);for(let ye=0;ye<$;ye++)de.set([(P?P.getX(ye):0)*I,W.getY(ye),V],ye*3),le.set([$n.r,$n.g,$n.b],ye*3);return M.setAttribute("fa",new Dt(de,3)),M.setAttribute("color",new Dt(le,3)),M.deleteAttribute("uv"),M.index?M.toNonIndexed():M},Ze=[],ce=[],Le=(M,N,V,I,W=0)=>M.forEach(P=>{P.rotateY(W),P.translate(N,V,I),Ze.push(P)}),Ue=(M,N,V,I,W,P=1)=>ce.push([M,N,V,I,W,P]),Fe=(M,N,V,I,W,P)=>{let $=[],de=[],le=[];for(let Ce=0;Ce<=V;Ce++){let He=Ce/V,Ye=I(He),nt=W*He;for(let Ut=0;Ut<=N;Ut++){let _t=Ut/N*dn,Mt=Ye*P(_t,He);if($.push(Bt(_t+nt)*Mt,He*M,yt(_t+nt)*Mt),de.push(Ut/N,He),Ce<V&&Ut<N){let Tt=Ce*(N+1)+Ut;le.push(Tt,Tt+N+1,Tt+1,Tt+1,Tt+N+1,Tt+N+2)}}}let ye=new Ot;return ye.setAttribute("position",new lt($,3)),ye.setAttribute("uv",new lt(de,2)),ye.setIndex(le),ye.computeVertexNormals(),ye},Ke=["#b4afa5","#a9a59d","#bdb9b0","#9f9a93","#b3aca0"],$e=()=>1+zt()*.9,ne=(M,N,V,I=0,W=0)=>Ae(ji(M,M*.86,N,26).translate(I,V,W),"#a8a399",0),_e=(M,N,V,I,W,P,$,de=.3)=>{for(let le=0;le<W;le++){let ye=zt()*dn,Ce=I*Jv(Re(de,1));Ue(M+Bt(ye)*Ce,N,V+yt(ye)*Ce,Re(P,$),sn([0,1,2,4,4,7,7,zt()<.25?5:0]))}},j=(M,N,V,I,W,P=0)=>{let $=sn(Ke),de=$e(),le=Ye=>1+.17*Bt(Ye*3),ye=Ye=>I*(1.18-.62*Ye**1.3+.12*yt(Ye*Yn)),Ce=[0,.24,.5,.74,1],He=[];for(let Ye=0;Ye<4;Ye++){let nt=Ce[Ye],Ut=Ce[Ye+1],_t=Fe(V*(Ut-nt)-9,33,8,Mt=>ye(nt+(Ut-nt)*Mt),W*(Ut-nt),le);_t.rotateY(-W*nt),_t.translate(0,V*nt+(Ye?4:0),0),He.push(Ae(_t,$,de,dn*I)),Ye&&(He.push(ne(ye(nt)*1.13,1.6,V*nt+3.4),Ae(ji(ye(nt)*.55,ye(nt)*.55,9,20).translate(0,V*nt-1,0),"#6f6b66",0),ne(ye(nt)*1.04,1.2,V*nt-5)),_e(M,V*nt+4,N,ye(nt)*1.02,16,6,12,.62))}He.push(Ae(new Ra(I*.12,V*.16,8).translate(0,V*1.05,0),"#8d8a86",0)),Le(He,M,0,N,P),_e(M,V-5,N,ye(1)*.9,10,6,10)},me=(M,N,V,I)=>{let W=sn(Ke),P=[],$=$e();[[0,0,1,1],[1.5,.5,.8,.82],[-.9,1.35,.64,.78]].forEach(([de,le,ye,Ce],He)=>{let Ye=I*Ce,nt=V*ye,Ut=de*I*1.25,_t=le*I*1.25;P.push(Ae(Fe(nt,24,9,Mt=>Ye*(1.02-.22*Mt*Mt+.07*yt(Mt*7+He)),.3,Mt=>1+.05*Bt(Mt*2+He)).translate(Ut,0,_t),W,$+He*.02,dn*Ye),ne(Ye*.92,2,nt,Ut,_t)),_e(M+Ut,nt+1,N+_t,Ye*.72,7,5,9)});for(let de of[.22,.42,.6]){let le=V*de;P.push(Ae(Fs(I*3.1,4.2,I*.7).rotateY(-.32).translate(I*.9,le,I*.35),"#8f8b85",1.2,80),Ae(Fs(I*2.4,4.2,I*.6).rotateY(.96).translate(-I*.55,le+7,I*.9),"#8f8b85",1.2,60));for(let ye=0;ye<9;ye++){let Ce=Re(-1.3,1.3);Ue(M+I*.9+Ce*I*.95,le+2,N+I*.35+Ce*I*.32,Re(5,8),sn([4,7,0]))}}Le(P,M,0,N)},Me=(M,N,V,I,W)=>{let P=sn(Ke),$=[],de=$e();for(let le=0;le<I;le++){let ye=le*2.1,Ce=V*(1-le/I*.74),He=Bt(ye)*V*.13,Ye=yt(ye)*V*.13,nt=le*W;$.push(Ae(ji(Ce*.93,Ce*.95,W-2.2,32,!0).translate(He,nt+W/2-1,Ye),P,de,dn*Ce),ne(Ce*1.06,2.2,nt+W-1.1,He,Ye));let Ut=fi(26*Ce/V)+8;for(let _t=0;_t<Ut;_t++){let Mt=zt()*dn,Tt=Ce*Re(.86,1.02);Ue(M+He+Bt(Mt)*Tt,nt+W,N+Ye+yt(Mt)*Tt,Re(5,11),sn([0,1,2,4,7,7,7,5]))}}Le($,M,0,N)};j(qt.x,qt.z,qt.h,qt.r,2.1),me(262,-900,408,25),Me(-430,-800,92,11,11),j(372,-1180,452,37,-2.2,1),me(-372,-1120,486,27),Me(560,-860,84,9,11.5),j(-70,-1460,520,38,2.4),me(190,-1560,500,30),j(-610,-1330,430,36,-1.8,2),me(690,-1330,440,28),j(-900,-1180,360,34,2),j(930,-1120,380,33,1.9),me(-500,-1880,540,31),j(470,-1700,510,36,2.5,.5),Me(-150,-1060,66,7,11),Me(250,-1260,78,8,11);for(let M=0;M<(o?110:190);M++){let N=Re(-760,-1950),V=Re(-1,1)*(500-N*.55),I=Os(V-55);if(I<175&&N>-1200)continue;let W=(zt()<.2?Re(110,230):Re(16,78))*Jn(.55,1,Vt(60,420,I)),P=Re(11,24),$=Ri(V,N);Ze.push(Ae(Fe(W,14,Zn(2,fi(W/30)),de=>P*(1-.15*de),Re(-.4,.4),de=>1+.13*Bt(de*2+M)).translate(V,$-1,N),sn(Ke),$e(),dn*P),ne(P*.9,1.4,$+W-1,V,N));for(let de=0;de<4;de++){let le=zt()*dn;Ue(V+Bt(le)*P*.6,$+W-.6,N+yt(le)*P*.6,Re(4,8),sn([4,7,7])),Ue(V+Bt(le)*P*1.6,$-.5,N+yt(le)*P*1.6,Re(9,16),sn([0,1,2]))}}if(await fr(),n())return vs();{Le([Ae(new jn(138,12.5,12,88),"#b9b4aa",1.37,860),Ae(new jn(138-13.5,1,4,72),"#8b8781",0),Ae(new jn(138+13.5,1,4,72),"#8b8781",0)],55,168,-1080,.2),Le([Ae(ji(30,40,34,40),"#aaa59b",1.5,220),ne(46,2.4,34)],55,0,-1080),_e(55,35,-1080,42,30,8,14,.45);for(let W=0;W<90;W++){let P=Re(.12,Yn-.12),$=Re(-6,6);Ue(55+Bt(P)*(138+11.5)*.98,168+yt(P)*(138+11.5)-1,-1080+$-Bt(P)*26,Re(5,10),sn([0,4,7,7,1]))}ct(55,164,-1078,30,260,.2),Le([Ae(Fs(36,5,9),"#8b8781",0)],55,293,-1080,.2)}let je=(M,N,V,I)=>{let W=new er(I,9),P=W.attributes.position;for(let Ce=0;Ce<P.count;Ce++){let He=P.getX(Ce),Ye=P.getY(Ce),nt=P.getZ(Ce),Ut=Math.atan2(nt,He),_t=yi(Ut*2.4+20,Ye/I*2.2,5),Mt=1+.24*yi(Bt(Ut)*2+5,yt(Ut)*2,4);P.setXYZ(Ce,He*Mt*(Ye>0?1:1-.3*_t*(-Ye/I)),Ye>0?Ye*.07:Ye*(.55+_t*1.9),nt*Mt*(Ye>0?1:1-.3*_t*(-Ye/I)))}W.computeVertexNormals();let $=Ae(W,"#746a60",0),de=$.attributes.color,le=$.attributes.position,ye=pp("#4d5f33");for(let Ce=0;Ce<le.count;Ce++){let He=le.getY(Ce)>-I*.03,Ye=.62+.7*yi(le.getX(Ce)/I*6,le.getY(Ce)/I*9+le.getZ(Ce)/I*4,3);de.setXYZ(Ce,(He?ye[0]:de.getX(Ce))*Ye,(He?ye[1]:de.getY(Ce))*Ye,(He?ye[2]:de.getZ(Ce))*Ye)}Ze.push($.translate(M,N,V)),_e(M,N+I*.05,V,I*.98,62,I*.13,I*.3,.02),Le([Ae(Fe(I*.9,20,12,Ce=>I*.12*(1-Ce*.6),1.2,Ce=>1+.12*Bt(Ce*3)),"#b4afa5",1.3,I)],M-I*.25,N,V),ct(M+I*.4,N-I*1.05,V+I*1.1,I*.2,I*2.2)};je(-132,300,-930,36),je(590,400,-1350,50);let Oe=[[62,-128,15],[88,-152,11],[-90,-170,14]];for(let[M,N,V]of Oe){let I=Ri(M,N);Ze.push(Ae(ji(V*1.05,V*1.08,2,44).translate(M,I+.6,N),"#a8a399",0)),_e(M,I+1.6,N,V*.72,16,3,7,0)}Le([Ae(ji(2.2,3,4200,8).translate(0,2100,0),"#8d8a86",0),Ae(Fe(70,32,8,M=>46-26*M**.6,0,()=>1),"#aaa59b",1.4,260)],430,0,-1560);let st=(M,N,V,I)=>{let W=Ri(M,N),P=[Ae(Fe(V,14,14,$=>I*(.15-.07*Vt(0,.5,$)+.07*Vt(.78,1,$)),1.2,$=>1+.12*Bt($*5)),"#6c6259",0)];for(let $=0;$<26;$++){let de=$/26*dn;P.push(Ae(new Ts(new Rn([[.09,.5],[.15,.78],[.48,.95],[1,1.03]].map(([le,ye])=>new F(Bt(de+ye*.8)*le*I,ye*V,yt(de+ye*.8)*le*I))),7,.07,3),"#5d4a4c",0))}for(let $ of[1,.74,.48])P.push(Ae(new jn(I*$,.07,3,36).rotateX(Yn/2).translate(0,V*(.955+.075*$),0),"#5d4a4c",0));Le(P,M,W,N);for(let $=0;$<54;$++){let de=Re(.04,.8),le=zt()*dn,ye=I*(.15-.07*Vt(0,.5,de))*1.02;Ue(M+Bt(le)*ye,W+de*V,N+yt(le)*ye,Re(.8,1.7),7,Re(.75,1.05))}for(let $=0;$<44;$++){let de=zt()*dn,le=I*Re(.15,.92);Ue(M+Bt(de)*le,W+V*(.94+.07*le/I),N+yt(de)*le,Re(.7,1.6),7,Re(.8,1.1))}};st(-37,-46,27,9),st(-50,-66,36,12),st(45,-50,31,10.5),st(66,-74,38,13),st(-78,-60,30,10.5);let it=new Rn([[-330,34,-150],[-170,27,-112],[-70,19,-98],[0,16,-92],[70,19,-100],[170,28,-128],[330,36,-170]].map(M=>new F(...M)));Ze.push(Ae(new Ts(it,90,.5,6),"#a39f98",0));for(let M=1;M<16;M++){let N=it.getPoint(M/16),V=Bs(Ri(N.x,N.z),0)-2;Ze.push(Ae(ji(.3,.62,N.y-V,9).translate(N.x,(N.y+V)/2,N.z),"#a09c95",0))}let ht=x(d(new Xt(ar(Ze),Ne),1,2),7);if(Ze.forEach(M=>M.dispose()),await fr(),n())return vs();let B=_(new Ci({color:"#9fb4b8",envMap:O,envMapIntensity:1.3,roughness:.06,metalness:.3,transparent:!0,opacity:.3,depthWrite:!1})),Ht=b(new Qs({color:"#8d9698",wireframe:!0,transparent:!0,opacity:.5}));for(let[M,N,V]of Oe){let I=new Xt(new ln(V,28,9,0,dn,0,Yn/2),B),W=new Xt(new er(V*1.003,4),Ht);I.position.set(M,Ri(M,N)+1,N),I.scale.y=.82,W.position.copy(I.position),W.scale.y=.82,d(I),d(W)}for(let M=0;M<2100*h;M++){let N=-44-620*zt()**1.7,V=Zn(N,-300),I=_p(V)+(zt()<.5?1:-1)*(vp(V)+4+zt()**1.5*(200-N*.5)),W=Ri(I,N);if(W<-.3||Oe.some(([$,de,le])=>(I-$)**2+(N-de)**2<le*le*1.7))continue;let P=yi(I*.016,N*.016)>.5;Ue(I,W-.2,N,P?Re(9,19):Re(7,15),sn(P?[3,6]:[0,0,1,1,2,4,zt()<.3?5:2]),Re(.82,1.12))}for(let M=0;M<700*h;M++){let N=Re(-680,-1900),V=Re(-1,1)*(420-N*.6);Ue(V,Ri(V,N)-.5,N,Re(11,20),sn([0,1,2,3,4,6]),Re(.8,1.05))}for(let M=0;M<620*h;M++){let N=Re(-2600,2600),V=Re(-1950,-2700);Ue(N,Q(N,V)-1,V,Re(18,32),sn([3,6,6]),Re(.7,1))}for(let M=0;M<90;M++){let N=Re(-64,64),V=-32-zt()*3,I=Ri(N,V);Ue(N,I-.15,V,Re(.9,2.2),7,Re(.8,1))}for(let[M,N,V]of[[-52,24,2],[-49,21,1.4],[51,30,1.9],[47,34,1.5],[-31,13,1.1],[29,9,1.2],[38,-4,1.3],[-37,-6,1.4],[-18,40,1.1],[36,41,1.3]])for(let I=0;I<5;I++)Ue(M+Re(-2,2),-.1,N+Re(-1.4,1.4),V*Re(.7,1.25),7,Re(.85,1.05));let gt=[1.02,1.136,1.515,1.02,1.184,1.133,1.02,1.538];{let M=Pt(18,0,0),N=Pt(118,4,0),V=M.distanceToSquared(N);for(let I of ce){if(I[1]>40||I[2]>-262||I[2]<-392)continue;let W=zs(((I[0]-M.x)*(N.x-M.x)+(I[2]-M.z)*(N.z-M.z))/V,0,1);(Math.hypot(I[0]-mn.x,I[2]-mn.z)<53||Math.hypot(I[0]-Jn(M.x,N.x,W),I[2]-Jn(M.z,N.z,W))<24)&&(I[3]=.001)}}ce.sort((M,N)=>N[2]-M[2]);let Rt=new us,Te=ce.length,Yt=new Float32Array(Te*4),ke=new Float32Array(Te*4);Rt.setAttribute("position",new lt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),Rt.setIndex([0,1,2,0,2,3]),ce.forEach(([M,N,V,I,W,P],$)=>{Yt.set([M,N,V,I],$*4),ke.set([W,zt()<.5?-1:1,P,gt[W]],$*4)}),Rt.setAttribute("iP",new ri(Yt,4)),Rt.setAttribute("iQ",new ri(ke,4)),Rt.instanceCount=Te,a.generateMipmaps=!0,a.minFilter=Yi;let at=b(new Sn({uniforms:{M:{value:a},T:Us,...y},...fp,vertexShader:`attribute vec4 iP,iQ;varying vec2 u;varying vec3 w;varying vec3 L;varying float ys;${sa}uniform float T;
void main(){float s=iP.w*iQ.w;vec3 d=cameraPosition-iP.xyz;vec2 r=normalize(vec2(d.z,-d.x));float sw=sin(T*.9+iP.x*.3+iP.z*.2)*.006*position.y*position.y;w=iP.xyz+vec3(r.x,0.,r.y)*(position.x*iQ.y+sw)*s+vec3(0.,position.y*s-.01*s,0.);ys=position.y;
 u=vec2((mod(iQ.x,4.)+.5+position.x*.985)/4.,(iQ.x<3.5?.5:0.)+(.004+position.y*.99)*.5);vec3 b=iP.xyz+vec3(0.,iP.w*.55,0.)+${ra}*iP.w*.75;float l=shade(b)*.6+.4*shade(b+vec3(0.,iP.w*.3,0.));L=mix(vec3(.34,.42,.58),vec3(1.22,1.16,1.04),l)*iQ.z;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform sampler2D M;varying vec2 u;varying vec3 w;varying vec3 L;varying float ys;${dr}
void main(){vec4 c=texture2D(M,u);float f=max(fwidth(c.a),.0001),a=clamp((c.a-.42)/f+.5,0.,1.);if(a<.04)discard;gl_FragColor=vec4(haze(c.rgb*L*(.55+.45*smoothstep(-.02,.14,ys)),w-cameraPosition),a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),R=x(d(new Xt(Rt,at),1,2),4);if(R.frustumCulled=!1,await fr(),n())return vs();let A=(M,N,V,...I)=>{let W=new ai(M,N,V.length),P=new xn,$=new Mn,de=new vt,le=new F,ye=new F;return V.forEach((Ce,He)=>{de.compose(le.set(Ce[0],Ce[1],Ce[2]),P.setFromEuler($.set(0,Ce[4]??zt()*dn,0)),ye.setScalar(Ce[3])),W.setMatrixAt(He,de),Ce[5]&&W.setColorAt(He,$n.set(Ce[5]))}),W.frustumCulled=!1,d(W,...I)},q=[[-25,14,1],[-34,30,1.12],[-19.5,33.5,.85],[32,14,1.05],[23.5,36,.9],[38,33,1.15],[-40,12,1],[44,14,1.05],[-20,-11,.95],[25,-12,1],[-45,-9,1.1],[44,-7,.95],[-2,-18,.72],[-30,-15,.8],[33,-17,.8],[58,2,1],[-58,18,1.1],[-62,-5,1],[62,26,1.1]];l.generateMipmaps=!0,l.minFilter=Yi;let ve=_(new Xn({vertexColors:!0,map:l,side:bn,alphaTest:.4,...fp}),{key:"leaf",flat:1,vs:1,off:`${ra}*1.6`,v:"{vec3 o_=instanceMatrix[3].xyz;float y_=max(position.y-2.,0.);transformed.xz+=vec2(sin(T*1.1+o_.x+position.y*.5),cos(T*.9+o_.z+position.x*.4))*y_*.006;transformed+=.018*sin(T*3.1+position.zxy*3.+o_.x)*step(2.,position.y);}",l:"{float b_=max(dot(geometryViewDir,-directionalLights[0].direction),0.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*(.035+.12*b_*b_)*sd*vec3(1.05,1.1,.55);}"}),he=_(new Xn({color:"#5d5045"}),{key:"bark",c:"diffuseColor.rgb*=.55+.9*nn(vec2(vW.x*9.+vW.z*9.,vW.y*1.6));"}),Ee=[];for(let[M,N]of[["oak",q.filter((V,I)=>I%2)],["ash",q.filter((V,I)=>!(I%2))]]){let V=N.map(([W,P,$],de)=>[W,0,P,$,de*1.9+W]),I=[A(s.trees[M].wood,he,V,3),A(s.trees[M].leaf,ve,V,3)];Ee.push({L:V,o:I,M:V.map((W,P)=>{let $=new vt;return I[0].getMatrixAt(P,$),$})})}let Ie=150,ae=92,oe=14,Pe=document.createElement("canvas");Pe.width=o?1024:2048,Pe.height=Pe.width*ae/Ie;{let M=Pe.getContext("2d"),N=Pe.width/Ie;M.scale(N,N),M.translate(Ie/2,ae/2-oe),M.fillStyle="#5c6b39",M.fillRect(-80,-40,170,110);for(let P=0;P<3400;P++)M.fillStyle=sn(["#4c5b2e2e","#74804530","#43532930","#8580492a","#6d7a3f2e"]),M.beginPath(),M.ellipse(Re(-76,76),Re(-34,62),Re(.4,3.4),Re(.25,1.5),zt()*3,0,dn),M.fill();for(let[P,$,de]of q){let le=M.createRadialGradient(P,$,.2,P,$,3.4*de);le.addColorStop(0,"#3d3322d8"),le.addColorStop(.35,"#4a402a90"),le.addColorStop(1,"#4a402a00"),M.fillStyle=le,M.fillRect(P-4,$-4,8,8)}let V=P=>{M.beginPath(),P.getPoints(60).forEach(($,de)=>de?M.lineTo($.x,$.z):M.moveTo($.x,$.z)),M.stroke()},I=(P,$)=>{M.lineWidth=P,M.strokeStyle=$,M.lineCap="round",kn.forEach(V)};I(6.2,"#4a432c55"),I(5.1,"#453d2b90"),I(4.55,"#77736a"),I(4.2,"#98938a"),M.lineCap="butt";for(let[P,$,de]of[[7.8,"#453d2b90",0],[7.2,"#8d897f",0],[6.5,"#4b4b4a",0],[5.9,"#c9c6bd",0],[5.66,"#4b4b4a",0],[.14,"#d8c27a",[1.6,1.2]]])M.lineWidth=P,M.strokeStyle=$,M.setLineDash(de||[]),V(mo);M.setLineDash([]),M.lineCap="round";let W=(P,$)=>{M.beginPath(),M.arc(4,17.5,P,0,dn),M.fillStyle=$,M.fill()};W(8,"#453d2b80"),W(7.5,"#77736a"),W(7.2,"#98938a"),M.save(),M.lineCap="butt",M.strokeStyle="#6b675f70",M.lineWidth=.05;for(let P=2.9;P<7.2;P+=.62)M.beginPath(),M.arc(4,17.5,P,0,dn),M.stroke();for(let P=0;P<40;P++){let $=P/40*dn;M.beginPath(),M.moveTo(4+Bt($)*2.6,17.5+yt($)*2.6),M.lineTo(4+Bt($)*7.1,17.5+yt($)*7.1),M.stroke()}for(let P of kn){if(P===kn[4])continue;let $=P.getLength(),de=fi($/.62);for(let le=0;le<de;le++){let ye=le/de,Ce=P.getPointAt(ye),He=P.getTangentAt(ye);(Ce.x-4)**2+(Ce.z-17.5)**2<53||(M.beginPath(),M.moveTo(Ce.x-He.z*2.05,Ce.z+He.x*2.05),M.lineTo(Ce.x+He.z*2.05,Ce.z-He.x*2.05),M.stroke())}}for(let P=0;P<5200;P++){let $=sn(kn).getPoint(zt());M.fillStyle=sn(["#00000014","#ffffff12","#5a503a18"]),M.beginPath(),M.ellipse($.x+Re(-2,2),$.z+Re(-2,2),Re(.1,.7),Re(.08,.4),zt()*3,0,dn),M.fill()}M.restore()}let Je=b(new As(Pe));Je.colorSpace=Tn,Je.anisotropy=8;let U=document.createElement("canvas");U.width=U.height=512;{let M=U.getContext("2d");M.fillStyle="#4a4a4a",M.fillRect(0,0,512,512),M.lineCap="round";for(let N=0;N<5200;N++){let V=zt()*512,I=zt()*512,W=zt()*dn,P=Re(8,26),$=52+150*(N/5200)*Re(.6,1.1)|0;M.strokeStyle=`rgb(${$},${$},${$})`,M.lineWidth=Re(1,2.4);for(let[de,le]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]])V+de<-30||V+de>542||I+le<-30||I+le>542||(M.beginPath(),M.moveTo(V+de,I+le),M.quadraticCurveTo(V+de+Bt(W)*P*.5,I+le+yt(W)*P*.5,V+de+Bt(W+.5)*P,I+le+yt(W+.5)*P),M.stroke())}}let ie=b(new As(U));ie.wrapS=ie.wrapT=Lr,ie.anisotropy=4;let xe=new Xt(new li(Ie,ae).rotateX(-Yn/2),_(new Xn({map:Je}),{key:"park",u:{Bt:{value:ie}},fp:"uniform sampler2D Bt;",c:"{float gm=smoothstep(1.02,1.14,diffuseColor.g/max(diffuseColor.r,.001)),b1=texture2D(Bt,vW.xz*.55).r,b2=texture2D(Bt,vW.zx*.171+.3).r,bl=b1*.65+b2*.35,n1=nn(vW.xz*.22),n2=nn(vW.xz*14.);vec3 g_=diffuseColor.rgb*(.42+1.35*bl)*(.84+.34*n1);g_=mix(g_,g_*vec3(1.18,1.05,.72),smoothstep(.55,.8,nn(vW.xz*.09+7.)));diffuseColor.rgb=mix(diffuseColor.rgb*(.86+.2*n2+.12*n1),g_,gm);}"}));if(xe.position.set(0,.02,oe),x(d(xe),2),await fr(),n())return vs();let Se=(M,N,V)=>(mo._p||=mo.getPoints(90)).some(I=>(I.x-M)**2+(I.z-N)**2<(V+1.35)**2)||kn.some(I=>(I._p||=I.getPoints(80)).some(W=>(W.x-M)**2+(W.z-N)**2<V*V))||(M-4)**2+(N-17.5)**2<(5.2+V)**2,Be=(()=>{let M=[],N=[],V=[];for(let W=0;W<12;W++){let P=zt()*dn,$=Re(-.24,.24),de=Re(-.24,.24),le=Re(.09,.24),ye=.011,Ce=Bt(P)*ye,He=yt(P)*ye;M.push($-Ce,0,de-He,$+Ce,0,de+He,$+Re(-.09,.09),le,de+Re(-.09,.09));for(let Ye=0;Ye<3;Ye++){N.push(0,1,0);let nt=Ye===2?1.5:.42;V.push(nt,nt,nt*.9)}}let I=new Ot;return I.setAttribute("position",new lt(M,3)),I.setAttribute("normal",new lt(N,3)),I.setAttribute("color",new lt(V,3)),I})(),Ve=(()=>{let M=[],N=[],V=[];for(let W=0;W<9;W++){let P=Re(-.34,.34),$=Re(-.34,.34),de=Re(.14,.32),le=Re(.022,.042);for(let ye=0;ye<5;ye++){let Ce=ye/5*dn,He=Ce+1.05;M.push(P,de-.006,$,P+Bt(He)*le,de+le*.35,$+yt(He)*le,P+Bt(Ce)*le,de+le*.35,$+yt(Ce)*le);for(let Ye=0;Ye<3;Ye++){N.push(0,1,0);let nt=Ye?1:.55;V.push(nt,nt,nt)}}M.push(P-.005,0,$,P+.005,0,$,P,de,$);for(let ye=0;ye<3;ye++)N.push(0,1,0),V.push(.1,.16,.05)}let I=new Ot;return I.setAttribute("position",new lt(M,3)),I.setAttribute("normal",new lt(N,3)),I.setAttribute("color",new lt(V,3)),I})(),ot=[],D=[];for(let M=0;M<4200*h;M++){let N=46-62*zt()**1.5,V=Re(-1,1)*(12+(56-N)*.62);Se(V,N,2.35)||ot.push([V,0,N,Re(.7,1.35),,sn(["#64753c","#76854a","#56682f","#857f4b"])])}for(let M=0;M<5200*h;M++){let N=Re(-50,50),V=Re(-26,42);if(Se(N,V,2.5)||!Se(N,V,5.4)||yi(N*.1+3,V*.1,2)<.46)continue;let W=yi(N*.05,V*.05+8,2);D.push([N,0,V,Re(.8,1.4),,W>.42?sn(["#b8567c","#cf8ba3","#d9cfd0"]):W>.33?sn(["#d2a63e","#d9c98d"]):sn(["#6a5ca8","#8d82bd","#5479b0"])])}let ge=M=>`{vec3 o_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(T*1.5+o_.x*.5+o_.z*.3),cos(T*1.2+o_.z*.5))*${M}*position.y;}`;A(Be,_(new Xn({vertexColors:!0,side:bn}),{key:"tuft",flat:1,vs:1,v:ge(".22")}),ot),A(Ve,_(new Xn({vertexColors:!0,side:bn}),{key:"bloom",flat:1,vs:1,v:ge(".10")}),D);let se=(M,N,V=0,I=0,W=0,P=0)=>{M.index&&(M=M.toNonIndexed()),M.deleteAttribute("uv"),M.rotateY(P),M.translate(V,I,W);let $=pp(N),de=M.attributes.position.count,le=new Float32Array(de*3);for(let ye=0;ye<de;ye++)le.set($,ye*3);return M.setAttribute("color",new Dt(le,3)),M};{let M=[se(ji(2.45,2.55,.46,48,!0),"#8b867d",4,.23,17.5),se(new jn(2.36,.15,6,48).rotateX(Yn/2),"#a09b91",4,.47,17.5),se(ji(.34,.5,.5,16),"#8b867d",4,.5,17.5)];kn.slice(0,4).forEach((N,V)=>{for(let I=0;I<6;I++){let W=(I+.5)/6,P=N.getPoint(W),$=N.getTangent(W).normalize(),de=P.x-$.z*2.75,le=P.z+$.x*2.75,ye=Math.atan2($.x,$.z);if(!(kn.some(Ce=>Ce!==N&&Ce.getPoints(40).some(He=>(He.x-de)**2+(He.z-le)**2<6))||(de-4)**2+(le-17.5)**2<64)&&(M.push(se(ji(.035,.055,3.7,7),"#2f3336",de,1.85,le),se(Fs(.09,.05,.85),"#2f3336",de,3.7,le,ye+Yn/2),se(Fs(.06,.018,.6),"#ffe9c4",de,3.67,le,ye+Yn/2)),I%2===V%2)){let Ce=P.x+$.z*2.95,He=P.z-$.x*2.95,Ye=(nt,Ut,_t,Mt,Tt)=>M.push(se(nt,Ut,Ce+Bt(ye)*_t+yt(ye)*Tt,Mt,He-yt(ye)*_t+Bt(ye)*Tt,ye));for(let nt=0;nt<4;nt++)Ye(Fs(.1,.035,1.8),"#7c6247",-.18+nt*.125,.45,0);for(let nt=0;nt<2;nt++)Ye(Fs(.03,.1,1.8),"#7c6247",.27,.62+nt*.15,0);for(let nt of[-.7,.7])Ye(Fs(.5,.43,.06),"#34383b",.03,.215,nt)}}});for(let N=0;N<46;N++){let V=N<30,I=V?Re(-62,62):Re(-46,46),W=V?Re(-30.5,-33):Re(-26,38),P=V?Re(.3,1.1):Re(.2,.5);if(!V&&Se(I,W,3.2))continue;let $=new er(P,2),de=$.attributes.position;for(let le=0;le<de.count;le++){let ye=.62+.7*Cu(de.getX(le)/P*1.4+N*3,de.getY(le)/P*1.4+de.getZ(le)/P*1.1);de.setXYZ(le,de.getX(le)*ye*1.25,de.getY(le)*ye*.75,de.getZ(le)*ye)}$.computeVertexNormals(),M.push(se($,sn(["#6f6a62","#7c766c","#5f5b55"]),I,Zn(Ri(I,W),V?-1.7:0)-P*.12,W,zt()*6))}d(new Xt(ar(M),E),3)}{let M=new Xt(new Ca(2.32,40).rotateX(-Yn/2),_(new Ci({color:"#1d3a3c",envMap:O,envMapIntensity:1.5,roughness:.08,metalness:.35}),{key:"pool",more:N=>{N.fragmentShader=N.fragmentShader.replace("#include <normal_fragment_begin>","vec2 p_=vW.xz-vec2(4.,17.5);float r_=length(p_);vec2 g_=p_/max(r_,.05)*sin(r_*15.-T*7.+nn(p_*3.)*3.)*.10*exp(-r_*.35)+(vec2(nn(p_*7.+T),nn(p_*7.-T+9.))-.5)*.22;vec3 normal=normalize((viewMatrix*vec4(g_.x,1.,g_.y,0.)).xyz);vec3 nonPerturbedNormal=normal;")}}));M.position.set(4,.4,17.5),d(M)}let te=d(new ai(new ln(.014,4,3).scale(1,8,1),b(new Qs({color:"#dfeaf0",transparent:!0,opacity:.34,depthWrite:!1})),420));if(te.frustumCulled=!1,await fr(),n())return vs();let pe=b(new Un(256,256)),be=new Nn,bt=new vt;be.layers.set(1);let dt=b(new Sn({uniforms:{R:{value:pe.texture},TM:{value:bt},T:Us,P:{value:new Wt(0,0,-99,0)},...y},vertexShader:"uniform mat4 TM;varying vec3 w;varying vec4 q;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=TM*p;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D R;uniform float T;uniform vec4 P;varying vec3 w;varying vec4 q;${fo}${dr}${sa}
vec2 wv(vec2 p){return vec2(nn(p)-.5,nn(p+37.2)-.5);}
void main(){vec2 p=w.xz;vec3 D=w-cameraPosition;float d=length(D);vec2 g=wv(p*vec2(.16,.42)+T*vec2(.10,.22))*.9+wv(p*vec2(.5,1.15)-T*vec2(.22,.30))*.55*smoothstep(260.,60.,d)+wv(p*vec2(1.7,3.1)+T*.7)*.4*smoothstep(95.,30.,d);g*=mix(.35,1.,smoothstep(.3,.7,nn(p*.021+T*.012)));
 float pr=length(p-P.xy),pa=T-P.z;g+=sin(pr*2.-pa*9.)*exp(-pr*.12-pa*1.1)*step(pr,pa*9.)*step(0.,pa)*.8;
 vec3 N=normalize(vec3(g.x*.16,1.,g.y*.16)),V=-D/d;float f=.025+.975*pow(1.-max(dot(N,V),0.),5.);vec2 u=q.xy/q.w+g*vec2(.010,.034)*(1.+22./d);vec3 rf=texture2D(R,u).rgb*.5+texture2D(R,u+vec2(0.,.012)).rgb*.3+texture2D(R,u+vec2(0.,.03)).rgb*.2;
 float s=shade(vec3(w.x,w.y+.4,w.z)),sp=pow(max(dot(reflect(-${ra},N),V),0.),240.)*s;vec3 deep=mix(vec3(.012,.040,.045),vec3(.030,.085,.080),.5+g.x)*(.55+.45*s);
 vec3 c=mix(deep,rf,clamp(f*1.25+.10,0.,.94))+sp*vec3(3.,2.5,1.8);gl_FragColor=vec4(haze(c,D),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),xt=new Xt(new li(460,250).rotateX(-Yn/2),dt);xt.position.set(0,po,-152),x(d(xt),3);let Gt=()=>{be.fov=p.fov,be.aspect=p.aspect,be.near=2,be.far=12e3,be.updateProjectionMatrix();let M=new F(0,0,-1).applyQuaternion(p.quaternion);be.position.set(p.position.x,2*po-p.position.y,p.position.z),be.up.set(0,1,0),be.lookAt(be.position.x+M.x,be.position.y-M.y,be.position.z+M.z),be.updateMatrixWorld(),bt.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(be.projectionMatrix).multiply(be.matrixWorldInverse),u.toneMapping=0,u.setRenderTarget(pe),u.clear(),u.render(f,be),u.setRenderTarget(null),u.toneMapping=Yr},wt=(M,N,V,I,W,P,$,de,le)=>{let ye=new tr(-V,V,I,-I,1,P),Ce=new Ei(W,W,hi),He=new Un(W,W,{depthTexture:Ce});return Ce.minFilter=Ce.magFilter=tn,ye.position.copy(pr).multiplyScalar(P/2).add(N),ye.lookAt(N),ye.layers.set(M),ye.updateMatrixWorld(),u.setRenderTarget(He),u.clear(),u.render(f,ye),u.setRenderTarget(null),de.value=new vt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-le/P,0,0,0,1).multiply(ye.projectionMatrix).multiply(ye.matrixWorldInverse),b(He),()=>{$.value=Ce}},cn=()=>{for(let V of Ee)for(let I of V.o)V.M.forEach((W,P)=>I.setMatrixAt(P,W)),I.count=V.M.length,I.instanceMatrix.needsUpdate=!0;Fc="";let M=wt(3,new F(2,2,7),70,40,o?1024:2048,320,y.shA,{set value(V){cn.a=V}},.22),N=wt(2,new F(0,120,-1e3),1250,720,2048,5200,y.shB,{set value(V){cn.b=V}},5);M(),N(),y.mA.value.copy(cn.a),y.mB.value.copy(cn.b)},hn=["#b9b7b0","#8c9198","#3f4954","#6b7466","#a08f78","#d6d3ca","#55606e","#7f6a5c","#9aa5a4","#a3483f","#c79a45","#3f7077"],Gn=["#2c333d","#4a4f55","#7c7466","#3b4a60","#5a5148","#8b8980","#232629"],Ii=["#7d5a3c","#b3a07e","#33291f","#7a5636","#bfae94"],Mi={value:s.tex},Vn={value:new De(s.W,s.H)},pi="vec3 un(float v){vec3 c=vec3(floor(v/65536.),mod(floor(v/256.),256.),mod(v,256.))/255.;return pow(c,vec3(2.2));}",Pi=b(new Ci({roughness:.8,envMap:O,envMapIntensity:.45}));Pi.onBeforeCompile=M=>{Object.assign(M.uniforms,y,{tA:Mi,tS:Vn}),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
${mu}${sa}${pi}attribute vec2 iT;varying vec3 vW;varying vec4 vC;varying vec2 vR;varying float vL;`).replace("#include <beginnormal_vertex>","vec3 P0=position,N0=normal;skin(P0,N0);vec3 cc=col.rgb*col.rgb;float rg=jw.w;if(rg>.5&&rg<1.5)cc*=2.*un(iT.x);else if(rg>1.5&&rg<2.5)cc*=2.*un(iT.y);vC=vec4(cc,col.a);vR=vec2(rg>6.5?.5:rg>5.5?.16:rg>4.5?.38:rg>3.5?.7:rg<.5?.6:.92,rg>6.5?1.:0.);vec3 o_=instanceMatrix[3].xyz+vec3(0.,.9,0.);vL=o_.y>6.?1.:.4*shade(o_)+.3*shade(o_+vec3(.3,.5,.2))+.3*shade(o_+vec3(-.3,-.3,-.2));vec3 objectNormal=N0;").replace("#include <begin_vertex>","vec3 transformed=P0;").replace("#include <fog_vertex>","vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
${dr}varying vec3 vW;varying vec4 vC;varying vec2 vR;varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC.rgb;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vR.x;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vC.rgb*vR.y*1.6;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float ao=vC.a*vC.a;reflectedLight.directDiffuse*=vL*mix(.5,1.,vC.a);reflectedLight.directSpecular*=vL;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);`)},Pi.customProgramCacheKey=()=>"act";let Hn=b(new Sn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,stencilWrite:!0,stencilRef:1,stencilFunc:qh,stencilZPass:Xh,uniforms:{...y,tA:Mi,tS:Vn},vertexShader:`${mu}${sa}varying float a;void main(){vec3 P0=position,N0=normal;skin(P0,N0);vec4 w=modelMatrix*instanceMatrix*vec4(P0,1.);vec3 o=instanceMatrix[3].xyz+vec3(0.,.6,0.);a=shade(o);float fl=instanceMatrix[3].y>1.5?instanceMatrix[3].y:0.;float h=max(w.y-fl,0.);w.xz-=${xp([pr.x/pr.y,0,pr.z/pr.y])}.xz*h;w.y=fl+.035;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.018,.026,.035,.60*a);if(a<.02)discard;}"})),wn=(M,N,V,I={})=>{let W=s.m[M],P=new Ot;for(let[Mt,Tt]of Object.entries(W.g.attributes))P.setAttribute(Mt,Tt);P.setIndex(W.g.index);let $=new ai(P,Pi,N),de=Mt=>{let Tt=new ri(new Float32Array(N*4),4);return Tt.setUsage($i),P.setAttribute(Mt,Tt),Tt},le=de("iB"),ye=de("iC"),Ce=Array.from({length:N},(Mt,Tt)=>V(Tt)),He=new Float32Array(N*2);Ce.forEach((Mt,Tt)=>{He[Tt*2]=$n.set(Mt.c?.[0]||"#999").getHex(),He[Tt*2+1]=$n.set(Mt.c?.[1]||"#555").getHex()});let Ye=new ri(He.slice(),2);Ye.setUsage($i),P.setAttribute("iT",Ye);let nt=null;if($.instanceMatrix.setUsage($i),$.frustumCulled=!1,d($),I.sh!==0){let Mt=new Ot;for(let[xi,Ws]of Object.entries(P.attributes))Mt.setAttribute(xi,Ws);Mt.setIndex(W.low);let Tt=new ai(Mt,Hn,N);Tt.instanceMatrix=$.instanceMatrix,Tt.frustumCulled=!1,Tt.renderOrder=-1,d(Tt),nt=Tt}let Ut=W.c[I.a||"walk"],_t=W.c[I.b||"wave"]||W.c.idle;return Ce.forEach((Mt,Tt)=>{le.setXYZW(Tt,Ut?.y||0,Ut?.f||0,0,0),ye.setXYZW(Tt,_t?.y||0,_t?.f||0,0,0)}),{o:$,b:le,c:ye,U:Ce,main:Ut,alt:_t,t:He,tb:Ye,shade:nt,idle:(I.b||"wave")==="wave"&&W.c.idle}},xo=()=>[sn(hn),sn(Gn)],yn=(M={})=>({p:kn[fi(zt()*5)],s:zt(),d:zt()<.5?1:-1,v:Re(1.05,1.45),off:Re(-1.5,1.5),k:1,w:0,ph:zt()*9,c:xo(),...M}),Li=(M,N)=>yn({mate:M,p:M.p,s:M.s,d:M.d,v:M.v,off:M.off>0?M.off-.78:M.off+.78,...N}),Lc={m1:1,m2:.95,m3:.9,w1:1.07,w2:1,w3:.95,k1:.94,k2:.96,droid1:1.02,droid2:.98},Dc={k1:1.02,k2:1},ks=[],T=(M,N,V)=>{let I=wn(M,Zn(1,fi(N*h+.5)),W=>{let P=V(W);return P.k=Lc[M]*Re(.97,1.03),P.st=(Dc[M]||1.42)*P.k,P});return I.hi=1,ks.push(I),I},k=T("m1",8,()=>yn()),K=T("m2",6,()=>yn()),Z=T("m3",6,()=>yn()),J=T("w1",7,M=>M<4?Li(k.U[M%k.U.length]):yn()),ze=T("w2",7,M=>M<3?Li(K.U[M%K.U.length]):yn()),Qe=T("w3",6,M=>M<2?Li(Z.U[M%Z.U.length]):yn()),Ge=T("k1",4,M=>Li(J.U[M%J.U.length],{off:J.U[M%J.U.length].off*.4})),qe=T("k2",4,M=>Li(ze.U[(M+2)%ze.U.length])),rt=T("droid1",10,M=>M<4?Li(Qe.U[M%Qe.U.length]):yn()),ft=T("droid2",7,M=>M<3?Li(k.U[(M+4)%k.U.length]):yn()),Et=wn("dogbot",6,M=>M<3?Li(Ge.U[M%Ge.U.length],{st:.72}):yn({st:.72,v:Re(.9,1.3)})),tt=wn("carrier",3,M=>yn({st:1.5,v:.85,p:kn[[4,1,0][M]],s:[.3,.62,.1][M],off:[1,-1.2,1][M]})),Ct=wn("dog",6,M=>{let N=[k,K,J,ze,Qe,Z][M].U.at(-1);return yn({mate:N,c:[Ii[M%5],"#333"],k:Re(.85,1.15),st:.72,p:N.p,s:N.s+.016*N.d,d:N.d,v:N.v,off:N.off+.5})}),jt=M=>yn({p:mp[M%4],loop:1,v:Re(.5,.7),d:M%4===1?-1:1,s:M%4*.25+fi(M/4)*.11,off:Re(-.9,.9),k:Re(.95,1.05),st:.95,rest:1}),Kt=wn("stag",2,M=>jt(M*2),{b:"idle"}),Jt=wn("doe",7,M=>({...jt(M+1),k:M>4?.62:Re(.9,1),st:M>4?.6:.92}),{b:"idle"}),gn=wn("eleph",3,M=>yn({p:Tu,s:.36+M*.075,d:1,v:.62,off:0,k:[1.02,.94,.48][M],st:[1.94,1.8,.92][M]}),{b:"idle"}),et=wn("m2",4,()=>yn({v:Re(3,4.2),off:Re(-.6,.6),glide:1,k:.95}),{a:"idle"}),fn=d(new ai(se(new ln(1,16,8).scale(.24,.035,.52),"#3b4043"),_(new Ci({vertexColors:!0,roughness:.35,envMap:O,envMapIntensity:.6}),{key:"std"}),4));fn.frustumCulled=!1;let kt=(M,N,V,I,W,P,$)=>[M+Bt($)*I,N+yt($*2+M)*P,V+yt($)*W],Di=[[2,17,0,32,20,3,.1],[-16,30,-60,62,34,5,.066],[30,46,-120,92,50,8,.048],[0,66,-210,150,60,10,.034]],un=wn("bird",fi(58*h)+8,M=>({f:Di[M%8<2?0:M%8<5?1:M%8<7?2:3],a:M%3*2.1+zt()*.5,o:[Re(-4,4),Re(-2,2),Re(-4,4)],k:Re(.85,1.1),ph:zt()*9,fl:Re(1.3,1.8)}),{b:"idle",sh:0}),Gs=wn("drone",11,M=>({f:Di[M%3],a:M%3*2.1+.7+zt()*.6,o:[Re(-3,3),Re(-3,1),Re(-3,3)],k:1}),{sh:0}),mi=wn("pod",fi(13*h)+3,M=>({p:gp[M%3],s:zt(),v:[16,42,38][M%3]*Re(.9,1.1),y:Re(-2,2),k:[1,1.5,1.3][M%3]}),{sh:0}),Si=wn("train",6,M=>({i:M}),{sh:0}),Nt=wn("ship",1,M=>({i:M}),{sh:0}),rn=wn("swan",7,M=>({a:M*.9,r:6+M*1.6,k:Re(1,1.15),ph:zt()}),{a:"idle",sh:0});[...kn,...mp,Tu,...gp,it].forEach(M=>{M.arcLengthDivisions=80,M._L=M.getLength()});let an=cp({put:d,keep:b,lit:_,T:Us,NOISE:fo,AIR:dr,SG:ra,env:O,WY:po,H:Ri,road:mo,weak:o}),Lt=Ns-5,Qt=yu(0),Wn=!1,An=null,Ru=!1,Mp=matchMedia("(prefers-reduced-motion: reduce)").matches,_o=new Set([rt,ft,Et,tt]),Sp=new Set(ks.filter(M=>!_o.has(M))),Iu=mo.getPoints(160),bp=M=>{let N=Iu[0],V=1e9;for(let I of Iu){let W=Os(I.x-M);W<V&&(V=W,N=I)}return N.z},vo={},Pu=[...ks,Et,tt,Ct,Kt,Jt,gn,et],Lu=new vt,wp=new xn,Ap=new Mn(0,0,0,"YXZ"),yo=new F,es=new F,mr=new F,gi=M=>M-fi(M),Ni=(M,N,V,I,W,P,$,de=0,le=0)=>{Lu.compose(yo.set(V,I,W),wp.setFromEuler(Ap.set(de,P,le)),mr.set($,$,$)),M.setMatrixAt(N,Lu)},Vs=M=>{M.o.instanceMatrix.needsUpdate=M.b.needsUpdate=!0},Du=dp({crowd:wn,put:d,keep:b,lit:_,show:an,T:Us,set:Ni,done:Vs,clips:{droid1:s.m.droid1.c,dogbot:s.m.dogbot.c,carrier:s.m.carrier.c},weak:o});an.kit.hook=M=>Du.step(M,!!An&&!!An[5]),an.all.push(...Du.all.slice(1));let Nu=new Wi,Nc=new Hi,Tp=new vt,Uc=(M,N,V,I)=>(Nc.center.set(M,N,V),Nc.radius=I,Nu.intersectsSphere(Nc)),Fc="",Ep=()=>{Nu.setFromProjectionMatrix(Tp.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));let M=Ee.map(N=>N.L.map(([V,,I,W])=>Uc(V,5*W,I,8*W)?1:0).join("")).join("/");if(M!==Fc){Fc=M;for(let N of Ee)for(let V of N.o){let I=0;N.L.forEach(([W,,P,$],de)=>{Uc(W,5*$,P,8*$)&&V.setMatrixAt(I++,N.M[de])}),V.count=I,V.instanceMatrix.needsUpdate=!0}}},Cp=(M,N,V)=>M+Math.atan2(yt(N-M),Bt(N-M))*V,Uu=(M,N)=>{Ep();for(let I of Pu){let W=0;I.U.forEach((P,$)=>{let de=1,le=0,ye=1;_o.has(I)&&([le,ye]=hp(Lt,Wn,P),le>0&&(de=0,ye<0&&P.mate&&(P.s=P.mate.s,P.d=P.mate.d))),P.rest&&(de=Vt(-.15,.2,yt(M*.17+P.ph))),P.w=Zn(0,P.w-N);let Ce=Vt(0,.35,P.w),He=Sp.has(I)?zs(Qt.alarm*1.6-P.ph*7.3%1*.6,0,1):0;de*=(1-Ce)*(1-He),P.p===kn[2]||P.p===kn[3]?(P.s+=P.d*P.v*de*N/P.p._L,P.s>1?(P.s=2-P.s,P.d=-1):P.s<0&&(P.s=-P.s,P.d=1)):P.s=gi(P.s+P.d*P.v*de*N/P.p._L),P.p.getPointAt(P.s,es);let Ye=P.p.getTangentAt(P.s,mr),nt=Math.atan2(Ye.x*P.d,Ye.z*P.d),Ut=P.p===kn[4]&&!P.loop?Jn(P.off*1.5,P.off<0?-4.5:6.3,_o.has(I)?0:Qt.yield):P.off,_t=es.x-Ye.z*Ut,Mt=es.z+Ye.x*Ut,Tt=(_t-4)*Ye.x+(Mt-17.5)*Ye.z,xi=(Mt-17.5)*Ye.x-(_t-4)*Ye.z,Ws=P.off<0?-1:1,la=P.p===kn[0]&&!P.loop?(Ws*Zn(Ws*xi,3.7)-xi)*Vt(7,2.4,Os(Tt)):0,Ui=_t-Ye.z*la,ts=Mt+Ye.x*la,ys=0;le>0?((P.x0===void 0||ye<0&&P.mate)&&(P.x0=Ui,P.z0=ts),up(P,le,bp,vo),Ui=vo.x,ts=vo.z,ys=Vt(0,1.5,le)):P.x0=void 0;let zc=P.p===Tu||P.loop||P.p===kn[2]||P.p===kn[3]?1:Vt(0,.03,P.s)*Vt(1,.97,P.s),Ip=P.k*Zn(zc,.001),kc=ys&&s.m[I===Et?"dogbot":I===tt?"carrier":"droid1"].c.run;ys?(P.q=gi((P.q??P.ph)+Os(le-(P.aw??le))/kc.l),P.aw=le):(P.aw=void 0,P.q=gi((P.q??P.ph)+P.v*de*N/(P.st||1))),P.x=Ui,P.z=ts,P.ry??=nt;let bo=(Ce>0?0:He>.5?Math.atan2(qt.x-Ui,qt.z-ts)+(P.ph*13%1-.5)*.3:ys?vo.ry+(ye<0?Yn:0):nt)-P.ry;if(bo=Math.atan2(yt(bo),Bt(bo)),P.ry+=bo*Bs(1,N*6),!(Mo<.56&&$%2||!Uc(Ui,1,ts,I===gn?7:4))){if(I.tb.setXY(W,I.t[$*2],I.t[$*2+1]),Ni(I.o,W,Ui,P.glide?.3+yt(M*2+P.ph)*.03:0,ts,P.ry,Ip,P.glide?.06:0),P.glide&&Ni(fn,W,Ui,.27+yt(M*2+P.ph)*.03,ts,P.ry,1),ys){I.b.setX(W,kc.y),I.b.setY(W,kc.f),I.b.setZ(W,P.q),I.b.setW(W,0),W++;return}if(_o.has(I)&&(I.b.setX(W,I.main.y),I.b.setY(W,I.main.f)),I.b.setZ(W,P.glide?gi(M/3.2+P.ph):P.q),I.b.setW(W,I.alt?P.rest?1-de:Zn(Ce,He):0),I.c.setZ(W,He>Ce&&I.idle?gi(M/I.idle.d+P.ph):gi(M/(I.alt?.d||1)+P.ph)),I.idle){let zu=He>Ce?I.idle:I.alt;I.c.setX(W,zu.y),I.c.setY(W,zu.f)}W++}}),I.o.count=W,I.shade&&(I.shade.count=W),I===et&&(fn.count=W),Vs(I),I.c.needsUpdate=I.tb.needsUpdate=!0}fn.instanceMatrix.needsUpdate=!0;for(let I of[un,Gs])I.U.forEach((W,P)=>{let[$,de,le,ye,Ce,He,Ye]=W.f,nt=M*Ye+W.a+xs*.25,Ut=1+xs*.8,_t=kt($,de+xs*6,le,ye,Ce,He,nt),Mt=kt($,de+xs*6,le,ye,Ce,He,nt+.02),Tt=yt(M*1.3+P)*.4;if(I===Gs){let xi=Vt(7.5+P*.2,14+P*.2,Lt)-Vt(25.5+P*.15,33+P*.15,Lt);if(xi>0){let Ws=M*.22+P*.571,la=36+P%3*7,Ui=qt.x+Bt(Ws)*la,ts=zn-44+P*9.5,ys=qt.z+yt(Ws)*la,zc=yt(xi*Yn)*18;Ni(I.o,P,Jn(_t[0]+W.o[0],Ui,xi),Jn(_t[1]+W.o[1]+Tt,ts,xi)+zc,Jn(_t[2]+W.o[2],ys,xi),Cp(Math.atan2(qt.x-_t[0],qt.z-_t[2])+(Lt>20?Yn:0),Math.atan2(qt.x-Ui,qt.z-ys),Vt(.72,1,xi)),W.k*(1+xi),.1,0);return}}Ni(I.o,P,_t[0]+W.o[0]*Ut,_t[1]+W.o[1]*Ut+Tt,_t[2]+W.o[2]*Ut,Math.atan2(Mt[0]-_t[0],Mt[2]-_t[2]),W.k,I===un?-Math.atan2(Mt[1]-_t[1],Math.hypot(Mt[0]-_t[0],Mt[2]-_t[2])):.1,-.22),I===un&&(W.q=gi((W.q??W.ph)+N*W.fl*(1+xs)),I.b.setZ(P,W.q),I.b.setW(P,(1-Vt(-.2,.4,yt(M*.5+W.ph)))*(1-xs)),I.c.setZ(P,gi(M*.25+W.ph)))}),Vs(I),I.c.needsUpdate=I===un;mi.U.forEach((I,W)=>{I.s=gi(I.s+I.v*N/I.p._L),I.p.getPointAt(I.s,es);let P=I.p.getTangentAt(I.s,mr),$=P.x,de=P.y,le=P.z,ye=Vt(0,.04,I.s)*Vt(1,.96,I.s),Ce=I.p.getTangentAt(Bs(1,I.s+.03),mr);Ni(mi.o,W,es.x+I.y,es.y+I.y+yt(M*.6+W)*.4,es.z,Math.atan2($,le),I.k*Zn(ye,.001),-Math.asin(zs(de,-1,1))*.6,zs((le*Ce.x-$*Ce.z)*-4,-.4,.4))}),Vs(mi);let V=gi(M/26)*1.25-.1;Si.U.forEach((I,W)=>{let P=V-W*10.5/it._L,$=zs(P,0,1),de=it.getPointAt($,es),le=it.getTangentAt($,mr);Ni(Si.o,W,de.x,de.y+2.1,de.z,Math.atan2(le.x,le.z),P>0&&P<1?1:.001,-Math.asin(le.y))}),Vs(Si);{let I=M*.006+2.2;Ni(Nt.o,0,Bt(I)*420-40,236+yt(M*.2)*2,-760+yt(I)*130,Math.atan2(-yt(I)*420,Bt(I)*130),1.15,0,yt(M*.2)*.02),Vs(Nt)}rn.U.forEach((I,W)=>{let P=M*.03+I.a;Ni(rn.o,W,4+Bt(P)*I.r*2.3,po+.02+yt(M*1.3+W)*.015,-54+yt(P)*I.r*.8,Math.atan2(-yt(P)*2.3,Bt(P)*.8),I.k),rn.b.setZ(W,gi(M/5+I.ph))}),Vs(rn);for(let I=0;I<420;I++){let W=gi(M*.62+go(I,3)),P=I*2.4,$=I%3,de=$?1.35:.3,le=$?5.4:8.6;Ni(te,I,4+Bt(P)*de*W,.6+le*W-le*W*W,17.5+yt(P)*de*W,0,1.3-W*.5)}te.instanceMatrix.needsUpdate=!0},ti={x:0,y:0,tx:0,ty:0},Fu=46,xs=0,Mo=1,Hs=20,Ou=0,aa=0,oa=0,Oc=()=>{aa=i.clientWidth||innerWidth,oa=i.clientHeight||innerHeight,u.setPixelRatio(Bs(devicePixelRatio||1,c?1.5:1.35)*Mo),u.setSize(aa,oa,!1),p.aspect=aa/oa,p.fov=Fu=p.aspect<.8?58:46;let M=Bs(1,440/Zn(aa,oa));pe.setSize(Zn(64,aa*M|0),Zn(64,oa*M|0)),p.updateProjectionMatrix(),Ou=0},Bu=M=>{let N=1-Math.exp(-M*2.4);ti.x+=(ti.tx-ti.x)*N,ti.y+=(ti.ty-ti.y)*N;let V=yt(Hs*.07)*1.6;p.position.set(ti.x*6+V,11-ti.y*2.2+yt(Hs*.11)*.4,56);{let I=Qt.look,W=yo.set(ti.x*-3+V*.3,18.5,-60).sub(p.position).normalize(),P=es.set(qt.x*(p.aspect<.8?.74:.6),p.aspect<.8?74:70,qt.z).sub(p.position).normalize();if(p.aspect<.8&&W.lerp(mr.set(-36,19.5,-60).sub(p.position).normalize(),Qt.turn*(1-I)),W.lerp(P,I).add(p.position),p.lookAt(W),p.fov=2*Math.atan(Math.tan(Fu*Yn/360)/(1+.46*I))*180/Yn,An){let $=(Lt-An[0])/(An[1]-An[0]),de=an.kit.boat.M?yo.setFromMatrixPosition(an.kit.boat.M):yo.set(0,0,-120),le=An[2]($,de),ye=An[3]($,de,p.aspect<.8);p.position.copy(le),p.lookAt(ye),p.translateX(ti.x*.8),p.translateY(-ti.y*.3),p.fov=p.aspect<.8?Bs(78,An[4]*1.3):An[4]}p.updateProjectionMatrix()}p.updateMatrixWorld(),g.position.copy(p.position),g.updateMatrixWorld()},Rp=M=>{let N=Bs(M,.1);Hs+=N,Us.value=Hs,xs*=Math.exp(-N*.9);{let V=Lt;Lt=(Lt+M)%Ns,V<5&&Lt>=5&&(Wn=!0)}{let V=Mp?null:lp(Lt);Ru=V!==An,An=V}Qt=an.step(Lt),re.value.copy(an.Fi.value),Bu(N),Uu(Hs,N),(Ru||Ou++%4===0)&&(!An||An[6])&&Gt(),u.render(f,p)};Oc();let Bc=new Xa,So=new si(new F(0,1,0),0),_s=new F;function vs(){return f.traverse(M=>{M.geometry?.dispose(),M.isInstancedMesh&&M.dispose()}),m.forEach(M=>M.dispose?.()),[r,a,l].forEach(M=>M.image?.close?.()),u.dispose(),null}return{frame:Rp,size:Oc,ready:async()=>{Qt=an.step(0),Bu(0),Uu(Hs,0);let M=an.all.map(N=>N.visible);an.all.forEach(N=>N.visible=!0),await u.compileAsync(f,p),Gt(),an.all.forEach((N,V)=>N.visible=M[V]),cn()},story:M=>{Wn=Wn||M>15,Lt=(M+Ns-5)%Ns},quality:M=>{Mo=M,Oc()},look:(M,N)=>{ti.tx=zs(M,-1,1),ti.ty=zs(N,-1,1)},info:()=>({...u.info.render,...u.info.memory,q:Mo,w:i.width,h:i.height}),poke:(M,N)=>{if(Bc.setFromCamera(new De(M,N),p),So.constant=0,Bc.ray.intersectPlane(So,_s)&&_s.z>-32){for(let V of ks)for(let I of V.U)(I.x-_s.x)**2+(I.z-_s.z)**2<90&&(I.w=2.8);for(let V of Pu)for(let I of V.U)I.mate&&(I.w=(I.mate.mate||I.mate).w)}else So.constant=-po,Bc.ray.intersectPlane(So,_s)&&_s.z>-270&&dt.uniforms.P.value.set(_s.x,_s.z,Hs,0);xs=1},dispose:vs}}export{yS as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

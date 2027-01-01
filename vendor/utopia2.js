var Zu=0,rh=1,$u=2;var Pa=1,Ju=2,Ir=3,_s=0,Sn=1,_n=2,Bs=0,Pr=1,ah=2,oh=3,lh=4,gl=5;var zs=100,Ku=101,Qu=102,ju=103,ed=104,La=200,Da=201,td=202,nd=203,ch=204,hh=205,id=206,sd=207,rd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,Uo=0,Fo=1,Oo=2,mr=3,Bo=4,zo=5,ko=6,Go=7,_l=0,dd=1,fd=2,Fi=0,uh=1,dh=2,fh=3,ph=4,Lr=5,mh=6,gh=7;var _h=300,es=301,xs=302,Na=303,Ua=304,gr=1e3,Ri=1001,Vo=1002,Kt=1003,xl=1004;var xh=1005;var vn=1006,pd=1007;var Oi=1008;var Wn=1009,vh=1010,yh=1011,Dr=1012,vl=1013,ei=1014,Un=1015,ti=1016,yl=1017,Ml=1018,ks=1020,Mh=35902,Sh=35899,bh=1021,wh=1022,ni=1023,Ii=1026,Bi=1027,Sl=1028,bl=1029,vs=1030,wl=1031;var Al=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Tl=35840,El=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,ka=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Gl=37813,Vl=37814,Hl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,$l=37821,Jl=36492,Kl=36494,Ql=36495,jl=36283,ec=36284,Ga=36285,tc=36286;var na=2300,Ho=2301,Do=2302,Zc=2303,$c=2400,Jc=2401,Kc=2402;var md=3200;var Va=0,gd=1,ts="",xn="srgb",ia="srgb-linear",sa="linear",kt="srgb";var No=7680,Ah=7681;var Th=517;var _d=519,xd=512,vd=513,yd=514,Eh=515,Md=516,Sd=517,Rh=518,Ch=519,bd=35044,ys=35048;var Ih="300 es",oi=2e3,_r=2001;function Vf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hf.Float16Array=Float16Array);function Wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=ra("canvas");return i.style.display="block",i}var du={},xr=null;function Ph(...i){let e="THREE."+i.shift();xr?xr("log",e,...i):console.log(e,...i)}function Ad(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Ad(i);let e="THREE."+i.shift();if(xr)xr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Ad(i);let e="THREE."+i.shift();if(xr)xr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ci(...i){let e=i.join(" ");e in du||(du[e]=!0,ot(...i))}function Td(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ed={[Uo]:Uo,[Oo]:ko,[Bo]:Bo,[mr]:zo,[Fo]:Fo,[ko]:Oo,[Go]:Go,[zo]:mr},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Wo=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function Xf(i,e){return(i%e+e)%e}function Sc(i,e,t){return(1-t)*i+t*e}function nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],p=r[a+2],S=r[a+3];if(u!==S||c!==d||o!==m||h!==p){let _=c*d+o*m+h*p+u*S;_<0&&(d=-d,m=-m,p=-p,S=-S,_=-_);let f=1-l;if(_<.9995){let v=Math.acos(_),y=Math.sin(v);f=Math.sin(f*v)/y,l=Math.sin(l*v)/y,c=c*f+d*l,o=o*f+m*l,h=h*f+p*l,u=u*f+S*l}else{c=c*f+d*l,o=o*f+m*l,h=h*f+p*l,u=u*f+S*l;let v=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=v,o*=v,h*=v,u*=v}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],p=r[a+3];return e[t]=l*p+h*u+c*m-o*d,e[t+1]=c*p+h*d+o*u-l*m,e[t+2]=o*p+h*m+l*d-c*u,e[t+3]=h*p-l*u-c*d-o*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),u=l(r/2),d=c(n/2),m=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+o*m*p,this._y=o*m*u-d*h*p,this._z=o*h*p+d*m*u,this._w=o*h*u-d*m*p;break;case"YXZ":this._x=d*h*u+o*m*p,this._y=o*m*u-d*h*p,this._z=o*h*p-d*m*u,this._w=o*h*u+d*m*p;break;case"ZXY":this._x=d*h*u-o*m*p,this._y=o*m*u+d*h*p,this._z=o*h*p+d*m*u,this._w=o*h*u-d*m*p;break;case"ZYX":this._x=d*h*u-o*m*p,this._y=o*m*u+d*h*p,this._z=o*h*p-d*m*u,this._w=o*h*u+d*m*p;break;case"YZX":this._x=d*h*u+o*m*p,this._y=o*m*u+d*h*p,this._z=o*h*p-d*m*u,this._w=o*h*u-d*m*p;break;case"XZY":this._x=d*h*u-o*m*p,this._y=o*m*u-d*h*p,this._z=o*h*p+d*m*u,this._w=o*h*u+d*m*p;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-o)*m,this._z=(a-s)*m}else if(n>l&&n>u){let m=2*Math.sqrt(1+n-l-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+o)/m}else if(l>u){let m=2*Math.sqrt(1+l-n-u);this._w=(r-o)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-l);this._w=(a-s)/m,this._x=(r+o)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),h=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+c*o+a*u-l*h,this.y=n+c*h+l*o-r*u,this.z=s+c*u+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new U,fu=new yn,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],d=n[2],m=n[5],p=n[8],S=s[0],_=s[3],f=s[6],v=s[1],y=s[4],x=s[7],E=s[2],M=s[5],g=s[8];return r[0]=a*S+l*v+c*E,r[3]=a*_+l*y+c*M,r[6]=a*f+l*x+c*g,r[1]=o*S+h*v+u*E,r[4]=o*_+h*y+u*M,r[7]=o*f+h*x+u*g,r[2]=d*S+m*v+p*E,r[5]=d*_+m*y+p*M,r[8]=d*f+m*x+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=h*a-l*o,d=l*c-h*r,m=o*r-a*c,p=t*u+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return e[0]=u*S,e[1]=(s*o-h*n)*S,e[2]=(l*n-s*a)*S,e[3]=d*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-l*t)*S,e[6]=m*S,e[7]=(n*c-o*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new mt,pu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){let i={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ia]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var Pt=Zf();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=ra("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$f=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ac(s[a].image)):r.push(Ac(s[a]))}else r=Ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var Jf=0,Tc=new U,Mn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=vn,a=Oi,l=ni,c=Wn,o=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Nr(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=_h;Mn.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],h=c[4],u=c[8],d=c[1],m=c[5],p=c[9],S=c[2],_=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(p+_)<.1&&Math.abs(o+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(o+1)/2,x=(m+1)/2,E=(f+1)/2,M=(h+d)/4,g=(u+S)/4,w=(p+_)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=g/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((_-p)*(_-p)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(_-p)/v,this.y=(u-S)/v,this.z=(d-h)/v,this.w=Math.acos((o+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,o,h,u,d,m,p,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,h,u,d,m,p,S,_)}set(e,t,n,s,r,a,l,c,o,h,u,d,m,p,S,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=c,f[2]=o,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=p,f[11]=S,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,m=a*u,p=l*h,S=l*u;t[0]=c*h,t[4]=-c*u,t[8]=o,t[1]=m+p*o,t[5]=d-S*o,t[9]=-l*c,t[2]=S-d*o,t[6]=p+m*o,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,p=o*h,S=o*u;t[0]=d+S*l,t[4]=p*l-m,t[8]=a*o,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=m*l-p,t[6]=S+d*l,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,p=o*h,S=o*u;t[0]=d-S*l,t[4]=-a*u,t[8]=p+m*l,t[1]=m+p*l,t[5]=a*h,t[9]=S-d*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,m=a*u,p=l*h,S=l*u;t[0]=c*h,t[4]=p*o-m,t[8]=d*o+S,t[1]=c*u,t[5]=S*o+d,t[9]=m*o-p,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,m=a*o,p=l*c,S=l*o;t[0]=c*h,t[4]=S-d*u,t[8]=p*u+m,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=m*u+p,t[10]=d-S*u}else if(e.order==="XZY"){let d=a*c,m=a*o,p=l*c,S=l*o;t[0]=c*h,t[4]=-u,t[8]=o*h,t[1]=d*u+S,t[5]=a*h,t[9]=m*u-p,t[2]=p*u-m,t[6]=l*h,t[10]=S*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kf,e,Qf)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),cs.crossVectors(n,qn),cs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),cs.crossVectors(n,qn)),cs.normalize(),so.crossVectors(qn,cs),s[0]=cs.x,s[4]=so.x,s[8]=qn.x,s[1]=cs.y,s[5]=so.y,s[9]=qn.y,s[2]=cs.z,s[6]=so.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],d=n[9],m=n[13],p=n[2],S=n[6],_=n[10],f=n[14],v=n[3],y=n[7],x=n[11],E=n[15],M=s[0],g=s[4],w=s[8],I=s[12],R=s[1],F=s[5],H=s[9],z=s[13],k=s[2],W=s[6],ee=s[10],$=s[14],he=s[3],ne=s[7],de=s[11],Ee=s[15];return r[0]=a*M+l*R+c*k+o*he,r[4]=a*g+l*F+c*W+o*ne,r[8]=a*w+l*H+c*ee+o*de,r[12]=a*I+l*z+c*$+o*Ee,r[1]=h*M+u*R+d*k+m*he,r[5]=h*g+u*F+d*W+m*ne,r[9]=h*w+u*H+d*ee+m*de,r[13]=h*I+u*z+d*$+m*Ee,r[2]=p*M+S*R+_*k+f*he,r[6]=p*g+S*F+_*W+f*ne,r[10]=p*w+S*H+_*ee+f*de,r[14]=p*I+S*z+_*$+f*Ee,r[3]=v*M+y*R+x*k+E*he,r[7]=v*g+y*F+x*W+E*ne,r[11]=v*w+y*H+x*ee+E*de,r[15]=v*I+y*z+x*$+E*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],u=e[6],d=e[10],m=e[14],p=e[3],S=e[7],_=e[11],f=e[15],v=c*m-o*d,y=l*m-o*u,x=l*d-c*u,E=a*m-o*h,M=a*d-c*h,g=a*u-l*h;return t*(S*v-_*y+f*x)-n*(p*v-_*E+f*M)+s*(p*y-S*E+f*g)-r*(p*x-S*M+_*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=e[9],d=e[10],m=e[11],p=e[12],S=e[13],_=e[14],f=e[15],v=t*l-n*a,y=t*c-s*a,x=t*o-r*a,E=n*c-s*l,M=n*o-r*l,g=s*o-r*c,w=h*S-u*p,I=h*_-d*p,R=h*f-m*p,F=u*_-d*S,H=u*f-m*S,z=d*f-m*_,k=v*z-y*H+x*F+E*R-M*I+g*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return e[0]=(l*z-c*H+o*F)*W,e[1]=(s*H-n*z-r*F)*W,e[2]=(S*g-_*M+f*E)*W,e[3]=(d*M-u*g-m*E)*W,e[4]=(c*R-a*z-o*I)*W,e[5]=(t*z-s*R+r*I)*W,e[6]=(_*x-p*g-f*y)*W,e[7]=(h*g-d*x+m*y)*W,e[8]=(a*H-l*R+o*w)*W,e[9]=(n*R-t*H-r*w)*W,e[10]=(p*M-S*x+f*v)*W,e[11]=(u*x-h*M-m*v)*W,e[12]=(l*I-a*F-c*w)*W,e[13]=(t*F-n*I+s*w)*W,e[14]=(S*y-p*E-_*v)*W,e[15]=(h*E-u*y+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,h=a+a,u=l+l,d=r*o,m=r*h,p=r*u,S=a*h,_=a*u,f=l*u,v=c*o,y=c*h,x=c*u,E=n.x,M=n.y,g=n.z;return s[0]=(1-(S+f))*E,s[1]=(m+x)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(m-x)*M,s[5]=(1-(d+f))*M,s[6]=(_+v)*M,s[7]=0,s[8]=(p+y)*g,s[9]=(_-v)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),l=tr.set(s[4],s[5],s[6]).length(),c=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let o=1/a,h=1/l,u=1/c;return pi.elements[0]*=o,pi.elements[1]*=o,pi.elements[2]*=o,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=oi,c=!1){let o=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),p,S;if(c)p=r/(a-r),S=a*r/(a-r);else if(l===oi)p=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===_r)p=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=u,o[9]=m,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=S,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=oi,c=!1){let o=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),p,S;if(c)p=1/(a-r),S=a/(a-r);else if(l===oi)p=-2/(a-r),S=-(a+r)/(a-r);else if(l===_r)p=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=u,o[9]=0,o[13]=m,o[2]=0,o[6]=0,o[10]=p,o[14]=S,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new U,pi=new _t,Kf=new U(0,0,0),Qf=new U(1,1,1),cs=new U,so=new U,qn=new U,gu=new _t,_u=new yn,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jf=0,xu=new U,nr=new yn,Wi=new _t,ro=new U,Yr=new U,ep=new U,tp=new yn,vu=new U(1,0,0),yu=new U(0,1,0),Mu=new U(0,0,1),Su={type:"added"},np={type:"removed"},ir={type:"childadded",child:null},Ec={type:"childremoved",child:null},Rc=!0,Cc=!0,Gn=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Pn,n=new yn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new mt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Yr,ro,this.up):Wi.lookAt(ro,Yr,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Wi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),ir.child=e,this.dispatchEvent(ir),ir.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(np),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=e}};Gn.DEFAULT_UP=new U(0,1,0);var Ls=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let S of e.hand.values()){let _=t.getJointPose(S,n),f=this._getHandJoint(o,S);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,p=.005;o.inputState.pinching&&d>m+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=m-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ls;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=Xf(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ic(a,r,e+1/3),this.g=Ic(a,r,e),this.b=Ic(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=xn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Pt.workingToColorSpace(Rn.copy(this),e),Math.round(wt(Rn.r*255,0,255))*65536+Math.round(wt(Rn.g*255,0,255))*256+Math.round(wt(Rn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let u=a-l;switch(o=h<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=xn){Pt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Es),mi.s===0&&(mi.h=Es.h),Es.s===0&&(Es.h=mi.h);let n=Sc(mi.h,Es.h,t),s=Sc(mi.s,Es.s,t),r=Sc(mi.l,Es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ct;ct.NAMES=Rd;var Sr=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new U,Xi=new U,Pc=new U,qi=new U,sr=new U,rr=new U,bu=new U,Lc=new U,Dc=new U,Nc=new U,Uc=new Ot,Fc=new Ot,Oc=new Ot,oa=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),Xi.subVectors(n,t),Pc.subVectors(e,t);let a=gi.dot(gi),l=gi.dot(Xi),c=gi.dot(Pc),o=Xi.dot(Xi),h=Xi.dot(Pc),u=a*o-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(o*c-l*h)*d,p=(a*h-l*c)*d;return r.set(1-m-p,p,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(a,qi.y),c.addScaledVector(l,qi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),Oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),Xi.subVectors(e,t),gi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),gi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;sr.subVectors(s,n),rr.subVectors(r,n),Lc.subVectors(e,n);let c=sr.dot(Lc),o=rr.dot(Lc);if(c<=0&&o<=0)return t.copy(n);Dc.subVectors(e,s);let h=sr.dot(Dc),u=rr.dot(Dc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*o;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(sr,a);Nc.subVectors(e,r);let m=sr.dot(Nc),p=rr.dot(Nc);if(p>=0&&m<=p)return t.copy(r);let S=m*o-c*p;if(S<=0&&o>=0&&p<=0)return l=o/(o-p),t.copy(n).addScaledVector(rr,l);let _=h*p-m*u;if(_<=0&&u-h>=0&&m-p>=0)return bu.subVectors(r,s),l=(u-h)/(u-h+(m-p)),t.copy(s).addScaledVector(bu,l);let f=1/(_+S+d);return a=S*f,l=d*f,t.copy(n).addScaledVector(sr,a).addScaledVector(rr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zr),oo.subVectors(this.max,Zr),ar.subVectors(e.a,Zr),or.subVectors(e.b,Zr),lr.subVectors(e.c,Zr),!Bc(sp,ar,or,lr,oo)))return!1;hs.subVectors(or,ar),us.subVectors(lr,or),Rs.subVectors(ar,lr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Rs.z,Rs.y,hs.z,0,-hs.x,us.z,0,-us.x,Rs.z,0,-Rs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Rs.y,Rs.x,0];return Bc(t,ar,or,lr,oo)?(lo.crossVectors(hs,us),t=[lo.x,lo.y,lo.z],Bc(t,ar,or,lr,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new U,new U,new U,new U,new U,new U,new U,new U],_i=new U,ao=new Li,ar=new U,or=new U,lr=new U,hs=new U,us=new U,Rs=new U,Zr=new U,oo=new U,lo=new U,Cs=new U,sp=[1,0,0,0,1,0,0,0,1];function Bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let l=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=e.dot(Cs),o=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var ln=new U,co=new Ie,rp=0,Et=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yf(e,this.array)}};var br=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},ap=new Li,$r=new U,zc=new U,Di=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ap.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(zc)),this.expandByPoint($r.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},op=0,ai=new _t,kc=new Gn,cr=new U,Yn=new Li,Jr=new Li,Ti=new U,ho=new U,uo=new U,Nt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?wr:br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,Yn.min),uo.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Jr.setFromBufferAttribute(l),this.morphTargetsRelative?(ho.addVectors(Yn.min,Jr.min),uo.addVectors(Yn.max,Jr.max),Yn.expandByPoint(ho),Yn.expandByPoint(uo)):(Yn.expandByPoint(Jr.min),Yn.expandByPoint(Jr.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ti));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)Ti.fromBufferAttribute(l,o),c&&(cr.fromBufferAttribute(e,o),Ti.add(cr)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new U,c[I]=new U;let h=new U,u=new U,d=new U,m=new Ie,p=new Ie,S=new Ie,_=new U,f=new U;function v(I,R,F){o[I]=o[R]=o[F]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),m.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),S.fromBufferAttribute(r,F),u.sub(h),d.sub(h),p.sub(m),S.sub(m);let H=1/(p.x*S.y-S.x*p.y);isFinite(H)&&(_.copy(u).multiplyScalar(S.y).addScaledVector(d,-p.y).multiplyScalar(H),f.copy(d).multiplyScalar(p.x).addScaledVector(u,-S.x).multiplyScalar(H),l[I].add(_),l[R].add(_),l[F].add(_),c[I].add(f),c[R].add(f),c[F].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,R=y.length;I<R;++I){let F=y[I],H=F.start,z=F.count;for(let k=H,W=Math.min(e.count,H+z);k<W;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new U,E=new U,M=new U,g=new U;function w(I){M.fromBufferAttribute(s,I),g.copy(M);let R=l[I];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),E.crossVectors(g,R);let H=E.dot(c[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,H)}for(let I=0,R=n.count;I<R;++I)o[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,l=new U,c=new U,o=new U,h=new U,u=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let p=e.getX(d+0),S=e.getX(d+1),_=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,S),o.fromBufferAttribute(n,_),l.add(h),c.add(h),o.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(_,o.x,o.y,o.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,u=l.normalized,d=new o.constructor(c.length*h),m=0,p=0;for(let S=0,_=c.length;S<_;S++){l.isInterleavedBufferAttribute?m=c[S]*l.data.stride+l.offset:m=c[S]*h;for(let f=0;f<h;f++)d[p++]=o[m++]}return new Et(d,h,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,u=o.length;h<u;h++){let d=o[h],m=e(d,n);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,d=o.length;u<d;u++){let m=o[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],u=r[o];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new U,lp=new U,cp=new mt,Zn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gc.subVectors(n,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cp.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hp=0,Ki=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=Pr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=hh,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new U,Vc=new U,fo=new U,po=new U,la=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),l=po.dot(this.direction),c=-po.dot(fo),o=po.lengthSq(),h=Math.abs(1-a*a),u,d,m,p;if(h>0)if(u=a*c-l,d=a*l-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let S=1/h;u*=S,d*=S,m=u*(u+a*d+2*l)+d*(a*u+d+2*c)+o}else d=r,u=Math.max(0,-(a*d+l)),m=-u*u+d*(d+2*c)+o;else d=-r,u=Math.max(0,-(a*d+l)),m=-u*u+d*(d+2*c)+o;else d<=-p?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+o):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+o):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+o);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),m=-u*u+d*(d+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vc).addScaledVector(fo,d),m}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return o>=0?(n=(e.min.x-d.x)*o,s=(e.max.x-d.x)*o):(n=(e.max.x-d.x)*o,s=(e.min.x-d.x)*o),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=e.x-a.x,d=e.y-a.y,m=e.z-a.z,p=t.x-a.x,S=t.y-a.y,_=t.z-a.z,f=n.x-a.x,v=n.y-a.y,y=n.z-a.z,x=Math.abs(c),E=Math.abs(o),M=Math.abs(h),g,w,I,R,F,H,z,k,W,ee,$,he;if(x>=E&&x>=M?(I=c,H=u,W=p,he=f,c>=0?(g=o,w=h,R=d,F=m,z=S,k=_,ee=v,$=y):(g=h,w=o,R=m,F=d,z=_,k=S,ee=y,$=v)):E>=M?(I=o,H=d,W=S,he=v,o>=0?(g=h,w=c,R=m,F=u,z=_,k=p,ee=y,$=f):(g=c,w=h,R=u,F=m,z=p,k=_,ee=f,$=y)):(I=h,H=m,W=_,he=y,h>=0?(g=c,w=o,R=u,F=d,z=p,k=S,ee=f,$=v):(g=o,w=c,R=d,F=u,z=S,k=p,ee=v,$=f)),I===0)return null;let ne=g/I,de=w/I,Ee=1/I,ke=R-ne*H,it=F-de*H,ie=z-ne*W,Le=k-de*W,Se=ee-ne*he,Ze=$-de*he,Re=Se*Le-Ze*ie,We=ke*Ze-it*Se,nt=ie*it-Le*ke;if(s){if(Re<0||We<0||nt<0)return null}else if((Re<0||We<0||nt<0)&&(Re>0||We>0||nt>0))return null;let Xe=Re+We+nt;if(Xe===0)return null;let ht=Ee*(Re*H+We*W+nt*he);return(Xe>0?ht<0:ht>0)?null:this.at(ht/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ns=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new _t,Is=new la,mo=new Di,Au=new U,go=new U,_o=new U,xo=new U,Tu=new U,Eu=new U,Ru=new U,vo=new Ie,yo=new Ie,Mo=new Ie,Hc=new Ot,So=new Ot,Cu=new U,bo=new U,Xt=class extends Gn{constructor(e=new Nt,t=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){So.setScalar(0);for(let o=0,h=a.length;o<h;o++){let u=c[o];u!==0&&(Hc.fromBufferAttribute(a[o],t),l?So.addScaledVector(Hc,u):So.addScaledVector(Hc.sub(n),u))}n.add(So)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(mo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(mo,Au)===null||Is.origin.distanceToSquared(Au)>(e.far-e.near)**2))&&(wu.copy(r).invert(),Is.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,S=d.length;p<S;p++){let _=d[p],f=a[_.materialIndex],v=Math.max(_.start,m.start),y=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let x=v,E=y;x<E;x+=3){let M=l.getX(x),g=l.getX(x+1),w=l.getX(x+2);s=wo(this,f,e,n,o,h,u,M,g,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let _=p,f=S;_<f;_+=3){let v=l.getX(_),y=l.getX(_+1),x=l.getX(_+2);s=wo(this,a,e,n,o,h,u,v,y,x),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,S=d.length;p<S;p++){let _=d[p],f=a[_.materialIndex],v=Math.max(_.start,m.start),y=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));for(let x=v,E=y;x<E;x+=3){let M=x,g=x+1,w=x+2;s=wo(this,f,e,n,o,h,u,M,g,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let _=p,f=S;_<f;_+=3){let v=_,y=_+1,x=_+2;s=wo(this,a,e,n,o,h,u,v,y,x),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function up(i,e,t,n,s,r,a,l){let c;if(e.side===Sn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===_s,l),c===null)return null;bo.copy(l),bo.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(bo);return o<t.near||o>t.far?null:{distance:o,point:bo.clone(),object:i}}function wo(i,e,t,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,go),i.getVertexAttribute("position",c,_o),i.getVertexAttribute("position",o,xo);let h=up(i,e,t,n,go,_o,xo,Cu);if(h){let u=new U;oa.getBarycoord(Cu,go,_o,xo,u),s&&(i.getVertexAttribute("uv",l,vo),i.getVertexAttribute("uv",c,yo),i.getVertexAttribute("uv",o,Mo),h.uv=new Ie().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(Mo,u.z)),r&&(i.getVertexAttribute("uv1",l,vo),i.getVertexAttribute("uv1",c,yo),i.getVertexAttribute("uv1",o,Mo),h.uv1=new Ie().addScaledVector(vo,u.x).addScaledVector(yo,u.y).addScaledVector(Mo,u.z)),a&&(i.getVertexAttribute("normal",l,Tu),i.getVertexAttribute("normal",c,Eu),i.getVertexAttribute("normal",o,Ru),h.normal=new U().addScaledVector(Tu,u.x).addScaledVector(Eu,u.y).addScaledVector(Ru,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:o,normal:new U,materialIndex:0};oa.getNormal(go,_o,xo,d.normal),h.face=d,h.barycoord=u}return h}var Qi=class extends Mn{constructor(e=null,t=1,n=1,s,r,a,l,c,o=Kt,h=Kt,u,d){super(null,a,l,c,o,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $n=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new _t,Iu=new _t,Ao=[],Pu=new Li,dp=new _t,Kr=new Xt,Qr=new Di,xi=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Pu.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(Pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),Qr.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),Iu.multiplyMatrices(n,hr),Kr.matrixWorld=Iu,Kr.raycast(e,Ao);for(let a=0,l=Ao.length;a<l;a++){let c=Ao[a];c.instanceId=r,c.object=this,t.push(c)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Sl,Un));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Di,fp=new Ie(.5,.5),To=new U,Ni=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],u=r[5],d=r[6],m=r[7],p=r[8],S=r[9],_=r[10],f=r[11],v=r[12],y=r[13],x=r[14],E=r[15];if(s[0].setComponents(o-a,m-h,f-p,E-v).normalize(),s[1].setComponents(o+a,m+h,f+p,E+v).normalize(),s[2].setComponents(o+l,m+u,f+S,E+y).normalize(),s[3].setComponents(o-l,m-u,f-S,E-y).normalize(),n)s[4].setComponents(c,d,_,x).normalize(),s[5].setComponents(o-c,m-d,f-_,E-x).normalize();else if(s[4].setComponents(o-c,m-d,f-_,E-x).normalize(),t===oi)s[5].setComponents(o+c,m+d,f+_,E+x).normalize();else if(t===_r)s[5].setComponents(c,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=fp.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new _t,Zo=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ca=class extends Mn{constructor(e=[],t=es,n,s,r,a,l,c,o,h){super(e,t,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fs=class extends Mn{constructor(e,t,n,s,r,a,l,c,o){super(e,t,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Mn{constructor(e,t,n=ei,s,r,a,l=Kt,c=Kt,o,h=Ii,u=1){if(h!==Ii&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends vi{constructor(e,t=ei,n=es,s,r,a=Kt,l=Kt,c,o=Ii){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],u=[],d=0,m=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function p(S,_,f,v,y,x,E,M,g,w,I){let R=x/g,F=E/w,H=x/2,z=E/2,k=M/2,W=g+1,ee=w+1,$=0,he=0,ne=new U;for(let de=0;de<ee;de++){let Ee=de*F-z;for(let ke=0;ke<W;ke++){let it=ke*R-H;ne[S]=it*v,ne[_]=Ee*y,ne[f]=k,o.push(ne.x,ne.y,ne.z),ne[S]=0,ne[_]=0,ne[f]=M>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(ke/g),u.push(1-de/w),$+=1}}for(let de=0;de<w;de++)for(let Ee=0;Ee<g;Ee++){let ke=d+Ee+W*de,it=d+Ee+W*(de+1),ie=d+(Ee+1)+W*(de+1),Le=d+(Ee+1)+W*de;c.push(ke,it,Le),c.push(it,ie,Le),he+=6}l.addGroup(m,he,I),m+=he,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var da=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],o=new U,h=new Ie;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*s;o.x=e*Math.cos(m),o.y=e*Math.sin(m),a.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vn=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],p=0,S=[],_=n/2,f=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(m,2));function v(){let x=new U,E=new U,M=0,g=(t-e)/n;for(let w=0;w<=r;w++){let I=[],R=w/r,F=R*(t-e)+e;for(let H=0;H<=s;H++){let z=H/s,k=z*c+l,W=Math.sin(k),ee=Math.cos(k);E.x=F*W,E.y=-R*n+_,E.z=F*ee,u.push(E.x,E.y,E.z),x.set(W,g,ee).normalize(),d.push(x.x,x.y,x.z),m.push(z,1-R),I.push(p++)}S.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=S[I][w],F=S[I+1][w],H=S[I+1][w+1],z=S[I][w+1];(e>0||I!==0)&&(h.push(R,F,z),M+=3),(t>0||I!==r-1)&&(h.push(F,H,z),M+=3)}o.addGroup(f,M,0),f+=M}function y(x){let E=p,M=new Ie,g=new U,w=0,I=x===!0?e:t,R=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,_*R,0),d.push(0,R,0),m.push(.5,.5),p++;let F=p;for(let H=0;H<=s;H++){let k=H/s*c+l,W=Math.cos(k),ee=Math.sin(k);g.x=I*ee,g.y=_*R,g.z=I*W,u.push(g.x,g.y,g.z),d.push(0,R,0),M.x=W*.5+.5,M.y=ee*.5*R+.5,m.push(M.x,M.y),p++}for(let H=0;H<s;H++){let z=E+H,k=F+H;x===!0?h.push(k,k+1,z):h.push(k+1,k,z),w+=3}o.addGroup(f,w,x===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fa=class i extends Vn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$o=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),o(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let y=new U,x=new U,E=new U;for(let M=0;M<t.length;M+=3)m(t[M+0],y),m(t[M+1],x),m(t[M+2],E),c(y,x,E,v)}function c(v,y,x,E){let M=E+1,g=[];for(let w=0;w<=M;w++){g[w]=[];let I=v.clone().lerp(x,w/M),R=y.clone().lerp(x,w/M),F=M-w;for(let H=0;H<=F;H++)H===0&&w===M?g[w][H]=I:g[w][H]=I.clone().lerp(R,H/F)}for(let w=0;w<M;w++)for(let I=0;I<2*(M-w)-1;I++){let R=Math.floor(I/2);I%2===0?(d(g[w][R+1]),d(g[w+1][R]),d(g[w][R])):(d(g[w][R+1]),d(g[w+1][R+1]),d(g[w+1][R]))}}function o(v){let y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=_(v)/2/Math.PI+.5,E=f(v)/Math.PI+.5;a.push(x,1-E)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],x=a[v+2],E=a[v+4],M=Math.max(y,x,E),g=Math.min(y,x,E);M>.9&&g<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function m(v,y){let x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){let v=new U,y=new U,x=new U,E=new U,M=new Ie,g=new Ie,w=new Ie;for(let I=0,R=0;I<r.length;I+=9,R+=6){v.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),M.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),E.copy(v).add(y).add(x).divideScalar(3);let F=_(E);S(M,R+0,v,F),S(g,R+2,y,F),S(w,R+4,x,F)}}function S(v,y,x,E){E<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=E/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new Ie:new U);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],l=new U,c=new _t;for(let m=0;m<=e;m++){let p=m/e;s[m]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),d<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(wt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(l,p))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(wt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(m=-m);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],m*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ar=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=o-this.aY;c=d*h-m*u+this.aX,o=d*u+m*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends Ar{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,e=0,t=0,n=0;function s(r,a,l,c){i=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,u){let d=(a-r)/o-(l-r)/(o+h)+(l-a)/h,m=(l-a)/h-(c-a)/(h+u)+(c-l)/u;d*=h,m*=h,s(a,l,d,m)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Du=new U,Nu=new U,Wc=new Dh,Xc=new Dh,qc=new Dh,Hn=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),o=Nu);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Du),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),m),S=Math.pow(u.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(h),m);S<1e-4&&(S=1),p<1e-4&&(p=S),_<1e-4&&(_=S),Wc.initNonuniformCatmullRom(o.x,u.x,d.x,h.x,p,S,_),Xc.initNonuniformCatmullRom(o.y,u.y,d.y,h.y,p,S,_),qc.initNonuniformCatmullRom(o.z,u.z,d.z,h.z,p,S,_)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(o.x,u.x,d.x,h.x,this.tension),Xc.initCatmullRom(o.y,u.y,d.y,h.y,this.tension),qc.initCatmullRom(o.z,u.z,d.z,h.z,this.tension));return n.set(Wc.calc(c),Xc.calc(c),qc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,c=i*l;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*l+r*i+t}function pp(i,e){let t=1-i;return t*t*e}function mp(i,e){return 2*(1-i)*i*e}function gp(i,e){return i*i*e}function ea(i,e,t,n){return pp(i,e)+mp(i,t)+gp(i,n)}function _p(i,e){let t=1-i;return t*t*t*e}function xp(i,e){let t=1-i;return 3*t*t*i*e}function vp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function ta(i,e,t,n,s){return _p(i,e)+xp(i,t)+vp(i,n)+yp(i,s)}var pa=class extends Jn{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ta(e,s.x,r.x,a.x,l.x),ta(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Jn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(ta(e,s.x,r.x,a.x,l.x),ta(e,s.y,r.y,a.y,l.y),ta(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Jn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Jn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Jn{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,s.x,r.x,a.x),ea(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Jn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(e,s.x,r.x,a.x),ea(e,s.y,r.y,a.y),ea(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Uu(l,c.x,o.x,h.x,u.x),Uu(l,c.y,o.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},jo=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Hn,CubicBezierCurve:pa,CubicBezierCurve3:Ko,EllipseCurve:Ar,LineCurve:ma,LineCurve3:Qo,QuadraticBezierCurve:ga,QuadraticBezierCurve3:_a,SplineCurve:xa}),el=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},va=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ga(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new pa(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,r,a,l,c),this}absellipse(e,t,n,s,r,a,l,c){let o=new Ar(e,t,n,s,r,a,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tr=class extends va{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new va().fromJSON(s))}return this}};function Mp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=Tp(i,e,r,t)),i.length>80*t){l=i[0],c=i[1];let h=l,u=c;for(let d=t;d<s;d+=t){let m=i[d],p=i[d+1];m<l&&(l=m),p<c&&(c=p),m>h&&(h=m),p>u&&(u=p)}o=Math.max(h-l,u-c),o=o!==0?32767/o:0}return ya(r,a,t,l,c,o,0),a}function Cd(i,e,t,n,s){let r;if(s===Op(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fu(a/n|0,i[a],i[a+1],r);return r&&Er(r,r.next)&&(Sa(r),r=r.next),r}function Us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Er(t,t.next)||tn(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Pp(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?bp(i,n,s,r):Sp(i)){e.push(c.i,i.i,o.i),Sa(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=wp(Us(i),e),ya(i,e,t,n,s,r,2)):a===2&&Ap(i,e,t,n,s,r):ya(Us(i),e,t,n,s,r,1);break}}}function Sp(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,c=t.y,o=n.y,h=Math.min(s,r,a),u=Math.min(l,c,o),d=Math.max(s,r,a),m=Math.max(l,c,o),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=m&&jr(s,l,r,c,a,o,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,h=s.y,u=r.y,d=a.y,m=Math.min(l,c,o),p=Math.min(h,u,d),S=Math.max(l,c,o),_=Math.max(h,u,d),f=Qc(m,p,e,t,n),v=Qc(S,_,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=f&&x&&x.z<=v;){if(y.x>=m&&y.x<=S&&y.y>=p&&y.y<=_&&y!==s&&y!==a&&jr(l,h,c,u,o,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=m&&x.x<=S&&x.y>=p&&x.y<=_&&x!==s&&x!==a&&jr(l,h,c,u,o,d,x.x,x.y)&&tn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=S&&y.y>=p&&y.y<=_&&y!==s&&y!==a&&jr(l,h,c,u,o,d,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=m&&x.x<=S&&x.y>=p&&x.y<=_&&x!==s&&x!==a&&jr(l,h,c,u,o,d,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Er(n,s)&&Pd(n,t,t.next,s)&&Ma(n,s)&&Ma(s,n)&&(e.push(n.i,t.i,s.i),Sa(t),Sa(t.next),t=i=s),t=t.next}while(t!==i);return Us(t)}function Ap(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Np(a,l)){let c=Ld(a,l);a=Us(a,a.next),c=Us(c,c.next),ya(a,e,t,n,s,r,0),ya(c,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Tp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,c=r<a-1?e[r+1]*n:i.length,o=Cd(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(Dp(o))}s.sort(Ep);for(let r=0;r<s.length;r++)t=Rp(s[r],t);return t}function Ep(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Rp(i,e){let t=Cp(i,e);if(!t)return e;let n=Ld(t,i);return Us(n,n.next),Us(t,t.next)}function Cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Er(i,t))return t;do{if(Er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,c=a.x,o=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Id(s<o?n:r,s,c,o,s<o?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ma(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Ip(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function Ip(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function Pp(i,e,t,n){let s=i;do s.z===0&&(s.z=Qc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lp(s)}function Lp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let o=0;o<t&&(l++,a=a.nextZ,!!a);o++);let c=t;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Qc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Id(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function jr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Id(i,e,t,n,s,r,a,l)}function Np(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Up(i,e)&&(Ma(i,e)&&Ma(e,i)&&Fp(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||Er(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Er(i,e){return i.x===e.x&&i.y===e.y}function Pd(i,e,t,n){let s=Ro(tn(i,e,t)),r=Ro(tn(i,e,n)),a=Ro(tn(t,n,i)),l=Ro(tn(t,n,e));return!!(s!==r&&a!==l||s===0&&Eo(i,t,e)||r===0&&Eo(i,n,e)||a===0&&Eo(t,i,n)||l===0&&Eo(t,e,n))}function Eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ro(i){return i>0?1:i<0?-1:0}function Up(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ma(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function Fp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ld(i,e){let t=jc(i.i,i.x,i.y),n=jc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fu(i,e,t,n){let s=jc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Op(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var eh=class{static triangulate(e,t,n=2){return Mp(e,t,n)}},Ds=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ou(e),Bu(n,e);let a=e.length;t.forEach(Ou);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Bu(n,t[c]);let l=eh.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ba=class i extends Nt{constructor(e=new Tr([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,c=e.length;l<c;l++){let o=e[l];a(o)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:m-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Bp,y,x=!1,E,M,g,w;if(f){y=f.getSpacedPoints(h),x=!0,d=!1;let le=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(h,le),M=new U,g=new U,w=new U}d||(_=0,m=0,p=0,S=0);let I=l.extractPoints(o),R=I.shape,F=I.holes;!Ds.isClockWise(R)&&(R=R.reverse());for(let le=0,be=F.length;le<be;le++){let ve=F[le];Ds.isClockWise(ve)&&(F[le]=ve.reverse())}function z(le){let ve=10000000000000001e-36,Be=le[0];for(let Pe=1;Pe<=le.length;Pe++){let ut=Pe%le.length,qe=le[ut],ft=qe.x-Be.x,at=qe.y-Be.y,At=ft*ft+at*at,O=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Be.x),Math.abs(Be.y)),Vt=ve*O*O;if(At<=Vt){le.splice(ut,1),Pe--;continue}Be=qe}}z(R),F.forEach(z);let k=F.length,W=R;for(let le=0;le<k;le++){let be=F[le];R=R.concat(be)}function ee(le,be,ve){return be||rt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(be,ve)}let $=R.length;function he(le,be,ve){let Be,Pe,ut,qe=le.x-be.x,ft=le.y-be.y,at=ve.x-le.x,At=ve.y-le.y,O=qe*qe+ft*ft,Vt=qe*At-ft*at;if(Math.abs(Vt)>Number.EPSILON){let pt=Math.sqrt(O),Rt=Math.sqrt(at*at+At*At),Ce=be.x-ft/pt,Ht=be.y+qe/pt,Ue=ve.x-At/Rt,tt=ve.y+at/Rt,C=((Ue-Ce)*At-(tt-Ht)*at)/(qe*At-ft*at);Be=Ce+qe*C-le.x,Pe=Ht+ft*C-le.y;let A=Be*Be+Pe*Pe;if(A<=2)return new Ie(Be,Pe);ut=Math.sqrt(A/2)}else{let pt=!1;qe>Number.EPSILON?at>Number.EPSILON&&(pt=!0):qe<-Number.EPSILON?at<-Number.EPSILON&&(pt=!0):Math.sign(ft)===Math.sign(At)&&(pt=!0),pt?(Be=-ft,Pe=qe,ut=Math.sqrt(O)):(Be=qe,Pe=ft,ut=Math.sqrt(O/2))}return new Ie(Be/ut,Pe/ut)}let ne=[];for(let le=0,be=W.length,ve=be-1,Be=le+1;le<be;le++,ve++,Be++)ve===be&&(ve=0),Be===be&&(Be=0),ne[le]=he(W[le],W[ve],W[Be]);let de=[],Ee,ke=ne.concat();for(let le=0,be=k;le<be;le++){let ve=F[le];Ee=[];for(let Be=0,Pe=ve.length,ut=Pe-1,qe=Be+1;Be<Pe;Be++,ut++,qe++)ut===Pe&&(ut=0),qe===Pe&&(qe=0),Ee[Be]=he(ve[Be],ve[ut],ve[qe]);de.push(Ee),ke=ke.concat(Ee)}let it;if(_===0)it=Ds.triangulateShape(W,F);else{let le=[],be=[];for(let ve=0;ve<_;ve++){let Be=ve/_,Pe=m*Math.cos(Be*Math.PI/2),ut=p*Math.sin(Be*Math.PI/2)+S;for(let qe=0,ft=W.length;qe<ft;qe++){let at=ee(W[qe],ne[qe],ut);We(at.x,at.y,-Pe),Be===0&&le.push(at)}for(let qe=0,ft=k;qe<ft;qe++){let at=F[qe];Ee=de[qe];let At=[];for(let O=0,Vt=at.length;O<Vt;O++){let pt=ee(at[O],Ee[O],ut);We(pt.x,pt.y,-Pe),Be===0&&At.push(pt)}Be===0&&be.push(At)}}it=Ds.triangulateShape(le,be)}let ie=it.length,Le=p+S;for(let le=0;le<$;le++){let be=d?ee(R[le],ke[le],Le):R[le];x?(g.copy(E.normals[0]).multiplyScalar(be.x),M.copy(E.binormals[0]).multiplyScalar(be.y),w.copy(y[0]).add(g).add(M),We(w.x,w.y,w.z)):We(be.x,be.y,0)}for(let le=1;le<=h;le++)for(let be=0;be<$;be++){let ve=d?ee(R[be],ke[be],Le):R[be];x?(g.copy(E.normals[le]).multiplyScalar(ve.x),M.copy(E.binormals[le]).multiplyScalar(ve.y),w.copy(y[le]).add(g).add(M),We(w.x,w.y,w.z)):We(ve.x,ve.y,u/h*le)}for(let le=_-1;le>=0;le--){let be=le/_,ve=m*Math.cos(be*Math.PI/2),Be=p*Math.sin(be*Math.PI/2)+S;for(let Pe=0,ut=W.length;Pe<ut;Pe++){let qe=ee(W[Pe],ne[Pe],Be);We(qe.x,qe.y,u+ve)}for(let Pe=0,ut=F.length;Pe<ut;Pe++){let qe=F[Pe];Ee=de[Pe];for(let ft=0,at=qe.length;ft<at;ft++){let At=ee(qe[ft],Ee[ft],Be);x?We(At.x,At.y+y[h-1].y,y[h-1].x+ve):We(At.x,At.y,u+ve)}}}Se(),Ze();function Se(){let le=s.length/3;if(d){let be=0,ve=$*be;for(let Be=0;Be<ie;Be++){let Pe=it[Be];nt(Pe[2]+ve,Pe[1]+ve,Pe[0]+ve)}be=h+_*2,ve=$*be;for(let Be=0;Be<ie;Be++){let Pe=it[Be];nt(Pe[0]+ve,Pe[1]+ve,Pe[2]+ve)}}else{for(let be=0;be<ie;be++){let ve=it[be];nt(ve[2],ve[1],ve[0])}for(let be=0;be<ie;be++){let ve=it[be];nt(ve[0]+$*h,ve[1]+$*h,ve[2]+$*h)}}n.addGroup(le,s.length/3-le,0)}function Ze(){let le=s.length/3,be=0;Re(W,be),be+=W.length;for(let ve=0,Be=F.length;ve<Be;ve++){let Pe=F[ve];Re(Pe,be),be+=Pe.length}n.addGroup(le,s.length/3-le,1)}function Re(le,be){let ve=le.length;for(;--ve>=0;){let Be=ve,Pe=ve-1;Pe<0&&(Pe=le.length-1);for(let ut=0,qe=h+_*2;ut<qe;ut++){let ft=$*ut,at=$*(ut+1),At=be+Be+ft,O=be+Pe+ft,Vt=be+Pe+at,pt=be+Be+at;Xe(At,O,Vt,pt)}}}function We(le,be,ve){c.push(le),c.push(be),c.push(ve)}function nt(le,be,ve){ht(le),ht(be),ht(ve);let Be=s.length/3,Pe=v.generateTopUV(n,s,Be-3,Be-2,Be-1);yt(Pe[0]),yt(Pe[1]),yt(Pe[2])}function Xe(le,be,ve,Be){ht(le),ht(be),ht(Be),ht(be),ht(ve),ht(Be);let Pe=s.length/3,ut=v.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);yt(ut[0]),yt(ut[1]),yt(ut[3]),yt(ut[1]),yt(ut[2]),yt(ut[3])}function ht(le){s.push(c[le*3+0]),s.push(c[le*3+1]),s.push(c[le*3+2])}function yt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jo[s.type]().fromJSON(s)),new i(n,e.options)}},Bp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],c=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new Ie(r,a),new Ie(l,c),new Ie(o,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],c=e[t*3+2],o=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],m=e[s*3+1],p=e[s*3+2],S=e[r*3],_=e[r*3+1],f=e[r*3+2];return Math.abs(l-h)<Math.abs(a-o)?[new Ie(a,1-c),new Ie(o,1-u),new Ie(d,1-p),new Ie(S,1-f)]:[new Ie(l,1-c),new Ie(h,1-u),new Ie(m,1-p),new Ie(_,1-f)]}};function zp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fs=class i extends $o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Kn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,u=e/l,d=t/c,m=[],p=[],S=[],_=[];for(let f=0;f<h;f++){let v=f*d-a;for(let y=0;y<o;y++){let x=y*u-r;p.push(x,-v,0),S.push(0,0,1),_.push(y/l),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<l;v++){let y=v+o*f,x=v+o*(f+1),E=v+1+o*(f+1),M=v+1+o*f;m.push(y,x,M),m.push(x,E,M)}this.setIndex(m),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cn=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,h=[],u=new U,d=new U,m=[],p=[],S=[],_=[];for(let f=0;f<=n;f++){let v=[],y=f/n,x=a+y*l,E=e*Math.cos(x),M=Math.sqrt(e*e-E*E),g=0;f===0&&a===0?g=.5/t:f===n&&c===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let I=w/t,R=s+I*r;u.x=-M*Math.cos(R),u.y=E,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),_.push(I+g,1-y),v.push(o++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let y=h[f][v+1],x=h[f][v],E=h[f+1][v],M=h[f+1][v+1];(f!==0||a>0)&&m.push(y,x,M),(f!==n-1||c<Math.PI)&&m.push(x,E,M)}this.setIndex(m),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(S,3)),this.setAttribute("uv",new lt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qn=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],u=[],d=new U,m=new U,p=new U;for(let S=0;S<=n;S++){let _=a+S/n*l;for(let f=0;f<=s;f++){let v=f/s*r;m.x=(e+t*Math.cos(_))*Math.cos(v),m.y=(e+t*Math.cos(_))*Math.sin(v),m.z=t*Math.sin(_),o.push(m.x,m.y,m.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(m,d).normalize(),h.push(p.x,p.y,p.z),u.push(f/s),u.push(S/n)}}for(let S=1;S<=n;S++)for(let _=1;_<=s;_++){let f=(s+1)*S+_-1,v=(s+1)*(S-1)+_-1,y=(s+1)*(S-1)+_,x=(s+1)*S+_;c.push(f,v,x),c.push(v,y,x)}this.setIndex(c),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Rr=class i extends Nt{constructor(e=new _a(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new U,c=new U,o=new Ie,h=new U,u=[],d=[],m=[],p=[];S(),this.setIndex(p),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(m,2));function S(){for(let y=0;y<t;y++)_(y);_(r===!1?t:0),v(),f()}function _(y){h=e.getPointAt(y/t,h);let x=a.normals[y],E=a.binormals[y];for(let M=0;M<=s;M++){let g=M/s*Math.PI*2,w=Math.sin(g),I=-Math.cos(g);c.x=I*x.x+w*E.x,c.y=I*x.y+w*E.y,c.z=I*x.z+w*E.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}function f(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let E=(s+1)*(y-1)+(x-1),M=(s+1)*y+(x-1),g=(s+1)*y+x,w=(s+1)*(y-1)+x;p.push(E,M,w),p.push(M,g,w)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)o.x=y/t,o.y=x/s,m.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zu(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Dd={clone:Gs,merge:Ln},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yi=class extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var li=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ur(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,l=2*t-n;break;case Kc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jc:a=e,c=2*n-t;break;case Kc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-t)/(s-t),S=p*p,_=S*p,f=-d*_+2*d*S-d*p,v=(1+d)*_+(-1.5-2*d)*S+(-.5+d)*p+1,y=(-1-m)*_+(1.5+m)*S+.5*p,x=m*_-m*S;for(let E=0;E!==l;++E)r[E]=f*a[h+E]+v*a[o+E]+y*a[c+E]+x*a[u+E];return r}},rl=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)r[d]=a[o+d]*u+a[c+d]*h;return r}},al=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends ps{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),S=1-p;for(let _=0;_!==l;++_)r[_]=a[o+_]*S+a[c+_]*p;return r}let d=l*2,m=e-1;for(let p=0;p!==l;++p){let S=a[o+p],_=a[c+p],f=m*d+p*2,v=u[f],y=u[f+1],x=e*d+p*2,E=h[x],M=h[x+1],g=Wp(n,t,v,E,s);r[p]=Nd(g,S,y,M,_)}return r}};function Nd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Hp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Nd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Hp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Co(e.settings)&&(n.settings={inTangents:ur(e.settings.inTangents,Array),outTangents:ur(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Co(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Co(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&Wf(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){rt("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let u=l*n,d=u-n,m=u+n;for(let p=0;p!==n;++p){let S=t[u+p];if(S!==t[d+p]||S!==t[m+p]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Ho;var ms=class extends jn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=na;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)yn.slerpFlat(r,0,a,o-l,a,o,c);return r}},wa=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends jn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=na;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=o.length;u<d;u+=2){let m=o[u],p=o[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new dl,fl=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ta=class extends Aa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yc=new _t,Vu=new U,Hu=new U,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=new U,Po=new yn,Ei=new U,Ea=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Po,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Io,Po,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Po,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new U,Wu=new Ie,Xu=new Ie,Cn=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Os=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends pl{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ji=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var dr=-90,fr=1,Cr=class extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(dr,fr,e,t);s.layers=this.layers,this.add(s);let r=new Cn(dr,fr,e,t);r.layers=this.layers,this.add(r);let a=new Cn(dr,fr,e,t);a.layers=this.layers,this.add(a);let l=new Cn(dr,fr,e,t);l.layers=this.layers,this.add(l);let c=new Cn(dr,fr,e,t);c.layers=this.layers,this.add(c);let o=new Cn(dr,fr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ml=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",Xp=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",qp="[^"+Uh.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Zp=/(WCOD+)?/.source.replace("WCOD",qp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Kp=new RegExp("^"+Yp+Zp+$p+Jp+"$"),Qp=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],nh=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=Kp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(t.objectIndex)||Lo.includes(s)||Lo.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=nh;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rv=new Float32Array(1);var qu=new _t,Ca=class{constructor(e,t,n=0,s=1/0){this.ray=new la(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(e,t=!0,n=[]){return ih(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ih(e[s],this,n,t);return n.sort(Yu),n}};function Yu(i,e){return i.distance-e.distance}function ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)ih(r[a],e,t,!0)}}var sh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var $i=jp();function jp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):o<-14?(n[c]=1024>>-o-14,n[c|256]=1024>>-o-14|32768,s[c]=-o-1,s[c|256]=-o-1):o<=15?(n[c]=o+15<<10,n[c|256]=o+15<<10|32768,s[c]=13,s[c|256]=13):o<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[c]=o|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function em(i){Math.abs(i)>65504&&ot("DataUtils.toHalfFloat(): Value out of range."),i=wt(i,-65504,65504),$i.floatView[0]=i;let e=$i.uint32View[0],t=e>>23&511;return $i.baseTable[t]+((e&8388607)>>$i.shiftTable[t])}function tm(i){let e=i>>10;return $i.uint32View[0]=$i.mantissaTable[$i.offsetTable[e]+(i&1023)]+$i.exponentTable[e],$i.floatView[0]}var Ia=class{static toHalfFloat(e){return em(e)}static fromHalfFloat(e){return tm(e)}};function Oh(i,e,t,n){let s=nm(n);switch(t){case bh:return i*e;case Sl:return i*e/s.components*s.byteLength;case bl:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case wh:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case ka:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jl:case Kl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nm(i){switch(i){case Wn:case vh:return{byteLength:1,components:1};case Dr:case yh:case ti:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case ei:case vl:case Un:return{byteLength:4,components:1};case Mh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hm(i){let e=new WeakMap;function t(c,o){let h=c.array,u=c.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(o,m),i.bufferData(o,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,o,h){let u=o.array,d=o.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let p=1;p<d.length;p++){let S=d[m],_=d[p];_.start<=S.start+S.count+1?S.count=Math.max(S.count,_.start+_.count-S.start):(++m,d[m]=_)}d.length=m+1;for(let p=0,S=d.length;p<S;p++){let _=d[p];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(i.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:r,remove:a,update:l}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ANISOTROPY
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform float backgroundBlurriness;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:um,alphahash_pars_fragment:dm,alphamap_fragment:fm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:vm,batching_vertex:ym,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:wm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:km,colorspace_pars_fragment:Gm,envmap_fragment:Vm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:$m,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:Qm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:h0,lights_fragment_end:u0,lightprobes_pars_fragment:d0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:_0,map_pars_fragment:x0,map_particle_fragment:v0,map_particle_pars_fragment:y0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:A0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:$0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:Q0,skinnormal_vertex:j0,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:hg,background_frag:ug,backgroundCube_vert:dg,backgroundCube_frag:fg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:_g,distance_vert:xg,distance_frag:vg,equirect_vert:yg,equirect_frag:Mg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:wg,meshbasic_frag:Ag,meshlambert_vert:Tg,meshlambert_frag:Eg,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:zg,shadow_vert:kg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Hg},Xa=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Bs});r.uniforms.tEquirect.value=t;let a=new Xt(s,r),l=t.minFilter;return t.minFilter===Oi&&(t.minFilter=vn),new Cr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},rc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Xt(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===es||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(i,e,t){return new Xa(i,{minFilter:Oi,generateMipmaps:e,type:ti,colorSpace:ia,depthBuffer:t})}function Or(i,e,t){return new gn({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Sn,blending:Bs,depthTest:!1,depthWrite:!1})}function Fd(i){return Or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Od(i){return Or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wg=256,Bd=256,Xg=512,kh=class{constructor(e){this._cubeMapGenerator=new rc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nc(6/r),16),Wg),l=Math.min(2*a,Bd),c=2/l,o=2/a,h=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ac(a,!1,!1),n.texture.minFilter=vn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===es||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nc(s),Bd),Xg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qg(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ki={basic:{uniforms:Ln([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Ln([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Ln([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Ln([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Ln([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Ln([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Ln([ze.points,ze.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Ln([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Ln([ze.common,ze.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Ln([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Ln([ze.sprite,ze.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Ln([ze.common,ze.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Ln([ze.lights,ze.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};ki.physical={uniforms:Ln([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var ic={r:0,b:0,g:0},Yg=new _t,rf=new mt;rf.set(-1,0,0,0,1,0,0,0,1);function Zg(i,e,t,n,s,r){let a=new ct(0),l=s===!0?0:1,c,o,h=null,u=0,d=null,m=new WeakMap,p=null;function S(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===es||g===xs||g===Na||g===Ua)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=_(E):M=e.get(M)}return M}function _(E){let M=E.background,g=m.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(E,g));let w=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==w){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new kh(i)),g.renderTarget=p.fromTexture(M,w,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function f(E){let M=!1,g=S(E);g===null?y(a,l):g&&g.isColor&&(y(g,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,M){let g=S(M);g&&g.isCubeTexture?(o===void 0&&(o=new Xt(new Ui(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Gs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=g,o.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(rf),o.material.toneMapped=Pt.getTransfer(g.colorSpace)!==kt,(h!==g||u!==g.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Xt(new Kn(2,2),new gn({name:"BackgroundMaterial",uniforms:Gs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(g.colorSpace)!==kt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function y(E,M){E.getRGB(ic,Nh(i)),t.buffers.color.setClear(ic.r,ic.g,ic.b,M,r)}function x(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),l=M,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,y(a,l)},render:f,addToRenderList:v,dispose:x}}function $g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(F,H,z,k,W){let ee=!1,$=u(F,k,z,H);r!==$&&(r=$,o(r.object)),ee=m(F,k,z,W),ee&&p(F,k,z,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,x(F,H,z,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function o(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,H,z,k){let W=k.wireframe===!0,ee=n[H.id];ee===void 0&&(ee={},n[H.id]=ee);let $=F.isInstancedMesh===!0?F.id:0,he=ee[$];he===void 0&&(he={},ee[$]=he);let ne=he[z.id];ne===void 0&&(ne={},he[z.id]=ne);let de=ne[W];return de===void 0&&(de=d(c()),ne[W]=de),de}function d(F){let H=[],z=[],k=[];for(let W=0;W<t;W++)H[W]=0,z[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:k,object:F,attributes:{},index:null}}function m(F,H,z,k){let W=r.attributes,ee=H.attributes,$=0,he=z.getAttributes();for(let ne in he)if(he[ne].location>=0){let Ee=W[ne],ke=ee[ne];if(ke===void 0&&(ne==="instanceMatrix"&&F.instanceMatrix&&(ke=F.instanceMatrix),ne==="instanceColor"&&F.instanceColor&&(ke=F.instanceColor)),Ee===void 0||Ee.attribute!==ke||ke&&Ee.data!==ke.data)return!0;$++}return r.attributesNum!==$||r.index!==k}function p(F,H,z,k){let W={},ee=H.attributes,$=0,he=z.getAttributes();for(let ne in he)if(he[ne].location>=0){let Ee=ee[ne];Ee===void 0&&(ne==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),ne==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor));let ke={};ke.attribute=Ee,Ee&&Ee.data&&(ke.data=Ee.data),W[ne]=ke,$++}r.attributes=W,r.attributesNum=$,r.index=k}function S(){let F=r.newAttributes;for(let H=0,z=F.length;H<z;H++)F[H]=0}function _(F){f(F,0)}function f(F,H){let z=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;z[F]=1,k[F]===0&&(i.enableVertexAttribArray(F),k[F]=1),W[F]!==H&&(i.vertexAttribDivisor(F,H),W[F]=H)}function v(){let F=r.newAttributes,H=r.enabledAttributes;for(let z=0,k=H.length;z<k;z++)H[z]!==F[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function y(F,H,z,k,W,ee,$){$===!0?i.vertexAttribIPointer(F,H,z,W,ee):i.vertexAttribPointer(F,H,z,k,W,ee)}function x(F,H,z,k){S();let W=k.attributes,ee=z.getAttributes(),$=H.defaultAttributeValues;for(let he in ee){let ne=ee[he];if(ne.location>=0){let de=W[he];if(de===void 0&&(he==="instanceMatrix"&&F.instanceMatrix&&(de=F.instanceMatrix),he==="instanceColor"&&F.instanceColor&&(de=F.instanceColor)),de!==void 0){let Ee=de.normalized,ke=de.itemSize,it=e.get(de);if(it===void 0)continue;let ie=it.buffer,Le=it.type,Se=it.bytesPerElement,Ze=Le===i.INT||Le===i.UNSIGNED_INT||de.gpuType===vl;if(de.isInterleavedBufferAttribute){let Re=de.data,We=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,nt=de.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Xe=0;Xe<ne.locationSize;Xe++)f(ne.location+Xe,Re.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Xe=0;Xe<ne.locationSize;Xe++)_(ne.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Xe=0;Xe<ne.locationSize;Xe++)y(ne.location+Xe,ke/ne.locationSize,Le,Ee,We*Se,(nt+ke/ne.locationSize*Xe)*Se,Ze)}else{if(de.isInstancedBufferAttribute){for(let Re=0;Re<ne.locationSize;Re++)f(ne.location+Re,de.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Re=0;Re<ne.locationSize;Re++)_(ne.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Re=0;Re<ne.locationSize;Re++)y(ne.location+Re,ke/ne.locationSize,Le,Ee,ke*Se,ke/ne.locationSize*Re*Se,Ze)}}else if($!==void 0){let Ee=$[he];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(ne.location,Ee);break;case 3:i.vertexAttrib3fv(ne.location,Ee);break;case 4:i.vertexAttrib4fv(ne.location,Ee);break;default:i.vertexAttrib1fv(ne.location,Ee)}}}}v()}function E(){I();for(let F in n){let H=n[F];for(let z in H){let k=H[z];for(let W in k){let ee=k[W];for(let $ in ee)h(ee[$].object),delete ee[$];delete k[W]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let H=n[F.id];for(let z in H){let k=H[z];for(let W in k){let ee=k[W];for(let $ in ee)h(ee[$].object),delete ee[$];delete k[W]}}delete n[F.id]}function g(F){for(let H in n){let z=n[H];for(let k in z){let W=z[k];if(W[F.id]===void 0)continue;let ee=W[F.id];for(let $ in ee)h(ee[$].object),delete ee[$];delete W[F.id]}}}function w(F){for(let H in n){let z=n[H],k=F.isInstancedMesh===!0?F.id:0,W=z[k];if(W!==void 0){for(let ee in W){let $=W[ee];for(let he in $)h($[he].object),delete $[he];delete W[ee]}delete z[k],Object.keys(z).length===0&&delete n[H]}}}function I(){R(),a=!0,r!==s&&(r=s,o(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:_,disableUnusedAttributes:v}}function Jg(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let d=0;for(let m=0;m<h;m++)d+=o[m];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Kg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ni&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let w=g===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Wn&&g!==Un&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(ot("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:M}}function Qg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zn,l=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let p=u.clippingPlanes,S=u.clipIntersection,_=u.clipShadows,f=i.get(u);if(!s||p===null||p.length===0||r&&!_)r?h(null):o();else{let v=r?0:n,y=v*4,x=f.clippingState||null;c.value=x,x=h(p,d,y,m);for(let E=0;E!==y;++E)x[E]=t[E];f.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,p){let S=u!==null?u.length:0,_=null;if(S!==0){if(_=c.value,p!==!0||_===null){let f=m+S*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(_===null||_.length<f)&&(_=new Float32Array(f));for(let y=0,x=m;y!==S;++y,x+=4)a.copy(u[y]).applyMatrix4(v,l),a.normal.toArray(_,x),_[x+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}var zd=256,jg=3,e_=20,af=256,of=16,t_=3,n_=new U,i_=new ct,Fr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=n_}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,p=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(i_));let _=new Cr(n,s,h);return _.position.copy(l),_.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=p,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zd,nc(e))}_fromTexture(e,t){e.mapping===es||e.mapping===xs?this._setSize(e.image.length===0?zd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ac(e,!1,!1),n=Math.log2(e)-jg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=r_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/of);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-t_)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(af*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function s_(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function r_(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function a_(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function o_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Na||m===Ua)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let S=new Xa(p.height);return S.fromEquirectangularTexture(i,d),e.set(d,S),d.addEventListener("dispose",o),l(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===Na||m===Ua,S=m===es||m===xs;if(p||S){let _=t.get(d),f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new Fr(i)),_=p?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{let v=d.image;return p&&v&&v.height>0||S&&v&&c(v)?(n===null&&(n=new Fr(i)),_=p?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function l(d,m){return m===Na?d.mapping=es:m===Ua&&(d.mapping=xs),d}function c(d){let m=0,p=6;for(let S=0;S<p;S++)d[S]!==void 0&&m++;return m===p}function o(d){let m=d.target;m.removeEventListener("dispose",o);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function l_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ci("WebGLRenderer: "+n+" extension not supported."),s}}}function c_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let S=r.get(p);S&&(e.remove(S),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(p,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(p){let S=p.attributes;for(let _ in S)e.update(S[_],i.ARRAY_BUFFER)}function u(p){let S=p.index,_=p.attributes.position,f=0;if(_===void 0)return;let v=S!==null?S.count:_.count-1,y=_.count>=65535?wr:br,x=new y(Math.ceil(v/3)*6,1),E=x.array;if(S!==null){let g=S.array;f=S.version;for(let w=0,I=0;w<v;w+=3){let R=g[w+0],F=g[w+1],H=g[w+2];E[I++]=R,E[I++]=F,E[I++]=F,E[I++]=H,E[I++]=H,E[I++]=R}}else{f=_.version;for(let g=0,w=0;g<v;g+=3){let I=g+0,R=g+1,F=g+2;E[w++]=I,E[w++]=R,E[w++]=R,E[w++]=F,E[w++]=F,E[w++]=I}}x.version=f;let M=r.get(p);M&&e.remove(M),r.set(p,x)}function d(p){let S=r.get(p);if(S){let _=p.index;_!==null&&S.version<_.version&&u(p)}else u(p);return r.get(p)}function m(){for(let p in s){let S=s[p].deref();S!==void 0&&c(S)}}return{get:o,update:h,getWireframeAttribute:d,dispose:m}}function h_(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function o(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let S=0;for(let _=0;_<m;_++)S+=d[_];t.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function u_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function d_(i,e,t){let n=new WeakMap,s=new Ot;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let I=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],y=0;m===!0&&(y=1),p===!0&&(y=2),S===!0&&(y=3);let x=l.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*E*4*u),g=new aa(M,x,E,u);g.type=Un,g.needsUpdate=!0;let w=y*4;for(let R=0;R<u;R++){let F=_[R],H=f[R],z=v[R],k=x*E*4*R;for(let W=0;W<F.count;W++){let ee=W*w;m===!0&&(s.fromBufferAttribute(F,W),M[k+ee+0]=s.x,M[k+ee+1]=s.y,M[k+ee+2]=s.z,M[k+ee+3]=0),p===!0&&(s.fromBufferAttribute(H,W),M[k+ee+4]=s.x,M[k+ee+5]=s.y,M[k+ee+6]=s.z,M[k+ee+7]=0),S===!0&&(s.fromBufferAttribute(z,W),M[k+ee+8]=s.x,M[k+ee+9]=s.y,M[k+ee+10]=s.z,M[k+ee+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Ie(x,E)},n.set(l,d),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<o.length;S++)m+=o[S];let p=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function f_(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,u=o.geometry,d=e.get(o,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let m=o.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var p_={[uh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[Lr]:"CUSTOM_TONE_MAPPING"};function m_(i,e,t,n,s,r){let a=new In(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new Nt;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let u=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(h,u),m=new Os(-1,1,1,-1,0,1),p=null,S=null,_=!1,f,v=null,y=[],x=!1,E=performance.now();this.setSize=function(M,g){a.setSize(M,g),l!==null&&l.setSize(M,g),c!==null&&c.setSize(M,g);for(let w=0;w<y.length;w++){let I=y[w];I.setSize&&I.setSize(M,g)}},this.setEffects=function(M){y=M,x=y.length>0&&y[0].isRenderPass===!0;let g=a.width,w=a.height;y.length>0&&l===null&&(l=new In(g,w,{type:ti,depthBuffer:!1,stencilBuffer:!1}),c=new In(g,w,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&y.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&o===null&&(o=new vi(g,w),r===!0&&(o.format=Bi,o.type=ks)),a.dispose(),a.depthTexture=I?o:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<y.length;R++){let F=y[R];F.setSize&&F.setSize(g,w),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(o)}},this.begin=function(M,g){if(_||M.toneMapping===Fi&&y.length===0)return!1;if(v=g,g!==null){let w=g.width,I=g.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return x===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=Fi,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=f,_=!0;let g=performance.now(),w=(g-E)/1e3;E=g;let I=a,R=l;for(let F=0;F<y.length;F++){let H=y[F];H.enabled!==!1&&(H.render(M,R,I,w),H.needsSwap!==!1&&(I=R,R=R===l?c:l))}if(p!==M.outputColorSpace||S!==M.toneMapping){p=M.outputColorSpace,S=M.toneMapping,u.defines={},Pt.getTransfer(p)===kt&&(u.defines.SRGB_TRANSFER="");let F=p_[S];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(d,m),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}var lf=new Mn,cf=new vi(1,1),hf=new ha(1),uf=new aa,df=new Yo,ff=new ca,kd=[],Gd=[],Vd=new Float32Array(16),Hd=new Float32Array(9),Wd=new Float32Array(4);function Br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function g_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Wd.set(n),i.uniformMatrix2fv(this.addr,!1,Wd),fn(t,n)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Hd.set(n),i.uniformMatrix3fv(this.addr,!1,Hd),fn(t,n)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Vd.set(n),i.uniformMatrix4fv(this.addr,!1,Vd),fn(t,n)}}function b_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function E_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Ch,i.needsUpdate=!0),i}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(cf):r=lf,t.setTexture2D(e||r,s)}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||df,s)}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(hf):r=ff,t.setTextureCube(e||r,s)}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||uf,s)}function U_(i){switch(i){case 5126:return g_;case 35664:return __;case 35665:return x_;case 35666:return v_;case 35674:return y_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return w_;case 35668:case 35672:return A_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return R_;case 36295:return C_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}function F_(i,e){i.uniform1fv(this.addr,e)}function O_(i,e){let t=Br(e,this.size,2);i.uniform2fv(this.addr,t)}function B_(i,e){let t=Br(e,this.size,3);i.uniform3fv(this.addr,t)}function z_(i,e){let t=Br(e,this.size,4);i.uniform4fv(this.addr,t)}function k_(i,e){let t=Br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G_(i,e){let t=Br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function V_(i,e){let t=Br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H_(i,e){i.uniform1iv(this.addr,e)}function W_(i,e){i.uniform2iv(this.addr,e)}function X_(i,e){i.uniform3iv(this.addr,e)}function q_(i,e){i.uniform4iv(this.addr,e)}function Y_(i,e){i.uniform1uiv(this.addr,e)}function Z_(i,e){i.uniform2uiv(this.addr,e)}function $_(i,e){i.uniform3uiv(this.addr,e)}function J_(i,e){i.uniform4uiv(this.addr,e)}function K_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(cf):a=lf;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Q_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||df,r[a])}function j_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(hf):a=ff;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function ex(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||uf,r[a])}function tx(i){switch(i){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return k_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return $_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return ex}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tx(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Xd(i,e){i.seq.push(e),i.map[e.id]=e}function nx(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),a=Bh.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Xd(t,o===void 0?new Gh(l,i,e):new Vh(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new Hh(l),Xd(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);nx(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ix=37297,sx=0;function rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Yd=new mt;function ax(i){Pt._getMatrix(Yd,Pt.workingColorSpace,i);let e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case sa:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+rx(i.getShaderSource(e),l)}else return r}function ox(i,e){let t=ax(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lx={[uh]:"Linear",[dh]:"Reinhard",[fh]:"Cineon",[ph]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[Lr]:"Custom"};function cx(i,e){let t=lx[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sc=new U;function hx(){Pt.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Wa(i){return i!==""}function $d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var px=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(px,mx)}function mx(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(i){return i.replace(gx,_x)}function _x(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var xx={[Pa]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function vx(i){return xx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yx={[xs]:"ENVMAP_MODE_REFRACTION"};function Mx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sx={[_l]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sx[i.combine]||"ENVMAP_BLENDING_NONE"}function wx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=vx(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mx(t),u=bx(t),d=ux(t),m=dx(r),p=s.createProgram(),S,_,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wa).join(`
`),_.length>0&&(_+=`
`)):(S=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),_=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?St.tonemapping_pars_fragment:"",t.toneMapping!==Fi?cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,ox("linearToOutputTexel",t.outputColorSpace),hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Wh(a),a=$d(a,t),a=Jd(a,t),l=Wh(l),l=$d(l,t),l=Jd(l,t),a=Kd(a),l=Kd(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=f+S+a,y=f+_+l,x=qd(s,s.VERTEX_SHADER,v),E=qd(s,s.FRAGMENT_SHADER,y);s.attachShader(p,x),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(x)||"",z=s.getShaderInfoLog(E)||"",k=F.trim(),W=H.trim(),ee=z.trim(),$=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,E);else{let ne=Zd(s,x,"vertex"),de=Zd(s,E,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ne+`
`+de)}else k!==""?ot("WebGLProgram: Program Info Log:",k):(W===""||ee==="")&&(he=!1);he&&(R.diagnostics={runnable:$,programLog:k,vertexShader:{log:W,prefix:S},fragmentShader:{log:ee,prefix:_}})}s.deleteShader(x),s.deleteShader(E),g=new Ur(s,p),w=fx(s,p)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,ix)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=E,this}var Ax=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qh(e),t.set(e,n)),n}},qh=class{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}};function Tx(i){return i===vs||i===ka||i===Ga}function Ex(i,e,t,n,s,r){let a=new yr,l=new Xh,c=new Set,o=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,w,I,R,F,H){let z=R.fog,k=F.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,ee=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=e.get(g.envMap||W,ee),he=d[g.type],ne=n.precision;g.precision!==null&&(ne=n.getMaxPrecision(g.precision),ne!==g.precision&&ot("WebGLProgram.getParameters:",g.precision,"not supported, using",ne,"instead."));let de=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ee=de!==void 0?de.length:0,ke=0;k.morphAttributes.position!==void 0&&(ke=1),k.morphAttributes.normal!==void 0&&(ke=2),k.morphAttributes.color!==void 0&&(ke=3);let it,ie,Le,Se;if(he){let Q=ki[he];it=Q.vertexShader,ie=Q.fragmentShader}else{it=g.vertexShader,ie=g.fragmentShader;let Q=l.getVertexShaderStage(g),xe=l.getFragmentShaderStage(g);l.update(g,Q,xe),Le=Q.id,Se=xe.id}let Ze=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,nt=F.isBatchedMesh===!0,Xe=!!g.map,ht=!!g.matcap,yt=!!$,le=yt&&$.isPMREMTexture===!0,be=!!g.aoMap,ve=!!g.lightMap,Be=!!g.bumpMap&&g.wireframe===!1,Pe=!!g.normalMap,ut=!!g.displacementMap,qe=!!g.emissiveMap,ft=!!g.metalnessMap,at=!!g.roughnessMap,At=g.anisotropy>0,O=g.clearcoat>0,Vt=g.diffuseRoughness>0,pt=g.dispersion>0,Rt=g.retroreflectivity>0,Ce=g.iridescence>0,Ht=g.sheen>0,Ue=g.transmission>0,tt=At&&!!g.anisotropyMap,C=O&&!!g.clearcoatMap,A=O&&!!g.clearcoatNormalMap,q=O&&!!g.clearcoatRoughnessMap,me=Vt&&!!g.diffuseRoughnessMap,oe=Ce&&!!g.iridescenceMap,ye=Ce&&!!g.iridescenceThicknessMap,we=Ht&&!!g.sheenColorMap,se=Ht&&!!g.sheenRoughnessMap,re=!!g.specularMap,Te=!!g.specularColorMap,He=!!g.specularIntensityMap,D=Ue&&!!g.transmissionMap,te=Ue&&!!g.thicknessMap,fe=!!g.gradientMap,ge=!!g.alphaMap,De=g.alphaTest>0,Oe=!!g.alphaHash,G=!!g.extensions,X=Fi;g.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(X=i.toneMapping);let pe=le?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ae={shaderID:he,shaderType:g.type,shaderName:g.name,vertexShader:it,fragmentShader:ie,defines:g.defines,customVertexShaderID:Le,customFragmentShaderID:Se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ne,batching:nt,batchingColor:nt&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Xe,matcap:ht,envMap:yt,envMapMode:yt&&$.mapping,envMapPMREM:le,envMapMaxLod:le?pe.length-1:null,envMapSize:le?pe[0].width:null,aoMap:be,lightMap:ve,bumpMap:Be,normalMap:Pe,displacementMap:ut,emissiveMap:qe,normalMapObjectSpace:Pe&&g.normalMapType===gd,normalMapTangentSpace:Pe&&g.normalMapType===Va,packedNormalMap:Pe&&g.normalMapType===Va&&Tx(g.normalMap.format),metalnessMap:ft,roughnessMap:at,anisotropy:At,anisotropyMap:tt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:Vt,diffuseRoughnessMap:me,dispersion:pt,retroreflection:Rt,iridescence:Ce,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:Ht,sheenColorMap:we,sheenRoughnessMap:se,specularMap:re,specularColorMap:Te,specularIntensityMap:He,transmission:Ue,transmissionMap:D,thicknessMap:te,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Pr&&g.alphaToCoverage===!1,alphaMap:ge,alphaTest:De,alphaHash:Oe,combine:g.combine,mapUv:Xe&&m(g.map.channel),aoMapUv:be&&m(g.aoMap.channel),lightMapUv:ve&&m(g.lightMap.channel),bumpMapUv:Be&&m(g.bumpMap.channel),normalMapUv:Pe&&m(g.normalMap.channel),displacementMapUv:ut&&m(g.displacementMap.channel),emissiveMapUv:qe&&m(g.emissiveMap.channel),metalnessMapUv:ft&&m(g.metalnessMap.channel),roughnessMapUv:at&&m(g.roughnessMap.channel),anisotropyMapUv:tt&&m(g.anisotropyMap.channel),clearcoatMapUv:C&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:se&&m(g.sheenRoughnessMap.channel),specularMapUv:re&&m(g.specularMap.channel),specularColorMapUv:Te&&m(g.specularColorMap.channel),specularIntensityMapUv:He&&m(g.specularIntensityMap.channel),transmissionMapUv:D&&m(g.transmissionMap.channel),thicknessMapUv:te&&m(g.thicknessMap.channel),alphaMapUv:ge&&m(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pe||At),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Xe||ge),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&Pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:ke,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Q=>Q.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:X,decodeVideoTexture:Xe&&g.map.isVideoTexture===!0&&Pt.getTransfer(g.map.colorSpace)===kt,decodeVideoTextureEmissive:qe&&g.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(g.emissiveMap.colorSpace)===kt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===_n,flipSided:g.side===Sn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:G&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(G&&g.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function S(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)w.push(I),w.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(_(w,g),f(w,g)),w.push(g.customProgramCacheKey),w.join()}function _(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function f(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let w=d[g.type],I;if(w){let R=ki[w];I=Dd.clone(R.uniforms)}else I=g.uniforms;return I}function y(g,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new wx(i,w,g,s),o.push(I),h.set(w,I)),I}function x(g){if(--g.usedTimes===0){let w=o.indexOf(g);o[w]=o[o.length-1],o.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function M(){l.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:o,dispose:M}}function Rx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ef(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function l(d,m,p,S,_,f){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:m,material:p,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:_,group:f},i[e]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=p,v.materialVariant=a(d),v.groupOrder=S,v.renderOrder=d.renderOrder,v.z=_,v.group=f),e++,v}function c(d,m,p,S,_,f,v){v.reversedDepth===!0&&(_=-_);let y=l(d,m,p,S,_,f);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function o(d,m,p,S,_,f){let v=l(d,m,p,S,_,f);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,m){t.length>1&&t.sort(d||Cx),n.length>1&&n.sort(m||jd),s.length>1&&s.sort(m||jd)}function u(){for(let d=e,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:u,sort:h}}function Ix(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ef,i.set(n,[a])):s>=r.length?(a=new ef,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Px(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ct};break;case"SpotLight":t={position:new U,direction:new U,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dx=0;function Nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ux(i){let e=new Px,t=Lx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new _t,a=new _t;function l(o){let h=0,u=0,d=0,m=0,p=0,S=0,_=0,f=0,v=0,y=0,x=0,E=0,M=0,g=0,w=0,I=0;o.sort(Nx);for(let F=0,H=o.length;F<H;F++){let z=o[F],k=z.color,W=z.intensity,ee=z.distance,$=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===vs?$=z.shadow.map.texture:$=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=k.r*W,u+=k.g*W,d+=k.b*W;else if(z.isSunLight){let he=e.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,de=t.get(z);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[p]=de,n.sunShadowMap[p]=$;let Ee=ne.getViewportCount();for(let ke=0;ke<Ee;ke++)n.sunShadowMatrix[S+ke]=ne.getMatrix(ke),n.sunShadowCascade[S+ke]=ne._cascadeData[ke];S+=Ee,p++}n.sun[m]=he,m++}else if(z.isDirectionalLight){let he=e.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ne=z.shadow,de=t.get(z);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,n.directionalShadow[_]=de,n.directionalShadowMap[_]=$,n.directionalShadowMatrix[_]=z.shadow.matrix,E++}n.directional[_]=he,_++}else if(z.isSpotLight){let he=e.get(z);he.position.setFromMatrixPosition(z.matrixWorld),he.color.copy(k).multiplyScalar(W),he.distance=ee,he.coneCos=Math.cos(z.angle),he.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),he.decay=z.decay,n.spot[v]=he;let ne=z.shadow;if(z.map&&(n.spotLightMap[w]=z.map,w++,ne.updateMatrices(z),z.castShadow&&I++),n.spotLightMatrix[v]=ne.matrix,z.castShadow){let de=t.get(z);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,n.spotShadow[v]=de,n.spotShadowMap[v]=$,g++}v++}else if(z.isRectAreaLight){let he=e.get(z);he.color.copy(k).multiplyScalar(W),he.halfWidth.set(z.width*.5,0,0),he.halfHeight.set(0,z.height*.5,0),n.rectArea[y]=he,y++}else if(z.isPointLight){let he=e.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),he.distance=z.distance,he.decay=z.decay,z.castShadow){let ne=z.shadow,de=t.get(z);de.shadowIntensity=ne.intensity,de.shadowBias=ne.bias,de.shadowNormalBias=ne.normalBias,de.shadowRadius=ne.radius,de.shadowMapSize=ne.mapSize,de.shadowCameraNear=ne.camera.near,de.shadowCameraFar=ne.camera.far,n.pointShadow[f]=de,n.pointShadowMap[f]=$,n.pointShadowMatrix[f]=z.shadow.matrix,M++}n.point[f]=he,f++}else if(z.isHemisphereLight){let he=e.get(z);he.skyColor.copy(z.color).multiplyScalar(W),he.groundColor.copy(z.groundColor).multiplyScalar(W),n.hemi[x]=he,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==m||R.directionalLength!==_||R.pointLength!==f||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==x||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==g||R.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=_,n.spot.length=v,n.rectArea.length=y,n.point.length=f,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,R.sunLength=m,R.directionalLength=_,R.pointLength=f,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=x,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=g,R.numSpotMaps=w,n.version=Dx++)}function c(o,h){let u=0,d=0,m=0,p=0,S=0,_=0,f=h.matrixWorldInverse;for(let v=0,y=o.length;v<y;v++){let x=o[v];if(x.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),u++}else if(x.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(x.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),p++}else if(x.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(x.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),m++}else if(x.isHemisphereLight){let E=n.hemi[_];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),_++}}}return{setup:l,setupView:c,state:n}}function tf(i){let e=new Ux(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function o(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Fx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new tf(i),e.set(s,[l])):r>=a.length?(l=new tf(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`,zx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],kx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],nf=new _t,Ha=new U,zh=new U;function Gx(i,e,t){let n=new Ni,s=new Ie,r=new Ie,a=new Ot,l=new nl,c=new il,o={},h=t.maxTextureSize,u={[_s]:Sn,[Sn]:_s,[_n]:_n},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new Nt;p.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Xt(p,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let f=this.type;this.render=function(M,g,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||M.length===0)return;this.type===Ju&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Bs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=f!==this.type;z&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=M.length;k<W;k++){let ee=M[k],$=ee.shadow;if($===void 0){ot("WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let he=$.getFrameExtents();s.multiply(he),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,$.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=ne,$.map===null||z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ir){if(ee.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new In(s.x,s.y,{format:vs,type:ti,minFilter:vn,magFilter:vn,generateMipmaps:!1}),$.map.texture.name=ee.name+".shadowMap",$.map.depthTexture=new vi(s.x,s.y,Un),$.map.depthTexture.name=ee.name+".shadowMapDepth",$.map.depthTexture.format=Ii,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Kt,$.map.depthTexture.magFilter=Kt}else ee.isPointLight?($.map=new Xa(s.x),$.map.depthTexture=new ha(s.x,ei)):($.map=new In(s.x,s.y),$.map.depthTexture=new vi(s.x,s.y,ei)),$.map.depthTexture.name=ee.name+".shadowMap",$.map.depthTexture.format=Ii,this.type===Pa?($.map.depthTexture.compareFunction=ne?Rh:Eh,$.map.depthTexture.minFilter=vn,$.map.depthTexture.magFilter=vn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Kt,$.map.depthTexture.magFilter=Kt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let de=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ee.isPointLight!==!0&&$.updateMatrices(ee,w);let Ee=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let ke=0;ke<de;ke++){let it=$.getCamera(ke);if(ee.isPointLight){let ie=$.camera,Le=$.matrix,Se=ee.distance||ie.far;Se!==ie.far&&(ie.far=Se,ie.updateProjectionMatrix()),Ha.setFromMatrixPosition(ee.matrixWorld),ie.position.copy(Ha),zh.copy(ie.position),zh.add(zx[ke]),ie.up.copy(kx[ke]),ie.lookAt(zh),ie.updateMatrixWorld(),Le.makeTranslation(-Ha.x,-Ha.y,-Ha.z),nf.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),$._frustum.setFromProjectionMatrix(nf,ie.coordinateSystem,ie.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,ke),i.clear();else{ke===0&&(i.setRenderTarget($.map),i.clear());let ie=$.getViewport(ke);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),H.viewport(a)}n=$.getFrustum(ke),x(g,w,it,ee,Ee,this.type)}$.isPointLightShadow!==!0&&this.type===Ir&&v($,w),$.needsUpdate=!1}f=this.type,_.needsUpdate=!1,i.setRenderTarget(I,R,F)};function v(M,g){let w=e.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new In(s.x,s.y,{format:vs,type:ti}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,w,d,S,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,w,m,S,null)}function y(M,g,w,I){let R=null,F=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)R=F;else if(R=w.isPointLight===!0?c:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let H=R.uuid,z=g.uuid,k=o[H];k===void 0&&(k={},o[H]=k);let W=k[z];W===void 0&&(W=R.clone(),k[z]=W,g.addEventListener("dispose",E)),R=W}if(R.visible=g.visible,R.wireframe=g.wireframe,I===Ir?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=i.properties.get(R);H.light=w}return R}function x(M,g,w,I,R,F){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Ir)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let k=e.update(M),W=M.material;if(Array.isArray(W)){let ee=k.groups;for(let $=0,he=ee.length;$<he;$++){let ne=ee[$],de=W[ne.materialIndex];if(de&&de.visible){let Ee=y(M,de,I,F);M.onBeforeShadow(i,M,g,w,k,Ee,ne),i.renderBufferDirect(w,null,k,Ee,M,ne),M.onAfterShadow(i,M,g,w,k,Ee,ne)}}}else if(W.visible){let ee=y(M,W,I,F);M.onBeforeShadow(i,M,g,w,k,ee,null),i.renderBufferDirect(w,null,k,ee,M,null),M.onAfterShadow(i,M,g,w,k,ee,null)}}let z=M.children;for(let k=0,W=z.length;k<W;k++)x(z[k],g,w,I,R,F)}function E(M){M.target.removeEventListener("dispose",E);for(let w in o){let I=o[w],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Vx(i,e){function t(){let D=!1,te=new Ot,fe=null,ge=new Ot(0,0,0,0);return{setMask:function(De){fe!==De&&!D&&(i.colorMask(De,De,De,De),fe=De)},setLocked:function(De){D=De},setClear:function(De,Oe,G,X,pe){pe===!0&&(De*=X,Oe*=X,G*=X),te.set(De,Oe,G,X),ge.equals(te)===!1&&(i.clearColor(De,Oe,G,X),ge.copy(te))},reset:function(){D=!1,fe=null,ge.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,fe=null,ge=null,De=null;return{setReversed:function(Oe){if(te!==Oe){let G=e.get("EXT_clip_control");Oe?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT),te=Oe;let X=De;De=null,this.setClear(X)}},getReversed:function(){return te},setTest:function(Oe){Oe?Re(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(Oe){fe!==Oe&&!D&&(i.depthMask(Oe),fe=Oe)},setFunc:function(Oe){if(te&&(Oe=Ed[Oe]),ge!==Oe){switch(Oe){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Oe}},setLocked:function(Oe){D=Oe},setClear:function(Oe){De!==Oe&&(De=Oe,te&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){D=!1,fe=null,ge=null,De=null,te=!1}}}function s(){let D=!1,te=null,fe=null,ge=null,De=null,Oe=null,G=null,X=null,pe=null;return{setTest:function(ae){D||(ae?Re(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(ae){te!==ae&&!D&&(i.stencilMask(ae),te=ae)},setFunc:function(ae,Q,xe){(fe!==ae||ge!==Q||De!==xe)&&(i.stencilFunc(ae,Q,xe),fe=ae,ge=Q,De=xe)},setOp:function(ae,Q,xe){(Oe!==ae||G!==Q||X!==xe)&&(i.stencilOp(ae,Q,xe),Oe=ae,G=Q,X=xe)},setLocked:function(ae){D=ae},setClear:function(ae){pe!==ae&&(i.clearStencil(ae),pe=ae)},reset:function(){D=!1,te=null,fe=null,ge=null,De=null,Oe=null,G=null,X=null,pe=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,h={},u={},d={},m=new WeakMap,p=[],S=null,_=!1,f=null,v=null,y=null,x=null,E=null,M=null,g=null,w=new ct(0,0,0),I=0,R=!1,F=null,H=null,z=null,k=null,W=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,he=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(ne)[1]),$=he>=1):ne.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),$=he>=2);let de=null,Ee={},ke=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),ie=new Ot().fromArray(ke),Le=new Ot().fromArray(it);function Se(D,te,fe,ge){let De=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(D,Oe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let G=0;G<fe;G++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(te+G,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Oe}let Ze={};Ze[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Re(i.DEPTH_TEST),a.setFunc(mr),Pe(!1),ut(rh),Re(i.CULL_FACE),ve(Bs);function Re(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function We(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function nt(D,te){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===te&&d[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),d[i.DRAW_FRAMEBUFFER]=te,d[i.READ_FRAMEBUFFER]=te,!0):d[D]===te?!1:(i.bindFramebuffer(D,te),d[D]=te,!0)}function Xe(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ht(D,te){let fe=p,ge=!1;if(D){fe=m.get(te),fe===void 0&&(fe=[],m.set(te,fe));let De=D.textures;if(fe.length!==De.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,G=De.length;Oe<G;Oe++)fe[Oe]=i.COLOR_ATTACHMENT0+Oe;fe.length=De.length,ge=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(fe)}function yt(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let le={[zs]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};le[ju]=i.MIN,le[ed]=i.MAX;let be={[La]:i.ZERO,[Da]:i.ONE,[td]:i.SRC_COLOR,[ch]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[hh]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(D,te,fe,ge,De,Oe,G,X,pe,ae){if(D===Bs){_===!0&&(We(i.BLEND),_=!1);return}if(_===!1&&(Re(i.BLEND),_=!0),D!==gl){if(D!==f||ae!==R){if((v!==zs||E!==zs)&&(i.blendEquation(i.FUNC_ADD),v=zs,E=zs),ae)switch(D){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",D);break}else switch(D){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",D);break}y=null,x=null,M=null,g=null,w.set(0,0,0),I=0,f=D,R=ae}return}De=De||te,Oe=Oe||fe,G=G||ge,(te!==v||De!==E)&&(i.blendEquationSeparate(le[te],le[De]),v=te,E=De),(fe!==y||ge!==x||Oe!==M||G!==g)&&(i.blendFuncSeparate(be[fe],be[ge],be[Oe],be[G]),y=fe,x=ge,M=Oe,g=G),(X.equals(w)===!1||pe!==I)&&(i.blendColor(X.r,X.g,X.b,pe),w.copy(X),I=pe),f=D,R=!1}function Be(D,te){D.side===_n?We(i.CULL_FACE):Re(i.CULL_FACE);let fe=D.side===Sn;te&&(fe=!fe),Pe(fe),D.blending===Pr&&D.transparent===!1?ve(Bs):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ge=D.stencilWrite;l.setTest(ge),ge&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function ut(D){D!==Zu?(Re(i.CULL_FACE),D!==H&&(D===rh?i.cullFace(i.BACK):D===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),H=D}function qe(D){D!==z&&($&&i.lineWidth(D),z=D)}function ft(D,te,fe){D?(Re(i.POLYGON_OFFSET_FILL),(k!==te||W!==fe)&&(k=te,W=fe,a.getReversed()&&(te=-te,fe=-fe),i.polygonOffset(te,fe))):We(i.POLYGON_OFFSET_FILL)}function at(D){D?Re(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function At(D){D===void 0&&(D=i.TEXTURE0+ee-1),de!==D&&(i.activeTexture(D),de=D)}function O(D,te,fe){fe===void 0&&(de===null?fe=i.TEXTURE0+ee-1:fe=de);let ge=Ee[fe];ge===void 0&&(ge={type:void 0,texture:void 0},Ee[fe]=ge),(ge.type!==D||ge.texture!==te)&&(de!==fe&&(i.activeTexture(fe),de=fe),i.bindTexture(D,te||Ze[D]),ge.type=D,ge.texture=te)}function Vt(){let D=Ee[de];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function C(){try{i.texStorage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function q(){try{i.texImage2D(...arguments)}catch(D){rt("WebGLState:",D)}}function me(){try{i.texImage3D(...arguments)}catch(D){rt("WebGLState:",D)}}function oe(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ye(D,te){u[D]!==te&&(i.pixelStorei(D,te),u[D]=te)}function we(D){ie.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ie.copy(D))}function se(D){Le.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Le.copy(D))}function re(D,te){let fe=o.get(te);fe===void 0&&(fe=new WeakMap,o.set(te,fe));let ge=fe.get(D);ge===void 0&&(ge=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,ge,ge),fe.set(D,ge))}function Te(D,te,fe){let De=o.get(te).get(D);c[De]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,fe),c[De]=fe)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},de=null,Ee={},d={},c={},m=new WeakMap,p=[],S=null,_=!1,f=null,v=null,y=null,x=null,E=null,M=null,g=null,w=new ct(0,0,0),I=0,R=!1,F=null,H=null,z=null,k=null,W=null,ie.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Re,disable:We,bindFramebuffer:nt,getBoundFramebuffer:Xe,drawBuffers:ht,useProgram:yt,setBlending:ve,setMaterial:Be,setFlipSided:Pe,setCullFace:ut,setLineWidth:qe,setPolygonOffset:ft,setScissorTest:at,activeTexture:At,bindTexture:O,unbindTexture:Vt,compressedTexImage2D:pt,compressedTexImage3D:Rt,texImage2D:q,texImage3D:me,pixelStorei:ye,getParameter:oe,updateUBOMapping:re,uniformBlockBinding:Te,texStorage2D:C,texStorage3D:A,texSubImage2D:Ce,texSubImage3D:Ht,compressedTexSubImage2D:Ue,compressedTexSubImage3D:tt,scissor:we,viewport:se,reset:He}}function Hx(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Ie,h=new WeakMap,u=new Set,d,m=new WeakMap,p=new Set,S=new FinalizationRegistry(C=>p.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,A){return _?new OffscreenCanvas(C,A):ra("canvas")}function v(C,A,q){let me=1,oe=tt(C);if((oe.width>q||oe.height>q)&&(me=q/Math.max(oe.width,oe.height)),me<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ye=Math.floor(me*oe.width),we=Math.floor(me*oe.height);d===void 0&&(d=f(ye,we));let se=A?f(ye,we):d;return se.width=ye,se.height=we,se.getContext("2d").drawImage(C,0,0,ye,we),ot("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ye+"x"+we+")."),se}else return"data"in C&&ot("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function y(C){return C.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function x(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,A,q,me,oe,ye=!1){if(C!==null){if(i[C]!==void 0)return i[C];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let we;me&&(we=e.get("EXT_texture_norm16"),we||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=A;if(A===i.RED&&(q===i.FLOAT&&(se=i.R32F),q===i.HALF_FLOAT&&(se=i.R16F),q===i.UNSIGNED_BYTE&&(se=i.R8),q===i.UNSIGNED_SHORT&&we&&(se=we.R16_EXT),q===i.SHORT&&we&&(se=we.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.R8UI),q===i.UNSIGNED_SHORT&&(se=i.R16UI),q===i.UNSIGNED_INT&&(se=i.R32UI),q===i.BYTE&&(se=i.R8I),q===i.SHORT&&(se=i.R16I),q===i.INT&&(se=i.R32I)),A===i.RG&&(q===i.FLOAT&&(se=i.RG32F),q===i.HALF_FLOAT&&(se=i.RG16F),q===i.UNSIGNED_BYTE&&(se=i.RG8),q===i.UNSIGNED_SHORT&&we&&(se=we.RG16_EXT),q===i.SHORT&&we&&(se=we.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RG8UI),q===i.UNSIGNED_SHORT&&(se=i.RG16UI),q===i.UNSIGNED_INT&&(se=i.RG32UI),q===i.BYTE&&(se=i.RG8I),q===i.SHORT&&(se=i.RG16I),q===i.INT&&(se=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGB8UI),q===i.UNSIGNED_SHORT&&(se=i.RGB16UI),q===i.UNSIGNED_INT&&(se=i.RGB32UI),q===i.BYTE&&(se=i.RGB8I),q===i.SHORT&&(se=i.RGB16I),q===i.INT&&(se=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),q===i.UNSIGNED_INT&&(se=i.RGBA32UI),q===i.BYTE&&(se=i.RGBA8I),q===i.SHORT&&(se=i.RGBA16I),q===i.INT&&(se=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&we&&(se=we.RGB16_EXT),q===i.SHORT&&we&&(se=we.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),A===i.RGBA){let re=ye?sa:Pt.getTransfer(oe);q===i.FLOAT&&(se=i.RGBA32F),q===i.HALF_FLOAT&&(se=i.RGBA16F),q===i.UNSIGNED_BYTE&&(se=re===kt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&we&&(se=we.RGBA16_EXT),q===i.SHORT&&we&&(se=we.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function g(C,A){let q;return C?A===null||A===ei||A===ks?q=i.DEPTH24_STENCIL8:A===Un?q=i.DEPTH32F_STENCIL8:A===Dr&&(q=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ei||A===ks?q=i.DEPTH_COMPONENT24:A===Un?q=i.DEPTH_COMPONENT32F:A===Dr&&(q=i.DEPTH_COMPONENT16),q}function w(C,A){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Kt&&C.minFilter!==vn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function I(C){let A=new WeakRef(C);n.get(C).__ref=A,p.add(A),S.register(C,A,A)}function R(C){let A=n.get(C).__ref;A!==void 0&&(p.delete(A),S.unregister(A))}function F(C){z(C.target)}function H(C){k(C.target)}function z(C){C.removeEventListener("dispose",F),R(C),ee(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function k(C){C.removeEventListener("dispose",H),R(C),he(C)}function W(){for(let C of p){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):z(A))}p.clear(),u.clear()}function ee(C){let A=n.get(C);if(A.__webglInit===void 0)return;let q=C.source,me=m.get(q);if(me){let oe=me[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&$(C),Object.keys(me).length===0&&m.delete(q)}n.remove(C)}function $(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let q=C.source,me=m.get(q);delete me[A.__cacheKey],a.memory.textures--}function he(C){let A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&z(q),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(A.__webglFramebuffer[oe]))for(let ye=0;ye<A.__webglFramebuffer[oe].length;ye++)i.deleteFramebuffer(A.__webglFramebuffer[oe][ye]);else i.deleteFramebuffer(A.__webglFramebuffer[oe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[oe])}else{if(Array.isArray(A.__webglFramebuffer))for(let oe=0;oe<A.__webglFramebuffer.length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[oe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let oe=0;oe<A.__webglColorRenderbuffer.length;oe++)A.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[oe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let me=C.textures;for(let oe=0,ye=me.length;oe<ye;oe++){let we=n.get(me[oe]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(me[oe])}n.remove(C)}let ne=0;function de(){ne=0}function Ee(){return ne}function ke(C){ne=C}function it(){let C=ne;return C>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,C}function ie(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function Le(C,A){let q=n.get(C);if(C.isVideoTexture&&Ht(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let me=C.image;if(me===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(q,C,A);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function Se(C,A){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ve(q,C,A);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function Ze(C,A){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ve(q,C,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function Re(C,A){let q=n.get(C);if(C.version>0&&q.__version!==C.version){Be(q,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let We={[gr]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},nt={[Kt]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[xh]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[pd]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Xe={[xd]:i.NEVER,[Ch]:i.ALWAYS,[vd]:i.LESS,[Eh]:i.LEQUAL,[yd]:i.EQUAL,[Rh]:i.GEQUAL,[Md]:i.GREATER,[Sd]:i.NOTEQUAL};function ht(C,A){let q=A.magFilter,me=A.minFilter;if(A.type===Un&&A.format!==Ii&&A.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((q!==Kt||me!==Kt&&me!==xl)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Kt,me=me!==Kt&&me!==vn&&A.mipmaps.length>0?xl:Kt),i.texParameteri(C,i.TEXTURE_WRAP_S,We[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,We[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,We[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[me]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Kt||A.minFilter!==xh&&A.minFilter!==Oi||A.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function yt(C,A){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",F),I(A));let me=A.source,oe=m.get(me);oe===void 0&&(oe={},m.set(me,oe));let ye=ie(A);if(ye!==C.__cacheKey){oe[ye]===void 0&&(oe[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),oe[ye].usedTimes++;let we=oe[C.__cacheKey];we!==void 0&&(oe[C.__cacheKey].usedTimes--,we.usedTimes===0&&$(A)),C.__cacheKey=ye,C.__webglTexture=oe[ye].texture}return q}function le(C,A,q){return Math.floor(Math.floor(C/q)/A)}function be(C,A,q,me){let ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,me,A.data);else{ye.sort((He,D)=>He.start-D.start);let we=0;for(let He=1;He<ye.length;He++){let D=ye[we],te=ye[He],fe=D.start+D.count,ge=le(te.start,A.width,4),De=le(D.start,A.width,4);te.start<=fe+1&&ge===De&&le(te.start+te.count-1,A.width,4)===ge?D.count=Math.max(D.count,te.start+te.count-D.start):(++we,ye[we]=te)}ye.length=we+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let He=0,D=ye.length;He<D;He++){let te=ye[He],fe=Math.floor(te.start/4),ge=Math.ceil(te.count/4),De=fe%A.width,Oe=Math.floor(fe/A.width),G=ge,X=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,De,Oe,G,X,q,me,A.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function ve(C,A,q){let me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=i.TEXTURE_3D);let oe=yt(C,A),ye=A.source;t.bindTexture(me,C.__webglTexture,i.TEXTURE0+q);let we=n.get(ye);if(ye.version!==we.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let X=Pt.getPrimaries(Pt.workingColorSpace),pe=A.colorSpace===ts?null:Pt.getPrimaries(A.colorSpace),ae=A.colorSpace===ts||X===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let re=v(A.image,!1,s.maxTextureSize);re=Ue(A,re);let Te=r.convert(A.format,A.colorSpace),He=r.convert(A.type),D=M(A.internalFormat,Te,He,A.normalized,A.colorSpace,A.isVideoTexture);ht(me,A);let te,fe=A.mipmaps,ge=A.isVideoTexture!==!0,De=we.__version===void 0||oe===!0,Oe=ye.dataReady,G=w(A,re);if(A.isDepthTexture)D=g(A.format===Bi,A.type),De&&(ge?t.texStorage2D(i.TEXTURE_2D,1,D,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,D,re.width,re.height,0,Te,He,null));else if(A.isDataTexture)if(fe.length>0){ge&&De&&t.texStorage2D(i.TEXTURE_2D,G,D,fe[0].width,fe[0].height);for(let X=0,pe=fe.length;X<pe;X++)te=fe[X],ge?Oe&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,te.width,te.height,Te,He,te.data):t.texImage2D(i.TEXTURE_2D,X,D,te.width,te.height,0,Te,He,te.data);A.generateMipmaps=!1}else ge?(De&&t.texStorage2D(i.TEXTURE_2D,G,D,re.width,re.height),Oe&&be(A,re,Te,He)):t.texImage2D(i.TEXTURE_2D,0,D,re.width,re.height,0,Te,He,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ge&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,G,D,fe[0].width,fe[0].height,re.depth);for(let X=0,pe=fe.length;X<pe;X++)if(te=fe[X],A.format!==ni)if(Te!==null)if(ge){if(Oe)if(A.layerUpdates.size>0){let ae=Oh(te.width,te.height,A.format,A.type);for(let Q of A.layerUpdates){let xe=te.data.subarray(Q*ae/te.data.BYTES_PER_ELEMENT,(Q+1)*ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,Q,te.width,te.height,1,Te,xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,te.width,te.height,re.depth,Te,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,D,te.width,te.height,re.depth,0,te.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,te.width,te.height,re.depth,Te,He,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,D,te.width,te.height,re.depth,0,Te,He,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ge&&De&&t.texStorage2D(i.TEXTURE_2D,G,D,fe[0].width,fe[0].height);for(let X=0,pe=fe.length;X<pe;X++)te=fe[X],A.format!==ni?Te!==null?ge?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,te.width,te.height,Te,te.data):t.compressedTexImage2D(i.TEXTURE_2D,X,D,te.width,te.height,0,te.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Oe&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,te.width,te.height,Te,He,te.data):t.texImage2D(i.TEXTURE_2D,X,D,te.width,te.height,0,Te,He,te.data)}else if(A.isDataArrayTexture)if(ge){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,G,D,re.width,re.height,re.depth),Oe)if(A.layerUpdates.size>0){let X=Oh(re.width,re.height,A.format,A.type);for(let pe of A.layerUpdates){let ae=re.data.subarray(pe*X/re.data.BYTES_PER_ELEMENT,(pe+1)*X/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,re.width,re.height,1,Te,He,ae)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Te,He,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,re.width,re.height,re.depth,0,Te,He,re.data);else if(A.isData3DTexture)ge?(De&&t.texStorage3D(i.TEXTURE_3D,G,D,re.width,re.height,re.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Te,He,re.data)):t.texImage3D(i.TEXTURE_3D,0,D,re.width,re.height,re.depth,0,Te,He,re.data);else if(A.isFramebufferTexture){if(De)if(ge)t.texStorage2D(i.TEXTURE_2D,G,D,re.width,re.height);else{let X=re.width,pe=re.height;for(let ae=0;ae<G;ae++)t.texImage2D(i.TEXTURE_2D,ae,D,X,pe,0,Te,He,null),X>>=1,pe>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let X=i.canvas;if(X.getAttribute("content")!=="drawable"&&X.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==X){X.appendChild(re),u.add(A),X.onpaint=xe=>{let je=xe.changedElements;for(let st of u)je.includes(st.image)&&(st.needsUpdate=!0)},X.requestPaint();return}let pe;try{pe=X.getElementImageDefaultSize(re)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;X.requestPaint();return}let ae=Math.ceil(pe.width),Q=Math.ceil(pe.height);if(ae===0||Q===0)return;(De||C.__width!==ae||C.__height!==Q)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ae,Q,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=ae,C.__height=Q),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:ae,height:Q}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ge&&De){let X=tt(fe[0]);t.texStorage2D(i.TEXTURE_2D,G,D,X.width,X.height)}for(let X=0,pe=fe.length;X<pe;X++)te=fe[X],ge?Oe&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Te,He,te):t.texImage2D(i.TEXTURE_2D,X,D,Te,He,te);A.generateMipmaps=!1}else if(ge){if(De){let X=tt(re);t.texStorage2D(i.TEXTURE_2D,G,D,X.width,X.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,He,re)}else t.texImage2D(i.TEXTURE_2D,0,D,Te,He,re);y(A)&&A.mipmapsAutoUpdate===!0&&x(me),we.__version=ye.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Be(C,A,q){if(A.image.length!==6)return;let me=yt(C,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let ye=n.get(oe);if(oe.version!==ye.__version||me===!0){t.activeTexture(i.TEXTURE0+q);let we=Pt.getPrimaries(Pt.workingColorSpace),se=A.colorSpace===ts?null:Pt.getPrimaries(A.colorSpace),re=A.colorSpace===ts||we===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Te=A.isCompressedTexture||A.image[0].isCompressedTexture,He=A.image[0]&&A.image[0].isDataTexture,D=[];for(let Q=0;Q<6;Q++)!Te&&!He?D[Q]=v(A.image[Q],!0,s.maxCubemapSize):D[Q]=He?A.image[Q].image:A.image[Q],D[Q]=Ue(A,D[Q]);let te=D[0],fe=r.convert(A.format,A.colorSpace),ge=r.convert(A.type),De=M(A.internalFormat,fe,ge,A.normalized,A.colorSpace),Oe=A.isVideoTexture!==!0,G=ye.__version===void 0||me===!0,X=oe.dataReady,pe=w(A,te);ht(i.TEXTURE_CUBE_MAP,A);let ae;if(A.isDepthTexture){if(De=g(A.format===Bi,A.type),G)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,te.width,te.height);else for(let Q=0;Q<6;Q++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,De,te.width,te.height,0,fe,ge,null)}else if(Te){Oe&&G&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,De,te.width,te.height);for(let Q=0;Q<6;Q++){ae=D[Q].mipmaps;for(let xe=0;xe<ae.length;xe++){let je=ae[xe];A.format!==ni?fe!==null?Oe?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,je.width,je.height,fe,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,De,je.width,je.height,0,je.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,0,0,je.width,je.height,fe,ge,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe,De,je.width,je.height,0,fe,ge,je.data)}}}else{if(ae=A.mipmaps,Oe&&G){ae.length>0&&pe++;let Q=tt(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,De,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(He){Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,D[Q].width,D[Q].height,fe,ge,D[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,De,D[Q].width,D[Q].height,0,fe,ge,D[Q].data);for(let xe=0;xe<ae.length;xe++){let st=ae[xe].image[Q].image;Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,st.width,st.height,fe,ge,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,De,st.width,st.height,0,fe,ge,st.data)}}else{Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,fe,ge,D[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,De,fe,ge,D[Q]);for(let xe=0;xe<ae.length;xe++){let je=ae[xe];Oe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,0,0,fe,ge,je.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,xe+1,De,fe,ge,je.image[Q])}}}y(A)&&A.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ye.__version=oe.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Pe(C,A,q,me,oe,ye){let we=r.convert(q.format,q.colorSpace),se=r.convert(q.type),re=M(q.internalFormat,we,se,q.normalized,q.colorSpace),Te=n.get(A),He=n.get(q);if(He.__renderTarget=A,!Te.__hasExternalTextures){let D=Math.max(1,A.width>>ye),te=Math.max(1,A.height>>ye);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ye,re,D,te,A.depth,0,we,se,null):t.texImage2D(oe,ye,re,D,te,0,we,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,oe,He.__webglTexture,0,Rt(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,oe,He.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let me=A.depthTexture,oe=me&&me.isDepthTexture?me.type:null,ye=g(A.stencilBuffer,oe),we=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),ye,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),ye,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ye,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,C)}else{let me=A.textures;for(let oe=0;oe<me.length;oe++){let ye=me[oe],we=r.convert(ye.format,ye.colorSpace),se=r.convert(ye.type),re=M(ye.internalFormat,we,se,ye.normalized,ye.colorSpace);Ce(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),re,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(C,A,q){let me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(A.depthTexture);oe.__renderTarget=A;let ye=me?A.depthTexture.image[0]:A.depthTexture.image;(!oe.__webglTexture||ye.width!==A.width||ye.height!==A.height)&&(ye.width=A.width,ye.height=A.height,A.depthTexture.needsUpdate=!0),me?Re(A.depthTexture,0):Le(A.depthTexture,0);let we=oe.__webglTexture,se=Rt(A),re=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Te=A.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ii)Ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,we,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,we,0);else if(A.depthTexture.format===Bi)Ce(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,we,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(C){let A=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let me=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",oe)};me.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=me}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let me=0;me<6;me++)qe(A.__webglFramebuffer[me],C,me);else C.texture.mipmaps.length>0?qe(A.__webglFramebuffer[0],C,0):qe(A.__webglFramebuffer,C,0);else if(q){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=i.createRenderbuffer(),ut(A.__webglDepthbuffer[me],C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ut(A.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,A,q){let me=n.get(C);A!==void 0&&Pe(me.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ft(C)}function At(C){let A=C.texture,q=n.get(C),me=n.get(A);C.addEventListener("dispose",H),I(C);let oe=C.textures,ye=C.isWebGLCubeRenderTarget===!0,we=oe.length>1;if(we||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=A.version,a.memory.textures++),ye){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(A.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let re=0;re<A.mipmaps.length;re++)q.__webglFramebuffer[se][re]=i.createFramebuffer()}else q.__webglFramebuffer[se]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<A.mipmaps.length;se++)q.__webglFramebuffer[se]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(we)for(let se=0,re=oe.length;se<re;se++){let Te=n.get(oe[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Ce(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<oe.length;se++){let re=oe[se];q.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[se]);let Te=r.convert(re.format,re.colorSpace),He=r.convert(re.type),D=M(re.internalFormat,Te,He,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),te=Rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,D,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,q.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),ht(i.TEXTURE_CUBE_MAP,A);for(let se=0;se<6;se++)if(A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Pe(q.__webglFramebuffer[se][re],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else Pe(q.__webglFramebuffer[se],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);y(A)?x(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(we){for(let se=0,re=oe.length;se<re;se++){let Te=oe[se],He=n.get(Te),D=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,He.__webglTexture),ht(D,Te),Pe(q.__webglFramebuffer,C,Te,i.COLOR_ATTACHMENT0+se,D,0),y(Te)&&x(D)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,me.__webglTexture),ht(se,A),A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)Pe(q.__webglFramebuffer[re],C,A,i.COLOR_ATTACHMENT0,se,re);else Pe(q.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,se,0);y(A)?x(se):A.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ft(C)}function O(C){let A=C.textures;for(let q=0,me=A.length;q<me;q++){let oe=A[q];if(y(oe)&&oe.mipmapsAutoUpdate===!0){let ye=E(C),we=n.get(oe).__webglTexture;t.bindTexture(ye,we),x(ye),t.unbindTexture()}}}let Vt=[];function pt(C){if(C.samples>0){if(Ce(C)===!1){let A=C.textures,q=C.width,me=C.height,oe=i.COLOR_BUFFER_BIT,ye=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(C),se=A.length>1;if(se)for(let Te=0;Te<A.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Te=0;Te<A.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let He=n.get(A[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,q,me,0,0,q,me,oe,i.NEAREST),c===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Vt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<A.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,we.__webglColorRenderbuffer[Te]);let He=n.get(A[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Rt(C){return Math.min(s.maxSamples,C.samples)}function Ce(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ht(C){let A=a.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Ue(C,A){let q=C.colorSpace,me=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==ia&&q!==ts&&(Pt.getTransfer(q)===kt?(me!==ni||oe!==Wn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",q)),A}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(o.width=C.naturalWidth||C.width,o.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(o.width=C.displayWidth,o.height=C.displayHeight):(o.width=C.width,o.height=C.height),o}this.allocateTextureUnit=it,this.resetTextureUnits=de,this.getTextureUnits=Ee,this.setTextureUnits=ke,this.setTexture2D=Le,this.setTexture2DArray=Se,this.setTexture3D=Ze,this.setTextureCube=Re,this.rebindTextures=at,this.setupRenderTarget=At,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ce,this.dispose=W}function Wx(i,e){function t(n,s=ts){let r,a=Pt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===yh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===wh)return i.RGB;if(n===ni)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===ka||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Kl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===ec||n===Ga||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Xx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,u=null,d=null,m=null,p=null,S=typeof XRWebGLBinding<"u",_=new Yh,f={},v=t.getContextAttributes(),y=null,x=null,E=[],M=[],g=new Ie,w=null,I=null,R=new Cn;R.viewport=new Ot;let F=new Cn;F.viewport=new Ot;let H=[R,F],z=new ml,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let Le=E[ie];return Le===void 0&&(Le=new Mr,E[ie]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(ie){let Le=E[ie];return Le===void 0&&(Le=new Mr,E[ie]=Le),Le.getGripSpace()},this.getHand=function(ie){let Le=E[ie];return Le===void 0&&(Le=new Mr,E[ie]=Le),Le.getHandSpace()};function ee(ie){let Le=M.indexOf(ie.inputSource);if(Le===-1)return;let Se=E[Le];Se!==void 0&&(Se.update(ie.inputSource,ie.frame,o||a),Se.dispatchEvent({type:ie.type,data:ie.inputSource}))}function $(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",he);for(let ie=0;ie<E.length;ie++){let Le=M[ie];Le!==null&&(M[ie]=null,E[ie].disconnect(Le))}k=null,W=null,_.reset();for(let ie in f)delete f[ie];if(e.setRenderTarget(y),m=null,d=null,u=null,s=null,x=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(g.width,g.height,!1),I!==null){let ie=I.camera;ie.fov=I.fov,ie.zoom=I.zoom,ie.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){l=ie,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(ie){o=ie},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",$),s.addEventListener("inputsourceschange",he),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ze=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Bi:Ii,Ze=v.stencil?ks:ei);let We={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new In(d.textureWidth,d.textureHeight,{format:ni,type:Wn,depthTexture:new vi(d.textureWidth,d.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new In(m.framebufferWidth,m.framebufferHeight,{format:ni,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function he(ie){for(let Le=0;Le<ie.removed.length;Le++){let Se=ie.removed[Le],Ze=M.indexOf(Se);Ze>=0&&(M[Ze]=null,E[Ze].disconnect(Se))}for(let Le=0;Le<ie.added.length;Le++){let Se=ie.added[Le],Ze=M.indexOf(Se);if(Ze===-1){for(let We=0;We<E.length;We++)if(We>=M.length){M.push(Se),Ze=We;break}else if(M[We]===null){M[We]=Se,Ze=We;break}if(Ze===-1)break}let Re=E[Ze];Re&&Re.connect(Se)}}function ne(ie,Le){Le===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(Le.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let Le=ie.near,Se=ie.far;_.texture!==null&&(_.depthNear>0&&(Le=_.depthNear),_.depthFar>0&&(Se=_.depthFar)),z.near=F.near=R.near=Le,z.far=F.far=R.far=Se,(k!==z.near||W!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,W=z.far),z.layers.mask=ie.layers.mask|6,R.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let Ze=ie.parent,Re=z.cameras;ne(z,Ze);for(let We=0;We<Re.length;We++)ne(Re[We],Ze);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&ie.isPerspectiveCamera&&(I={camera:ie,fov:ie.fov,zoom:ie.zoom}),de(ie,z,Ze)};function de(ie,Le,Se){Se===null?ie.matrix.copy(Le.matrixWorld):(ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(Le.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(Le.projectionMatrix),ie.projectionMatrixInverse.copy(Le.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Wo*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(ie){c=ie,d!==null&&(d.fixedFoveation=ie),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(ie){return f[ie]};let Ee=null;function ke(ie,Le){if(h=Le.getViewerPose(o||a),p=Le,h!==null){let Se=h.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let Ze=!1;Se.length!==z.cameras.length&&(z.cameras.length=0,Ze=!0);for(let Xe=0;Xe<Se.length;Xe++){let ht=Se[Xe],yt=null;if(m!==null)yt=m.getViewport(ht);else{let be=u.getViewSubImage(d,ht);yt=be.viewport,Xe===0&&(e.setRenderTargetTextures(x,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(x))}let le=H[Xe];le===void 0&&(le=new Cn,le.layers.enable(Xe),le.viewport=new Ot,H[Xe]=le),le.matrix.fromArray(ht.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ht.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(yt.x,yt.y,yt.width,yt.height),Xe===0&&(z.matrix.copy(le.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ze===!0&&z.cameras.push(le)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let Xe=u.getDepthInformation(Se[0]);Xe&&Xe.isValid&&Xe.texture&&_.init(Xe,s.renderState)}if(Re&&Re.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let Xe=0;Xe<Se.length;Xe++){let ht=Se[Xe].camera;if(ht){let yt=f[ht];yt||(yt=new ua,f[ht]=yt);let le=u.getCameraImage(ht);yt.sourceTexture=le}}}}for(let Se=0;Se<E.length;Se++){let Ze=M[Se],Re=E[Se];Ze!==null&&Re!==void 0&&Re.update(Ze,Le,o||a)}Ee&&Ee(ie,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),p=null}let it=new sf;it.setAnimationLoop(ke),this.setAnimationLoop=function(ie){Ee=ie},this.dispose=function(){}}},Yx=new _t,pf=new mt;pf.set(-1,0,0,0,1,0,0,0,1);function Zx(i,e){function t(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function n(_,f){f.color.getRGB(_.fogColor.value,Nh(i)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,v,y,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(_,f):f.isMeshLambertMaterial?(r(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(_,f),u(_,f)):f.isMeshPhongMaterial?(r(_,f),h(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(_,f),d(_,f),f.isMeshPhysicalMaterial&&m(_,f,x)):f.isMeshMatcapMaterial?(r(_,f),p(_,f)):f.isMeshDepthMaterial?r(_,f):f.isMeshDistanceMaterial?(r(_,f),S(_,f)):f.isMeshNormalMaterial?r(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&l(_,f)):f.isPointsMaterial?c(_,f,v,y):f.isSpriteMaterial?o(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,t(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Sn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,t(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Sn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,t(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,t(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let v=e.get(f),y=v.envMap,x=v.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(pf),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform))}function l(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,v,y){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*v,_.scale.value=y*.5,f.map&&(_.map.value=f.map,t(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function o(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,t(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,t(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function u(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function m(_,f,v){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Sn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,f){f.matcap&&(_.matcap.value=f.matcap)}function S(_,f){let v=e.get(f).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,e,t,n){let s={},r={};function a(v,y){let x=y.program;n.uniformBlockBinding(v,x,s[v.id])}function l(v,y){let x=s[v.id];x===void 0&&(p(v),x=c(v),s[v.id]=x,v.addEventListener("dispose",_));let E=y.program;n.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(o(v),r[v.id]=M)}function c(v){let y=i.createBuffer(),x=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function o(v){let y=s[v.id],x=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,g=x.length;M<g;M++){let w=x[M];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],M,I,E);else h(w,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,x,E){if(d(v,y,x,E)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let w=0;for(let I=0;I<g.length;I++){let R=g[I],F=S(R,!0);u(R,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function u(v,y,x){typeof v=="number"||typeof v=="boolean"?y[x]=v:v.isMatrix3?(y[x]=v.elements[0],y[x+1]=v.elements[1],y[x+2]=v.elements[2],y[x+3]=0,y[x+4]=v.elements[3],y[x+5]=v.elements[4],y[x+6]=v.elements[5],y[x+7]=0,y[x+8]=v.elements[6],y[x+9]=v.elements[7],y[x+10]=v.elements[8],y[x+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-x),x):v.toArray(y,x)}function d(v,y,x,E){let M=v.value,g=y+"_"+x;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let w=E[g],I=!1;for(let R=0;R<M.length;R++)m(M[R],w,R)===!0&&(I=!0);return I}return m(M,E,g)}function m(v,y,x){if(y[x]===void 0)return typeof v=="number"||typeof v=="boolean"?y[x]=v:ArrayBuffer.isView(v)?y[x]=v.slice():y[x]=v.clone(),!0;{let E=y[x];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let y=v.uniforms,x=0,E=16;for(let g=0,w=y.length;g<w;g++){let I=Array.isArray(y[g])?y[g]:[y[g]];for(let R=0,F=I.length;R<F;R++){let H=I[R],z=Array.isArray(H.value)?H.value:[H.value],k=Array.isArray(y[g])||Array.isArray(H.value),W=x;for(let $=0,he=z.length;$<he;$++){let ne=z[$],de=S(ne,k),Ee=x%E,ke=Ee%de.boundary,it=Ee+ke;x+=ke,it!==0&&E-it<de.storage&&(x+=E-it),$===0&&(W=x),x+=de.storage}let ee=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ee((x-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let M=x%E;return M>0&&(x+=E-M),v.__size=x,v.__cache={},this}function S(v,y){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function _(v){let y=v.target;y.removeEventListener("dispose",_),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:f}}var Jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function Kx(){return zi===null&&(zi=new Qi(Jx,16,16,vs,ti),zi.name="DFG_LUT",zi.minFilter=vn,zi.magFilter=vn,zi.wrapS=Ri,zi.wrapT=Ri,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var oc=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let S=m,_=new Set([Al,wl,bl]),f=new Set([Wn,ei,Dr,ks,yl,Ml]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,H=null,z=null,k=null,W=null;this._outputColorSpace=xn;let ee=0,$=0,he=null,ne=-1,de=null,Ee=new Ot,ke=new Ot,it=null,ie=new ct(0),Le=0,Se=t.width,Ze=t.height,Re=1,We=null,nt=null,Xe=new Ot(0,0,Se,Ze),ht=new Ot(0,0,Se,Ze),yt=!1,le=new Ni,be=new Zo,ve=!1,Be=!1,Pe=new _t,ut=new U,qe=new Ot,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function At(){return he===null?Re:1}let O=n;function Vt(T,B){return t.getContext(T,B)}let pt,Rt,Ce,Ht,Ue,tt,C,A,q,me,oe,ye,we,se,re,Te,He,D,te,fe,ge,De,Oe;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Q,!1),O===null){let B="webgl2";if(O=Vt(B,T),O===null)throw Vt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}G()}catch(T){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),rt("WebGLRenderer: "+T.message),T}function G(){pt=new l_(O),pt.init(),ge=new Wx(O,pt),Rt=new Kg(O,pt,e,ge),Ce=new Vx(O,pt),Rt.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),z=O.createFramebuffer(),k=O.createFramebuffer(),W=O.createFramebuffer(),Ht=new u_(O),Ue=new Rx,tt=new Hx(O,pt,Ce,Ue,Rt,ge,Ht),C=new o_(R),A=new hm(O),De=new $g(O,A),q=new c_(O,A,Ht,De),me=new f_(O,q,A,De,Ht),D=new d_(O,Rt,tt),re=new Qg(Ue),oe=new Ex(R,C,pt,Rt,De,re),ye=new Zx(R,Ue),we=new Ix,se=new Fx(pt),He=new Zg(R,C,Ce,me,p,c),Te=new Gx(R,me,Rt),Oe=new $x(O,Ht,Rt,Ce),te=new Jg(O,pt,Ht),fe=new h_(O,pt,Ht),Ht.programs=oe.programs,R.capabilities=Rt,R.extensions=pt,R.properties=Ue,R.renderLists=we,R.shadowMap=Te,R.state=Ce,R.info=Ht}S!==Wn&&(I=new m_(S,t.width,t.height,l,s,r));let X=new Zh(R,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=pt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(T){T===void 0||T===Re||(Re=T,this.setSize(Se,Ze,!1))},this.getSize=function(T){return T.set(Se,Ze)},this.setSize=function(T,B,j=!0){if(X.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,Ze=B,t.width=Math.floor(T*Re),t.height=Math.floor(B*Re),j===!0&&(t.style.width=T+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Se*Re,Ze*Re).floor()},this.setDrawingBufferSize=function(T,B,j){Se=T,Ze=B,Re=j,t.width=Math.floor(T*j),t.height=Math.floor(B*j),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(S===Wn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ee)},this.getViewport=function(T){return T.copy(Xe)},this.setViewport=function(T,B,j,Z){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,B,j,Z),Ce.viewport(Ee.copy(Xe).multiplyScalar(At()).round())},this.getScissor=function(T){return T.copy(ht)},this.setScissor=function(T,B,j,Z){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,B,j,Z),Ce.scissor(ke.copy(ht).multiplyScalar(At()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(T){Ce.setScissorTest(yt=T)},this.setOpaqueSort=function(T){We=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,j=!0){let Z=0;if(T){let J=!1;if(he!==null){let Ne=he.texture.format;J=_.has(Ne)}if(J){let Ne=he.texture.type,Ye=f.has(Ne),Fe=He.getClearColor(),Ge=He.getClearAlpha(),et=Fe.r,dt=Fe.g,Tt=Fe.b;Ye?(v[0]=et,v[1]=dt,v[2]=Tt,v[3]=Ge,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=et,y[1]=dt,y[2]=Tt,y[3]=Ge,O.clearBufferiv(O.COLOR,0,y))}else Z|=O.COLOR_BUFFER_BIT}B&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),I!==null&&I.dispose(),He.dispose(),we.dispose(),se.dispose(),tt.dispose(),Ue.dispose(),C.dispose(),me.dispose(),q.dispose(),De.dispose(),Oe.dispose(),oe.dispose(),X.dispose(),X.removeEventListener("sessionstart",wn),X.removeEventListener("sessionend",An),hn.stop()};function pe(T){T.preventDefault(),Ph("WebGLRenderer: Context Lost."),F=!0}function ae(){Ph("WebGLRenderer: Context Restored."),F=!1;let T=Ht.autoReset,B=Te.enabled,j=Te.autoUpdate,Z=Te.needsUpdate,J=Te.type;G(),Ht.autoReset=T,Te.enabled=B,Te.autoUpdate=j,Te.needsUpdate=Z,Te.type=J}function Q(T){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xe(T){let B=T.target;B.removeEventListener("dispose",xe),je(B)}function je(T){st(T),Ue.remove(T)}function st(T){let B=Ue.get(T).programs;B!==void 0&&(B.forEach(function(j){oe.releaseProgram(j)}),(T.isShaderMaterial||T.isNodeMaterial)&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,j,Z,J,Ne){B===null&&(B=ft);let Ye=J.isMesh&&J.matrixWorld.determinantAffine()<0,Fe=bi(T,B,j,Z,J);Ce.setMaterial(Z,Ye);let Ge=j.index,et=1;if(Z.wireframe===!0){if(Ge=q.getWireframeAttribute(j),Ge===void 0)return;et=2}let dt=j.drawRange,Tt=j.attributes.position,Ke=dt.start*et,bt=(dt.start+dt.count)*et;Ne!==null&&(Ke=Math.max(Ke,Ne.start*et),bt=Math.min(bt,(Ne.start+Ne.count)*et)),Ge!==null?(Ke=Math.max(Ke,0),bt=Math.min(bt,Ge.count)):Tt!=null&&(Ke=Math.max(Ke,0),bt=Math.min(bt,Tt.count));let $t=bt-Ke;if($t<0||$t===1/0)return;De.setup(J,Z,Fe,j,Ge);let Wt,Gt=te;if(Ge!==null&&(Wt=A.get(Ge),Gt=fe,Gt.setIndex(Wt)),J.isMesh)Z.wireframe===!0?(Ce.setLineWidth(Z.wireframeLinewidth*At()),Gt.setMode(O.LINES)):Gt.setMode(O.TRIANGLES);else if(J.isLine){let un=Z.linewidth;un===void 0&&(un=1),Ce.setLineWidth(un*At()),J.isLineSegments?Gt.setMode(O.LINES):J.isLineLoop?Gt.setMode(O.LINE_LOOP):Gt.setMode(O.LINE_STRIP)}else J.isPoints?Gt.setMode(O.POINTS):J.isSprite&&Gt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let un=J._multiDrawStarts,$e=J._multiDrawCounts,on=J._multiDrawCount,Dt=Ge?A.get(Ge).bytesPerElement:1,wi=Ue.get(Z).currentProgram.getUniforms();for(let rn=0;rn<on;rn++)wi.setValue(O,"_gl_DrawID",rn),Gt.render(un[rn]/Dt,$e[rn])}else if(J.isInstancedMesh)Gt.renderInstances(Ke,$t,J.count);else if(j.isInstancedBufferGeometry){let un=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,$e=Math.min(j.instanceCount,un);Gt.renderInstances(Ke,$t,$e)}else Gt.render(Ke,$t)};function Ut(T,B,j,Z){H!==null&&T.isNodeMaterial&&H.setObject(Z,T),ve===!0&&re.setState(T,j,!1),T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,bs(T,B,Z),T.side=_s,T.needsUpdate=!0,bs(T,B,Z),T.side=_n):bs(T,B,Z)}this.compile=function(T,B,j=null){j===null&&(j=T),H!==null&&H.renderStart(T,B,j),M=se.get(j),M.init(B),w.push(M),j.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),T!==j&&T.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),Be=this.localClippingEnabled,ve=re.init(this.clippingPlanes,Be),ve===!0&&re.setGlobalState(this.clippingPlanes,B),H!==null&&Te.render(M.state.shadowsArray,j,B);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ne=J.material;if(Ne)if(Array.isArray(Ne))for(let Ye=0;Ye<Ne.length;Ye++){let Fe=Ne[Ye];Ut(Fe,j,B,J),Z.add(Fe)}else Ut(Ne,j,B,J),Z.add(Ne)}),M=w.pop(),H!==null&&H.renderEnd(),Z},this.compileAsync=function(T,B,j=null){let Z=this.compile(T,B,j);return new Promise(J=>{function Ne(){if(Z.forEach(function(Ye){let Ge=Ue.get(Ye).currentProgram;(Ge===void 0||Ge.isReady())&&Z.delete(Ye)}),Z.size===0){J(T);return}setTimeout(Ne,10)}pt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Qt=null;function Bt(T){Qt&&Qt(T)}function wn(){hn.stop()}function An(){hn.start()}let hn=new sf;hn.setAnimationLoop(Bt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(T){Qt=T,X.setAnimationLoop(T),T===null?hn.stop():hn.start()},X.addEventListener("sessionstart",wn),X.addEventListener("sessionend",An),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(T,B);let j=X.enabled===!0&&X.isPresenting===!0,Z=I!==null&&(he===null||j)&&I.begin(R,he);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,B,he),M=se.get(T,w.length),M.init(B),M.state.textureUnits=tt.getTextureUnits(),w.push(M),Pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?be.setFromArrayCamera(B):le.setFromProjectionMatrix(Pe,oi,B.reversedDepth),Be=this.localClippingEnabled,ve=re.init(this.clippingPlanes,Be),E=we.get(T,g.length),E.init(),g.push(E),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let Ye=R.xr.getDepthSensingMesh();Ye!==null&&ui(Ye,B,-1/0,R.sortObjects)}ui(T,B,0,R.sortObjects),E.finish(),H!==null&&H.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(We,nt),at=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,at&&He.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&re.beginShadows();let J=M.state.shadowsArray;if(Te.render(J,T,B),ve===!0&&re.endShadows(),(Z&&I.hasRenderPass())===!1){let Ye=E.opaque,Fe=E.transmissive;if(M.setupLights(),B.isArrayCamera){let Ge=B.cameras;if(Fe.length>0)for(let et=0,dt=Ge.length;et<dt;et++){let Tt=Ge[et];Xn(Ye,Fe,T,Tt)}at&&He.render(T);for(let et=0,dt=Ge.length;et<dt;et++){let Tt=Ge[et];Si(E,T,Tt,Tt.viewport)}}else Fe.length>0&&Xn(Ye,Fe,T,B),at&&He.render(T),Si(E,T,B)}he!==null&&$===0&&(tt.updateMultisampleRenderTarget(he),tt.updateRenderTargetMipmap(he)),Z&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,B),De.resetDefaultState(),ne=-1,de=null,w.pop(),w.length>0?(M=w[w.length-1],tt.setTextureUnits(M.state.textureUnits),ve===!0&&re.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,H!==null&&H.renderEnd()};function ui(T,B,j,Z){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ye=B.isArrayCamera?be:le;if(!T.frustumCulled||T.intersectsFrustum(Ye)){Z&&qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pe);let Fe=me.update(T),Ge=T.material;Ge.visible&&E.push(T,Fe,Ge,j,qe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Ye=B.isArrayCamera?be:le;if(!T.frustumCulled||T.intersectsFrustum(Ye)){let Fe=me.update(T),Ge=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qe.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),qe.copy(Fe.boundingSphere.center)),qe.applyMatrix4(T.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ge)){let et=Fe.groups;for(let dt=0,Tt=et.length;dt<Tt;dt++){let Ke=et[dt],bt=Ge[Ke.materialIndex];bt&&bt.visible&&E.push(T,Fe,bt,j,qe.z,Ke,B)}}else Ge.visible&&E.push(T,Fe,Ge,j,qe.z,null,B)}}}let Ne=T.children;for(let Ye=0,Fe=Ne.length;Ye<Fe;Ye++)ui(Ne[Ye],B,j,Z)}function Si(T,B,j,Z){let{opaque:J,transmissive:Ne,transparent:Ye}=T;M.setupLightsView(j),ve===!0&&re.setGlobalState(R.clippingPlanes,j),Z&&Ce.viewport(Ee.copy(Z)),J.length>0&&Nn(J,B,j),Ne.length>0&&Nn(Ne,B,j),Ye.length>0&&Nn(Ye,B,j),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Xn(T,B,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ke=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new In(1,1,{generateMipmaps:!0,type:Ke?ti:Wn,minFilter:Oi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Ne=M.state.transmissionRenderTarget[Z.id],Ye=Z.viewport||Ee;Ne.setSize(Ye.z*R.transmissionResolutionScale,Ye.w*R.transmissionResolutionScale);let Fe=R.getRenderTarget(),Ge=R.getActiveCubeFace(),et=R.getActiveMipmapLevel();R.setRenderTarget(Ne),R.getClearColor(ie),Le=R.getClearAlpha(),Le<1&&R.setClearColor(16777215,.5),R.clear(),at&&He.render(j);let dt=R.toneMapping;R.toneMapping=Fi;let Tt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),ve===!0&&re.setGlobalState(R.clippingPlanes,Z),Nn(T,j,Z),tt.updateMultisampleRenderTarget(Ne),tt.updateRenderTargetMipmap(Ne),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let bt=0,$t=B.length;bt<$t;bt++){let Wt=B[bt],{object:Gt,geometry:un,material:$e,group:on}=Wt;if($e.side===_n&&Gt.layers.test(Z.layers)){let Dt=$e.side;$e.side=Sn,$e.needsUpdate=!0,ss(Gt,j,Z,un,$e,on),$e.side=Dt,$e.needsUpdate=!0,Ke=!0}}Ke===!0&&(tt.updateMultisampleRenderTarget(Ne),tt.updateRenderTargetMipmap(Ne))}R.setRenderTarget(Fe,Ge,et),R.setClearColor(ie,Le),Tt!==void 0&&(Z.viewport=Tt),R.toneMapping=dt}function Nn(T,B,j){let Z=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Ne=T.length;J<Ne;J++){let Ye=T[J],{object:Fe,geometry:Ge,group:et}=Ye,dt=Ye.material;dt.allowOverride===!0&&Z!==null&&(dt=Z),Fe.layers.test(j.layers)&&ss(Fe,B,j,Ge,dt,et)}}function ss(T,B,j,Z,J,Ne){H!==null&&J.isNodeMaterial&&H.setObject(T,J),T.onBeforeRender(R,B,j,Z,J,Ne),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(R,B,j,Z,T,Ne),J.transparent===!0&&J.side===_n&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,R.renderBufferDirect(j,B,Z,J,T,Ne),J.side=_s,J.needsUpdate=!0,R.renderBufferDirect(j,B,Z,J,T,Ne),J.side=_n):R.renderBufferDirect(j,B,Z,J,T,Ne),T.onAfterRender(R,B,j,Z,J,Ne)}function kn(T){let B=0;for(let j of T)j.texture!==null&&B++;return B}function bs(T,B,j){B.isScene!==!0&&(B=ft);let Z=Ue.get(T),J=M.state.lights,Ne=M.state.shadowsArray,Ye=J.state.version,Fe=oe.getParameters(T,J.state,Ne,B,j,M.state.lightProbeGridArray),Ge=oe.getProgramCacheKey(Fe),et=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let dt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=C.get(T.envMap||Z.environment,dt),Z.envMapRotation=Z.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,et===void 0&&(T.addEventListener("dispose",xe),et=new Map,Z.programs=et,Z.programVariants=new Map);let Tt=et.get(Ge);if(Tt!==void 0){if(Z.currentProgram===Tt&&Z.lightsStateVersion===Ye)return pn(T,Fe),Tt}else Fe.uniforms=oe.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,j,Fe),T.onBeforeCompile(Fe,R),Tt=oe.acquireProgram(Fe,Ge),et.set(Ge,Tt),Z.uniforms=Fe.uniforms;let Ke=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ke.clippingPlanes=re.uniform),pn(T,Fe),Z.needsLights=pc(T),Z.lightsStateVersion=Ye,Z.needsLights&&(Ke.ambientLightColor.value=J.state.ambient,Ke.sunLights.value=J.state.sun,Ke.sunLightShadows.value=J.state.sunShadow,Ke.directionalLights.value=J.state.directional,Ke.directionalLightShadows.value=J.state.directionalShadow,Ke.spotLights.value=J.state.spot,Ke.spotLightShadows.value=J.state.spotShadow,Ke.rectAreaLights.value=J.state.rectArea,Ke.ltc_1.value=J.state.rectAreaLTC1,Ke.ltc_2.value=J.state.rectAreaLTC2,Ke.pointLights.value=J.state.point,Ke.pointLightShadows.value=J.state.pointShadow,Ke.hemisphereLights.value=J.state.hemi,Ke.sunShadowMatrix.value=J.state.sunShadowMatrix,Ke.sunShadowCascade.value=J.state.sunShadowCascade,Ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ke.spotLightMatrix.value=J.state.spotLightMatrix,Ke.spotLightMap.value=J.state.spotLightMap,Ke.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=kn(M.state.lightProbeGridArray),Z.currentProgram=Tt,Z.uniformsList=null,Tt}function Tn(T,B,j,Z,J){let Ne=Ue.get(T),Ye=Ne.currentProgram.id+","+Z+","+J,Fe=Ne.programVariants.get(Ye);return Fe===void 0?(Fe=bs(T,B,j),Ne.programVariants.set(Ye,Fe)):(Ne.currentProgram=Fe,Ne.uniformsList=null,Ne.outputColorSpace=Z,Ne.toneMapping=J),Fe}function eo(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Ur.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function pn(T,B){let j=Ue.get(T);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function bi(T,B,j,Z,J){B.isScene!==!0&&(B=ft),tt.resetTextureUnits();let Ne=B.fog,Ye=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,Fe=he===null?R.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Pt.workingColorSpace,Ge=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,et=C.get(Z.envMap||Ye,Ge),dt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Tt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ke=!!j.morphAttributes.position,bt=!!j.morphAttributes.normal,$t=!!j.morphAttributes.color,Wt=Fi;Z.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Wt=R.toneMapping);let Gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,un=Gt!==void 0?Gt.length:0,$e=Ue.get(Z),on=M.state.lights;if(ve===!0&&(Be===!0||T!==de)){let zt=T===de&&Z.id===ne;re.setState(Z,T,zt)}let Dt=!1,wi=!1;Z.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==on.state.version||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isBatchedMesh&&$e.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&$e.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$e.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$e.instancingMorph===!1&&J.morphTexture!==null||$e.envMap!==et||Z.fog===!0&&$e.fog!==Ne||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==re.numPlanes||$e.numIntersection!==re.numIntersection)||$e.vertexAlphas!==dt||$e.vertexTangents!==Tt||$e.morphTargets!==Ke||$e.morphNormals!==bt||$e.morphColors!==$t||$e.morphTargetsCount!==un||$e.numLightProbeGrids!==kn(M.state.lightProbeGridArray)?Dt=!0:($e.outputColorSpace!==Fe||$e.toneMapping!==Wt)&&(wi=!0):(Dt=!0,$e.__version=Z.version);let rn=$e.currentProgram;(Dt===!0||wi===!0)&&(rn=wi===!0?Tn(Z,B,J,Fe,Wt):bs(Z,B,J),H&&Z.isNodeMaterial&&H.onUpdateProgram(Z,rn,$e));let Ks=!1,si=!1,di=!1,Ct=rn.getUniforms(),en=$e.uniforms;if(Ce.useProgram(rn.program)&&(Ks=!0,si=!0,di=!0),Z.id!==ne&&(ne=Z.id,si=!0),Ks||de!==T){Ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(O,"projectionMatrix",T.projectionMatrix),Ct.setValue(O,"viewMatrix",T.matrixWorldInverse);let Zt=Ct.map.cameraPosition;Zt!==void 0&&Zt.setValue(O,ut.setFromMatrixPosition(T.matrixWorld)),Rt.logarithmicDepthBuffer&&Ct.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ct.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),de!==T&&(de=T,si=!0,di=!0)}if($e.needsLights&&(on.state.sunShadowMap.length>0&&Ct.setValue(O,"sunShadowMap",on.state.sunShadowMap,tt),on.state.directionalShadowMap.length>0&&Ct.setValue(O,"directionalShadowMap",on.state.directionalShadowMap,tt),on.state.spotShadowMap.length>0&&Ct.setValue(O,"spotShadowMap",on.state.spotShadowMap,tt),on.state.pointShadowMap.length>0&&Ct.setValue(O,"pointShadowMap",on.state.pointShadowMap,tt)),J.isSkinnedMesh){Ct.setOptional(O,J,"bindMatrix"),Ct.setOptional(O,J,"bindMatrixInverse");let zt=J.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Ct.setValue(O,"boneTexture",zt.boneTexture,tt))}J.isBatchedMesh&&(Ct.setOptional(O,J,"batchingTexture"),Ct.setValue(O,"batchingTexture",J._matricesTexture,tt),Ct.setOptional(O,J,"batchingIdTexture"),Ct.setValue(O,"batchingIdTexture",J._indirectTexture,tt),Ct.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Ct.setValue(O,"batchingColorTexture",J._colorsTexture,tt));let mn=j.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&D.update(J,j,rn),(si||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,Ct.setValue(O,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(en.envMapIntensity.value=B.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Kx()),si){if(Ct.setValue(O,"toneMappingExposure",R.toneMappingExposure),$e.needsLights&&fc(en,di),Ne&&Z.fog===!0&&ye.refreshFogUniforms(en,Ne),ye.refreshMaterialUniforms(en,Z,Re,Ze,M.state.transmissionRenderTarget[T.id]),$e.needsLights&&$e.numLightProbeGrids>0){let zt=x,Zt=0;for(let ri of M.state.lightProbeGridArray)ri.texture!==null&&(zt.textures[Zt]=ri.texture,zt.min[Zt]=ri.boundingBox.min,zt.max[Zt]=ri.boundingBox.max,zt.resolution[Zt]=ri.resolution,zt.intensity[Zt]=ri.intensity,Zt++);for(let ri in zt)zt[ri].length=Zt;en.probesSH.value=zt.textures,en.probesMin.value=zt.min,en.probesMax.value=zt.max,en.probesResolution.value=zt.resolution,en.probesIntensity.value=zt.intensity}Ur.upload(O,eo($e),en,tt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ur.upload(O,eo($e),en,tt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ct.setValue(O,"center",J.center),Ct.setValue(O,"modelViewMatrix",J.modelViewMatrix),Ct.setValue(O,"normalMatrix",J.normalMatrix),Ct.setValue(O,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let zt=Z.uniformsGroups;for(let Zt=0,ri=zt.length;Zt<ri;Zt++){let Wr=zt[Zt];Oe.update(Wr,rn),Oe.bind(Wr,rn)}}return rn}function fc(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function pc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(T,B,j){let Z=Ue.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=B,Ue.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let j=Ue.get(T);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,j=0){he=T,ee=B,$=j;let Z=null,J=!1,Ne=!1;if(T){let Fe=Ue.get(T);if(Fe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(O.FRAMEBUFFER,Fe.__webglFramebuffer),Ee.copy(T.viewport),ke.copy(T.scissor),it=T.scissorTest,Ce.viewport(Ee),Ce.scissor(ke),Ce.setScissorTest(it),ne=-1;return}else if(Fe.__webglFramebuffer===void 0)tt.setupRenderTarget(T);else if(Fe.__hasExternalTextures)tt.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let dt=T.depthTexture;if(Fe.__boundDepthTexture!==dt){if(dt!==null&&Ue.has(dt)&&(T.width!==dt.image.width||T.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(T)}}let Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ne=!0);let et=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(et[B])?Z=et[B][j]:Z=et[B],J=!0):T.samples>0&&tt.useMultisampledRTT(T)===!1?Z=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(et)?Z=et[j]:Z=et,Ee.copy(T.viewport),ke.copy(T.scissor),it=T.scissorTest}else Ee.copy(Xe).multiplyScalar(Re).round(),ke.copy(ht).multiplyScalar(Re).round(),it=yt;if(j!==0&&(Z=z),Ce.bindFramebuffer(O.FRAMEBUFFER,Z)&&Ce.drawBuffers(T,Z),Ce.viewport(Ee),Ce.scissor(ke),Ce.setScissorTest(it),J){let Fe=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,Fe.__webglTexture,j)}else if(Ne){let Fe=B;for(let Ge=0;Ge<T.textures.length;Ge++){let et=Ue.get(T.textures[Ge]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ge,et.__webglTexture,j,Fe)}}else if(T!==null&&j!==0){let Fe=Ue.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fe.__webglTexture,j)}ne=-1};function ws(T){let B=Ue.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Rt.textureFormatReadable(T.format),B.__typeReadable=Rt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,j,Z,J,Ne,Ye,Fe=0){if(!(T&&T.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ge=Ge[Ye]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let et=Ce.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,Ge);try{let dt=T.textures[Fe],Tt=dt.format,Ke=dt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Fe);let bt=ws(dt);if(bt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-Z&&j>=0&&j<=T.height-J&&O.readPixels(B,j,Z,J,ge.convert(Tt),ge.convert(Ke),Ne)}finally{Ce.bindFramebuffer(O.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(T,B,j,Z,J,Ne,Ye,Fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ge=Ge[Ye]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(B>=0&&B<=T.width-Z&&j>=0&&j<=T.height-J){let et=Ce.getBoundFramebuffer(O.READ_FRAMEBUFFER);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,Ge);let dt=T.textures[Fe],Tt=dt.format,Ke=dt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Fe);let bt=ws(dt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.bufferData(O.PIXEL_PACK_BUFFER,Ne.byteLength,O.STREAM_READ),O.readPixels(B,j,Z,J,ge.convert(Tt),ge.convert(Ke),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(O.READ_FRAMEBUFFER,et);let Wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Td(O,Wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,$t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ne),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer($t),O.deleteSync(Wt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(T.image.width*Z),Ne=Math.floor(T.image.height*Z),Ye=B!==null?B.x:0,Fe=B!==null?B.y:0;tt.setTexture2D(T,0),Ce.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Ye,Fe,J,Ne),Ce.unbindTexture()},this.copyTextureToTexture=function(T,B,j=null,Z=null,J=0,Ne=0){let Ye,Fe,Ge,et,dt,Tt,Ke,bt,$t,Wt=T.isCompressedTexture?T.mipmaps[Ne]:T.image;if(j!==null)Ye=j.max.x-j.min.x,Fe=j.max.y-j.min.y,Ge=j.isBox3?j.max.z-j.min.z:1,et=j.min.x,dt=j.min.y,Tt=j.isBox3?j.min.z:0;else{let Ct=Math.pow(2,-J);Ye=Math.floor(T.width*Ct),Fe=Math.floor(T.height*Ct),T.isDataArrayTexture?Ge=Wt.depth:T.isData3DTexture?Ge=Math.floor(Wt.depth*Ct):Ge=1,et=0,dt=0,Tt=0}Z!==null?(Ke=Z.x,bt=Z.y,$t=Z.z):(Ke=0,bt=0,$t=0);let Gt=ge.convert(B.format),un=ge.convert(B.type),$e;B.isData3DTexture?(tt.setTexture3D(B,0),$e=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(tt.setTexture2DArray(B,0),$e=O.TEXTURE_2D_ARRAY):(tt.setTexture2D(B,0),$e=O.TEXTURE_2D),Ce.activeTexture(O.TEXTURE0),Ce.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),Ce.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ce.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let on=Ce.getParameter(O.UNPACK_ROW_LENGTH),Dt=Ce.getParameter(O.UNPACK_IMAGE_HEIGHT),wi=Ce.getParameter(O.UNPACK_SKIP_PIXELS),rn=Ce.getParameter(O.UNPACK_SKIP_ROWS),Ks=Ce.getParameter(O.UNPACK_SKIP_IMAGES);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,Wt.width),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Wt.height),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,et),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,dt),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,Tt);let si=T.isDataArrayTexture||T.isData3DTexture,di=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Ct=Ue.get(T),en=Ue.get(B),mn=Ue.get(Ct.__renderTarget),zt=Ue.get(en.__renderTarget);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,mn.__webglFramebuffer),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Zt=0;Zt<Ge;Zt++)si&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,J,Tt+Zt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,Ne,$t+Zt)),O.blitFramebuffer(et,dt,et+Ye,dt+Fe,Ke,bt,Ke+Ye,bt+Fe,O.DEPTH_BUFFER_BIT,O.NEAREST);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||Ue.has(T)){let Ct=Ue.get(T),en=Ue.get(B);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,k),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let mn=0;mn<Ge;mn++)si?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,J,Tt+mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,J),di?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,en.__webglTexture,Ne,$t+mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,en.__webglTexture,Ne),J!==0?O.blitFramebuffer(et,dt,et+Ye,dt+Fe,Ke,bt,Ke+Ye,bt+Fe,O.COLOR_BUFFER_BIT,O.NEAREST):di?O.copyTexSubImage3D($e,Ne,Ke,bt,$t+mn,et,dt,Ye,Fe):O.copyTexSubImage2D($e,Ne,Ke,bt,et,dt,Ye,Fe);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else di?T.isDataTexture||T.isData3DTexture?O.texSubImage3D($e,Ne,Ke,bt,$t,Ye,Fe,Ge,Gt,un,Wt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D($e,Ne,Ke,bt,$t,Wt.width,Wt.height,Ge,Gt,Wt.data):O.texSubImage3D($e,Ne,Ke,bt,$t,Ye,Fe,Ge,Gt,un,Wt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ne,Ke,bt,Ye,Fe,Gt,un,Wt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ne,Ke,bt,Wt.width,Wt.height,Gt,Wt.data):O.texSubImage2D(O.TEXTURE_2D,Ne,Ke,bt,Ye,Fe,Gt,un,Wt);Ce.pixelStorei(O.UNPACK_ROW_LENGTH,on),Ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt),Ce.pixelStorei(O.UNPACK_SKIP_PIXELS,wi),Ce.pixelStorei(O.UNPACK_SKIP_ROWS,rn),Ce.pixelStorei(O.UNPACK_SKIP_IMAGES,Ks),Ne===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap($e),Ce.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&tt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?tt.setTextureCube(T,0):T.isData3DTexture?tt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?tt.setTexture2DArray(T,0):tt.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){ee=0,$=0,he=null,Ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};function qa(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new Nt;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,p,h),o+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let p=0;p<m.count;++p)u.push(m.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=mf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let S=0;S<a[h].length;++S)m.push(a[h][S][d]);let p=mf(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function mf(i){let e,t,n,s=-1,r=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new Et(a,t,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,m=h.count;d<m;d++)for(let p=0;p<t;p++){let S=h.getComponent(d,p);l.setComponent(d+u,p,S)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var Qx=new Float64Array(1),aM=new Int32Array(Qx.buffer);async function gf(i){let e=await fetch(i);if(!e.ok)throw new Error("\uC720\uD1A0\uD53C\uC544 \uB0B4\uB824\uBC1B\uAE30 "+e.status);let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new Uint32Array(t,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n,a={},l=[],c=_=>_<<16>>16;for(let[_,f]of Object.entries(s.m)){let v=new Int16Array(t,r+f.v,f.n*3),y=new Uint8Array(t,r+f.u,f.n*12),x=new Int16Array(t,r+f.x,f.i),E=new Float32Array(f.n*3),M=new Int8Array(f.n*4),g=new Uint8Array(f.n*4),w=new Uint8Array(f.n*4),I=new Uint16Array(f.i),R=[M,M,M,M,g,g,g,g,w,w,w,w];for(let k=0;k<3;k++)for(let W=0,ee=0;W<f.n;W++)E[W*3+k]=(ee=c(ee+v[k*f.n+W]))/32767*f.e;for(let k=0;k<12;k++)for(let W=0,ee=0;W<f.n;W++)ee=ee+y[k*f.n+W]&255,R[k][W*4+k%4]=ee;for(let k=0,W=0;k<f.i;k++)I[k]=W+=x[k];let F=new Nt;F.setAttribute("position",new Et(E,3)),F.setAttribute("normal",new Et(M,4,!0)),F.setAttribute("col",new Et(g,4,!0)),F.setAttribute("jw",new Et(w,4)),F.setIndex(new Et(I,1));let H=new Int16Array(t,r+f.z,f.y),z=new Uint16Array(f.y);for(let k=0,W=0;k<f.y;k++)z[k]=W+=H[k];a[_]={g:F,low:new Et(z,1),c:{},s:f.s};for(let[k,W]of Object.entries(f.c||{}))l.push([a[_].c[k]={f:W.f,d:W.d,l:W.l},W])}let o=64,h=l.reduce((_,[,f])=>_+f.f+2,0),u=new Uint16Array(o*h*4),d=Ia.toHalfFloat,m=0;for(let[_,f]of l){let v=new Int16Array(t,r+f.o,f.f*f.b*7).slice(),y=(x,E,M)=>v[(x*7+E)*f.f+M]/32767;for(let x=0;x<f.b*7;x++)for(let E=1;E<f.f;E++)v[x*f.f+E]+=v[x*f.f+E-1];for(let x=-1;x<=f.f;x++)for(let E=0;E<f.b;E++){let M=(x+f.f)%f.f,g=((m+x+1)*o+E*2)*4,w=1;if(M!==x){let I=x<0?0:f.f-1,R=0;for(let F=0;F<4;F++)R+=y(E,F,M)*y(E,F,I);w=R<0?-1:1}for(let I=0;I<4;I++)u[g+I]=d(y(E,I,M)*w);for(let I=0;I<3;I++)u[g+4+I]=d(y(E,4+I,M)*f.t)}_.y=m+1,m+=f.f+2}let p=new Qi(u,o,h,ni,ti);p.minFilter=p.magFilter=vn,p.needsUpdate=!0;for(let _ of Object.values(a))_.s&&(_.c=a[_.s].c);let S={};for(let[_,f]of Object.entries(s.t)){let v=(I,R)=>{let F=new Int16Array(t,r+I,R*3),H=new Float32Array(R*3);for(let z=0;z<3;z++)for(let k=0,W=0;k<R;k++)H[k*3+z]=(W=c(W+F[z*R+k]))/32767*f.E;return H},y=new Nt;y.setAttribute("position",new Et(v(f.p,f.bn),3)),y.setAttribute("normal",new Et(new Int8Array(t,r+f.n,f.bn*3).slice(),3,!0)),y.setIndex(new Et(new Uint16Array(t,r+f.x,f.bi).slice(),1));let x=new Nt,E=new Uint8Array(t,r+f.s,f.q),M=new Float32Array(f.q*12),g=new Float32Array(f.q*8),w=new Uint16Array(f.q*6);for(let I=0;I<f.q;I++){M.fill(E[I]/255*1.3,I*12,I*12+12),g.set(f.uv,I*8);let R=I*4;w.set([R,R+1,R+2,R,R+2,R+3],I*6)}x.setAttribute("position",new Et(v(f.a,f.q*4),3)),x.setAttribute("normal",new Et(new Int8Array(t,r+f.m,f.q*12).slice(),3,!0)),x.setAttribute("uv",new Et(g,2)),x.setAttribute("color",new Et(M,3)),x.setIndex(new Et(w,1)),S[_]={wood:y,leaf:x}}return{m:a,trees:S,tex:p,W:o,H:h}}var $h=`attribute vec4 col;attribute vec4 jw;attribute vec4 iB;attribute vec4 iC;uniform highp sampler2D tA;uniform vec2 tS;
vec3 qv(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void bone(float j,float y,out vec4 q,out vec3 t){vec2 u=vec2((j*2.+.5)/tS.x,y/tS.y);q=normalize(texture2D(tA,u));t=texture2D(tA,u+vec2(1./tS.x,0.)).xyz;}
void pose(float y,vec3 p,vec3 n,out vec3 P,out vec3 N){vec4 q;vec3 t;bone(jw.x,y,q,t);P=qv(q,p)+t;N=qv(q,n);if(jw.z<254.){vec4 r;vec3 s;bone(jw.y,y,r,s);float w=jw.z/255.;P=mix(qv(r,p)+s,P,w);N=mix(qv(r,n),N,w);}}
void skin(inout vec3 p,inout vec3 n){if(iB.y<.5)return;vec3 a=p,b=n;pose(iB.x+iB.z*iB.y+.5,a,b,p,n);if(iB.w>.01){vec3 c,d;pose(iC.x+iC.z*iC.y+.5,a,b,c,d);p=mix(p,c,iB.w);n=mix(n,d,iB.w);}}`;var hc=new ct,Fn=Math.PI,{sin:Ya,cos:zr,abs:_f,sign:Jh,max:Kh,min:dM}=Math,jx=new U(0,1,0),Gr={n119:[0,.5,.5,1],inc:[0,0,1,.5],sobang:[.5,.5,1,1]},Za=i=>{let e=[],t=(u,d,m=.45,p=0,S=0,_=null,f=i)=>{u.index&&(u=u.toNonIndexed());let v=u.attributes.position.count,y=new Float32Array(v*3),x=new Float32Array(v*4),E=new Float32Array(v*2);hc.set(d);for(let g=0;g<v;g++)if(y.set([hc.r,hc.g,hc.b],g*3),x.set([m,p,f,S],g*4),_){let w=u.attributes.uv;E.set([_[0]+(_[2]-_[0])*w.getX(g),_[1]+(_[3]-_[1])*w.getY(g)],g*2)}else E.set([.999,.001],g*2);let M=new Nt;return M.setAttribute("position",u.attributes.position),M.setAttribute("normal",u.attributes.normal),M.setAttribute("uv",new Et(E,2)),M.setAttribute("color",new Et(y,3)),M.setAttribute("gm",new Et(x,4)),e.push(M),M},n=(u,d,m,p,S,_,f,v,y,x,E=0,M=0)=>t(new Ui(p,S,_).rotateX(E).rotateY(M).translate(u,d,m),f,v,y,x),s=(u,d,m,p,S,_,f,v,y=8)=>{let x=new U(...u),E=new U(...d),M=E.clone().sub(x),g=new Vn(p,m,M.length(),y);return g.applyMatrix4(new _t().compose(x.add(E).multiplyScalar(.5),new yn().setFromUnitVectors(jx,M.normalize()),new U(1,1,1))),t(g,S,_,f,v)},r=(u,d,m,p,{b:S=.05,cx:_=0,m:f=0,e:v=0,k:y}={})=>{let x=new Tr;u.forEach(([M,g],w)=>w?x.lineTo(-M,g):x.moveTo(-M,g));let E=new ba(x,{depth:Kh(.001,d*2-S*2),bevelEnabled:S>0,bevelThickness:S,bevelSize:S*.8,bevelOffset:-S*.8,bevelSegments:2,curveSegments:4});return E.translate(0,0,-d+S),E.rotateY(Fn/2),E.translate(_,0,0),t(E,m,p,v,f,null,y)},a=u=>{u(1),u(-1)};return{G:e,P:t,box:n,rod:s,prism:r,both:a,decal:(u,d,m,p,S,_,f,v=Qh)=>t(new Kn(S,_).rotateY(u*Fn/2).translate(u*d,m,p),v,.35,0,0,f,9),wheel:(u,d,m,p,S,_="#9fa3a6",f=Jh(u))=>{t(new Vn(p*.93,p*.93,S,26).rotateZ(Fn/2).translate(u,d,m),"#131315",.9,0,0),a(v=>t(new Qn(p*.86,p*.13,6,26).rotateY(Fn/2).translate(u+v*(S/2-.03),d,m),"#151517",.9)),t(new Vn(p*.6,p*.55,.05,20).rotateZ(-f*Fn/2).translate(u+f*(S/2+.005),d,m),_,.32,0,.7),t(new Vn(p*.2,p*.24,.1,10).rotateZ(-f*Fn/2).translate(u+f*(S/2+.03),d,m),"#3a3d40",.4,0,.6);for(let v=0;v<8;v++){let y=v/8*2*Fn;t(new cn(p*.07,5,4).translate(u+f*(S/2+.03),d+Ya(y)*p*.42,m+zr(y)*p*.42),"#26282a",.6)}},gun:(u,d,m,p,S,_=0,f="#b3130f")=>{s([u,d,m],[u,d+.55*p,m],.17*p,.14*p,f,.35,0,.2,10),t(new Qn(.2*p,.085*p,7,12,Fn).rotateY(Fn/2+_).translate(u,d+.6*p,m),f,.35,0,.2);let v=[Ya(_)*zr(S),Ya(S),zr(_)*zr(S)],y=[u,d+.78*p,m];return s([y[0]-v[0]*.3*p,y[1]-v[1]*.3*p,y[2]-v[2]*.3*p],[y[0]+v[0]*1.25*p,y[1]+v[1]*1.25*p,y[2]+v[2]*1.25*p],.12*p,.075*p,f,.3,0,.2,10),s([y[0]+v[0]*1.2*p,y[1]+v[1]*1.2*p,y[2]+v[2]*1.2*p],[y[0]+v[0]*1.5*p,y[1]+v[1]*1.5*p,y[2]+v[2]*1.5*p],.085*p,.13*p,"#26292c",.4,0,.5,10),[y[0]+v[0]*1.5*p,y[1]+v[1]*1.5*p,y[2]+v[2]*1.5*p]},loft:(u,d,m,p=30,S=0)=>{let _=[],f=[],v=[];u.forEach(([M,g,w,I,R])=>{for(let F=0;F<=p;F++){let H=F/p*2*Fn,z=Ya(H),k=zr(H);_.push(Jh(k)*_f(k)**(2/R)*I,(g+w)/2+Jh(z)*_f(z)**(2/R)*(w-g)/2,M)}});for(let M=0;M<u.length-1;M++)for(let g=0;g<p;g++){let w=M*(p+1)+g,I=w+p+1;f.push(w,w+1,I,I,w+1,I+1)}let y=new Nt;y.setAttribute("position",new lt(_,3)),y.setIndex(f),y.computeVertexNormals();let x=y.attributes.normal,E=u.length*(p+1)/2|0;x.getX(E-E%(p+1))*_[(E-E%(p+1))*3]<0&&(y.setIndex(f.map((M,g)=>f[g-g%3+2-g%3])),y.computeVertexNormals());for(let M=0;M<u.length;M++){let g=M*(p+1),w=g+p,I=y.attributes.normal;for(let R of["X","Y","Z"]){let F=I["get"+R](g)+I["get"+R](w);I["set"+R](g,F/2),I["set"+R](w,F/2)}}return t(y,d,m,0,S)},end:()=>{let u=qa(e);return e.forEach(d=>d.dispose()),u}}},Qh="#c3130d",Dn="#e4e4e1",bn="#1b1d20",Vs="#0c1116",kr="#1f5cff";function xf(){let{box:i,rod:e,prism:t,both:n,decal:s,wheel:r,gun:a,P:l,end:c}=Za(1),o=u=>3.8-u,h=(u,d)=>Array.from({length:9},(m,p)=>{let S=Fn-p/8*Fn;return[o(u-zr(S)*-d),.42+Ya(S)*d]});t([[o(.1),.34],[o(0),1],[o(.13),1.47],[o(.45),2.45],[o(.6),2.7],[o(7.1),2.74],[o(7.56),2.42],[o(7.54),.62],[o(7),.3],...h(5.77,.66),...h(1.67,.66)],1.175,Qh,.26,{b:.07}),n(u=>{let m=(p,S,_,f,v,y=.12,x=.012)=>i(u*(1.178+x/2),(_+f)/2,o((p+S)/2),x,f-_,S-p,v,y,0,0);t([[o(.34),1.58],[o(.6),2.4],[o(1.28),2.42],[o(1.28),1.62]],.008,Vs,.06,{b:0,cx:u*1.178}),m(1.42,2.06,1.98,2.42,Vs,.06),m(1.31,1.39,1.98,2.42,bn,.7),m(2.44,3.42,.24,2.44,bn,.35),m(2.56,3.3,1.45,2.34,Vs,.05,.03),m(2.6,3.26,.45,1.3,"#131619",.15,.03),e([u*1.22,.9,o(3.34)],[u*1.22,2.1,o(3.34)],.018,.018,"#c9a21c",.4);for(let[p,S,_]of[[3.5,4.98,.28],[5.05,6.44,1.16],[6.5,7.36,.72]])m(p,S,_,2.4,Qh,.3,.02),i(u*1.2,_+.05,o((p+S)/2),.03,.05,(S-p)*.86,"#aeb2b4",.3,0,.8);for(let p of[3.46,5.01,6.47,7.39])m(p-.03,p+.03,.3,2.44,bn,.6,.026);for(let p of[1.67,5.77])l(new Qn(.69,.075,6,20,Fn).rotateY(Fn/2).translate(u*1.17,.42,o(p)),bn,.8);m(6.46,7.5,.3,.68,bn,.8,.03),m(2.36,5.06,.18,.27,bn,.8,.03),m(.14,.98,.34,.74,bn,.8,.05),i(u*1.1,2.8,o(4.1),.1,.14,5.9,bn,.5),i(u*1.155,2.8,o(4.1),.02,.045,5.7,kr,.2,2.6),t([[o(.5),2.58],[o(.62),2.86],[o(1.35),2.88],[o(1.35),2.7]],.09,kr,.15,{b:.02,cx:u*1.06,e:2.9}),t([[o(6.95),2.72],[o(6.95),2.9],[o(7.3),2.88],[o(7.62),2.5],[o(7.5),2.44]],.09,kr,.15,{b:.02,cx:u*1.06,e:3.4}),i(u*1.33,2.28,o(.4),.26,.1,.12,bn,.5),r(u*1,.47,o(1.67),.47,.32),r(u*.96,.47,o(5.77),.47,.4),s(u,1.206,2.06,o(5),3.5,.44,Gr.inc),s(u,1.192,1.2,o(1.86),1.05,.5,Gr.n119),i(u*.8,1.23,o(.03),.52,.07,.1,"#eef6ff",.2,1.7,0,.1),i(u*.86,.62,o(.03),.22,.12,.08,"#dfeaf5",.2,1.2),i(u*1,1.5,o(7.58),.1,.7,.03,"#ff2a18",.3,1.2)}),i(0,1.97,o(.285),2.14,1,.03,Vs,.05,0,0,-.315),i(0,1.2,o(.02),1.5,.17,.06,bn,.4),i(0,.6,o(.04),2.3,.5,.2,bn,.75),i(0,2.62,o(.5),1.2,.16,.2,bn,.5);for(let u=-2;u<3;u++)l(new cn(.075,8,6).translate(u*.17,2.68,o(.4)),"#f3f8ff",.15,1.3);i(0,1.5,o(7.56),1.5,1.7,.03,"#b3120d",.35),i(0,.48,o(7.5),2.3,.22,.2,bn,.8),i(-.35,2.9,o(4.9),.9,.3,2.6,"#b9bcbd",.35,0,.6),n(u=>e([.45+u*.2,2.98,o(2.6)],[.45+u*.2,2.98,o(7.1)],.035,.035,"#c6c9ca",.3,0,.8));for(let u=0;u<12;u++)e([.25,2.98,o(2.8+u*.36)],[.65,2.98,o(2.8+u*.36)],.02,.02,"#c6c9ca",.3,0,.8,5);return a(0,2.72,o(1.5),.62,.35),c()}function vf(){let{box:i,rod:e,prism:t,both:n,wheel:s,decal:r,P:a,end:l}=Za(4),c="#e0410f",o="#55585b";return t([[1.62,.62],[1.7,1.02],[1.25,1.42],[-1.45,1.42],[-1.68,1.1],[-1.55,.58]],.66,c,.3,{b:.08}),n(h=>{t([[1.55,.74],[1.6,1.04],[1.1,1.38],[-1.35,1.38],[-1.58,1.08],[-1.5,.74]],.15,c,.3,{b:.07,cx:h*.78});for(let u of[1.08,0,-1.08])s(h*.8,.44,u,.44,.3,"#b9bdbf");e([h*1,1.1,1.5],[h*1,1.16,-1.5],.035,.035,Dn,.35);for(let u=0;u<5;u++)a(new cn(.05,6,5).translate(h*1.02,1.12,1.2-u*.6),"#9da1a3",.3,0,.8);i(h*.55,1.02,1.69,.3,.05,.04,"#f2f8ff",.2,1.8),r(h,.965,1,-.2,1,.36,Gr.n119,c)}),e([-1,1.1,1.66],[1,1.1,1.66],.035,.035,Dn,.35),i(0,1.47,-.1,1.3,.1,2.4,o,.55),e([0,1.5,.35],[0,1.95,.35],.15,.12,"#8f9497",.3,0,.7,10),e([0,1.95,.25],[0,2.18,1.05],.1,.08,"#8f9497",.3,0,.7,10),e([0,2.16,1],[0,2.24,1.28],.1,.15,"#23262a",.4,0,.4,10),e([.32,1.5,-.2],[.32,2.25,-.2],.05,.05,bn,.5),i(.32,2.3,-.15,.55,.16,.2,bn,.3),n(h=>i(.32+h*.2,2.3,-.04,.12,.1,.03,"#e9f4ff",.2,1.6)),a(new Vn(.12,.12,.16,12).translate(0,1.6,-1),kr,.2,2.9),l()}var yf=[0,3.52,0],Mf=[-.42,2.95,-10.35];function Sf(){let{box:i,rod:e,loft:t,both:n,wheel:s,decal:r,P:a,prism:l,end:c}=Za(2),o=h=>5-h;return t([[o(-.02),.68,.74,.03,2],[o(.1),.48,.95,.3,2.1],[o(.35),.3,1.1,.56,2.3],[o(.8),.14,1.24,.82,2.6],[o(1.35),.05,1.5,1,2.8],[o(1.9),.01,1.78,1.12,3],[o(2.5),0,1.92,1.17,3.6],[o(4),0,1.94,1.18,4.4],[o(6),0,1.94,1.18,4.4],[o(7.4),.03,1.92,1.14,3.8],[o(8.4),.15,1.84,.96,3],[o(9.6),.32,1.66,.68,2.5],[o(11.2),.48,1.42,.47,2.3],[o(13),.62,1.24,.32,2.2],[o(14.2),.74,1.16,.22,2],[o(14.7),.85,1.06,.08,2]],"#c2150e",.28,34),t([[o(2.35),1.72,1.86,.3,2],[o(2.9),1.68,2.3,.62,2.6],[o(3.7),1.6,2.74,.8,2.8],[o(4.7),1.6,2.98,.84,3],[o(5.7),1.6,2.94,.84,3],[o(7),1.55,2.66,.74,2.6],[o(8.4),1.5,2.2,.52,2.3],[o(9.6),1.45,1.74,.26,2]],"#c2150e",.3,24),n(h=>{t([[o(3.55),1.92,2.5,.3,2],[o(3.8),1.84,2.62,.4,2.2],[o(5.6),1.84,2.62,.42,2.3],[o(6.9),1.9,2.56,.34,2],[o(7.3),1.98,2.48,.26,2]],"#dcdcd8",.35,16).translate(h*1.02,0,0),a(new Vn(.25,.22,.04,16).rotateX(Fn/2).translate(h*1.02,2.21,o(3.54)),"#0b0c0d",.6),e([h*1.03,2.22,o(7.1)],[h*1.16,2.28,o(7.75)],.25,.22,"#3a3432",.5,0,.6,12),e([h*.95,.25,o(3.5)],[h*1.42,-.95,o(3.75)],.09,.07,"#d8d8d4",.4),e([h*.95,.35,o(5.1)],[h*1.4,-.9,o(3.8)],.06,.05,"#d8d8d4",.4),s(h*1.5,-1.02,o(3.75),.36,.22),r(h,1.196,.5,o(6),2.5,.62,Gr.sobang,"#c2150e"),e([h*.35,2,o(12.2)],[h*.35,2,o(12.2)],.01,.01,bn,.5)}),i(0,-.27,o(5.1),1.9,.5,4.1,"#dededa",.4),i(0,-.56,o(5.1),1.5,.1,3.3,"#a9abab",.45),n(h=>i(h*.97,-.3,o(5.1),.03,.07,3.9,"#c2150e",.4)),e([.7,-.45,o(3.2)],[.7,-.42,o(.9)],.1,.07,"#8b9094",.3,0,.7,10),e([-.6,-.5,o(6.9)],[-.6,-1.5,o(7.1)],.07,.07,"#26292c",.7),l([[o(13.4),1],[o(14.4),1.15],[o(15.75),3.05],[o(15.1),3.12]],.13,"#c2150e",.3,{b:.05}),i(0,.98,o(14.5),4.38,.09,1.05,"#c2150e",.3),e([0,.7,o(12.1)],[0,-.3,o(12.4)],.06,.05,"#d8d8d4",.4),s(.06,-.42,o(12.45),.24,.16,"#9fa3a6",1),e([0,2.9,0],[0,3.5,0],.22,.17,"#2b2e31",.4,0,.5,12),a(new Vn(.52,.6,.2,16).translate(0,3.5,0),"#25282b",.45,0,.5),e([0,2.95,o(15.4)],[-.44,2.95,o(15.35)],.13,.11,"#2b2e31",.4),a(new cn(.17,10,8).translate(0,.02,o(.75)),"#121416",.2),a(new cn(.09,8,6).translate(0,3.16,o(15.45)),"#ff2a18",.2,2.9),a(new cn(.1,8,6).translate(.3,-.15,o(1.4)),"#f6fbff",.2,1.9),c()}function bf(){let{G:i,P:e,box:t,rod:n,prism:s,both:r,decal:a,gun:l,end:c}=Za(3),o=v=>v-21.3,h=(v,y)=>{for(let x=1;x<v.length;x++)if(y<=v[x][0]){let[E,M]=v[x-1],[g,w]=v[x];return M+(w-M)*(y-E)/(g-E)}return v.at(-1)[1]},u=[[0,5.2],[3,5.46],[26,5.48],[30,5.25],[33.6,4.75],[36.5,4],[39,2.95],[41,1.72],[42.2,.7],[42.67,.05]],d=[[0,1.85],[20,2.45],[33.6,3.3],[42.67,3.95]],m=[],p=[],S=40,_=7;for(let v=0;v<=S;v++){let y=v/S,x=y<.6?y/.6*28:28+(y-.6)/.4*14.67;for(let E=0;E<=_;E++){let M=E/_,g=h(u,x),w=Kh(0,(x-24)/18.67),I=-1.1+(h(d,x)+1.1)*M,R=Kh(0,(I+1.1)/(h(d,x)+1.1));m.push(g*(1-w*.62*(1-R)**1.1)*(.9+.1*R),I,o(x-w**2*3.9*(1-R)+(x<2.4?(1-R)*-.2:0)))}}for(let v=0;v<S;v++)for(let y=0;y<_;y++){let x=v*(_+1)+y,E=x+_+1;p.push(x,x+1,E,E,x+1,E+1)}r(v=>{let y=new Nt;if(y.setAttribute("position",new lt(m.map((x,E)=>E%3?x:x*v),3)),y.setIndex(v>0?p.map((x,E)=>p[E-E%3+2-E%3]):p),y.computeVertexNormals(),y.attributes.normal.getX(3*(_+1)+3)*v<0){let x=[...y.index.array];y.setIndex(x.map((E,M)=>x[M-M%3+2-M%3])),y.computeVertexNormals()}e(y,"#b5100c",.25)});{let v=[],y=[];for(let E=0;E<=30;E++){let M=E/30*42.5,g=h(u,M)-.1,w=h(d,M)-.12;if(v.push(-g,w,o(M),g,w,o(M)),E<30){let I=E*2;y.push(I,I+2,I+1,I+1,I+2,I+3)}}let x=new Nt;x.setAttribute("position",new lt(v,3)),x.setIndex(y),x.computeVertexNormals(),e(x,"#8f8d88",.85)}t(0,.9,o(.1),10.2,1.9,.2,"#b5100c",.3),t(0,.35,o(-.5),10,.25,1.3,"#4c4e50",.8),r(v=>{for(let[y,x]of[[2.6,7.6],[8.6,12.6],[14,22.4],[25.2,34.4]]){let E=h(d,y),M=h(d,x),g=h(u,(y+x)/2),w=Math.atan2(h(u,x)-h(u,y),x-y),I=s([[y-(y+x)/2,E-.1],[y+.8-(y+x)/2,E+.95],[x-.8-(y+x)/2,M+.95],[x-(y+x)/2,M-.1]],.09,Dn,.4,{b:.03});I.rotateY(v*w),I.translate(v*(g-.16),0,o((y+x)/2))}for(let y=35;y<42;y+=1){let x=h(u,y),E=h(u,y+1),M=h(d,y),g=s([[-.55,M-.1],[-.55,M+.95],[.55,M+1],[.55,M-.1]],.08,Dn,.4,{b:.02});g.rotateY(Math.atan2((E-x)*v,1)),g.translate(v*((x+E)/2-.12),0,o(y+.5));let w=s([[-.55,M-.55],[-.55,M+.05],[.55,M+.1],[.55,M-.5]],.14,"#161719",.9,{b:.02});w.rotateY(Math.atan2((E-x)*v,1)),w.translate(v*((x+E)/2),0,o(y+.5))}}),s([[o(13.2),2.2],[o(13.2),5.25],[o(31),5.45],[o(33.9),4.2],[o(33.9),3]],3.45,Dn,.38,{b:.12}),t(0,5.32,o(22.3),7.1,.1,18.2,"#a8a59d",.8),r(v=>{s([[o(18.2),5.3],[o(16.9),7.75],[o(22.2),7.85],[o(23.2),5.3],[o(23.2),2.6],[o(18.2),2.5]],.55,"#b5100c",.3,{b:.08,cx:v*3}),a(v,3.565,5.9,o(20.5),3.4,1.7,Gr.n119,"#b5100c"),a(v,3.47,3.95,o(27.2),5.4,.95,Gr.inc,Dn);for(let y=0;y<3;y++)n([v*3,7.7,o(20.4-y*.62)],[v*3,10.1-y*.2,o(19.1-y*.62)],.2,.17,"#8c8f92",.25,0,.9,10);for(let y=0;y<9;y++){let x=14.2+y*.45;n([v*3.4,5.35,o(x)],[v*3.4,6.3,o(x)],.025,.025,"#c9150f",.5,0,0,4)}n([v*3.4,6.3,o(13.4)],[v*3.4,6.3,o(18.1)],.03,.03,"#c9150f",.5,0,0,4);for(let y=24;y<32;y+=.9)n([v*3.35,5.4,o(y)],[v*3.35,6.4,o(y)],.025,.025,"#c9150f",.5,0,0,4);n([v*3.35,6.4,o(23.3)],[v*3.35,6.45,o(32)],.03,.03,"#c9150f",.5,0,0,4)}),s([[o(21.5),5.3],[o(21.5),7.9],[o(27.6),7.95],[o(29),6.6],[o(29),5.3]],2.5,Dn,.38,{b:.12}),t(0,7.98,o(23.6),6.4,.1,9.6,"#a8a59d",.8),t(0,7.28,o(28.42),4.2,1.35,.06,Vs,.06,0,0,-.8),t(0,4.86,o(32.65),6.1,1.9,.06,Vs,.06,0,0,-1.14),s([[o(21.4),8],[o(21.1),10.3],[o(27.4),10.3],[o(26.6),8]],2.35,Dn,.38,{b:.15}),s([[o(21.25),8.95],[o(21.1),10.05],[o(27.42),10.05],[o(27.02),8.95]],2.4,Vs,.05,{b:.15});for(let v=0;v<6;v++)r(y=>t(y*2.42,9.5,o(21.8+v*1),.05,1.15,.1,Dn,.4));for(let v=-2;v<3;v++)t(v*.9,9.5,o(27.28),.1,1.15,.06,Dn,.4,0,0,.35);s([[o(20.9),10.3],[o(21.1),10.75],[o(26.4),11.35],[o(27.9),11.2],[o(27.6),10.3]],2.6,Dn,.38,{b:.1}),s([[o(25.2),10.95],[o(26.5),11.45],[o(28.05),11.25],[o(27.75),10.5]],2.66,"#b5100c",.3,{b:.06}),n([0,10.9,o(22.6)],[0,15.2,o(21.7)],.14,.07,Dn,.4),n([-.9,13,o(22.1)],[.9,13,o(22.1)],.05,.05,Dn,.4),t(0,12.1,o(22.7),2.2,.16,.26,Dn,.4),e(new cn(.45,12,9).translate(1.1,11.6,o(23.4)),Dn,.4),r(v=>{n([v*1.8,11,o(24.5)],[v*1.9,14,o(24.2)],.03,.02,Dn,.5,0,0,4),t(v*1.9,11.5,o(26),.4,.28,.28,kr,.15,3.2),t(v*1.4,11.55,o(27.4),.3,.25,.2,"#f4faff",.2,1.7)}),n([0,2,o(5)],[0,4.6,o(5)],.5,.42,"#d9d9d5",.4,0,0,12),r(v=>{n([v*.35,4.7,o(4.6)],[v*.3,7,o(14.6)],.08,.07,"#dededa",.4),n([v*.35,5.3,o(4.8)],[v*.3,7.5,o(14.6)],.05,.05,"#dededa",.4);for(let y=0;y<9;y++){let x=y/9;n([v*.33,4.7+2.3*x,o(4.6+10*x)],[v*.33,5.3+2.2*(x+.05),o(4.8+9.8*(x+.05))],.03,.03,"#dededa",.5,0,0,4)}}),t(0,7.2,o(14.9),1.2,1,.9,"#dededa",.4);{let v=new cn(1,14,8).scale(1.05,.62,2.6).translate(2.9,2.75,o(5.2));e(v,"#e0340f",.4)}let f=[l(0,3.5,o(35.8),2,.62),l(1.9,5.5,o(31.6),1.15,.7),l(-1.9,5.5,o(31.6),1.15,.7),l(3,7.85,o(17.3),1.15,.8),l(-3,7.85,o(17.3),1.15,.8),l(3.3,5,o(12.6),1.1,.8),l(-3.3,5,o(12.6),1.1,.8),l(4.4,2.8,o(2.4),.8,.5),l(-4.4,2.8,o(2.4),.8,.5)];return{g:c(),M:f}}var jh=[[1,.62],[.62,1],[-.62,1],[-1,.62],[-1,-.62],[-.62,-1],[.62,-1],[1,-.62]].map(([i,e])=>[i*2.1,.32,e*2.1]);function wf(){let{box:i,rod:e,P:t,both:n,end:s}=Za(5);t(new cn(1,16,10).scale(.62,.3,.82),"#c9150f",.3),i(0,.18,0,.7,.16,.8,bn,.5);for(let[r,a,l]of jh)e([r*.2,.05,l*.2],[r,a-.1,l],.06,.045,"#24272a",.4,0,.3),e([r,a-.2,l],[r,a+.05,l],.11,.09,"#303438",.4,0,.5,10);return n(r=>{e([r*.45,-.1,.5],[r*.75,-.95,.6],.035,.035,"#24272a",.5),e([r*.45,-.1,-.5],[r*.75,-.95,-.6],.035,.035,"#24272a",.5),e([r*.75,-.95,-.9],[r*.75,-.95,.9],.04,.04,"#24272a",.5)}),e([0,-.3,.1],[0,-.3,2.3],.09,.06,"#8f9497",.3,0,.7,10),t(new cn(.1,8,6).translate(0,.32,0),kr,.2,3.1),s()}var eu=30,nn={x:-102.5,z:-402,h:212,r:20},Gi=108,{min:ev,max:Ws,sin:sn,cos:tv,PI:Hs,atan2:$a,hypot:nv,asin:gM}=Math,Ms=(i,e,t)=>ev(t,Ws(e,i)),qt=(i,e,t)=>{let n=Ms((t-i)/(e-i),0,1);return n*n*(3-2*n)},Af=(i,e,t)=>i+(e-i)*t,Tf=(i,e,t)=>i+$a(sn(e-i),tv(e-i))*t,tu=i=>({fire:qt(5,6.4,i)*.45+qt(6.5,10,i)*.55-qt(16.5,24.7,i),grow:qt(5,10.5,i),char:qt(5.6,13,i)*(1-qt(27.4,29.9,i)),look:.62*(qt(5.4,7.6,i)-qt(8.8,10,i))+qt(13.6,15.5,i)-qt(25.9,29.4,i),yield:qt(6.6,8.4,i)*(1-qt(16.5,18,i)),alarm:qt(5.8,7.4,i)*(1-qt(26,28.4,i)),turn:qt(5.4,7.6,i)*(1-qt(26,29.4,i))}),ns=i=>i.toFixed(1),Ef=`if(Fi.z>.002&&abs(vW.x-(${ns(nn.x)}))<31.&&abs(vW.z-(${ns(nn.z)}))<31.){float fx=dot(vW.xz-vec2(${ns(nn.x)},${ns(nn.z)}),vec2(.976,-.217))/20.,fy=vW.y-${ns(Gi)};float e=1.-length(vec2(fx*.85,(fy-4.)/(fy>0.?12.+34.*Fi.y:8.+15.*Fi.y)))+(nn(vW.xy*.11)-.5)*.9,so=smoothstep(-.45,.35,e+smoothstep(0.,50.,fy)*.3*smoothstep(1.1,.2,abs(fx)))*Fi.z;
 float bn=smoothstep(.0,.35,e-.25*hh(floor(vec2(vF.x/6.2,vF.y/3.6))))*Fi.x,fl=nn(vec2(vF.x*.35,vF.y*.3-T*3.1))*.7+nn(vec2(vF.x*.9+T,vF.y*.9-T*5.))*.45;diffuseColor.rgb*=mix(1.,.09,so*.94);gz*=1.-so;gE=mix(vec3(1.9,.34,.03),vec3(4.2,2.0,.55),smoothstep(.45,.95,fl))*bn*fl*fl*mix(1.,.25,clamp(wl,0.,1.))*2.;}`,iv=`float s_,y_=vQ.y,ax=abs(vQ.x),k_=vG.z;vec3 wh=vec3(.76,.76,.74);bool red_=diffuseColor.r>.35&&diffuseColor.g<.08;
if(k_>8.5){float m=texture2D(Tx,vU).r;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.g>.4?vec3(.50,.006,.004):vec3(.90),m);}
else if(k_<1.5){s_=3.8-vQ.z;if(ax>1.165&&red_){float rb=abs(fract(y_*11.)-.5)*2.,fw=fwidth(y_*11.);if(s_>3.5&&s_<7.36&&y_<2.4)diffuseColor.rgb*=mix(.72+.38*rb,.91,smoothstep(.4,1.2,fw));float u=s_-(y_-.36)*.72;if((u>3.5&&u<3.95&&y_<1.13)||(u>4.2&&u<4.75&&y_<1.41)||(s_>4.9&&s_<7.38&&y_>1.25&&y_<1.41)||(s_>6.5&&s_<7.38&&y_>.76&&y_<.90))diffuseColor.rgb=wh;}}
else if(k_<2.5){s_=5.-vQ.z;if(red_&&y_<2.0&&s_<15.){float lo=.20+max(0.,s_-7.4)*.105;if(y_<lo)diffuseColor.rgb=wh;else if(y_<lo+.07)diffuseColor.rgb=vec3(.80,.42,.02);
 float g=step(.98+.05*s_,y_)*step(y_,1.80)*step(.80,s_)*step(s_,2.28)*step(.045,ax)*(1.-step(abs(ax-.94),.045));if(ax>.9){vec2 a=abs(vec2(s_-2.02,y_-1.30))-vec2(.40,.34),b=abs(vec2(s_-3.42,y_-1.28))-vec2(.40,.31),c=abs(vec2(s_-4.45,y_-1.28))-vec2(.40,.31),d=abs(vec2(s_-6.0,y_-1.28))-vec2(.52,.31);if(max(a.x,a.y)<0.||max(b.x,b.y)<0.||max(c.x,c.y)<0.||max(d.x,d.y)<0.)g=1.;}g=max(g,step(y_,.60)*step(.30,y_)*step(.42,s_)*step(s_,1.0)*step(.34,ax));if(g>.5){diffuseColor.rgb=vec3(.012,.020,.028);rg=.05;mt=.25;}}}
else if(k_<3.5){if(red_&&y_<.22&&ax>.02)diffuseColor.rgb=vec3(.015,.05,.045);if(!red_&&ax>3.44&&diffuseColor.r>.5&&y_>4.55&&y_<4.95)diffuseColor.rgb=y_<4.70?vec3(.80,.38,.02):y_<4.77?wh:vec3(.55,.012,.008);}`;function Rf({put:i,keep:e,lit:t,T:n,NOISE:s,AIR:r,SG:a,env:l,WY:c,H:o,road:h,weak:u}){let d={value:0},m={value:new Ot(0,0,0,0)},p=new U(.217,0,.976),S=new U(.976,0,-.217),_=(G,X,pe)=>new U(nn.x+p.x*G+S.x*X,pe,nn.z+p.z*G+S.z*X),f=11,v=()=>(f=f*16807%2147483647)/2147483647,y=(G,X)=>G+(X-G)*v(),x=G=>{let X=new ji;return X.setAttribute("position",new lt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),X.setIndex([0,1,2,0,2,3]),X.instanceCount=G,X},E=(G,X,pe,ae,Q)=>{let xe=new $n(pe instanceof Float32Array?pe:new Float32Array(pe),ae);return Q&&xe.setUsage(ys),G.setAttribute(X,xe),xe},M=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb*=K;}`,g="float fb(vec2 p){float s=nn(p)*.54;p=mat2(.8,.6,-.6,.8)*p*2.03;s+=nn(p)*.28;p=mat2(.8,.6,-.6,.8)*p*2.03;return s+nn(p)*.18;}float ss(float a,float b,float v){return smoothstep(a,b,v);}float fire(float c){return ss(5.,6.4,c)*.45+ss(6.5,10.,c)*.55-ss(16.5,24.7,c);}",w=(G,X,pe,ae,Q={})=>{let xe=new Xt(G,e(new gn({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,side:_n,uniforms:{T:n,C:d},vertexShader:`uniform float T,C;${s}${g}`+X,fragmentShader:`uniform float T,C;float K=1.;${s}${r}${g}`+pe+M,...Q})));return xe.frustumCulled=!1,xe.renderOrder=ae,xe.visible=!1,i(xe,1)},I=(()=>{let G=u?24:36,X=x(G),pe=[],ae=[];for(let Q=0;Q<G;Q++){let xe=Q/G,je=y(-1,1)*(8+10*xe),st=_(Math.sqrt(Ws(0,441-je*je))+1.2,je,Gi+y(-12,30)*(.25+.75*xe));pe.push(st.x,st.y,st.z),ae.push(y(8,14),y(13,27)*(1-.2*xe),xe,v()*50)}return E(X,"iP",pe,3),E(X,"iQ",ae,4),w(X,"attribute vec3 iP;attribute vec4 iQ;varying vec2 u;varying vec2 s;void main(){float k=ss(iQ.z*.8,iQ.z*.8+.25,ss(5.,10.5,C))*clamp(fire(C)*1.35-iQ.z*.3,0.,1.);u=position.xy;s=vec2(iQ.w,k);vec4 v=viewMatrix*vec4(iP,1.);v.xy+=vec2(position.x*iQ.x*(.5+.5*k)+position.y*position.y*3.,(position.y-.12)*iQ.y*k);v.xyz*=1.-16./length(v.xyz);gl_Position=k<.01?vec4(2.,2.,2.,1.):projectionMatrix*v;}",`varying vec2 u;varying vec2 s;
void main(){float y=u.y,A=T*1.25+s.x;vec2 q=vec2(u.x*1.9+s.x,y*1.5-A*1.3),w=vec2(nn(q),nn(q+5.2))-.5;float x=u.x*2.+w.x*(.5+1.3*y),n=fb(vec2(x*1.7+s.x,y*2.1-A*1.9)+w),r=1.-abs(2.*n-1.),W=pow(max(1.-y,0.),.65)*ss(-.02,.14,y),d=1.-abs(x)/max(W,.01)-y*.55+(n-.5)*1.5+(r-.6)*.5;float a=ss(.05,.6,d)*ss(1.,.72,y)*ss(0.,.1,y);if(a<.01)discard;float h=clamp(d*.72+r*.34-y*.45,0.,1.3);vec3 c=mix(vec3(1.3,.10,.008),vec3(2.6,.72,.05),ss(.1,.55,h));c=mix(c,vec3(3.8,2.1,.55),ss(.66,1.2,h));c=mix(c,vec3(.05,.03,.02),ss(.62,.95,y)*.55);K=a*s.y;gl_FragColor=vec4(c,K*.9);`,22)})(),R=u?24:39,F=(()=>{let G=x(R),X=[],pe=[];for(let ae=0;ae<R;ae++){let Q=ae%3===2;X.push(y(-13,13),y(-8,30),ae*.618%1,v()*40),pe.push(Q?1:0,Q?y(4.2,5.4):9.5,Q?y(9,14):y(11,16),Q?y(26,42):y(66,108))}return E(G,"iP",X,4),E(G,"iQ",pe,4),w(G,`attribute vec4 iP,iQ;varying vec2 u;varying vec4 s;varying vec3 w;void main(){float ta=mod(C+30.-iP.z*iQ.y,iQ.y),a=ta/iQ.y,tb=C-ta;float em=iQ.x<.5?max(clamp(fire(tb)*1.3,0.,1.),ss(15.8,16.6,tb)*ss(25.6,23.6,tb)*.55):ss(15.4,16.4,tb)*ss(26.4,24.4,tb);em*=ss(29.9,27.6,C)*step(0.,tb);float gr=ss(5.,10.5,tb);vec3 o=vec3(${ns(nn.x)},${ns(Gi)},${ns(nn.z)})+vec3(.976,0.,-.217)*iP.x+vec3(.217,0.,.976)*(iQ.x<.5?19.:26.)+vec3(0.,iP.y*(.3+.7*gr),0.);float up=iQ.x<.5?15.5:8.;o+=vec3(.55,0.,-.10)*ta*ta*(iQ.x<.5?.62:.5)+vec3(0.,up*ta*(1.-.22*a),0.)+vec3(sin(iP.w+ta*.8),0.,0.)*3.*a;
 u=position.xy-vec2(0.,.5);s=vec4(iP.w,a,em*ss(0.,.10,a)*pow(max(1.-a,0.),.8),iQ.x<.5?ss(15.6,21.,tb):1.);float z=mix(iQ.z,iQ.w,pow(a,.75))*(iQ.x<.5?.72+.28*gr:1.),r=iP.w+ta*.10*(iP.x>0.?1.:-1.);w=o;vec4 v=viewMatrix*vec4(o,1.);v.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*u*z;v.xyz*=1.-(iQ.x<.5?10.:16.)/length(v.xyz);gl_Position=s.z<.004?vec4(2.,2.,2.,1.):projectionMatrix*v;s.x=r;}`,`varying vec2 u;varying vec4 s;varying vec3 w;
void main(){float l=length(u)*2.;if(l>1.)discard;vec2 q=u*2.3+s.x*3.1+vec2(0.,-T*.10),e=vec2(nn(q*1.3+T*.06),nn(q*1.3+9.))-.5;float n=fb(q+e*1.5),d=ss(.16,.72,n*1.15*(1.-l*l)+.28*(1.-l));float a=min(.97,d*s.z*1.12);if(a<.02)discard;vec2 L=mat2(cos(s.x),-sin(s.x),sin(s.x),cos(s.x))*vec2(-.10,.085);float li=clamp(.5+(n*.86-(nn(q+e*1.5+L*2.3)*.54+nn(mat2(.8,.6,-.6,.8)*(q+e*1.5+L*2.3)*2.03)*.28+.05))*2.9+dot(u,L)*4.,0.,1.);
 vec3 dk=mix(vec3(.030,.028,.028),vec3(.20,.175,.155),li),wt=mix(vec3(.50,.56,.64),vec3(1.35,1.27,1.15),li);dk+=vec3(1.5,.42,.06)*exp(-s.y*8.)*clamp(fire(C),0.,1.)*(1.-li*.5);vec3 c=mix(dk,wt,s.w);c=haze(c,w-cameraPosition);K=a;gl_FragColor=vec4(c,a);`,24)})(),H=22,z=new Float32Array(H*4),k=new Float32Array(H*4),W=new Float32Array(H*4),ee=(()=>{let G=new ji,X=[],pe=[],ae=26;for(let Q=0;Q<=ae;Q++)if(X.push(-.5,Q/ae,0,.5,Q/ae,0),Q<ae){let xe=Q*2;pe.push(xe,xe+1,xe+2,xe+2,xe+1,xe+3)}return G.setAttribute("position",new lt(X,3)),G.setIndex(pe),G.instanceCount=H,G.A=E(G,"iA",z,4,1),G.B=E(G,"iB",k,4,1),G.K=E(G,"iK",W,4,1),w(G,"attribute vec4 iA,iB,iK;varying vec3 u;varying vec4 s;varying vec3 w;vec3 P(float t){return mix(iA.xyz,iB.xyz,iK.w>1.5?mix(t,1.-(1.-t)*(1.-t),.5):t)+vec3(0.,iK.x*4.*t*(1.-t),0.);}void main(){float t=position.y,tr=iK.w>1.5?1.5:.95;w=P(t);vec3 a=(viewMatrix*vec4(w,1.)).xyz,b=(viewMatrix*vec4(P(t+.02),1.)).xyz;vec2 d=normalize(b.xy/-b.z-a.xy/-a.z+1e-6);float W=mix(iK.y,iK.z,pow(t,iK.w>1.5?.6:1.6));a.xy+=vec2(-d.y,d.x)*position.x*W;u=vec3(position.x*2.,t,distance(iA.xyz,iB.xyz));s=vec4((C-iA.w)/tr,(C-iB.w)/tr,iK.w,iK.x+iA.x*.13);gl_Position=C<iA.w||C>iB.w+tr?vec4(2.,2.,2.,1.):projectionMatrix*vec4(a,1.);}",`varying vec3 u;varying vec4 s;varying vec3 w;
void main(){float t=u.y,vis=ss(s.x,s.x-.10,t)*ss(s.y-.10,s.y,t);if(s.z>.5&&s.z<1.5){K=ss(1.,.2,abs(u.x))*step(s.y,0.)*.8;gl_FragColor=vec4(haze(vec3(.20,.03,.02),w-cameraPosition),K);}else{float dr=s.z>1.5?1.:0.,ly=t*u.z*.05,sp=dr>.5?2.6:4.2;float n=fb(vec2(u.x*mix(1.2,3.4,dr)+s.w,ly*mix(1.,.8,dr)-T*sp)),m=nn(vec2(u.x*6.+s.w,ly*5.-T*sp*3.4)),e=abs(u.x)+(n-.5)*mix(.35,1.5,t);float a=ss(1.,.15,e)*mix(1.,ss(.28,.68,n*.75+m*.4),mix(.25,.95,t))*vis*mix(.95,.58,t)*mix(1.,.85,dr)*ss(0.,.015,t);if(a<.01)discard;vec3 c=mix(vec3(.55,.64,.74),vec3(1.45,1.38,1.26),ss(.30,.72,n*.6+m*.45));K=a;gl_FragColor=vec4(haze(c,w-cameraPosition),a);}`,26)})(),$=(G,X,pe,ae,Q,xe,je,st,Ut=0)=>{z.set([X.x,X.y,X.z,ae],G*4),k.set([pe.x,pe.y,pe.z,Q],G*4),W.set([xe,je,st,Ut],G*4)},he=36,ne=new Float32Array(he*16),de=new Float32Array(he*2),Ee=(()=>{let G=new ji,X=new Kn(2,2).rotateX(-Hs/2);G.setAttribute("position",X.attributes.position),G.setIndex(X.index),G.instanceCount=he;for(let pe=0;pe<4;pe++){let ae=new Float32Array(he*4);G["M"+pe]=E(G,"m"+pe,ae,4,1)}return G.K=E(G,"k",de,2,1),w(G,"attribute vec4 m0,m1,m2,m3;attribute vec2 k;varying vec2 u;varying vec2 s;varying vec3 w;void main(){u=position.xz;s=k;vec4 p=mat4(m0,m1,m2,m3)*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}","varying vec2 u;varying vec2 s;varying vec3 w;void main(){float r=length(u);if(r>1.||r<.04)discard;float a=atan(u.y,u.x)/6.28318*s.x-T*s.y,f=fract(a),wd=.16/max(r,.12)*s.x/4.;float bl=ss(wd,0.,f)*.62+ss(.0,.02,f)*ss(wd*.34,wd*.10,f)*.5;vec3 c=s.x<5.&&r>.34?mix(vec3(.85,.30,.04),vec3(.85),step(.5,fract(r*3.3))):vec3(.05);float A=clamp(bl+.05,0.,.9)*ss(1.,.985,r);K=A;gl_FragColor=vec4(haze(c*.9,w-cameraPosition),A);",23)})(),ke=new _t,it=new _t,ie=(G,X,pe,ae,Q,xe,je,st,Ut=0)=>{it.makeRotationFromEuler(new Pn(0,0,Ut)).scale(Ht.set(xe,xe,xe)).setPosition(pe,ae,Q),ke.multiplyMatrices(X,it);for(let Qt=0;Qt<4;Qt++)Ee.geometry["M"+Qt].array.set(ke.elements.slice(Qt*4,Qt*4+4),G*4);de.set([je,st],G*2)},Le=40,Se=new Float32Array(Le*4),Ze=new Float32Array(Le*4),Re=0,We=(()=>{let G=x(Le);return G.A=E(G,"iA",Se,4,1),G.B=E(G,"iB",Ze,4,1),w(G,"attribute vec4 iA,iB;varying vec2 u;varying vec4 s;void main(){u=position.xy*2.-vec2(0.,1.);s=iB;vec4 v=viewMatrix*vec4(iA.xyz,1.);v.xy+=u*iA.w;v.z+=.8;gl_Position=iB.w<.01?vec4(2.,2.,2.,1.):projectionMatrix*v;}","varying vec2 u;varying vec4 s;void main(){float l=length(u);if(l>1.)discard;float a=pow(1.-l,2.6)+.8*pow(max(0.,1.-l*3.2),2.);K=min(1.,s.w*a);gl_FragColor=vec4(s.rgb*1.6,0.);",28)})(),nt=(G,X,pe,ae,Q,xe)=>{Re>=Le||xe<.01||(Se.set([G.x,G.y,G.z,X],Re*4),Ze.set([pe,ae,Q,xe],Re*4),Re++)},Xe=(G,X)=>{let pe=(G*1.15+X)%1;return pe<.12||pe>.2&&pe<.32?1:.06},ht=w(x(1),"uniform mat4 B;uniform float V;varying vec2 u;varying vec3 w;void main(){u=vec2(position.x*2.,position.y);vec4 p=B*vec4(position.x*34.,0.,18.-position.y*92.,1.);p.y="+ns(c)+"+.05;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}","uniform float V;varying vec2 u;varying vec3 w;void main(){float y=u.y,x=abs(u.x),n=fb(w.xz*.55+T*.3),m=nn(w.xz*2.1-T*.6),v=.10+.62*y,a=ss(.13,.0,abs(x-v)-(n-.5)*.12)*(1.-y)+ss(.20+.1*y,.03,x+(n-.5)*.2)*step(.36,y)*ss(1.,.5,y)*.9;a=clamp(a*ss(.30,.66,n*.6+m*.5)*1.5,0.,.9)*V*ss(0.,.04,y);if(a<.01)discard;K=a;gl_FragColor=vec4(haze(vec3(.95,1.,1.02),w-cameraPosition),a);",18,{uniforms:{T:n,C:d,B:{value:new _t},V:{value:0}},polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),yt=4,le=new Float32Array(yt*4),be=new Float32Array(yt*4),ve=(()=>{let G=x(yt);return G.A=E(G,"iA",le,4,1),G.B=E(G,"iB",be,4,1),w(G,"attribute vec4 iA,iB;varying vec2 u;void main(){u=position.xy*2.-vec2(0.,1.);vec2 p=vec2(u.x*iB.x,u.y*iB.y);float c=cos(iA.w),s=sin(iA.w);gl_Position=iB.x<.1?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(iA.x+p.x*c+p.y*s+.9,.03,iA.z-p.x*s+p.y*c-.35,1.);}","varying vec2 u;void main(){vec2 a=1.-abs(u);float k=ss(0.,.28,a.x)*ss(0.,.10,a.y);gl_FragColor=vec4(0.,0.,0.,k*.62);",17,{polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})})(),Be=document.createElement("canvas");Be.width=512,Be.height=256;{let G=Be.getContext("2d");G.fillStyle="#000",G.fillRect(0,0,512,256),G.fillStyle="#fff",G.textAlign="center",G.textBaseline="middle";let X='"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';G.font="italic 900 112px "+X,G.fillText("119",126,70,236),G.font="900 104px "+X,G.fillText("\uC18C\uBC29",384,70,236),G.save(),G.translate(256,196),G.font="900 92px "+X;try{G.letterSpacing="26px"}catch{}G.fillText("\uC778\uCC9C\uC18C\uBC29",13,0,490),G.restore()}let Pe=e(new fs(Be));Pe.anisotropy=8;let ut=t(new yi({vertexColors:!0,envMap:l,envMapIntensity:.75,side:_n}),{key:"gear",u:{Tx:{value:Pe}},vp:"attribute vec4 gm;varying vec4 vG;varying vec3 vQ;varying vec2 vU;",v:"vG=gm;vQ=position;vU=uv;",fp:"varying vec4 vG;varying vec3 vQ;varying vec2 vU;uniform sampler2D Tx;",c:`float rg=vG.x,mt=vG.w;{${iv}}`,more:G=>{G.fragmentShader=G.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=rg;").replace("#include <metalnessmap_fragment>","float metalnessFactor=mt;").replace("#include <emissivemap_fragment>","if(vG.y>0.)totalEmissiveRadiance+=diffuseColor.rgb*vG.y*1.5*(vG.y<2.?1.:.12+step(fract(T*1.15+vG.y*2.3),.34));")}}),qe=(G,X)=>{let pe=new xi(G,ut,X);return pe.frustumCulled=!1,pe.visible=!1,pe.renderOrder=1,pe.instanceMatrix.setUsage(ys),i(pe,1)},ft=bf(),at=qe(xf(),6),At=qe(vf(),1),O=qe(Sf(),2),Vt=qe(ft.g,1),pt=qe(wf(),4),Rt=new yn,Ce=new Pn(0,0,0,"YXZ"),Ht=new U,Ue=new U,tt=new U,C=new _t,A=(G,X,pe=0,ae=0,Q=1)=>C.compose(G,Rt.setFromEuler(Ce.set(pe,X,ae)),Ht.set(Q,Q,Q)).clone(),q=(G,X=!1)=>{let pe=new Hn(G.map(ae=>ae.isVector3?ae:new U(...ae)),X);return pe.arcLengthDivisions=120,pe.L=pe.getLength(),pe},me=.8,oe=q([[31,c,-88],[26,c,-120],[10,c,-156],[-10,c,-174],[-22,c,-160],[-16,c,-136],[-2,c,-112],[12,c,-89],[24,c,-78]],!0);h.L=h.getLength();let ye=0;{let G=1e9;for(let X=0;X<200;X++){oe.getPointAt(X/200,Ue);let pe=nv(Ue.x+8,Ue.z+173);pe<G&&(G=pe,ye=X/200)}}let we=[_(104,52,122),_(50,10,186)],se=[q([[46,27,62],[17,27,-6],[-8,52,-130],we[0]]),q([[74,40,76],[36,38,-24],[-4,92,-170],we[1]])],re=[q([we[0],[-10,130,-250],[60,84,-70],[112,60,90]]),q([we[1],[-70,190,-260],[-96,96,-60],[-120,70,90]])],Te=[[12.5,16],[13,16.4]],He=[[40,-26,92],[46,22,84],[38,-14,134],[44,30,142]].map(([G,X,pe])=>_(G,X,pe)),D=[[46,20],[52,-6],[44,-28]].map(([G,X])=>{let pe=_(G,X,0);return pe.y=Ws(0,o(pe.x,pe.z)),pe}),te=_(70,6,0);te.y=Ws(0,o(te.x,te.z))+2;let fe=(G,X,pe)=>_(G,X,pe),ge=new U,De=(G,X)=>{let pe=G.getTangentAt(Ms(X,0,1),tt);return[$a(pe.x,pe.z),pe.y]},Oe=G=>{let X=tu(G),pe=G>5&&G<29.95,ae=n.value;if(d.value=G,m.value.set(Ws(0,X.fire),X.grow,X.char,0),Re=0,I.visible=X.fire>.01,F.visible=pe,F.geometry.instanceCount=R,ee.visible=G>14.5&&G<29,We.visible=pe,X.fire>.02){let Q=X.fire*(.85+.15*sn(ae*11)*sn(ae*7.3));nt(_(26,0,Gi+6),44+30*X.grow,1,.3,.05,.26*Q),nt(_(26,-4,Gi-4),22,1,.42,.1,.22*Q)}if(at.visible=At.visible=ve.visible=G>8&&G<29,at.visible){let Q=0,xe=52-26*(G-10);[[0,0],[10.6,0],[18.4,1],[26.4,0]].forEach(([je,st],Ut)=>{let Qt=Ms((105-(xe+je))/210,0,1);h.getPointAt(Qt,Ue);let[Bt]=De(h,Qt),wn=Math.abs(Ue.x)<98,An=A(Ue,Bt,sn(ae*9+Ut)*.004,sn(ae*7+Ut*2)*.006,wn?1:.001);if((st?At:at).setMatrixAt(st?0:Q++,An),le.set([Ue.x,0,Ue.z,Bt],Ut*4),be.set(wn?st?[1.25,2.1,0,0]:[1.55,4.3,0,0]:[0,0,0,0],Ut*4),wn){let hn=(ui,Si,Xn)=>ge.set(ui,Si,Xn).applyMatrix4(An);st||(nt(hn(1,2.85,3.1),1.9,.12,.36,1,1.5*Xe(ae,Ut*.3)),nt(hn(-1,2.85,3.1),1.9,1,.08,.05,1.3*Xe(ae,Ut*.3+.5)),nt(hn(1,2.8,-3.5),1.5,.12,.36,1,1.2*Xe(ae,Ut*.3+.5))),nt(hn(.7,st?1.1:1.23,st?1.8:3.9),.9,1,.95,.85,.8)}}),D.forEach((je,st)=>{let Ut=qt(12.2+st*.3,14.4+st*.3,G),Qt=1-qt(27.8,28.9,G);Ue.copy(je),Ue.x+=(1-Ut)*46,Ue.z+=(1-Ut)*8,Ue.y=Ws(0,o(Ue.x,Ue.z))+.05;let Bt=A(Ue,Tf(-Hs/2,$a(nn.x-je.x,nn.z-je.z),qt(.75,1,Ut)),0,0,Ws(.001,Ut>.01?1.25*Qt:0));at.setMatrixAt(3+st,Bt),Ut>.01&&nt(ge.set(0,3.3,3).applyMatrix4(Bt),3,.12,.36,1,1.5*Xe(ae,st*.3)*Qt),G>14&&$(15+st,tt.set(0,3.9,3.4).applyMatrix4(Bt),fe(22,[9,0,-10][st]+1.6*sn(ae*.8+st*2),Gi-46+st*5),15+st*.15,24.7,7,.6,5)}),at.instanceMatrix.needsUpdate=At.instanceMatrix.needsUpdate=ve.geometry.A.needsUpdate=ve.geometry.B.needsUpdate=!0}{let Q=qt(12.5,16.2,G),xe=(G<12?G+eu:G)-26,je=G>=12?G<26?Q*ye:Af(ye,1,Ms(qt(0,9.4,xe),0,1)):xe<9.5?Af(ye,1,Ms(qt(0,9.4,xe),0,1)):0,st=je%1;oe.getPointAt(st,Ue),Ue.y=c+.05*sn(ae*1.1);let Ut=G>12.4&&G<16.4?sn(Ms((G-12.5)/3.7,0,1)*Hs):xe>0&&xe<9.4?.5*sn(xe/9.4*Hs):0,[Qt]=De(oe,st),Bt=A(Ue,Qt,-.025*Ut,.012*sn(ae*.9),me);Vt.visible=!0,Vt.setMatrixAt(0,Bt),Vt.instanceMatrix.needsUpdate=!0,Vt.M=Bt,ht.visible=Ut>.03,ht.material.uniforms.B.value.copy(Bt),ht.material.uniforms.V.value=qt(0,.5,Ut),G>12.2&&G<29&&(nt(ge.set(1.9,11.6,5).applyMatrix4(Bt),2.6,.12,.36,1,1.5*Xe(ae,.1)),nt(ge.set(-1.9,11.6,5).applyMatrix4(Bt),2.6,1,.08,.05,1.3*Xe(ae,.6))),[[0,4,-8,13,1,9],[1,-7,-2,17,.6,6],[2,9,2,17,.6,6],[3,-2,-14,21,.55,5.5],[4,7,-18,21,.55,5.5]].forEach(([wn,An,hn,ui,Si,Xn],Nn)=>$(Nn,Ue.set(...ft.M[wn]).applyMatrix4(Bt),fe(21,An+2.2*sn(ae*.9+Nn),Gi+hn+2*sn(ae*.7+Nn*2)),15+Nn*.1,24.6+Nn*.06,ui,Si,Xn))}if(O.visible=G>12.4&&G<29.9,O.visible)for(let Q=0;Q<2;Q++){let[xe,je]=Te[Q],st=25.5+Q*.35,Ut=Ms((G-xe)/(je-xe),0,1),Qt=1-(1-Ut)**1.3,Bt=Ms((G-st)/(29.8-st),0,1),wn=Bt**1.8,An=Bt>0?re[Q]:se[Q],hn=Bt>0?wn:Qt;An.getPointAt(hn,Ue);let[ui]=De(An,hn),Si=$a(nn.x-we[Q].x,nn.z-we[Q].z)+(Q?1.35:-.25),Xn=Bt>0?qt(0,.35,Bt):1-qt(.55,1,Ut),Nn=Tf(Si,ui,Xn),ss=1-Xn;Ue.x+=sn(ae*.8+Q)*.9*ss,Ue.y+=sn(ae*1.1+Q*2)*.8*ss;let kn=A(Ue,Nn,.17*Xn*(Bt>0,1)-.05*ss,sn(ae*.9+Q)*.03+(Bt>0?.18*sn(Bt*Hs):-.1*sn(Ut*Hs)));O.setMatrixAt(Q,kn),ie(Q*2,kn,...yf,8.18,4,4.3*4),ie(Q*2+1,kn,...Mf,1.67,4,13,Hs/2-.35),nt(ge.set(0,3.2,-10.5).applyMatrix4(kn),1.6,1,.1,.06,1.4*Xe(ae,Q*.4)),nt(ge.set(.3,-.2,3.8).applyMatrix4(kn),1.5,1,.96,.86,.9),Q?$(6,Ue.set(0,-.7,0).applyMatrix4(kn),fe(25,-1,Gi-14),15.6,24.4,0,3,19,2):$(5,Ue.set(.7,-.4,4.2).applyMatrix4(kn),fe(20.5,6+2*sn(ae),Gi+9+3*sn(ae*.8)),15.2,24.8,3,.5,4.6)}if(O.visible&&(O.instanceMatrix.needsUpdate=!0),pt.visible=G>12.6&&G<29.2,pt.visible&&(He.forEach((Q,xe)=>{let je=qt(12.7+xe*.2,15.6+xe*.1,G)-qt(25.6+xe*.15,28.9,G);Ue.lerpVectors(te,Q,je),Ue.x+=sn(ae*.9+xe*2)*.7,Ue.y+=sn(ae*1.3+xe)*.5;let st=A(Ue,$a(nn.x-Q.x,nn.z-Q.z),.06,0,je>.01?1.4:.001);pt.setMatrixAt(xe,st),jh.forEach((Bt,wn)=>ie(4+xe*8+wn,st,Bt[0],Bt[1]+.08,Bt[2],.78,2,21+wn)),nt(ge.set(0,.5,0).applyMatrix4(st),1.5,.12,.36,1,1.2*Xe(ae,xe*.25));let Ut=tt.set(0,-.3,2.4).applyMatrix4(st).clone(),Qt=fe(20.5,[-9,9,-5,8][xe]+1.5*sn(ae*1.1+xe),Gi+[-10,-16,20,27][xe]);$(7+xe,Ut,Qt,15.2+xe*.1,24.8,1.5,.4,3.6),$(11+xe,te,tt.set(0,-.3,0).applyMatrix4(st),12.9,28.6,-5,.22,.22,1)}),pt.instanceMatrix.needsUpdate=!0),ee.visible=G>12.9&&G<29,Ee.visible=O.visible||pt.visible,Ee.visible){if(!O.visible)for(let Q=0;Q<4;Q++)de.set([0,0],Q*2);for(let Q=0;Q<4;Q++)Ee.geometry["M"+Q].needsUpdate=!0;Ee.geometry.K.needsUpdate=!0}ee.visible&&(ee.geometry.A.needsUpdate=ee.geometry.B.needsUpdate=ee.geometry.K.needsUpdate=!0);for(let Q=Re;Q<Le;Q++)Ze[Q*4+3]=0;return We.visible=Re>0,We.geometry.A.needsUpdate=We.geometry.B.needsUpdate=!0,X};for(let G=0;G<H;G++)$(G,ge,ge,99,99,0,0,0);return{step:Oe,Fi:m,all:[I,F,ee,Ee,We,ht,ve,at,At,O,Vt,pt]}}St.tonemapping_pars_fragment=St.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 color){vec3 c=pow(max(AgXToneMapping(color),0.),vec3(1./2.2));float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.22),0.);c=mix(c,c*c*(3.-2.*c),.62);return pow(c,vec3(2.2));}");var Cf={alphaToCoverage:!0,blending:gl,blendSrc:Da,blendDst:La,blendSrcAlpha:La,blendDstAlpha:Da},an=Math.PI*2,{sin:xt,cos:Ft,abs:Qa,min:Zs,max:Bn,floor:ii,sqrt:sv,PI:ci}=Math,$s=(i,e,t)=>Zs(t,Bn(e,i)),is=(i,e,t)=>i+(e-i)*t,Yt=(i,e,t)=>{let n=$s((t-i)/(e-i),0,1);return n*n*(3-2*n)},dc=7,Lt=()=>(dc=dc*16807%2147483647,dc/2147483647),Me=(i,e)=>i+(e-i)*Lt(),jt=i=>i[ii(Lt()*i.length)],ja=(i,e)=>{let t=xt(i*127.1+e*311.7)*43758.5453;return t-ii(t)},su=(i,e)=>{let t=ii(i),n=ii(e),s=i-t,r=e-n,a=s*s*(3-2*s),l=r*r*(3-2*r);return is(is(ja(t,n),ja(t+1,n),a),is(ja(t,n+1),ja(t+1,n+1),a),l)},hi=(i,e,t=4)=>{let n=.5,s=0;for(let r=0;r<t;r++)s+=n*su(i,e),i=i*2.03+11.3,e=e*2.03+5.7,n*=.5;return s},zn=new ct,If=i=>(zn.set(i),[zn.r,zn.g,zn.b]),Df=i=>`vec3(${i.map(e=>e.toFixed(4)).join()})`,Js=new U(-.8,.46,.3).normalize(),Hr=Df(Js.toArray()),Xs={value:0},Ja="float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}",qs=`vec3 air(vec3 n){float s=max(dot(n,${Hr}),0.);return mix(vec3(.50,.66,.86),vec3(1.02,.90,.72),s*s*s);}
vec3 haze(vec3 c,vec3 d){float L=length(d),k=.0021*d.y,I=abs(k)>1e-3?(1.-exp(-k))/k:1.,f=1.-exp(-.00024*L*I);return mix(c,air(d/L),f);}`,Vr=`uniform highp sampler2D shA;uniform highp sampler2D shB;uniform mat4 mA;uniform mat4 mB;
float tap(highp sampler2D t,vec3 q,vec2 o){return step(q.z,texture2D(t,q.xy+o).r);}
float shade(vec3 w){vec3 q=(mA*vec4(w,1.)).xyz;if(q.x>.003&&q.x<.997&&q.y>.003&&q.y<.997&&q.z<1.){vec2 r=vec2(.00055,-.00022);return .25*(tap(shA,q,r)+tap(shA,q,-r)+tap(shA,q,r.yx)+tap(shA,q,-r.yx));}
 q=(mB*vec4(w,1.)).xyz;if(q.x<.003||q.x>.997||q.y<.003||q.y>.997||q.z>1.)return 1.;vec2 r=vec2(.0005,-.0002);return .25*(tap(shB,q,r)+tap(shB,q,-r)+tap(shB,q,r.yx)+tap(shB,q,-r.yx));}`,Ka=-1.6,Nf=i=>xt(i*.014)*16,Uf=i=>is(64,30,Yt(-40,-210,i))+xt(i*.045)*5,Mi=(i,e)=>{let t=Bn(e,-300),n=Qa(i-Nf(t))-Uf(t),s=Yt(6,-10,n)*Yt(-33,-42,e)*Yt(-262,-240,e),r=Yt(0,190,n)*Yt(-20,-110,e)*Yt(-900,-420,e);return is(r*(8+34*hi(i*.009,e*.009))+hi(i*.05+9,e*.05)*2.4*Yt(-30,-60,e),-5,s)-Yt(-28,-34,e)*.1},On=[[[-46,27],[-24,22],[-6,17],[10,18],[30,24],[50,21]],[[-52,2],[-30,6],[-10,1],[8,-4],[28,1],[54,8]],[[-13,44],[-9,30],[-4,16],[-7,2],[-5,-10],[-2,-18.4]],[[24,46],[17,30],[12,14],[16,-2],[11,-11],[7,-18.4]],[[-60,-19],[-34,-23],[-8,-25],[18,-24],[42,-20],[64,-17]]].map(i=>new Hn(i.map(([e,t])=>new U(e,0,t)))),uc=new Hn([[105,-12],[84,-15],[64,-17],[42,-20],[18,-24],[-8,-25],[-34,-23],[-60,-19],[-84,-16],[-105,-14]].map(([i,e])=>new U(i,0,e))),Pf=[[[-20,24],[-12,27],[-14,36],[-24,30]],[[12,7],[22,9],[24,-3],[18,-7],[12,2]],[[-24,-2],[-14,-6],[-16,-16],[-27,-12]],[[-4,10],[-10,9],[-14,13],[-5,13]]].map(i=>new Hn(i.map(([e,t])=>new U(e,0,t)),!0)),nu=new Hn([[-70,-29],[-30,-30],[0,-30.5],[34,-29.5],[72,-27]].map(([i,e])=>new U(i,0,e))),Lf=[[[-260,52,-190],[-90,44,-150],[10,50,-170],[110,62,-210],[300,84,-260]],[[700,190,-900],[260,150,-560],[20,128,-430],[-180,140,-520],[-700,210,-860]],[[60,260,-1700],[40,220,-1150],[-10,120,-560],[-60,62,-200],[-190,46,-60]]].map(i=>new Hn(i.map(e=>new U(...e)))),Vi=(i,e,t,n=10,s=!1)=>new Vn(i,e,t,n,1,s),Ss=(i,e,t)=>new Ui(i,e,t),Ys=()=>new Promise(i=>setTimeout(i)),iu=async(i,e={})=>{let t=await fetch(i);if(!t.ok)throw new Error("\uC720\uD1A0\uD53C\uC544 \uADF8\uB9BC "+t.status);let n=new Mn(await createImageBitmap(await t.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}));return n.flipY=!1,n.colorSpace=xn,Object.assign(n,e),n.needsUpdate=!0,n};async function SM(i,e={}){let t=b=>new URL("../assets/utopia/"+b+"?v=1",import.meta.url).href,n=e.stop||(()=>!1),[s,r,a,l]=await Promise.all([gf(t("actors.bin")),iu(t("sky.webp")),iu(t("trees.webp"),{anisotropy:2}),iu(t("leaf.webp"),{anisotropy:2})]);if(n())return null;let c=matchMedia("(pointer: coarse)").matches,o=(navigator.deviceMemory||8)<4,h=o?.6:1;dc=7;let u=new oc({canvas:i,antialias:!0,alpha:!1,stencil:!0,powerPreference:"high-performance"});u.outputColorSpace=xn,u.toneMapping=Lr,u.toneMappingExposure=1.42;let d=new Sr,m=new Cn(50,1,1.5,12e3),p=[s.tex,r,a,l],S=b=>(p.push(b),b),_=(b,N)=>(b.renderOrder=N,b),f=(b,...N)=>(N.forEach(V=>b.layers.enable(V)),d.add(b),b.updateMatrixWorld(),b),v=S(new Qi(new Uint8Array([255,255,255,255]),1,1));v.needsUpdate=!0;let y={shA:{value:v},shB:{value:v},mA:{value:new _t},mB:{value:new _t}},x=(b,N={})=>(b.onBeforeCompile=V=>{Object.assign(V.uniforms,y,{T:Xs},N.u),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float T;${N.vs?Vr+"varying float vSd;":""}${N.vp||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${N.v||""}`).replace("#include <fog_vertex>",`vec4 w_=vec4(transformed,1.);
#ifdef USE_INSTANCING
w_=instanceMatrix*w_;
#endif
vW=(modelMatrix*w_).xyz;${N.vs?`vSd=shade(vW+${N.off||"vec3(0.)"});`:""}`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float T;${Ja}${qs}${N.vs?"varying float vSd;":Vr}${N.fp||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${N.c||""}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float sd=${N.vs?"vSd":`shade(vW+${N.off||"vec3(0.)"})`};reflectedLight.directDiffuse*=sd;reflectedLight.directSpecular*=sd;${N.l||""}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);`),N.flat&&(V.fragmentShader=V.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")),N.more?.(V)},b.customProgramCacheKey=()=>N.key||"lit",S(b)),E=x(new li({vertexColors:!0}),{key:"stone",c:"diffuseColor.rgb*=.72+.34*nn(vW.xz*5.+vW.y*4.)+.24*nn(vW.xz*23.+vW.y*19.);"}),M=S(new gn({side:Sn,depthWrite:!1,uniforms:{K:{value:r},T:Xs},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D K;uniform float T;varying vec3 d;${Ja}${qs}
// \uD589\uC131\uC740 \uD558\uB298 \uB108\uBA38\uC5D0 \uC788\uC5B4 \uD558\uB298\uBE5B \uC704\uC5D0 \uBC1D\uC740 \uCABD\uB9CC \uB354\uD574\uC9C0\uACE0, \uC5B4\uB450\uC6B4 \uCABD\uC740 \uD558\uB298\uC0C9 \uADF8\uB300\uB85C\uB2E4
vec3 pl(vec3 c,vec3 v,vec3 at,float r,vec3 a,vec3 b,float ring,float sd){vec3 X=normalize(cross(at,vec3(0,1,0))),Y=cross(X,at);float z=dot(v,at);if(z<.5)return c;vec2 q=vec2(dot(v,X),dot(v,Y))/z/r;float l=length(q),e0=0.,bk=1.;vec2 w=mat2(.94,-.34,.34,.94)*q;
 if(ring>0.){float e=length(vec2(w.x,w.y*4.4));e0=smoothstep(1.32,1.38,e)*smoothstep(2.3,2.24,e)*(.35+.65*nn(vec2(e*26.,1.)))*(1.-.85*smoothstep(.035,.0,abs(e-1.88)));bk=step(w.y,0.);}
 if(l<1.02){vec3 N=vec3(q,sqrt(max(0.,1.-l*l)));float lt=max(0.,dot(N,normalize(vec3(-.74,.42,.42)))),s=nn(vec2(w.y*11.+nn(w*3.+sd)*1.1,sd)),k=nn(w*5.+sd)*.55+nn(w*13.)*.3+nn(w*31.)*.15;vec3 m=ring>0.?mix(a,b,s*.8+.2*k):mix(a,b,smoothstep(.3,.7,k));if(ring>0.)lt*=1.-.55*smoothstep(.10,.0,abs(w.y+.12))*step(abs(w.x),1.);c+=m*lt*(1.-.25*l*l)*smoothstep(1.02,.985,l);}
 if(ring>0.)c+=vec3(.80,.72,.60)*e0*.46*(l<1.?bk:1.);return c;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,${Hr}),0.);vec3 c=mix(air(v),vec3(.235,.44,.80),1.-exp(-y*5.2));c=mix(c,vec3(.055,.17,.47),smoothstep(.12,.95,y));
 c=pl(c,v,normalize(vec3(.17,.335,-1.)),.082,vec3(.62,.50,.38),vec3(.42,.30,.22),1.,3.);c=pl(c,v,normalize(vec3(-.11,.40,-1.)),.021,vec3(.50,.50,.52),vec3(.28,.29,.33),0.,9.);c=pl(c,v,normalize(vec3(-.47,.30,-1.)),.034,vec3(.34,.46,.48),vec3(.20,.29,.36),0.,5.);
 float e=degrees(asin(clamp(v.y,0.,1.))),a=degrees(atan(v.x,-v.z));vec2 q=vec2(a/124.+.5+sin(T*.0035)*.035,pow(max(e-1.,0.)/49.,.8));if(q.x>0.&&q.x<1.&&q.y<1.&&e>1.){vec4 k=texture2D(K,q);float g=k.r*1.5;vec3 cc=mix(vec3(.34,.42,.56),vec3(1.34,1.26,1.13),smoothstep(.42,1.12,g));cc=mix(cc,air(v),.62*exp(-e*.16));c=mix(c,cc,k.a*.96*smoothstep(0.,.05,q.x)*smoothstep(1.,.95,q.x)*smoothstep(1.,.9,q.y));}
 c+=vec3(1.,.86,.62)*(pow(s,7.)*.16+pow(s,420.)*3.);gl_FragColor=vec4(v.y<0.?mix(c,vec3(.17,.20,.12),smoothstep(0.,-.06,v.y)*step(length(d),900.)):c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),g=f(new Xt(new cn(9e3,40,24),M),1);g.renderOrder=9,g.frustumCulled=!1;let w=new Fr(u),I=new Sr;I.add(new Xt(new cn(100,40,24),M));let R=S(w.fromScene(I,0,.1,200)),F=R.texture;w.dispose();let H=new Ra("#ffe4bd",4.3);H.position.copy(Js).multiplyScalar(100);let z=new Ta("#a6c6f2","#66683f",1.35);if(H.layers.enableAll(),z.layers.enableAll(),d.add(H,H.target,z),await Ys(),n())return ls();let k=(b,N,V,P,Y,L)=>{let K=new Float32Array((b+1)*(N+1)*3),ue=new Float32Array(K.length),ce=[];for(let Ve=0;Ve<=N;Ve++)for(let Je=0;Je<=b;Je++){let Qe=P(Ve/N),It=V(Je/b*2-1,Ve/N),Mt=(Ve*(b+1)+Je)*3;if(K[Mt]=It,K[Mt+1]=Y(It,Qe),K[Mt+2]=Qe,Je<b&&Ve<N){let gt=Mt/3,vt=gt+b+1;ce.push(gt,gt+1,vt,vt,gt+1,vt+1)}}let _e=new Nt;_e.setAttribute("position",new Et(K,3)),_e.setIndex(ce),_e.computeVertexNormals(),_e.attributes.normal.getY(0)<0&&(_e.setIndex(ce.map((Ve,Je)=>ce[Je-Je%3+[0,2,1][Je%3]])),_e.computeVertexNormals());for(let Ve=0;Ve<K.length;Ve+=3)L(zn,K[Ve],K[Ve+1],K[Ve+2],_e.attributes.normal.getY(Ve/3)),ue.set([zn.r,zn.g,zn.b],Ve);return _e.setAttribute("color",new Et(ue,3)),_e},W=(b,N)=>{let V=1,P=0,Y=b*88e-5+hi(b*.0016,N*.0016,2)*.55,L=N*88e-5;for(let K=0;K<7;K++){let ue=1-Qa(su(Y,L)*2-1);P+=V*ue*ue*(K?.55+.6*P:1),Y=Y*2.07+3.1,L=L*2.07+7.7,V*=.44}return P/2.2},ee=(b,N)=>-12+(W(b+700,N)*1900+60)*Yt(-1900,-4300,N)*is(.42,1.05,Yt(150,2100,Qa(b+260))),$=new ct("#4b5a34"),he=new ct("#38472a"),ne=new ct("#6d6a68"),de=new ct("#dfe4ea"),Ee=x(new li({vertexColors:!0}),{key:"rough",c:"float r_=nn(vW.xz*.018)*.5+nn(vW.xz*.061+vW.y*.02)*.3+nn(vW.xz*.19)*.2;diffuseColor.rgb*=.62+.76*r_;"});if(_(f(new Xt(k(o?110:170,o?44:64,b=>b*5600,b=>-1750-3900*b,ee,(b,N,V,P,Y)=>{let L=hi(N*.008,P*.008);b.copy($).lerp(he,L).lerp(ne,Bn(Yt(.86,.7,Y),Yt(420,760,V+L*200))).lerp(de,Yt(640,900,V+L*420)*Yt(.5,.74,Y))}),Ee),1),8),_(f(new Xt(k(100,84,(b,N)=>Math.sign(b)*Qa(b)**1.5*is(520,2600,N),b=>-18-2300*b**2,Mi,(b,N,V,P,Y)=>{let L=hi(N*.06,P*.06),K=hi(N*.013+4,P*.013);b.set("#62733e").lerp(new ct("#46562f"),L).lerp(new ct("#7d7d48"),K*.5).lerp(new ct("#8b7d5d"),Yt(.15,-1.1,V))}),x(new li({vertexColors:!0}),{key:"land",c:"float r_=nn(vW.xz*.35)*.5+nn(vW.xz*1.3)*.3+nn(vW.xz*4.)*.2;diffuseColor.rgb*=.66+.68*r_;"})),2),5),await Ys(),n())return ls();let ke=S(new gn({transparent:!0,depthWrite:!1,side:_n,uniforms:{T:Xs},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;vec3 p=position;p.x*=mix(1.25,.72,uv.y);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`uniform float T;varying vec2 u;varying vec3 w;${Ja}${qs}
void main(){float k=nn(vec2(u.x*26.,u.y*3.+T*.42))*.45+nn(vec2(u.x*64.,u.y*9.+T*.9))*.35+nn(vec2(u.x*9.,u.y*1.4+T*.25))*.2,e=smoothstep(0.,.35,u.x+k*.18-.09)*smoothstep(1.,.65,u.x-k*.18+.09),m=smoothstep(.22,0.,u.y);vec3 c=mix(vec3(.42,.52,.62),vec3(1.,.96,.9),smoothstep(.25,.75,k));gl_FragColor=vec4(haze(c,w-cameraPosition),e*mix(.25+.75*smoothstep(.3,.62,k),.5,m)*smoothstep(0.,.1,u.y)*smoothstep(1.,.985,u.y)*.9);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),it=(b,N,V,P,Y,L=0)=>{let K=new Xt(new Kn(P,Y),ke);K.position.set(b,N,V),K.rotation.y=L,f(K,1)},ie={value:new Ot(0,0,0,0)},Le=x(new yi({vertexColors:!0,envMap:F,envMapIntensity:.62,roughness:.6,metalness:0}),{key:"fac",vp:"attribute vec3 fa;varying vec3 vF;",v:"vF=fa;",fp:"varying vec3 vF;float gz=0.,ga=0.,wl=0.;vec3 gE=vec3(0.);uniform vec4 Fi;",off:"vec3(0.)",c:`if(vF.z>.5){float v=vF.y/3.6,u=vF.x/3.1,fv=fwidth(v),fu=fwidth(u),f=fract(v),far=smoothstep(.35,.95,fv),id=hh(vec2(vF.z,3.));
  float slab=mix(smoothstep(.80-fv,.80+fv,f)+smoothstep(.05+fv,.05-fv,f),.24,far),fin=mix(smoothstep(.43-fu,.43+fu,abs(fract(u)-.5)),.14,smoothstep(.35,.95,fu)),under=mix(smoothstep(.80,.42,f),.72,far);
  float big=nn(vec2(u*.11,v*.07)+vF.z*7.),cell=hh(floor(vec2(u,v))+vF.z),g=smoothstep(.60,.66,nn(vec2(u*.10+vF.z*9.,floor(v/4.)*1.7)))*smoothstep(.12,.3,fract(v/4.))*(.55+.45*cell),tech=smoothstep(.93,.96,fract(v/17.+id));
  float wall=max(max(slab,fin*.6),tech*.85);vec3 gl=mix(vec3(.10,.145,.17),vec3(.20,.26,.29),big)*(.72+.56*mix(cell,.5,far));gz=(1.-wall)*(1.-g);
  vec3 wc=diffuseColor.rgb*(.86+.2*big)*(1.-.25*tech);vec3 gr=mix(vec3(.030,.050,.016),vec3(.115,.155,.048),mix(cell,.5,far));diffuseColor.rgb=mix(mix(gl*under,wc,wall),gr,g);ga=max(.0,1.-under)*(1.-wall)+g*.3;wl=wall;${Ef}}
 else diffuseColor.rgb*=.84+.3*nn(vW.xz*.5+vW.y*.7);`,l:"float oc=1.-.6*ga;reflectedLight.indirectDiffuse*=oc;reflectedLight.indirectSpecular*=oc*mix(.55,1.,sd);reflectedLight.directDiffuse*=1.-.45*ga;totalEmissiveRadiance+=gE;",u:{Fi:ie},more:b=>{b.fragmentShader=b.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.10,gz);").replace("#include <metalnessmap_fragment>","float metalnessFactor=gz*.82;")}}),Se=(b,N,V,P=1)=>{let Y=b.attributes.position,L=b.attributes.uv,K=Y.count,ue=new Float32Array(K*3),ce=new Float32Array(K*3);zn.set(N);for(let _e=0;_e<K;_e++)ue.set([(L?L.getX(_e):0)*P,Y.getY(_e),V],_e*3),ce.set([zn.r,zn.g,zn.b],_e*3);return b.setAttribute("fa",new Et(ue,3)),b.setAttribute("color",new Et(ce,3)),b.deleteAttribute("uv"),b.index?b.toNonIndexed():b},Ze=[],Re=[],We=(b,N,V,P,Y=0)=>b.forEach(L=>{L.rotateY(Y),L.translate(N,V,P),Ze.push(L)}),nt=(b,N,V,P,Y,L=1)=>Re.push([b,N,V,P,Y,L]),Xe=(b,N,V,P,Y,L)=>{let K=[],ue=[],ce=[];for(let Ae=0;Ae<=V;Ae++){let Ve=Ae/V,Je=P(Ve),Qe=Y*Ve;for(let It=0;It<=N;It++){let Mt=It/N*an,gt=Je*L(Mt,Ve);if(K.push(Ft(Mt+Qe)*gt,Ve*b,xt(Mt+Qe)*gt),ue.push(It/N,Ve),Ae<V&&It<N){let vt=Ae*(N+1)+It;ce.push(vt,vt+N+1,vt+1,vt+1,vt+N+1,vt+N+2)}}}let _e=new Nt;return _e.setAttribute("position",new lt(K,3)),_e.setAttribute("uv",new lt(ue,2)),_e.setIndex(ce),_e.computeVertexNormals(),_e},ht=["#b4afa5","#a9a59d","#bdb9b0","#9f9a93","#b3aca0"],yt=()=>1+Lt()*.9,le=(b,N,V,P=0,Y=0)=>Se(Vi(b,b*.86,N,26).translate(P,V,Y),"#a8a399",0),be=(b,N,V,P,Y,L,K,ue=.3)=>{for(let ce=0;ce<Y;ce++){let _e=Lt()*an,Ae=P*sv(Me(ue,1));nt(b+Ft(_e)*Ae,N,V+xt(_e)*Ae,Me(L,K),jt([0,1,2,4,4,7,7,Lt()<.25?5:0]))}},ve=(b,N,V,P,Y,L=0)=>{let K=jt(ht),ue=yt(),ce=Je=>1+.17*Ft(Je*3),_e=Je=>P*(1.18-.62*Je**1.3+.12*xt(Je*ci)),Ae=[0,.24,.5,.74,1],Ve=[];for(let Je=0;Je<4;Je++){let Qe=Ae[Je],It=Ae[Je+1],Mt=Xe(V*(It-Qe)-9,33,8,gt=>_e(Qe+(It-Qe)*gt),Y*(It-Qe),ce);Mt.rotateY(-Y*Qe),Mt.translate(0,V*Qe+(Je?4:0),0),Ve.push(Se(Mt,K,ue,an*P)),Je&&(Ve.push(le(_e(Qe)*1.13,1.6,V*Qe+3.4),Se(Vi(_e(Qe)*.55,_e(Qe)*.55,9,20).translate(0,V*Qe-1,0),"#6f6b66",0),le(_e(Qe)*1.04,1.2,V*Qe-5)),be(b,V*Qe+4,N,_e(Qe)*1.02,16,6,12,.62))}Ve.push(Se(new fa(P*.12,V*.16,8).translate(0,V*1.05,0),"#8d8a86",0)),We(Ve,b,0,N,L),be(b,V-5,N,_e(1)*.9,10,6,10)},Be=(b,N,V,P)=>{let Y=jt(ht),L=[],K=yt();[[0,0,1,1],[1.5,.5,.8,.82],[-.9,1.35,.64,.78]].forEach(([ue,ce,_e,Ae],Ve)=>{let Je=P*Ae,Qe=V*_e,It=ue*P*1.25,Mt=ce*P*1.25;L.push(Se(Xe(Qe,24,9,gt=>Je*(1.02-.22*gt*gt+.07*xt(gt*7+Ve)),.3,gt=>1+.05*Ft(gt*2+Ve)).translate(It,0,Mt),Y,K+Ve*.02,an*Je),le(Je*.92,2,Qe,It,Mt)),be(b+It,Qe+1,N+Mt,Je*.72,7,5,9)});for(let ue of[.22,.42,.6]){let ce=V*ue;L.push(Se(Ss(P*3.1,4.2,P*.7).rotateY(-.32).translate(P*.9,ce,P*.35),"#8f8b85",1.2,80),Se(Ss(P*2.4,4.2,P*.6).rotateY(.96).translate(-P*.55,ce+7,P*.9),"#8f8b85",1.2,60));for(let _e=0;_e<9;_e++){let Ae=Me(-1.3,1.3);nt(b+P*.9+Ae*P*.95,ce+2,N+P*.35+Ae*P*.32,Me(5,8),jt([4,7,0]))}}We(L,b,0,N)},Pe=(b,N,V,P,Y)=>{let L=jt(ht),K=[],ue=yt();for(let ce=0;ce<P;ce++){let _e=ce*2.1,Ae=V*(1-ce/P*.74),Ve=Ft(_e)*V*.13,Je=xt(_e)*V*.13,Qe=ce*Y;K.push(Se(Vi(Ae*.93,Ae*.95,Y-2.2,32,!0).translate(Ve,Qe+Y/2-1,Je),L,ue,an*Ae),le(Ae*1.06,2.2,Qe+Y-1.1,Ve,Je));let It=ii(26*Ae/V)+8;for(let Mt=0;Mt<It;Mt++){let gt=Lt()*an,vt=Ae*Me(.86,1.02);nt(b+Ve+Ft(gt)*vt,Qe+Y,N+Je+xt(gt)*vt,Me(5,11),jt([0,1,2,4,7,7,7,5]))}}We(K,b,0,N)};ve(nn.x,nn.z,nn.h,nn.r,2.1),Be(262,-900,408,25),Pe(-430,-800,92,11,11),ve(372,-1180,452,37,-2.2,1),Be(-372,-1120,486,27),Pe(560,-860,84,9,11.5),ve(-70,-1460,520,38,2.4),Be(190,-1560,500,30),ve(-610,-1330,430,36,-1.8,2),Be(690,-1330,440,28),ve(-900,-1180,360,34,2),ve(930,-1120,380,33,1.9),Be(-500,-1880,540,31),ve(470,-1700,510,36,2.5,.5),Pe(-150,-1060,66,7,11),Pe(250,-1260,78,8,11);for(let b=0;b<(o?110:190);b++){let N=Me(-760,-1950),V=Me(-1,1)*(500-N*.55),P=Qa(V-55);if(P<175&&N>-1200)continue;let Y=(Lt()<.2?Me(110,230):Me(16,78))*is(.55,1,Yt(60,420,P)),L=Me(11,24),K=Mi(V,N);Ze.push(Se(Xe(Y,14,Bn(2,ii(Y/30)),ue=>L*(1-.15*ue),Me(-.4,.4),ue=>1+.13*Ft(ue*2+b)).translate(V,K-1,N),jt(ht),yt(),an*L),le(L*.9,1.4,K+Y-1,V,N));for(let ue=0;ue<4;ue++){let ce=Lt()*an;nt(V+Ft(ce)*L*.6,K+Y-.6,N+xt(ce)*L*.6,Me(4,8),jt([4,7,7])),nt(V+Ft(ce)*L*1.6,K-.5,N+xt(ce)*L*1.6,Me(9,16),jt([0,1,2]))}}if(await Ys(),n())return ls();{We([Se(new Qn(138,12.5,12,88),"#b9b4aa",1.37,860),Se(new Qn(138-13.5,1,4,72),"#8b8781",0),Se(new Qn(138+13.5,1,4,72),"#8b8781",0)],55,168,-1080,.2),We([Se(Vi(30,40,34,40),"#aaa59b",1.5,220),le(46,2.4,34)],55,0,-1080),be(55,35,-1080,42,30,8,14,.45);for(let Y=0;Y<90;Y++){let L=Me(.12,ci-.12),K=Me(-6,6);nt(55+Ft(L)*(138+11.5)*.98,168+xt(L)*(138+11.5)-1,-1080+K-Ft(L)*26,Me(5,10),jt([0,4,7,7,1]))}it(55,164,-1078,30,260,.2),We([Se(Ss(36,5,9),"#8b8781",0)],55,293,-1080,.2)}let ut=(b,N,V,P)=>{let Y=new Fs(P,9),L=Y.attributes.position;for(let Ae=0;Ae<L.count;Ae++){let Ve=L.getX(Ae),Je=L.getY(Ae),Qe=L.getZ(Ae),It=Math.atan2(Qe,Ve),Mt=hi(It*2.4+20,Je/P*2.2,5),gt=1+.24*hi(Ft(It)*2+5,xt(It)*2,4);L.setXYZ(Ae,Ve*gt*(Je>0?1:1-.3*Mt*(-Je/P)),Je>0?Je*.07:Je*(.55+Mt*1.9),Qe*gt*(Je>0?1:1-.3*Mt*(-Je/P)))}Y.computeVertexNormals();let K=Se(Y,"#746a60",0),ue=K.attributes.color,ce=K.attributes.position,_e=If("#4d5f33");for(let Ae=0;Ae<ce.count;Ae++){let Ve=ce.getY(Ae)>-P*.03,Je=.62+.7*hi(ce.getX(Ae)/P*6,ce.getY(Ae)/P*9+ce.getZ(Ae)/P*4,3);ue.setXYZ(Ae,(Ve?_e[0]:ue.getX(Ae))*Je,(Ve?_e[1]:ue.getY(Ae))*Je,(Ve?_e[2]:ue.getZ(Ae))*Je)}Ze.push(K.translate(b,N,V)),be(b,N+P*.05,V,P*.98,62,P*.13,P*.3,.02),We([Se(Xe(P*.9,20,12,Ae=>P*.12*(1-Ae*.6),1.2,Ae=>1+.12*Ft(Ae*3)),"#b4afa5",1.3,P)],b-P*.25,N,V),it(b+P*.4,N-P*1.05,V+P*1.1,P*.2,P*2.2)};ut(-132,300,-930,36),ut(590,400,-1350,50);let qe=[[62,-128,15],[88,-152,11],[-90,-170,14]];for(let[b,N,V]of qe){let P=Mi(b,N);Ze.push(Se(Vi(V*1.05,V*1.08,2,44).translate(b,P+.6,N),"#a8a399",0)),be(b,P+1.6,N,V*.72,16,3,7,0)}We([Se(Vi(2.2,3,4200,8).translate(0,2100,0),"#8d8a86",0),Se(Xe(70,32,8,b=>46-26*b**.6,0,()=>1),"#aaa59b",1.4,260)],430,0,-1560);let ft=(b,N,V,P)=>{let Y=Mi(b,N),L=[Se(Xe(V,14,14,K=>P*(.15-.07*Yt(0,.5,K)+.07*Yt(.78,1,K)),1.2,K=>1+.12*Ft(K*5)),"#6c6259",0)];for(let K=0;K<26;K++){let ue=K/26*an;L.push(Se(new Rr(new Hn([[.09,.5],[.15,.78],[.48,.95],[1,1.03]].map(([ce,_e])=>new U(Ft(ue+_e*.8)*ce*P,_e*V,xt(ue+_e*.8)*ce*P))),7,.07,3),"#5d4a4c",0))}for(let K of[1,.74,.48])L.push(Se(new Qn(P*K,.07,3,36).rotateX(ci/2).translate(0,V*(.955+.075*K),0),"#5d4a4c",0));We(L,b,Y,N);for(let K=0;K<54;K++){let ue=Me(.04,.8),ce=Lt()*an,_e=P*(.15-.07*Yt(0,.5,ue))*1.02;nt(b+Ft(ce)*_e,Y+ue*V,N+xt(ce)*_e,Me(.8,1.7),7,Me(.75,1.05))}for(let K=0;K<44;K++){let ue=Lt()*an,ce=P*Me(.15,.92);nt(b+Ft(ue)*ce,Y+V*(.94+.07*ce/P),N+xt(ue)*ce,Me(.7,1.6),7,Me(.8,1.1))}};ft(-37,-46,27,9),ft(-50,-66,36,12),ft(45,-50,31,10.5),ft(66,-74,38,13),ft(-78,-60,30,10.5);let at=new Hn([[-330,34,-150],[-170,27,-112],[-70,19,-98],[0,16,-92],[70,19,-100],[170,28,-128],[330,36,-170]].map(b=>new U(...b)));Ze.push(Se(new Rr(at,90,.5,6),"#a39f98",0));for(let b=1;b<16;b++){let N=at.getPoint(b/16),V=Zs(Mi(N.x,N.z),0)-2;Ze.push(Se(Vi(.3,.62,N.y-V,9).translate(N.x,(N.y+V)/2,N.z),"#a09c95",0))}let At=_(f(new Xt(qa(Ze),Le),1,2),7);if(Ze.forEach(b=>b.dispose()),await Ys(),n())return ls();let O=x(new yi({color:"#9fb4b8",envMap:F,envMapIntensity:1.3,roughness:.06,metalness:.3,transparent:!0,opacity:.3,depthWrite:!1})),Vt=S(new Ns({color:"#8d9698",wireframe:!0,transparent:!0,opacity:.5}));for(let[b,N,V]of qe){let P=new Xt(new cn(V,28,9,0,an,0,ci/2),O),Y=new Xt(new Fs(V*1.003,4),Vt);P.position.set(b,Mi(b,N)+1,N),P.scale.y=.82,Y.position.copy(P.position),Y.scale.y=.82,f(P),f(Y)}for(let b=0;b<2100*h;b++){let N=-44-620*Lt()**1.7,V=Bn(N,-300),P=Nf(V)+(Lt()<.5?1:-1)*(Uf(V)+4+Lt()**1.5*(200-N*.5)),Y=Mi(P,N);if(Y<-.3||qe.some(([K,ue,ce])=>(P-K)**2+(N-ue)**2<ce*ce*1.7))continue;let L=hi(P*.016,N*.016)>.5;nt(P,Y-.2,N,L?Me(9,19):Me(7,15),jt(L?[3,6]:[0,0,1,1,2,4,Lt()<.3?5:2]),Me(.82,1.12))}for(let b=0;b<700*h;b++){let N=Me(-680,-1900),V=Me(-1,1)*(420-N*.6);nt(V,Mi(V,N)-.5,N,Me(11,20),jt([0,1,2,3,4,6]),Me(.8,1.05))}for(let b=0;b<620*h;b++){let N=Me(-2600,2600),V=Me(-1950,-2700);nt(N,ee(N,V)-1,V,Me(18,32),jt([3,6,6]),Me(.7,1))}for(let b=0;b<90;b++){let N=Me(-64,64),V=-32-Lt()*3,P=Mi(N,V);nt(N,P-.15,V,Me(.9,2.2),7,Me(.8,1))}for(let[b,N,V]of[[-52,24,2],[-49,21,1.4],[51,30,1.9],[47,34,1.5],[-31,13,1.1],[29,9,1.2],[38,-4,1.3],[-37,-6,1.4],[-18,40,1.1],[36,41,1.3]])for(let P=0;P<5;P++)nt(b+Me(-2,2),-.1,N+Me(-1.4,1.4),V*Me(.7,1.25),7,Me(.85,1.05));let pt=[1.02,1.136,1.515,1.02,1.184,1.133,1.02,1.538];Re.sort((b,N)=>N[2]-b[2]);let Rt=new ji,Ce=Re.length,Ht=new Float32Array(Ce*4),Ue=new Float32Array(Ce*4);Rt.setAttribute("position",new lt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),Rt.setIndex([0,1,2,0,2,3]),Re.forEach(([b,N,V,P,Y,L],K)=>{Ht.set([b,N,V,P],K*4),Ue.set([Y,Lt()<.5?-1:1,L,pt[Y]],K*4)}),Rt.setAttribute("iP",new $n(Ht,4)),Rt.setAttribute("iQ",new $n(Ue,4)),Rt.instanceCount=Ce,a.generateMipmaps=!0,a.minFilter=Oi;let tt=S(new gn({uniforms:{M:{value:a},T:Xs,...y},...Cf,vertexShader:`attribute vec4 iP,iQ;varying vec2 u;varying vec3 w;varying vec3 L;varying float ys;${Vr}uniform float T;
void main(){float s=iP.w*iQ.w;vec3 d=cameraPosition-iP.xyz;vec2 r=normalize(vec2(d.z,-d.x));float sw=sin(T*.9+iP.x*.3+iP.z*.2)*.006*position.y*position.y;w=iP.xyz+vec3(r.x,0.,r.y)*(position.x*iQ.y+sw)*s+vec3(0.,position.y*s-.01*s,0.);ys=position.y;
 u=vec2((mod(iQ.x,4.)+.5+position.x*.985)/4.,(iQ.x<3.5?.5:0.)+(.004+position.y*.99)*.5);vec3 b=iP.xyz+vec3(0.,iP.w*.55,0.)+${Hr}*iP.w*.75;float l=shade(b)*.6+.4*shade(b+vec3(0.,iP.w*.3,0.));L=mix(vec3(.34,.42,.58),vec3(1.22,1.16,1.04),l)*iQ.z;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`uniform sampler2D M;varying vec2 u;varying vec3 w;varying vec3 L;varying float ys;${qs}
void main(){vec4 c=texture2D(M,u);float f=max(fwidth(c.a),.0001),a=clamp((c.a-.42)/f+.5,0.,1.);if(a<.04)discard;gl_FragColor=vec4(haze(c.rgb*L*(.55+.45*smoothstep(-.02,.14,ys)),w-cameraPosition),a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),C=_(f(new Xt(Rt,tt),1,2),4);if(C.frustumCulled=!1,await Ys(),n())return ls();let A=(b,N,V,...P)=>{let Y=new xi(b,N,V.length),L=new yn,K=new Pn,ue=new _t,ce=new U,_e=new U;return V.forEach((Ae,Ve)=>{ue.compose(ce.set(Ae[0],Ae[1],Ae[2]),L.setFromEuler(K.set(0,Ae[4]??Lt()*an,0)),_e.setScalar(Ae[3])),Y.setMatrixAt(Ve,ue),Ae[5]&&Y.setColorAt(Ve,zn.set(Ae[5]))}),Y.frustumCulled=!1,f(Y,...P)},q=[[-25,14,1],[-34,30,1.12],[-19.5,33.5,.85],[32,14,1.05],[23.5,36,.9],[38,33,1.15],[-40,12,1],[44,14,1.05],[-20,-11,.95],[25,-12,1],[-45,-9,1.1],[44,-7,.95],[-2,-18,.72],[-30,-15,.8],[33,-17,.8],[58,2,1],[-58,18,1.1],[-62,-5,1],[62,26,1.1]];l.generateMipmaps=!0,l.minFilter=Oi;let me=x(new li({vertexColors:!0,map:l,side:_n,alphaTest:.4,...Cf}),{key:"leaf",flat:1,vs:1,off:`${Hr}*1.6`,v:"{vec3 o_=instanceMatrix[3].xyz;float y_=max(position.y-2.,0.);transformed.xz+=vec2(sin(T*1.1+o_.x+position.y*.5),cos(T*.9+o_.z+position.x*.4))*y_*.006;transformed+=.018*sin(T*3.1+position.zxy*3.+o_.x)*step(2.,position.y);}",l:"{float b_=max(dot(geometryViewDir,-directionalLights[0].direction),0.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*(.035+.12*b_*b_)*sd*vec3(1.05,1.1,.55);}"}),oe=x(new li({color:"#5d5045"}),{key:"bark",c:"diffuseColor.rgb*=.55+.9*nn(vec2(vW.x*9.+vW.z*9.,vW.y*1.6));"}),ye=[];for(let[b,N]of[["oak",q.filter((V,P)=>P%2)],["ash",q.filter((V,P)=>!(P%2))]]){let V=N.map(([Y,L,K],ue)=>[Y,0,L,K,ue*1.9+Y]),P=[A(s.trees[b].wood,oe,V,3),A(s.trees[b].leaf,me,V,3)];ye.push({L:V,o:P,M:V.map((Y,L)=>{let K=new _t;return P[0].getMatrixAt(L,K),K})})}let we=150,se=92,re=14,Te=document.createElement("canvas");Te.width=o?1024:2048,Te.height=Te.width*se/we;{let b=Te.getContext("2d"),N=Te.width/we;b.scale(N,N),b.translate(we/2,se/2-re),b.fillStyle="#5c6b39",b.fillRect(-80,-40,170,110);for(let L=0;L<3400;L++)b.fillStyle=jt(["#4c5b2e2e","#74804530","#43532930","#8580492a","#6d7a3f2e"]),b.beginPath(),b.ellipse(Me(-76,76),Me(-34,62),Me(.4,3.4),Me(.25,1.5),Lt()*3,0,an),b.fill();for(let[L,K,ue]of q){let ce=b.createRadialGradient(L,K,.2,L,K,3.4*ue);ce.addColorStop(0,"#3d3322d8"),ce.addColorStop(.35,"#4a402a90"),ce.addColorStop(1,"#4a402a00"),b.fillStyle=ce,b.fillRect(L-4,K-4,8,8)}let V=L=>{b.beginPath(),L.getPoints(60).forEach((K,ue)=>ue?b.lineTo(K.x,K.z):b.moveTo(K.x,K.z)),b.stroke()},P=(L,K)=>{b.lineWidth=L,b.strokeStyle=K,b.lineCap="round",On.forEach(V)};P(6.2,"#4a432c55"),P(5.1,"#453d2b90"),P(4.55,"#77736a"),P(4.2,"#98938a"),b.lineCap="butt";for(let[L,K,ue]of[[7.8,"#453d2b90",0],[7.2,"#8d897f",0],[6.5,"#4b4b4a",0],[5.9,"#c9c6bd",0],[5.66,"#4b4b4a",0],[.14,"#d8c27a",[1.6,1.2]]])b.lineWidth=L,b.strokeStyle=K,b.setLineDash(ue||[]),V(uc);b.setLineDash([]),b.lineCap="round";let Y=(L,K)=>{b.beginPath(),b.arc(4,17.5,L,0,an),b.fillStyle=K,b.fill()};Y(8,"#453d2b80"),Y(7.5,"#77736a"),Y(7.2,"#98938a"),b.save(),b.lineCap="butt",b.strokeStyle="#6b675f70",b.lineWidth=.05;for(let L=2.9;L<7.2;L+=.62)b.beginPath(),b.arc(4,17.5,L,0,an),b.stroke();for(let L=0;L<40;L++){let K=L/40*an;b.beginPath(),b.moveTo(4+Ft(K)*2.6,17.5+xt(K)*2.6),b.lineTo(4+Ft(K)*7.1,17.5+xt(K)*7.1),b.stroke()}for(let L of On){if(L===On[4])continue;let K=L.getLength(),ue=ii(K/.62);for(let ce=0;ce<ue;ce++){let _e=ce/ue,Ae=L.getPointAt(_e),Ve=L.getTangentAt(_e);(Ae.x-4)**2+(Ae.z-17.5)**2<53||(b.beginPath(),b.moveTo(Ae.x-Ve.z*2.05,Ae.z+Ve.x*2.05),b.lineTo(Ae.x+Ve.z*2.05,Ae.z-Ve.x*2.05),b.stroke())}}for(let L=0;L<5200;L++){let K=jt(On).getPoint(Lt());b.fillStyle=jt(["#00000014","#ffffff12","#5a503a18"]),b.beginPath(),b.ellipse(K.x+Me(-2,2),K.z+Me(-2,2),Me(.1,.7),Me(.08,.4),Lt()*3,0,an),b.fill()}b.restore()}let He=S(new fs(Te));He.colorSpace=xn,He.anisotropy=8;let D=document.createElement("canvas");D.width=D.height=512;{let b=D.getContext("2d");b.fillStyle="#4a4a4a",b.fillRect(0,0,512,512),b.lineCap="round";for(let N=0;N<5200;N++){let V=Lt()*512,P=Lt()*512,Y=Lt()*an,L=Me(8,26),K=52+150*(N/5200)*Me(.6,1.1)|0;b.strokeStyle=`rgb(${K},${K},${K})`,b.lineWidth=Me(1,2.4);for(let[ue,ce]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]])V+ue<-30||V+ue>542||P+ce<-30||P+ce>542||(b.beginPath(),b.moveTo(V+ue,P+ce),b.quadraticCurveTo(V+ue+Ft(Y)*L*.5,P+ce+xt(Y)*L*.5,V+ue+Ft(Y+.5)*L,P+ce+xt(Y+.5)*L),b.stroke())}}let te=S(new fs(D));te.wrapS=te.wrapT=gr,te.anisotropy=4;let fe=new Xt(new Kn(we,se).rotateX(-ci/2),x(new li({map:He}),{key:"park",u:{Bt:{value:te}},fp:"uniform sampler2D Bt;",c:"{float gm=smoothstep(1.02,1.14,diffuseColor.g/max(diffuseColor.r,.001)),b1=texture2D(Bt,vW.xz*.55).r,b2=texture2D(Bt,vW.zx*.171+.3).r,bl=b1*.65+b2*.35,n1=nn(vW.xz*.22),n2=nn(vW.xz*14.);vec3 g_=diffuseColor.rgb*(.42+1.35*bl)*(.84+.34*n1);g_=mix(g_,g_*vec3(1.18,1.05,.72),smoothstep(.55,.8,nn(vW.xz*.09+7.)));diffuseColor.rgb=mix(diffuseColor.rgb*(.86+.2*n2+.12*n1),g_,gm);}"}));if(fe.position.set(0,.02,re),_(f(fe),2),await Ys(),n())return ls();let ge=(b,N,V)=>(uc._p||=uc.getPoints(90)).some(P=>(P.x-b)**2+(P.z-N)**2<(V+1.35)**2)||On.some(P=>(P._p||=P.getPoints(80)).some(Y=>(Y.x-b)**2+(Y.z-N)**2<V*V))||(b-4)**2+(N-17.5)**2<(5.2+V)**2,De=(()=>{let b=[],N=[],V=[];for(let Y=0;Y<12;Y++){let L=Lt()*an,K=Me(-.24,.24),ue=Me(-.24,.24),ce=Me(.09,.24),_e=.011,Ae=Ft(L)*_e,Ve=xt(L)*_e;b.push(K-Ae,0,ue-Ve,K+Ae,0,ue+Ve,K+Me(-.09,.09),ce,ue+Me(-.09,.09));for(let Je=0;Je<3;Je++){N.push(0,1,0);let Qe=Je===2?1.5:.42;V.push(Qe,Qe,Qe*.9)}}let P=new Nt;return P.setAttribute("position",new lt(b,3)),P.setAttribute("normal",new lt(N,3)),P.setAttribute("color",new lt(V,3)),P})(),Oe=(()=>{let b=[],N=[],V=[];for(let Y=0;Y<9;Y++){let L=Me(-.34,.34),K=Me(-.34,.34),ue=Me(.14,.32),ce=Me(.022,.042);for(let _e=0;_e<5;_e++){let Ae=_e/5*an,Ve=Ae+1.05;b.push(L,ue-.006,K,L+Ft(Ve)*ce,ue+ce*.35,K+xt(Ve)*ce,L+Ft(Ae)*ce,ue+ce*.35,K+xt(Ae)*ce);for(let Je=0;Je<3;Je++){N.push(0,1,0);let Qe=Je?1:.55;V.push(Qe,Qe,Qe)}}b.push(L-.005,0,K,L+.005,0,K,L,ue,K);for(let _e=0;_e<3;_e++)N.push(0,1,0),V.push(.1,.16,.05)}let P=new Nt;return P.setAttribute("position",new lt(b,3)),P.setAttribute("normal",new lt(N,3)),P.setAttribute("color",new lt(V,3)),P})(),G=[],X=[];for(let b=0;b<4200*h;b++){let N=46-62*Lt()**1.5,V=Me(-1,1)*(12+(56-N)*.62);ge(V,N,2.35)||G.push([V,0,N,Me(.7,1.35),,jt(["#64753c","#76854a","#56682f","#857f4b"])])}for(let b=0;b<5200*h;b++){let N=Me(-50,50),V=Me(-26,42);if(ge(N,V,2.5)||!ge(N,V,5.4)||hi(N*.1+3,V*.1,2)<.46)continue;let Y=hi(N*.05,V*.05+8,2);X.push([N,0,V,Me(.8,1.4),,Y>.42?jt(["#b8567c","#cf8ba3","#d9cfd0"]):Y>.33?jt(["#d2a63e","#d9c98d"]):jt(["#6a5ca8","#8d82bd","#5479b0"])])}let pe=b=>`{vec3 o_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(T*1.5+o_.x*.5+o_.z*.3),cos(T*1.2+o_.z*.5))*${b}*position.y;}`;A(De,x(new li({vertexColors:!0,side:_n}),{key:"tuft",flat:1,vs:1,v:pe(".22")}),G),A(Oe,x(new li({vertexColors:!0,side:_n}),{key:"bloom",flat:1,vs:1,v:pe(".10")}),X);let ae=(b,N,V=0,P=0,Y=0,L=0)=>{b.index&&(b=b.toNonIndexed()),b.deleteAttribute("uv"),b.rotateY(L),b.translate(V,P,Y);let K=If(N),ue=b.attributes.position.count,ce=new Float32Array(ue*3);for(let _e=0;_e<ue;_e++)ce.set(K,_e*3);return b.setAttribute("color",new Et(ce,3)),b};{let b=[ae(Vi(2.45,2.55,.46,48,!0),"#8b867d",4,.23,17.5),ae(new Qn(2.36,.15,6,48).rotateX(ci/2),"#a09b91",4,.47,17.5),ae(Vi(.34,.5,.5,16),"#8b867d",4,.5,17.5)];On.slice(0,4).forEach((N,V)=>{for(let P=0;P<6;P++){let Y=(P+.5)/6,L=N.getPoint(Y),K=N.getTangent(Y).normalize(),ue=L.x-K.z*2.75,ce=L.z+K.x*2.75,_e=Math.atan2(K.x,K.z);if(!(On.some(Ae=>Ae!==N&&Ae.getPoints(40).some(Ve=>(Ve.x-ue)**2+(Ve.z-ce)**2<6))||(ue-4)**2+(ce-17.5)**2<64)&&(b.push(ae(Vi(.035,.055,3.7,7),"#2f3336",ue,1.85,ce),ae(Ss(.09,.05,.85),"#2f3336",ue,3.7,ce,_e+ci/2),ae(Ss(.06,.018,.6),"#ffe9c4",ue,3.67,ce,_e+ci/2)),P%2===V%2)){let Ae=L.x+K.z*2.95,Ve=L.z-K.x*2.95,Je=(Qe,It,Mt,gt,vt)=>b.push(ae(Qe,It,Ae+Ft(_e)*Mt+xt(_e)*vt,gt,Ve-xt(_e)*Mt+Ft(_e)*vt,_e));for(let Qe=0;Qe<4;Qe++)Je(Ss(.1,.035,1.8),"#7c6247",-.18+Qe*.125,.45,0);for(let Qe=0;Qe<2;Qe++)Je(Ss(.03,.1,1.8),"#7c6247",.27,.62+Qe*.15,0);for(let Qe of[-.7,.7])Je(Ss(.5,.43,.06),"#34383b",.03,.215,Qe)}}});for(let N=0;N<46;N++){let V=N<30,P=V?Me(-62,62):Me(-46,46),Y=V?Me(-30.5,-33):Me(-26,38),L=V?Me(.3,1.1):Me(.2,.5);if(!V&&ge(P,Y,3.2))continue;let K=new Fs(L,2),ue=K.attributes.position;for(let ce=0;ce<ue.count;ce++){let _e=.62+.7*su(ue.getX(ce)/L*1.4+N*3,ue.getY(ce)/L*1.4+ue.getZ(ce)/L*1.1);ue.setXYZ(ce,ue.getX(ce)*_e*1.25,ue.getY(ce)*_e*.75,ue.getZ(ce)*_e)}K.computeVertexNormals(),b.push(ae(K,jt(["#6f6a62","#7c766c","#5f5b55"]),P,Bn(Mi(P,Y),V?-1.7:0)-L*.12,Y,Lt()*6))}f(new Xt(qa(b),E),3)}{let b=new Xt(new da(2.32,40).rotateX(-ci/2),x(new yi({color:"#1d3a3c",envMap:F,envMapIntensity:1.5,roughness:.08,metalness:.35}),{key:"pool",more:N=>{N.fragmentShader=N.fragmentShader.replace("#include <normal_fragment_begin>","vec2 p_=vW.xz-vec2(4.,17.5);float r_=length(p_);vec2 g_=p_/max(r_,.05)*sin(r_*15.-T*7.+nn(p_*3.)*3.)*.10*exp(-r_*.35)+(vec2(nn(p_*7.+T),nn(p_*7.-T+9.))-.5)*.22;vec3 normal=normalize((viewMatrix*vec4(g_.x,1.,g_.y,0.)).xyz);vec3 nonPerturbedNormal=normal;")}}));b.position.set(4,.4,17.5),f(b)}let Q=f(new xi(new cn(.014,4,3).scale(1,8,1),S(new Ns({color:"#dfeaf0",transparent:!0,opacity:.34,depthWrite:!1})),420));if(Q.frustumCulled=!1,await Ys(),n())return ls();let xe=S(new In(256,256)),je=new Cn,st=new _t;je.layers.set(1);let Ut=S(new gn({uniforms:{R:{value:xe.texture},TM:{value:st},T:Xs,P:{value:new Ot(0,0,-99,0)},...y},vertexShader:"uniform mat4 TM;varying vec3 w;varying vec4 q;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=TM*p;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D R;uniform float T;uniform vec4 P;varying vec3 w;varying vec4 q;${Ja}${qs}${Vr}
vec2 wv(vec2 p){return vec2(nn(p)-.5,nn(p+37.2)-.5);}
void main(){vec2 p=w.xz;vec3 D=w-cameraPosition;float d=length(D);vec2 g=wv(p*vec2(.16,.42)+T*vec2(.10,.22))*.9+wv(p*vec2(.5,1.15)-T*vec2(.22,.30))*.55*smoothstep(260.,60.,d)+wv(p*vec2(1.7,3.1)+T*.7)*.4*smoothstep(95.,30.,d);g*=mix(.35,1.,smoothstep(.3,.7,nn(p*.021+T*.012)));
 float pr=length(p-P.xy),pa=T-P.z;g+=sin(pr*2.-pa*9.)*exp(-pr*.12-pa*1.1)*step(pr,pa*9.)*step(0.,pa)*.8;
 vec3 N=normalize(vec3(g.x*.16,1.,g.y*.16)),V=-D/d;float f=.025+.975*pow(1.-max(dot(N,V),0.),5.);vec2 u=q.xy/q.w+g*vec2(.010,.034)*(1.+22./d);vec3 rf=texture2D(R,u).rgb*.5+texture2D(R,u+vec2(0.,.012)).rgb*.3+texture2D(R,u+vec2(0.,.03)).rgb*.2;
 float s=shade(vec3(w.x,w.y+.4,w.z)),sp=pow(max(dot(reflect(-${Hr},N),V),0.),240.)*s;vec3 deep=mix(vec3(.012,.040,.045),vec3(.030,.085,.080),.5+g.x)*(.55+.45*s);
 vec3 c=mix(deep,rf,clamp(f*1.25+.10,0.,.94))+sp*vec3(3.,2.5,1.8);gl_FragColor=vec4(haze(c,D),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})),Qt=new Xt(new Kn(460,250).rotateX(-ci/2),Ut);Qt.position.set(0,Ka,-152),_(f(Qt),3);let Bt=()=>{je.fov=m.fov,je.aspect=m.aspect,je.near=2,je.far=12e3,je.updateProjectionMatrix();let b=new U(0,0,-1).applyQuaternion(m.quaternion);je.position.set(m.position.x,2*Ka-m.position.y,m.position.z),je.up.set(0,1,0),je.lookAt(je.position.x+b.x,je.position.y-b.y,je.position.z+b.z),je.updateMatrixWorld(),st.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(je.projectionMatrix).multiply(je.matrixWorldInverse),u.toneMapping=0,u.setRenderTarget(xe),u.clear(),u.render(d,je),u.setRenderTarget(null),u.toneMapping=Lr},wn=(b,N,V,P,Y,L,K,ue,ce)=>{let _e=new Os(-V,V,P,-P,1,L),Ae=new vi(Y,Y,ei),Ve=new In(Y,Y,{depthTexture:Ae});return Ae.minFilter=Ae.magFilter=Kt,_e.position.copy(Js).multiplyScalar(L/2).add(N),_e.lookAt(N),_e.layers.set(b),_e.updateMatrixWorld(),u.setRenderTarget(Ve),u.clear(),u.render(d,_e),u.setRenderTarget(null),ue.value=new _t().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-ce/L,0,0,0,1).multiply(_e.projectionMatrix).multiply(_e.matrixWorldInverse),S(Ve),()=>{K.value=Ae}},An=()=>{for(let V of ye)for(let P of V.o)V.M.forEach((Y,L)=>P.setMatrixAt(L,Y)),P.count=V.M.length,P.instanceMatrix.needsUpdate=!0;_c="";let b=wn(3,new U(2,2,7),70,40,o?1024:2048,320,y.shA,{set value(V){An.a=V}},.22),N=wn(2,new U(0,120,-1e3),1250,720,2048,5200,y.shB,{set value(V){An.b=V}},5);b(),N(),y.mA.value.copy(An.a),y.mB.value.copy(An.b)},hn=["#b9b7b0","#8c9198","#3f4954","#6b7466","#a08f78","#d6d3ca","#55606e","#7f6a5c","#9aa5a4","#a3483f","#c79a45","#3f7077"],ui=["#2c333d","#4a4f55","#7c7466","#3b4a60","#5a5148","#8b8980","#232629"],Si=["#7d5a3c","#b3a07e","#33291f","#7a5636","#bfae94"],Xn={value:s.tex},Nn={value:new Ie(s.W,s.H)},ss="vec3 un(float v){vec3 c=vec3(floor(v/65536.),mod(floor(v/256.),256.),mod(v,256.))/255.;return pow(c,vec3(2.2));}",kn=S(new yi({roughness:.8,envMap:F,envMapIntensity:.45}));kn.onBeforeCompile=b=>{Object.assign(b.uniforms,y,{tA:Xn,tS:Nn}),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
${$h}${Vr}${ss}attribute vec2 iT;varying vec3 vW;varying vec4 vC;varying vec2 vR;varying float vL;`).replace("#include <beginnormal_vertex>","vec3 P0=position,N0=normal;skin(P0,N0);vec3 cc=col.rgb*col.rgb;float rg=jw.w;if(rg>.5&&rg<1.5)cc*=2.*un(iT.x);else if(rg>1.5&&rg<2.5)cc*=2.*un(iT.y);vC=vec4(cc,col.a);vR=vec2(rg>6.5?.5:rg>5.5?.16:rg>4.5?.38:rg>3.5?.7:rg<.5?.6:.92,rg>6.5?1.:0.);vec3 o_=instanceMatrix[3].xyz+vec3(0.,.9,0.);vL=o_.y>6.?1.:.4*shade(o_)+.3*shade(o_+vec3(.3,.5,.2))+.3*shade(o_+vec3(-.3,-.3,-.2));vec3 objectNormal=N0;").replace("#include <begin_vertex>","vec3 transformed=P0;").replace("#include <fog_vertex>","vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
${qs}varying vec3 vW;varying vec4 vC;varying vec2 vR;varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC.rgb;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vR.x;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vC.rgb*vR.y*1.6;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
float ao=vC.a*vC.a;reflectedLight.directDiffuse*=vL*mix(.5,1.,vC.a);reflectedLight.directSpecular*=vL;reflectedLight.indirectDiffuse*=ao;reflectedLight.indirectSpecular*=ao;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=haze(gl_FragColor.rgb,vW-cameraPosition);`)},kn.customProgramCacheKey=()=>"act";let bs=S(new gn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,stencilWrite:!0,stencilRef:1,stencilFunc:Th,stencilZPass:Ah,uniforms:{...y,tA:Xn,tS:Nn},vertexShader:`${$h}${Vr}varying float a;void main(){vec3 P0=position,N0=normal;skin(P0,N0);vec4 w=modelMatrix*instanceMatrix*vec4(P0,1.);vec3 o=instanceMatrix[3].xyz+vec3(0.,.6,0.);a=shade(o);float h=max(w.y,0.);w.xz-=${Df([Js.x/Js.y,0,Js.z/Js.y])}.xz*h;w.y=.035;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.018,.026,.035,.60*a);if(a<.02)discard;}"})),Tn=(b,N,V,P={})=>{let Y=s.m[b],L=new Nt;for(let[gt,vt]of Object.entries(Y.g.attributes))L.setAttribute(gt,vt);L.setIndex(Y.g.index);let K=new xi(L,kn,N),ue=gt=>{let vt=new $n(new Float32Array(N*4),4);return vt.setUsage(ys),L.setAttribute(gt,vt),vt},ce=ue("iB"),_e=ue("iC"),Ae=Array.from({length:N},(gt,vt)=>V(vt)),Ve=new Float32Array(N*2);Ae.forEach((gt,vt)=>{Ve[vt*2]=zn.set(gt.c?.[0]||"#999").getHex(),Ve[vt*2+1]=zn.set(gt.c?.[1]||"#555").getHex()});let Je=new $n(Ve.slice(),2);Je.setUsage(ys),L.setAttribute("iT",Je);let Qe=null;if(K.instanceMatrix.setUsage(ys),K.frustumCulled=!1,f(K),P.sh!==0){let gt=new Nt;for(let[Ts,yc]of Object.entries(L.attributes))gt.setAttribute(Ts,yc);gt.setIndex(Y.low);let vt=new xi(gt,bs,N);vt.instanceMatrix=K.instanceMatrix,vt.frustumCulled=!1,vt.renderOrder=-1,f(vt),Qe=vt}let It=Y.c[P.a||"walk"],Mt=Y.c[P.b||"wave"]||Y.c.idle;return Ae.forEach((gt,vt)=>{ce.setXYZW(vt,It?.y||0,It?.f||0,0,0),_e.setXYZW(vt,Mt?.y||0,Mt?.f||0,0,0)}),{o:K,b:ce,c:_e,U:Ae,main:It,alt:Mt,t:Ve,tb:Je,shade:Qe}},eo=()=>[jt(hn),jt(ui)],pn=(b={})=>({p:On[ii(Lt()*5)],s:Lt(),d:Lt()<.5?1:-1,v:Me(1.05,1.45),off:Me(-1.5,1.5),k:1,w:0,ph:Lt()*9,c:eo(),...b}),bi=(b,N)=>pn({mate:b,p:b.p,s:b.s,d:b.d,v:b.v,off:b.off>0?b.off-.78:b.off+.78,...N}),fc={m1:1,m2:.95,m3:.9,w1:1.07,w2:1,w3:.95,k1:.94,k2:.96,droid1:1.02,droid2:.98},pc={k1:1.02,k2:1},ws=[],T=(b,N,V)=>{let P=Tn(b,Bn(1,ii(N*h+.5)),Y=>{let L=V(Y);return L.k=fc[b]*Me(.97,1.03),L.st=(pc[b]||1.42)*L.k,L});return P.hi=1,ws.push(P),P},B=T("m1",8,()=>pn()),j=T("m2",6,()=>pn()),Z=T("m3",6,()=>pn()),J=T("w1",7,b=>b<4?bi(B.U[b%B.U.length]):pn()),Ne=T("w2",7,b=>b<3?bi(j.U[b%j.U.length]):pn()),Ye=T("w3",6,b=>b<2?bi(Z.U[b%Z.U.length]):pn()),Fe=T("k1",4,b=>bi(J.U[b%J.U.length],{off:J.U[b%J.U.length].off*.4})),Ge=T("k2",4,b=>bi(Ne.U[(b+2)%Ne.U.length])),et=T("droid1",10,b=>b<4?bi(Ye.U[b%Ye.U.length]):pn()),dt=T("droid2",7,b=>b<3?bi(B.U[(b+4)%B.U.length]):pn()),Tt=Tn("dogbot",6,b=>b<3?bi(Fe.U[b%Fe.U.length],{st:.72}):pn({st:.72,v:Me(.9,1.3)})),Ke=Tn("carrier",3,b=>pn({st:1.5,v:.85,p:On[[4,1,0][b]],s:[.3,.62,.1][b],off:[1,-1.2,1][b]})),bt=Tn("dog",6,b=>{let N=[B,j,J,Ne,Ye,Z][b].U.at(-1);return pn({mate:N,c:[Si[b%5],"#333"],k:Me(.85,1.15),st:.72,p:N.p,s:N.s+.016*N.d,d:N.d,v:N.v,off:N.off+.5})}),$t=b=>pn({p:Pf[b%4],loop:1,v:Me(.5,.7),d:b%4===1?-1:1,s:b%4*.25+ii(b/4)*.11,off:Me(-.9,.9),k:Me(.95,1.05),st:.95,rest:1}),Wt=Tn("stag",2,b=>$t(b*2),{b:"idle"}),Gt=Tn("doe",7,b=>({...$t(b+1),k:b>4?.62:Me(.9,1),st:b>4?.6:.92}),{b:"idle"}),un=Tn("eleph",3,b=>pn({p:nu,s:.36+b*.075,d:1,v:.62,off:0,k:[1.02,.94,.48][b],st:[1.94,1.8,.92][b]}),{b:"idle"}),$e=Tn("m2",4,()=>pn({v:Me(3,4.2),off:Me(-.6,.6),glide:1,k:.95}),{a:"idle"}),on=f(new xi(ae(new cn(1,16,8).scale(.24,.035,.52),"#3b4043"),x(new yi({vertexColors:!0,roughness:.35,envMap:F,envMapIntensity:.6}),{key:"std"}),4));on.frustumCulled=!1;let Dt=(b,N,V,P,Y,L,K)=>[b+Ft(K)*P,N+xt(K*2+b)*L,V+xt(K)*Y],wi=[[2,17,0,32,20,3,.1],[-16,30,-60,62,34,5,.066],[30,46,-120,92,50,8,.048],[0,66,-210,150,60,10,.034]],rn=Tn("bird",ii(58*h)+8,b=>({f:wi[b%8<2?0:b%8<5?1:b%8<7?2:3],a:b%3*2.1+Lt()*.5,o:[Me(-4,4),Me(-2,2),Me(-4,4)],k:Me(.85,1.1),ph:Lt()*9,fl:Me(1.3,1.8)}),{b:"idle",sh:0}),Ks=Tn("drone",11,b=>({f:wi[b%3],a:b%3*2.1+.7+Lt()*.6,o:[Me(-3,3),Me(-3,1),Me(-3,3)],k:1}),{sh:0}),si=Tn("pod",ii(13*h)+3,b=>({p:Lf[b%3],s:Lt(),v:[16,42,38][b%3]*Me(.9,1.1),y:Me(-2,2),k:[1,1.5,1.3][b%3]}),{sh:0}),di=Tn("train",6,b=>({i:b}),{sh:0}),Ct=Tn("ship",1,b=>({i:b}),{sh:0}),en=Tn("swan",7,b=>({a:b*.9,r:6+b*1.6,k:Me(1,1.15),ph:Lt()}),{a:"idle",sh:0});[...On,...Pf,nu,...Lf,at].forEach(b=>{b.arcLengthDivisions=80,b._L=b.getLength()});let mn=Rf({put:f,keep:S,lit:x,T:Xs,NOISE:Ja,AIR:qs,SG:Hr,env:F,WY:Ka,H:Mi,road:uc,weak:o}),zt=0,Zt=tu(0),ri=new Set(ws),Wr=[...ws,Tt,Ke,bt,Wt,Gt,un,$e],ru=new _t,Ff=new yn,Of=new Pn(0,0,0,"YXZ"),au=new U,Hi=new U,Qs=new U,Ai=b=>b-ii(b),rs=(b,N,V,P,Y,L,K,ue=0,ce=0)=>{ru.compose(au.set(V,P,Y),Ff.setFromEuler(Of.set(ue,L,ce)),Qs.set(K,K,K)),b.setMatrixAt(N,ru)},js=b=>{b.o.instanceMatrix.needsUpdate=b.b.needsUpdate=!0},ou=new Ni,mc=new Di,Bf=new _t,gc=(b,N,V,P)=>(mc.center.set(b,N,V),mc.radius=P,ou.intersectsSphere(mc)),_c="",zf=()=>{ou.setFromProjectionMatrix(Bf.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse));let b=ye.map(N=>N.L.map(([V,,P,Y])=>gc(V,5*Y,P,8*Y)?1:0).join("")).join("/");if(b!==_c){_c=b;for(let N of ye)for(let V of N.o){let P=0;N.L.forEach(([Y,,L,K],ue)=>{gc(Y,5*K,L,8*K)&&V.setMatrixAt(P++,N.M[ue])}),V.count=P,V.instanceMatrix.needsUpdate=!0}}},lu=(b,N)=>{zf();for(let P of Wr){let Y=0;P.U.forEach((L,K)=>{let ue=1;L.rest&&(ue=Yt(-.15,.2,xt(b*.17+L.ph))),L.w=Bn(0,L.w-N);let ce=Yt(0,.35,L.w),_e=ri.has(P)?$s(Zt.alarm*1.6-L.ph*7.3%1*.6,0,1):0;ue*=(1-ce)*(1-_e),L.p===On[2]||L.p===On[3]?(L.s+=L.d*L.v*ue*N/L.p._L,L.s>1?(L.s=2-L.s,L.d=-1):L.s<0&&(L.s=-L.s,L.d=1)):L.s=Ai(L.s+L.d*L.v*ue*N/L.p._L),L.p.getPointAt(L.s,Hi);let Ae=L.p.getTangentAt(L.s,Qs),Ve=Math.atan2(Ae.x*L.d,Ae.z*L.d),Je=L.p===On[4]&&!L.loop?is(L.off*1.5,(L.off<0?-1:1)*4.5,Zt.yield):L.off,Qe=Hi.x-Ae.z*Je,It=Hi.z+Ae.x*Je,Mt=Math.hypot(Qe-4,It-17.5),gt=Mt<4.2&&!L.loop?(3.1+Mt*.262)/Bn(Mt,.05):1,vt=4+(Qe-4)*gt,Ts=17.5+(It-17.5)*gt,yc=L.p===nu||L.loop||L.p===On[2]||L.p===On[3]?1:Yt(0,.03,L.s)*Yt(1,.97,L.s),Gf=L.k*Bn(yc,.001);L.q=Ai((L.q??L.ph)+L.v*ue*N/(L.st||1)),L.x=vt,L.z=Ts,L.ry??=Ve;let io=(ce>0?0:_e>.5?Math.atan2(nn.x-vt,nn.z-Ts)+(L.ph*13%1-.5)*.3:Ve)-L.ry;io=Math.atan2(xt(io),Ft(io)),L.ry+=io*Zs(1,N*6),!(to<.56&&K%2||!gc(vt,1,Ts,P===un?7:4))&&(P.tb.setXY(Y,P.t[K*2],P.t[K*2+1]),rs(P.o,Y,vt,L.glide?.3+xt(b*2+L.ph)*.03:0,Ts,L.ry,Gf,L.glide?.06:0),L.glide&&rs(on,Y,vt,.27+xt(b*2+L.ph)*.03,Ts,L.ry,1),P.b.setZ(Y,L.glide?Ai(b/3.2+L.ph):L.q),P.b.setW(Y,P.alt?L.rest?1-ue:Bn(ce,_e):0),P.c.setZ(Y,_e>ce&&!L.rest?.008+.006*xt(b*1.1+L.ph*9):Ai(b/(P.alt?.d||1)+L.ph)),Y++)}),P.o.count=Y,P.shade&&(P.shade.count=Y),P===$e&&(on.count=Y),js(P),P.c.needsUpdate=P.tb.needsUpdate=!0}on.instanceMatrix.needsUpdate=!0;for(let P of[rn,Ks])P.U.forEach((Y,L)=>{let[K,ue,ce,_e,Ae,Ve,Je]=Y.f,Qe=b*Je+Y.a+as*.25,It=1+as*.8,Mt=Dt(K,ue+as*6,ce,_e,Ae,Ve,Qe),gt=Dt(K,ue+as*6,ce,_e,Ae,Ve,Qe+.02),vt=xt(b*1.3+L)*.4;rs(P.o,L,Mt[0]+Y.o[0]*It,Mt[1]+Y.o[1]*It+vt,Mt[2]+Y.o[2]*It,Math.atan2(gt[0]-Mt[0],gt[2]-Mt[2]),Y.k,P===rn?-Math.atan2(gt[1]-Mt[1],Math.hypot(gt[0]-Mt[0],gt[2]-Mt[2])):.1,-.22),P===rn&&(Y.q=Ai((Y.q??Y.ph)+N*Y.fl*(1+as)),P.b.setZ(L,Y.q),P.b.setW(L,(1-Yt(-.2,.4,xt(b*.5+Y.ph)))*(1-as)),P.c.setZ(L,Ai(b*.25+Y.ph)))}),js(P),P.c.needsUpdate=P===rn;si.U.forEach((P,Y)=>{P.s=Ai(P.s+P.v*N/P.p._L),P.p.getPointAt(P.s,Hi);let L=P.p.getTangentAt(P.s,Qs),K=L.x,ue=L.y,ce=L.z,_e=Yt(0,.04,P.s)*Yt(1,.96,P.s),Ae=P.p.getTangentAt(Zs(1,P.s+.03),Qs);rs(si.o,Y,Hi.x+P.y,Hi.y+P.y+xt(b*.6+Y)*.4,Hi.z,Math.atan2(K,ce),P.k*Bn(_e,.001),-Math.asin($s(ue,-1,1))*.6,$s((ce*Ae.x-K*Ae.z)*-4,-.4,.4))}),js(si);let V=Ai(b/26)*1.25-.1;di.U.forEach((P,Y)=>{let L=V-Y*10.5/at._L,K=$s(L,0,1),ue=at.getPointAt(K,Hi),ce=at.getTangentAt(K,Qs);rs(di.o,Y,ue.x,ue.y+2.1,ue.z,Math.atan2(ce.x,ce.z),L>0&&L<1?1:.001,-Math.asin(ce.y))}),js(di);{let P=b*.006+2.2;rs(Ct.o,0,Ft(P)*420-40,236+xt(b*.2)*2,-760+xt(P)*130,Math.atan2(-xt(P)*420,Ft(P)*130),1.15,0,xt(b*.2)*.02),js(Ct)}en.U.forEach((P,Y)=>{let L=b*.03+P.a;rs(en.o,Y,4+Ft(L)*P.r*2.3,Ka+.02+xt(b*1.3+Y)*.015,-54+xt(L)*P.r*.8,Math.atan2(-xt(L)*2.3,Ft(L)*.8),P.k),en.b.setZ(Y,Ai(b/5+P.ph))}),js(en);for(let P=0;P<420;P++){let Y=Ai(b*.62+ja(P,3)),L=P*2.4,K=P%3,ue=K?1.35:.3,ce=K?5.4:8.6;rs(Q,P,4+Ft(L)*ue*Y,.6+ce*Y-ce*Y*Y,17.5+xt(L)*ue*Y,0,1.3-Y*.5)}Q.instanceMatrix.needsUpdate=!0},fi={x:0,y:0,tx:0,ty:0},cu=46,as=0,to=1,As=20,hu=0,Xr=0,qr=0,xc=()=>{Xr=i.clientWidth||innerWidth,qr=i.clientHeight||innerHeight,u.setPixelRatio(Zs(devicePixelRatio||1,c?1.5:1.35)*to),u.setSize(Xr,qr,!1),m.aspect=Xr/qr,m.fov=cu=m.aspect<.8?58:46;let b=Zs(1,440/Bn(Xr,qr));xe.setSize(Bn(64,Xr*b|0),Bn(64,qr*b|0)),m.updateProjectionMatrix(),hu=0},uu=b=>{let N=1-Math.exp(-b*2.4);fi.x+=(fi.tx-fi.x)*N,fi.y+=(fi.ty-fi.y)*N;let V=xt(As*.07)*1.6;m.position.set(fi.x*6+V,11-fi.y*2.2+xt(As*.11)*.4,56);{let P=Zt.look,Y=au.set(fi.x*-3+V*.3,18.5,-60).sub(m.position).normalize(),L=Hi.set(nn.x*(m.aspect<.8?.74:.6),m.aspect<.8?74:70,nn.z).sub(m.position).normalize();m.aspect<.8&&Y.lerp(Qs.set(-36,19.5,-60).sub(m.position).normalize(),Zt.turn*(1-P)),Y.lerp(L,P).add(m.position),m.lookAt(Y),m.fov=2*Math.atan(Math.tan(cu*ci/360)/(1+.46*P))*180/ci,m.updateProjectionMatrix()}m.updateMatrixWorld(),g.position.copy(m.position),g.updateMatrixWorld()},kf=b=>{let N=Zs(b,.1);As+=N,Xs.value=As,as*=Math.exp(-N*.9),zt=(zt+b)%eu,Zt=mn.step(zt),ie.value.copy(mn.Fi.value),uu(N),lu(As,N),hu++%4===0&&Bt(),u.render(d,m)};xc();let vc=new Ca,no=new Zn(new U(0,1,0),0),os=new U;function ls(){return d.traverse(b=>{b.geometry?.dispose(),b.isInstancedMesh&&b.dispose()}),p.forEach(b=>b.dispose?.()),[r,a,l].forEach(b=>b.image?.close?.()),u.dispose(),null}return{frame:kf,size:xc,ready:async()=>{Zt=mn.step(0),uu(0),lu(As,0);let b=mn.all.map(N=>N.visible);mn.all.forEach(N=>N.visible=!0),await u.compileAsync(d,m),Bt(),mn.all.forEach((N,V)=>N.visible=b[V]),An()},story:b=>{zt=b},quality:b=>{to=b,xc()},look:(b,N)=>{fi.tx=$s(b,-1,1),fi.ty=$s(N,-1,1)},info:()=>({...u.info.render,...u.info.memory,q:to,w:i.width,h:i.height}),poke:(b,N)=>{if(vc.setFromCamera(new Ie(b,N),m),no.constant=0,vc.ray.intersectPlane(no,os)&&os.z>-32){for(let V of ws)for(let P of V.U)(P.x-os.x)**2+(P.z-os.z)**2<90&&(P.w=2.8);for(let V of Wr)for(let P of V.U)P.mate&&(P.w=(P.mate.mate||P.mate).w)}else no.constant=-Ka,vc.ray.intersectPlane(no,os)&&os.z>-270&&Ut.uniforms.P.value.set(os.x,os.z,As,0);as=1},dispose:ls}}export{SM as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

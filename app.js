(()=>{var Kg=0,mp=1,Qg=2;var Ga=1,jg=2,el=3,qr=0,Bn=1,qe=2,Va=0,nl=1,wr=2,gp=3,_p=4,t_=5;var Wa=100,e_=101,n_=102,i_=103,r_=104,s_=200,a_=201,o_=202,l_=203,xp=204,vp=205,c_=206,h_=207,u_=208,f_=209,d_=210,p_=211,m_=212,g_=213,__=214,Yh=0,Zh=1,$h=2,zo=3,Jh=4,Kh=5,Qh=6,jh=7,yp=0,x_=1,v_=2,Yr=0,Mp=1,Sp=2,bp=3,_c=4,Tp=5,wp=6,Ep=7,ep="attached",y_="detached",Ap=300,Ss=301,js=302,xc=303,vc=304,Ho=1e3,kr=1001,tu=1002,vn=1003,Ru=1004;var Rp=1005;var Kn=1006,M_=1007;var Xa=1008;var Pi=1009,Cp=1010,Pp=1011,il=1012,Cu=1013,Er=1014,ui=1015,Ar=1016,Pu=1017,Iu=1018,qa=1020,Ip=35902,Lp=35899,Dp=1021,Np=1022,or=1023,Gr=1026,Zr=1027,Lu=1028,Du=1029,ta=1030,Nu=1031;var Uu=1033,yc=33776,Mc=33777,Sc=33778,bc=33779,Fu=35840,Ou=35841,Bu=35842,ku=35843,zu=36196,Hu=37492,Gu=37496,Vu=37488,Wu=37489,Tc=37490,Xu=37491,qu=37808,Yu=37809,Zu=37810,$u=37811,Ju=37812,Ku=37813,Qu=37814,ju=37815,tf=37816,ef=37817,nf=37818,rf=37819,sf=37820,af=37821,of=36492,lf=36494,cf=36495,hf=36283,uf=36284,wc=36285,ff=36286;var Xl=2300,eu=2301,Xh=2302,np=2303,ip=2400,rp=2401,sp=2402;var S_=3200;var df=0,b_=1,bs="",On="srgb",ql="srgb-linear",Yl="linear",Xe="srgb";var qh=7680;var T_=519,w_=512,E_=513,A_=514,Up=515,R_=516,C_=517,Fp=518,Op=519,P_=35044,Ya=35048;var Bp="300 es",rr=2e3,Go=2001;function Cy(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Py={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Py.Float16Array=Float16Array);function Iy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I_(){let i=Zl("canvas");return i.style.display="block",i}var lg={},Vo=null;function kp(...i){let t="THREE."+i.shift();Vo?Vo("log",t,...i):console.log(t,...i)}function L_(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=L_(i);let t="THREE."+i.shift();if(Vo)Vo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=L_(i);let t="THREE."+i.shift();if(Vo)Vo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zr(...i){let t=i.join(" ");t in lg||(lg[t]=!0,he(...i))}function D_(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var N_={[Yh]:Yh,[$h]:Qh,[Jh]:Jh,[zo]:Kh,[Zh]:Zh,[Qh]:$h,[jh]:jh,[Kh]:zo},Vr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ed=Math.PI/180,nu=180/Math.PI;function Za(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function Ly(i,t){return(i%t+t)%t}function Ad(i,t,e){return(1-e)*i+e*t}function pf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zp(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ny(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qp=class qp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qp.prototype.isVector2=!0;var Mt=qp,Ve=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[a+0],d=s[a+1],m=s[a+2],x=s[a+3];if(u!==x||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),f=l(n/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yp=class Yp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rd.copy(this).projectOnVector(t),this.sub(Rd)}reflect(t){return this.sub(Rd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yp.prototype.isVector3=!0;var V=Yp,Rd=new V,cg=new Ve,Zp=class Zp{constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=r[0],p=r[3],g=r[6],v=r[1],S=r[4],M=r[7],w=r[2],b=r[5],_=r[8];return s[0]=a*x+o*v+l*w,s[3]=a*p+o*S+l*b,s[6]=a*g+o*M+l*_,s[1]=c*x+h*v+u*w,s[4]=c*p+h*S+u*b,s[7]=c*g+h*M+u*_,s[2]=f*x+d*v+m*w,s[5]=f*p+d*S+m*b,s[8]=f*g+d*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,m=e*u+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(r*c-h*n)*x,t[2]=(o*n-r*a)*x,t[3]=f*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cd.makeScale(t,e)),this}rotate(t){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cd.makeRotation(-t)),this}translate(t,e){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zp.prototype.isMatrix3=!0;var ye=Zp,Cd=new ye,hg=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uy(){let i={enabled:!0,workingColorSpace:ql,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Xe&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(r.r=ko(r.r),r.g=ko(r.g),r.b=ko(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bs?Yl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ql]:{primaries:t,whitePoint:n,transfer:Yl,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:hg,fromXYZ:ug,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var Ne=Uy();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wo,iu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wo===void 0&&(wo=Zl("canvas")),wo.width=t.width,wo.height=t.height;let r=wo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=wo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=xs(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fy=0,Wo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Za(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Pd(r[a].image)):s.push(Pd(r[a]))}else s=Pd(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Pd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var Oy=0,Id=new V,Si=class i extends Vr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kr,r=kr,s=Kn,a=Xa,o=or,l=Pi,c=i.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=Za(),this.name="",this.source=new Wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Id).x}get height(){return this.source.getSize(Id).y}get depth(){return this.source.getSize(Id).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ap)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ho:t.x=t.x-Math.floor(t.x);break;case kr:t.x=t.x<0?0:1;break;case tu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ho:t.y=t.y-Math.floor(t.y);break;case kr:t.y=t.y<0?0:1;break;case tu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=Ap;Si.DEFAULT_ANISOTROPY=1;var $p=class $p{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,w=(g+1)/2,b=(h+f)/4,_=(u+x)/4,y=(m+p)/4;return S>M&&S>w?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=b/n,s=_/n):M>w?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=b/r,s=y/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=_/s,r=y/s),this.set(n,r,s,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$p.prototype.isVector4=!0;var Fe=$p,ru=class extends Vr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Si({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Wo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends ru{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$l=class extends Si{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var su=class extends Si{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Au=class Au{constructor(t,e,n,r,s,a,o,l,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,u,f,d,m,x,p)}set(t,e,n,r,s,a,o,l,c,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Au().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Eo.setFromMatrixColumn(t,0).length(),s=1/Eo.setFromMatrixColumn(t,1).length(),a=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(By,t,ky)}lookAt(t,e,n){let r=this.elements;return Hi.subVectors(t,e),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),Gs.crossVectors(n,Hi),Gs.lengthSq()===0&&(Math.abs(n.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),Gs.crossVectors(n,Hi)),Gs.normalize(),ph.crossVectors(Hi,Gs),r[0]=Gs.x,r[4]=ph.x,r[8]=Hi.x,r[1]=Gs.y,r[5]=ph.y,r[9]=Hi.y,r[2]=Gs.z,r[6]=ph.z,r[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],S=n[7],M=n[11],w=n[15],b=r[0],_=r[4],y=r[8],P=r[12],A=r[1],E=r[5],T=r[9],I=r[13],D=r[2],N=r[6],O=r[10],H=r[14],Y=r[3],B=r[7],W=r[11],tt=r[15];return s[0]=a*b+o*A+l*D+c*Y,s[4]=a*_+o*E+l*N+c*B,s[8]=a*y+o*T+l*O+c*W,s[12]=a*P+o*I+l*H+c*tt,s[1]=h*b+u*A+f*D+d*Y,s[5]=h*_+u*E+f*N+d*B,s[9]=h*y+u*T+f*O+d*W,s[13]=h*P+u*I+f*H+d*tt,s[2]=m*b+x*A+p*D+g*Y,s[6]=m*_+x*E+p*N+g*B,s[10]=m*y+x*T+p*O+g*W,s[14]=m*P+x*I+p*H+g*tt,s[3]=v*b+S*A+M*D+w*Y,s[7]=v*_+S*E+M*N+w*B,s[11]=v*y+S*T+M*O+w*W,s[15]=v*P+S*I+M*H+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],v=l*d-c*f,S=o*d-c*u,M=o*f-l*u,w=a*d-c*h,b=a*f-l*h,_=a*u-o*h;return e*(x*v-p*S+g*M)-n*(m*v-p*w+g*b)+r*(m*S-x*w+g*_)-s*(m*M-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],v=e*o-n*a,S=e*l-r*a,M=e*c-s*a,w=n*l-r*o,b=n*c-s*o,_=r*c-s*l,y=h*x-u*m,P=h*p-f*m,A=h*g-d*m,E=u*p-f*x,T=u*g-d*x,I=f*g-d*p,D=v*I-S*T+M*E+w*A-b*P+_*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(o*I-l*T+c*E)*N,t[1]=(r*T-n*I-s*E)*N,t[2]=(x*_-p*b+g*w)*N,t[3]=(f*b-u*_-d*w)*N,t[4]=(l*A-a*I-c*P)*N,t[5]=(e*I-r*A+s*P)*N,t[6]=(p*M-m*_-g*S)*N,t[7]=(h*_-f*M+d*S)*N,t[8]=(a*T-o*A+c*y)*N,t[9]=(n*A-e*T-s*y)*N,t[10]=(m*b-x*M+g*v)*N,t[11]=(u*M-h*b-d*v)*N,t[12]=(o*P-a*E-l*y)*N,t[13]=(e*E-n*P+r*y)*N,t[14]=(x*S-m*w-p*v)*N,t[15]=(h*w-u*S+f*v)*N,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,m=s*u,x=a*h,p=a*u,g=o*u,v=l*c,S=l*h,M=l*u,w=n.x,b=n.y,_=n.z;return r[0]=(1-(x+g))*w,r[1]=(d+M)*w,r[2]=(m-S)*w,r[3]=0,r[4]=(d-M)*b,r[5]=(1-(f+g))*b,r[6]=(p+v)*b,r[7]=0,r[8]=(m+S)*_,r[9]=(p-v)*_,r[10]=(1-(f+x))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Eo.set(r[0],r[1],r[2]).length(),o=Eo.set(r[4],r[5],r[6]).length(),l=Eo.set(r[8],r[9],r[10]).length();s<0&&(a=-a),yr.copy(this);let c=1/a,h=1/o,u=1/l;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=h,yr.elements[5]*=h,yr.elements[6]*=h,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,e.setFromRotationMatrix(yr),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=rr,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r),m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===rr)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Go)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=rr,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r),m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===rr)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===Go)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Au.prototype.isMatrix4=!0;var ge=Au,Eo=new V,yr=new ge,By=new V(0,0,0),ky=new V(1,1,1),Gs=new V,ph=new V,Hi=new V,fg=new ge,dg=new Ve,Xi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dg.setFromEuler(this),this.setFromQuaternion(dg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zy=0,pg=new V,Ao=new Ve,ds=new ge,mh=new V,Nl=new V,Hy=new V,Gy=new Ve,mg=new V(1,0,0),gg=new V(0,1,0),_g=new V(0,0,1),xg={type:"added"},Vy={type:"removed"},Ro={type:"childadded",child:null},Ld={type:"childremoved",child:null},Dd=!0,Nd=!0,hi=class i extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Xi,n=new Ve,r=new V(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ge},normalMatrix:{value:new ye}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Dd,this.matrixWorldAutoUpdate=Nd,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.multiply(Ao),this}rotateOnWorldAxis(t,e){return Ao.setFromAxisAngle(t,e),this.quaternion.premultiply(Ao),this}rotateX(t){return this.rotateOnAxis(mg,t)}rotateY(t){return this.rotateOnAxis(gg,t)}rotateZ(t){return this.rotateOnAxis(_g,t)}translateOnAxis(t,e){return pg.copy(t).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mg,t)}translateY(t){return this.translateOnAxis(gg,t)}translateZ(t){return this.translateOnAxis(_g,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mh.copy(t):mh.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Nl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Nl,mh,this.up):ds.lookAt(mh,Nl,this.up),this.quaternion.setFromRotationMatrix(ds),r&&(ds.extractRotation(r.matrixWorld),Ao.setFromRotationMatrix(ds),this.quaternion.premultiply(Ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xg),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vy),Ld.child=t,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xg),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,t,Hy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nl,Gy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nd=t}};hi.DEFAULT_UP=new V(0,1,0);var Ue=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wy={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wy)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},U_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Ud(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ne.workingColorSpace){if(t=Ly(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Ud(a,s,t+1/3),this.g=Ud(a,s,t),this.b=Ud(a,s,t-1/3)}return Ne.colorSpaceToWorking(this,r),this}setStyle(t,e=On){function n(s){s!==void 0&&parseFloat(s)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=U_[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Ne.workingToColorSpace(li.copy(this),t),Math.round(Ce(li.r*255,0,255))*65536+Math.round(Ce(li.g*255,0,255))*256+Math.round(Ce(li.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(li.copy(this),e);let n=li.r,r=li.g,s=li.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=On){Ne.workingToColorSpace(li.copy(this),t);let e=li.r,n=li.g,r=li.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Mr),this.setHSL(Mr.h+t,Mr.s+e,Mr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mr),t.getHSL(wa),Mr.s===0&&(Mr.h=wa.h),wa.s===0&&(wa.h=Mr.h);let n=Ad(Mr.h,wa.h,e),r=Ad(Mr.s,wa.s,e),s=Ad(Mr.l,wa.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new le;le.NAMES=U_;var Pa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sr=new V,ps=new V,Fd=new V,ms=new V,Co=new V,Po=new V,vg=new V,Od=new V,Bd=new V,kd=new V,zd=new Fe,Hd=new Fe,Gd=new Fe,Jl=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Sr.subVectors(t,e),r.cross(Sr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Sr.subVectors(r,e),ps.subVectors(n,e),Fd.subVectors(t,e);let a=Sr.dot(Sr),o=Sr.dot(ps),l=Sr.dot(Fd),c=ps.dot(ps),h=ps.dot(Fd),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ms.x),l.addScaledVector(a,ms.y),l.addScaledVector(o,ms.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return zd.setScalar(0),Hd.setScalar(0),Gd.setScalar(0),zd.fromBufferAttribute(t,e),Hd.fromBufferAttribute(t,n),Gd.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(zd,s.x),a.addScaledVector(Hd,s.y),a.addScaledVector(Gd,s.z),a}static isFrontFacing(t,e,n,r){return Sr.subVectors(n,e),ps.subVectors(t,e),Sr.cross(ps).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sr.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Sr.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;Co.subVectors(r,n),Po.subVectors(s,n),Od.subVectors(t,n);let l=Co.dot(Od),c=Po.dot(Od);if(l<=0&&c<=0)return e.copy(n);Bd.subVectors(t,r);let h=Co.dot(Bd),u=Po.dot(Bd);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Co,a);kd.subVectors(t,s);let d=Co.dot(kd),m=Po.dot(kd);if(m>=0&&d<=m)return e.copy(s);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Po,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return vg.subVectors(s,r),o=(u-h)/(u-h+(d-m)),e.copy(r).addScaledVector(vg,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Co,a).addScaledVector(Po,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tr=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(br.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(br.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=br.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,br):br.fromBufferAttribute(s,a),br.applyMatrix4(t.matrixWorld),this.expandByPoint(br);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gh.copy(n.boundingBox)),gh.applyMatrix4(t.matrixWorld),this.union(gh)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,br),br.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ul),_h.subVectors(this.max,Ul),Io.subVectors(t.a,Ul),Lo.subVectors(t.b,Ul),Do.subVectors(t.c,Ul),!Vd(Xy,Io,Lo,Do,_h)))return!1;Vs.subVectors(Lo,Io),Ws.subVectors(Do,Lo),Ea.subVectors(Io,Do);let e=[0,-Vs.z,Vs.y,0,-Ws.z,Ws.y,0,-Ea.z,Ea.y,Vs.z,0,-Vs.x,Ws.z,0,-Ws.x,Ea.z,0,-Ea.x,-Vs.y,Vs.x,0,-Ws.y,Ws.x,0,-Ea.y,Ea.x,0];return Vd(e,Io,Lo,Do,_h)?(xh.crossVectors(Vs,Ws),e=[xh.x,xh.y,xh.z],Vd(e,Io,Lo,Do,_h)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,br).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(br).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new V,new V,new V,new V,new V,new V,new V,new V],br=new V,gh=new Tr,Io=new V,Lo=new V,Do=new V,Vs=new V,Ws=new V,Ea=new V,Ul=new V,_h=new V,xh=new V,Aa=new V,Xy=[1,0,0,0,1,0,0,0,1];function Vd(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Aa.fromArray(i,s);let o=r.x*Math.abs(Aa.x)+r.y*Math.abs(Aa.y)+r.z*Math.abs(Aa.z),l=t.dot(Aa),c=e.dot(Aa),h=n.dot(Aa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dn=new V,vh=new Mt,qy=0,ze=class extends Vr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=P_,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=t!==void 0?zp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vh.fromBufferAttribute(this,e),vh.applyMatrix3(t),this.setXY(e,vh.x,vh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dy(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ny(t,this.array)}};var qs=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yo=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yy=new Tr,Fl=new V,Wd=new V,Ri=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yy.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fl.subVectors(t,this.center);let e=Fl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Fl,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fl.copy(t.center).add(Wd)),this.expandByPoint(Fl.copy(t.center).sub(Wd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zy=0,ir=new ge,Xd=new hi,No=new V,Gi=new Tr,Ol=new Tr,Or=new V,yh=new V,Mh=new V,$e=class i extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cy(t)?Yo:qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ye().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ir.makeRotationFromQuaternion(t),this.applyMatrix4(ir),this}rotateX(t){return ir.makeRotationX(t),this.applyMatrix4(ir),this}rotateY(t){return ir.makeRotationY(t),this.applyMatrix4(ir),this}rotateZ(t){return ir.makeRotationZ(t),this.applyMatrix4(ir),this}translate(t,e,n){return ir.makeTranslation(t,e,n),this.applyMatrix4(ir),this}scale(t,e,n){return ir.makeScale(t,e,n),this.applyMatrix4(ir),this}lookAt(t){return Xd.lookAt(t),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Gi.setFromBufferAttribute(s),this.morphTargetsRelative?(yh.addVectors(this.boundingBox.min,Gi.min),Mh.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(yh),this.boundingBox.expandByPoint(Mh)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Gi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Ol.setFromBufferAttribute(o),this.morphTargetsRelative?(yh.addVectors(Gi.min,Ol.min),Mh.addVectors(Gi.max,Ol.max),Gi.expandByPoint(yh),Gi.expandByPoint(Mh)):(Gi.expandByPoint(Ol.min),Gi.expandByPoint(Ol.max))}Gi.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Or.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Or));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Or.fromBufferAttribute(o,c),l&&(No.fromBufferAttribute(t,c),Or.add(No)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new V,l[P]=new V;let h=new V,u=new V,f=new V,d=new Mt,m=new Mt,x=new Mt,p=new V,g=new V;function v(P,A,E){c[P]=c[A]=c[E]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,A),x.fromBufferAttribute(s,E),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let T=1/(m.x*x.y-x.x*m.y);isFinite(T)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(T),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(T),o[P].add(p),o[A].add(p),o[E].add(p),l[P].add(g),l[A].add(g),l[E].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,A=S.length;P<A;++P){let E=S[P],T=E.start,I=E.count;for(let D=T,N=Math.min(t.count,T+I);D<N;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new V,w=new V,b=new V,_=new V;function y(P){b.fromBufferAttribute(r,P),_.copy(b);let A=o[P];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,A);let T=w.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,T)}for(let P=0,A=n.count;P<A;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Or.fromBufferAttribute(t,e),Or.normalize(),t.setXYZ(e,Or.x,Or.y,Or.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ze(f,h,u)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qd=new V,$y=new V,Jy=new ye,Vi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=qd.subVectors(n,e).cross($y.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(qd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jy.getNormalMatrix(t),r=this.coplanarPoint(qd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ky=0,ys=class extends Vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=nl,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xp,this.blendDst=vp,this.blendEquation=Wa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qh,this.stencilZFail=qh,this.stencilZPass=qh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _s=new V,Yd=new V,Sh=new V,bh=new V,Ia=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Yd.copy(t).add(e).multiplyScalar(.5),Sh.copy(e).sub(t).normalize(),bh.copy(this.origin).sub(Yd);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Sh),o=bh.dot(this.direction),l=-bh.dot(Sh),c=bh.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yd).addScaledVector(Sh,f),d}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),r=_s.dot(_s)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,y,P,A,E,T,I,D,N,O,H,Y;if(M>=w&&M>=b?(P=l,T=u,N=m,Y=g,l>=0?(_=c,y=h,A=f,E=d,I=x,D=p,O=v,H=S):(_=h,y=c,A=d,E=f,I=p,D=x,O=S,H=v)):w>=b?(P=c,T=f,N=x,Y=v,c>=0?(_=h,y=l,A=d,E=u,I=p,D=m,O=S,H=g):(_=l,y=h,A=u,E=d,I=m,D=p,O=g,H=S)):(P=h,T=d,N=p,Y=S,h>=0?(_=l,y=c,A=u,E=f,I=m,D=x,O=g,H=v):(_=c,y=l,A=f,E=u,I=x,D=m,O=v,H=g)),P===0)return null;let B=_/P,W=y/P,tt=1/P,K=A-B*T,_t=E-W*T,X=I-B*N,et=D-W*N,lt=O-B*Y,gt=H-W*Y,Q=lt*et-gt*X,Ct=K*gt-_t*lt,de=X*_t-et*K;if(r){if(Q<0||Ct<0||de<0)return null}else if((Q<0||Ct<0||de<0)&&(Q>0||Ct>0||de>0))return null;let Ot=Q+Ct+de;if(Ot===0)return null;let re=tt*(Q*T+Ct*N+de*Y);return(Ot>0?re<0:re>0)?null:this.at(re/Ot,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yg=new ge,Ra=new Ia,Th=new Ri,Mg=new V,wh=new V,Eh=new V,Ah=new V,Sg=new V,bg=new V,Tg=new V,Rh=new Mt,Ch=new Mt,Ph=new Mt,Zd=new Fe,Ih=new Fe,wg=new V,Lh=new V,Te=class extends hi{constructor(t=new $e,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],o=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Ih.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Zd.fromBufferAttribute(a[c],e),o?Ih.addScaledVector(Zd,u):Ih.addScaledVector(Zd.sub(n),u))}n.add(Ih)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Th.copy(n.boundingSphere),Th.applyMatrix4(s),Ra.copy(t.ray).recast(t.near),!(Th.containsPoint(Ra.origin)===!1&&(Ra.intersectSphere(Th,Mg)===null||Ra.origin.distanceToSquared(Mg)>(t.far-t.near)**2))&&(yg.copy(s).invert(),Ra.copy(t.ray).applyMatrix4(yg),!(n.boundingBox!==null&&Ra.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ra)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,w=S;M<w;M+=3){let b=o.getX(M),_=o.getX(M+1),y=o.getX(M+2);r=Dh(this,g,t,n,c,h,u,b,_,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);r=Dh(this,a,t,n,c,h,u,v,S,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,w=S;M<w;M+=3){let b=M,_=M+1,y=M+2;r=Dh(this,g,t,n,c,h,u,b,_,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=p,S=p+1,M=p+2;r=Dh(this,a,t,n,c,h,u,v,S,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function Qy(i,t,e,n,r,s,a,o){let l;if(t.side===Bn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===qr,o),l===null)return null;Lh.copy(o),Lh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lh);return c<e.near||c>e.far?null:{distance:c,point:Lh.clone(),object:i}}function Dh(i,t,e,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,wh),i.getVertexAttribute("position",l,Eh),i.getVertexAttribute("position",c,Ah);let h=Qy(i,t,e,n,wh,Eh,Ah,wg);if(h){let u=new V;Jl.getBarycoord(wg,wh,Eh,Ah,u),r&&(i.getVertexAttribute("uv",o,Rh),i.getVertexAttribute("uv",l,Ch),i.getVertexAttribute("uv",c,Ph),h.uv=new Mt().addScaledVector(Rh,u.x).addScaledVector(Ch,u.y).addScaledVector(Ph,u.z)),s&&(i.getVertexAttribute("uv1",o,Rh),i.getVertexAttribute("uv1",l,Ch),i.getVertexAttribute("uv1",c,Ph),h.uv1=new Mt().addScaledVector(Rh,u.x).addScaledVector(Ch,u.y).addScaledVector(Ph,u.z)),a&&(i.getVertexAttribute("normal",o,Sg),i.getVertexAttribute("normal",l,bg),i.getVertexAttribute("normal",c,Tg),h.normal=new V().addScaledVector(Sg,u.x).addScaledVector(bg,u.y).addScaledVector(Tg,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};Jl.getNormal(wh,Eh,Ah,f.normal),h.face=f,h.barycoord=u}return h}var Bl=new Fe,Eg=new Fe,Ag=new Fe,Rg=new Fe,kl=new Fe,Nh=new V,$d=new Ri,Cg=new ge,Jd=new Ia,Kl=class extends Te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ep,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tr),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Nh),this.boundingBox.expandByPoint(Nh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Nh),this.boundingSphere.expandByPoint(Nh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$d.copy(this.boundingSphere),$d.applyMatrix4(r),t.ray.intersectsSphere($d)!==!1&&(Cg.copy(r).invert(),Jd.copy(t.ray).applyMatrix4(Cg),!(this.boundingBox!==null&&Jd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Jd)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(kl.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,kl),n.x=kl.x,n.y=kl.y,n.z=kl.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Fe,e=this.geometry.attributes.skinWeight;for(let n=0,r=e.count;n<r;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ep?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y_?this.bindMatrixInverse.copy(this.bindMatrix).invert():he("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,r=this.geometry;Eg.fromBufferAttribute(r.attributes.skinIndex,t),Ag.fromBufferAttribute(r.attributes.skinWeight,t),e.isVector4?(Bl.copy(e),e.set(0,0,0,0)):(Bl.set(e.x,e.y,e.z,1),e.set(0,0,0)),Bl.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Ag.getComponent(s);if(a!==0){let o=Eg.getComponent(s);Rg.copy(Bl).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Rg,a)}}return e.isVector4&&(e.w=Bl.w),e.applyMatrix4(this.bindMatrixInverse)}},Zo=class extends hi{constructor(){super(),this.isBone=!0,this.type="Bone"}},$o=class extends Si{constructor(t=null,e=1,n=1,r,s,a,o,l,c=vn,h=vn,u,f){super(null,a,o,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pg=new ge,jy=new ge,Ql=class i{constructor(t=[],e=[]){this.uuid=Za(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){he("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ge;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:jy;Pg.multiplyMatrices(o,e[s]),Pg.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new $o(e,t,t,or,ui);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,r=t.bones.length;n<r;n++){let s=t.bones[n],a=e[s];a===void 0&&(he("Skeleton: No bone found with UUID:",s),a=new Zo),this.bones.push(a),this.boneInverses.push(new ge().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let r=0,s=e.length;r<s;r++){let a=e[r];t.bones.push(a.uuid);let o=n[r];t.boneInverses.push(o.toArray())}return t}},Ys=class extends ze{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Uo=new ge,Ig=new ge,Uh=[],Lg=new Tr,tM=new ge,zl=new Te,Hl=new Ri,Wr=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,tM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Lg.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(Lg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Hl.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Hl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(zl.geometry=this.geometry,zl.material=this.material,zl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hl.copy(this.boundingSphere),Hl.applyMatrix4(n),t.ray.intersectsSphere(Hl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Uo),Ig.multiplyMatrices(n,Uo),zl.matrixWorld=Ig,zl.raycast(t,Uh);for(let a=0,o=Uh.length;a<o;a++){let l=Uh[a];l.instanceId=s,l.object=this,e.push(l)}Uh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(r*this.count),r,this.count,Lu,ui));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ca=new Ri,eM=new Mt(.5,.5),Fh=new V,Zs=class{constructor(t=new Vi,e=new Vi,n=new Vi,r=new Vi,s=new Vi,a=new Vi){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=rr,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],p=s[10],g=s[11],v=s[12],S=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-a,d-h,g-m,w-v).normalize(),r[1].setComponents(c+a,d+h,g+m,w+v).normalize(),r[2].setComponents(c+o,d+u,g+x,w+S).normalize(),r[3].setComponents(c-o,d-u,g-x,w-S).normalize(),n)r[4].setComponents(l,f,p,M).normalize(),r[5].setComponents(c-l,d-f,g-p,w-M).normalize();else if(r[4].setComponents(c-l,d-f,g-p,w-M).normalize(),e===rr)r[5].setComponents(c+l,d+f,g+p,w+M).normalize();else if(e===Go)r[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ca.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ca.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ca)}intersectsSprite(t){Ca.center.set(0,0,0);let e=eM.distanceTo(t.center);return Ca.radius=.7071067811865476+e,Ca.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ca)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Fh.x=r.normal.x>0?t.max.x:t.min.x,Fh.y=r.normal.y>0?t.max.y:t.min.y,Fh.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dg=new ge,au=class i{constructor(){this.coordinateSystem=rr,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Dg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Zs),n[r].setFromProjectionMatrix(Dg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Zs),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ou=class extends ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ng=new ge,ap=new Ia,Oh=new Ri,Bh=new V,La=class extends hi{constructor(t=new $e,e=new ou){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oh.copy(n.boundingSphere),Oh.applyMatrix4(r),Oh.radius+=s,t.ray.intersectsSphere(Oh)===!1)return;Ng.copy(r).invert(),ap.copy(t.ray).applyMatrix4(Ng);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let p=c.getX(m);Bh.fromBufferAttribute(u,p),Ug(Bh,p,l,r,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)Bh.fromBufferAttribute(u,m),Ug(Bh,m,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ug(i,t,e,n,r,s,a){let o=ap.distanceSqToPoint(i);if(o<e){let l=new V;ap.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jl=class extends Si{constructor(t=[],e=Ss,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Da=class extends Si{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ms=class extends Si{constructor(t,e,n=Er,r,s,a,o=vn,l=vn,c,h=Gr,u=1){if(h!==Gr&&h!==Zr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tc=class extends Ms{constructor(t,e=Er,n=Ss,r,s,a=vn,o=vn,l,c=Gr){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ec=class extends Si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},en=class i extends $e{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,s,0),m("z","y","x",1,-1,n,e,-t,a,s,1),m("x","z","y",1,1,t,n,e,r,a,2),m("x","z","y",1,-1,t,n,-e,r,a,3),m("x","y","z",1,-1,t,e,n,r,s,4),m("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function m(x,p,g,v,S,M,w,b,_,y,P){let A=M/_,E=w/y,T=M/2,I=w/2,D=b/2,N=_+1,O=y+1,H=0,Y=0,B=new V;for(let W=0;W<O;W++){let tt=W*E-I;for(let K=0;K<N;K++){let _t=K*A-T;B[x]=_t*v,B[p]=tt*S,B[g]=D,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(K/_),u.push(1-W/y),H+=1}}for(let W=0;W<y;W++)for(let tt=0;tt<_;tt++){let K=f+tt+N*W,_t=f+tt+N*(W+1),X=f+(tt+1)+N*(W+1),et=f+(tt+1)+N*W;l.push(K,_t,et),l.push(_t,X,et),Y+=6}o.addGroup(d,Y,P),d+=Y,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nc=class i extends $e{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+s,x=r+1,p=new V,g=new V;for(let v=0;v<=m;v++){let S=0,M=0,w=0,b=0;if(v<=n){let P=v/n,A=P*Math.PI/2;M=-h-t*Math.cos(A),w=t*Math.sin(A),b=-t*Math.cos(A),S=P*u}else if(v<=n+s){let P=(v-n)/s;M=-h+P*e,w=t,b=0,S=u+P*f}else{let P=(v-n-s)/n,A=P*Math.PI/2;M=h+t*Math.sin(A),w=t*Math.cos(A),b=t*Math.sin(A),S=u+f+P*u}let _=Math.max(0,Math.min(1,S/d)),y=0;v===0?y=-.5/r:v===m&&(y=.5/r);for(let P=0;P<=r;P++){let A=P/r,E=A*Math.PI*2,T=Math.sin(E),I=Math.cos(E);g.x=-w*I,g.y=M,g.z=w*T,o.push(g.x,g.y,g.z),p.set(-w*I,b,w*T),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+y,_)}if(v>0){let P=(v-1)*x;for(let A=0;A<r;A++){let E=P+A,T=P+A+1,I=v*x+A,D=v*x+A+1;a.push(E,T,I),a.push(T,D,I)}}}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sr=class i extends $e{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new V,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xn=class i extends $e{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function v(){let M=new V,w=new V,b=0,_=(e-t)/n;for(let y=0;y<=s;y++){let P=[],A=y/s,E=A*(e-t)+t;for(let T=0;T<=r;T++){let I=T/r,D=I*l+o,N=Math.sin(D),O=Math.cos(D);w.x=E*N,w.y=-A*n+p,w.z=E*O,u.push(w.x,w.y,w.z),M.set(N,_,O).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-A),P.push(m++)}x.push(P)}for(let y=0;y<r;y++)for(let P=0;P<s;P++){let A=x[P][y],E=x[P+1][y],T=x[P+1][y+1],I=x[P][y+1];(t>0||P!==0)&&(h.push(A,E,I),b+=3),(e>0||P!==s-1)&&(h.push(E,T,I),b+=3)}c.addGroup(g,b,0),g+=b}function S(M){let w=m,b=new Mt,_=new V,y=0,P=M===!0?t:e,A=M===!0?1:-1;for(let T=1;T<=r;T++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),m++;let E=m;for(let T=0;T<=r;T++){let D=T/r*l+o,N=Math.cos(D),O=Math.sin(D);_.x=P*O,_.y=p*A,_.z=P*N,u.push(_.x,_.y,_.z),f.push(0,A,0),b.x=N*.5+.5,b.y=O*.5*A+.5,d.push(b.x,b.y),m++}for(let T=0;T<r;T++){let I=w+T,D=E+T;M===!0?h.push(D,D+1,I):h.push(D+1,D,I),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class i extends Xn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(a-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Mt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,r=[],s=[],a=[],o=new V,l=new ge;for(let d=0;d<=t;d++){let m=d/t;r[d]=this.getTangentAt(m,new V)}s[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ce(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Ce(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jo=class extends qi{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lu=class extends Jo{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hp(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Fg=new V,Og=new V,Kd=new Hp,Qd=new Hp,jd=new Hp,Ko=class extends qi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new V){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(Og.subVectors(r[0],r[1]).add(r[0]),c=Og);let u=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Fg.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Fg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Kd.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,p),Qd.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,p),jd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qd.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),jd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Kd.calc(l),Qd.calc(l),jd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new V().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bg(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function nM(i,t){let e=1-i;return e*e*t}function iM(i,t){return 2*(1-i)*i*t}function rM(i,t){return i*i*t}function Vl(i,t,e,n){return nM(i,t)+iM(i,e)+rM(i,n)}function sM(i,t){let e=1-i;return e*e*e*t}function aM(i,t){let e=1-i;return 3*e*e*i*t}function oM(i,t){return 3*(1-i)*i*i*t}function lM(i,t){return i*i*i*t}function Wl(i,t,e,n,r){return sM(i,t)+aM(i,e)+oM(i,n)+lM(i,r)}var ic=class extends qi{constructor(t=new Mt,e=new Mt,n=new Mt,r=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Mt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Wl(t,r.x,s.x,a.x,o.x),Wl(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cu=class extends qi{constructor(t=new V,e=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new V){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Wl(t,r.x,s.x,a.x,o.x),Wl(t,r.y,s.y,a.y,o.y),Wl(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rc=class extends qi{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hu=class extends qi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends qi{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Vl(t,r.x,s.x,a.x),Vl(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends qi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Vl(t,r.x,s.x,a.x),Vl(t,r.y,s.y,a.y),Vl(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Bg(o,l.x,c.x,h.x,u.x),Bg(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Mt().fromArray(r))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:lu,CatmullRomCurve3:Ko,CubicBezierCurve:ic,CubicBezierCurve3:cu,EllipseCurve:Jo,LineCurve:rc,LineCurve3:hu,QuadraticBezierCurve:sc,QuadraticBezierCurve3:ac,SplineCurve:oc}),fu=class extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new uu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ci=class extends fu{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new rc(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new sc(this.currentPoint.clone(),new Mt(t,e),new Mt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ic(this.currentPoint.clone(),new Mt(t,e),new Mt(n,r),new Mt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new Jo(t,e,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ar=class extends Ci{constructor(t){super(t),this.uuid=Za(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Ci().fromJSON(r))}return this}};function cM(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=F_(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=pM(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<r;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return lc(s,a,e,o,l,c,0),a}function F_(i,t,e,n,r){let s;if(r===wM(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=kg(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=kg(a/n|0,i[a],i[a+1],s);return s&&Qo(s,s.next)&&(hc(s),s=s.next),s}function Ua(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qo(e,e.next)||xn(e.prev,e,e.next)===0)){if(hc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lc(i,t,e,n,r,s,a){if(!i)return;!a&&s&&vM(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?uM(i,n,r,s):hM(i)){t.push(l.i,i.i,c.i),hc(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fM(Ua(i),t),lc(i,t,e,n,r,s,2)):a===2&&dM(i,t,e,n,r,s):lc(Ua(i),t,e,n,r,s,1);break}}}function hM(i){let t=i.prev,e=i,n=i.next;if(xn(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Gl(r,o,s,l,a,c,m.x,m.y)&&xn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function uM(i,t,e,n){let r=i.prev,s=i,a=i.next;if(xn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),g=op(d,m,t,e,n),v=op(x,p,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=p&&S!==r&&S!==a&&Gl(o,h,l,u,c,f,S.x,S.y)&&xn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==r&&M!==a&&Gl(o,h,l,u,c,f,M.x,M.y)&&xn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=p&&S!==r&&S!==a&&Gl(o,h,l,u,c,f,S.x,S.y)&&xn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==r&&M!==a&&Gl(o,h,l,u,c,f,M.x,M.y)&&xn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fM(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Qo(n,r)&&B_(n,e,e.next,r)&&cc(n,r)&&cc(r,n)&&(t.push(n.i,e.i,r.i),hc(e),hc(e.next),e=i=r),e=e.next}while(e!==i);return Ua(e)}function dM(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&SM(a,o)){let l=k_(a,o);a=Ua(a,a.next),l=Ua(l,l.next),lc(a,t,e,n,r,s,0),lc(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function pM(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=F_(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(MM(c))}r.sort(mM);for(let s=0;s<r.length;s++)e=gM(r[s],e);return e}function mM(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function gM(i,t){let e=_M(i,t);if(!e)return t;let n=k_(e,i);return Ua(n,n.next),Ua(e,e.next)}function _M(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(Qo(i,e))return e;do{if(Qo(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&O_(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);cc(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&xM(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function xM(i,t){return xn(i.prev,i,t.prev)<0&&xn(t.next,i,i.next)<0}function vM(i,t,e,n){let r=i;do r.z===0&&(r.z=op(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,yM(r)}function yM(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function op(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function MM(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function O_(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Gl(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&O_(i,t,e,n,r,s,a,o)}function SM(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bM(i,t)&&(cc(i,t)&&cc(t,i)&&TM(i,t)&&(xn(i.prev,i,t.prev)||xn(i,t.prev,t))||Qo(i,t)&&xn(i.prev,i,i.next)>0&&xn(t.prev,t,t.next)>0)}function xn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qo(i,t){return i.x===t.x&&i.y===t.y}function B_(i,t,e,n){let r=zh(xn(i,t,e)),s=zh(xn(i,t,n)),a=zh(xn(e,n,i)),o=zh(xn(e,n,t));return!!(r!==s&&a!==o||r===0&&kh(i,e,t)||s===0&&kh(i,n,t)||a===0&&kh(e,i,n)||o===0&&kh(e,t,n))}function kh(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zh(i){return i>0?1:i<0?-1:0}function bM(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&B_(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cc(i,t){return xn(i.prev,i,i.next)<0?xn(i,t,i.next)>=0&&xn(i,i.prev,t)>=0:xn(i,t,i.prev)<0||xn(i,i.next,t)<0}function TM(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function k_(i,t){let e=lp(i.i,i.x,i.y),n=lp(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kg(i,t,e,n){let r=lp(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function hc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lp(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wM(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var cp=class{static triangulate(t,e,n=2){return cM(t,e,n)}},Hr=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];zg(t),Hg(n,t);let a=t.length;e.forEach(zg);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,Hg(n,e[l]);let o=cp.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function zg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fa=class i extends $e{constructor(t=new ar([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Me(r,3)),this.setAttribute("uv",new Me(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:EM,S,M=!1,w,b,_,y;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,nt),b=new V,_=new V,y=new V}f||(p=0,d=0,m=0,x=0);let P=o.extractPoints(c),A=P.shape,E=P.holes;!Hr.isClockWise(A)&&(A=A.reverse());for(let nt=0,yt=E.length;nt<yt;nt++){let St=E[nt];Hr.isClockWise(St)&&(E[nt]=St.reverse())}function I(nt){let St=10000000000000001e-36,j=nt[0];for(let q=1;q<=nt.length;q++){let pt=q%nt.length,xt=nt[pt],ie=xt.x-j.x,jt=xt.y-j.y,mt=ie*ie+jt*jt,U=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(j.x),Math.abs(j.y)),te=St*U*U;if(mt<=te){nt.splice(pt,1),q--;continue}j=xt}}I(A),E.forEach(I);let D=E.length,N=A;for(let nt=0;nt<D;nt++){let yt=E[nt];A=A.concat(yt)}function O(nt,yt,St){return yt||ue("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(yt,St)}let H=A.length;function Y(nt,yt,St){let j,q,pt,xt=nt.x-yt.x,ie=nt.y-yt.y,jt=St.x-nt.x,mt=St.y-nt.y,U=xt*xt+ie*ie,te=xt*mt-ie*jt;if(Math.abs(te)>Number.EPSILON){let Jt=Math.sqrt(U),pe=Math.sqrt(jt*jt+mt*mt),Tt=yt.x-ie/Jt,me=yt.y+xt/Jt,Yt=St.x-mt/pe,oe=St.y+jt/pe,L=((Yt-Tt)*mt-(oe-me)*jt)/(xt*mt-ie*jt);j=Tt+xt*L-nt.x,q=me+ie*L-nt.y;let R=j*j+q*q;if(R<=2)return new Mt(j,q);pt=Math.sqrt(R/2)}else{let Jt=!1;xt>Number.EPSILON?jt>Number.EPSILON&&(Jt=!0):xt<-Number.EPSILON?jt<-Number.EPSILON&&(Jt=!0):Math.sign(ie)===Math.sign(mt)&&(Jt=!0),Jt?(j=-ie,q=xt,pt=Math.sqrt(U)):(j=xt,q=ie,pt=Math.sqrt(U/2))}return new Mt(j/pt,q/pt)}let B=[];for(let nt=0,yt=N.length,St=yt-1,j=nt+1;nt<yt;nt++,St++,j++)St===yt&&(St=0),j===yt&&(j=0),B[nt]=Y(N[nt],N[St],N[j]);let W=[],tt,K=B.concat();for(let nt=0,yt=D;nt<yt;nt++){let St=E[nt];tt=[];for(let j=0,q=St.length,pt=q-1,xt=j+1;j<q;j++,pt++,xt++)pt===q&&(pt=0),xt===q&&(xt=0),tt[j]=Y(St[j],St[pt],St[xt]);W.push(tt),K=K.concat(tt)}let _t;if(p===0)_t=Hr.triangulateShape(N,E);else{let nt=[],yt=[];for(let St=0;St<p;St++){let j=St/p,q=d*Math.cos(j*Math.PI/2),pt=m*Math.sin(j*Math.PI/2)+x;for(let xt=0,ie=N.length;xt<ie;xt++){let jt=O(N[xt],B[xt],pt);Ct(jt.x,jt.y,-q),j===0&&nt.push(jt)}for(let xt=0,ie=D;xt<ie;xt++){let jt=E[xt];tt=W[xt];let mt=[];for(let U=0,te=jt.length;U<te;U++){let Jt=O(jt[U],tt[U],pt);Ct(Jt.x,Jt.y,-q),j===0&&mt.push(Jt)}j===0&&yt.push(mt)}}_t=Hr.triangulateShape(nt,yt)}let X=_t.length,et=m+x;for(let nt=0;nt<H;nt++){let yt=f?O(A[nt],K[nt],et):A[nt];M?(_.copy(w.normals[0]).multiplyScalar(yt.x),b.copy(w.binormals[0]).multiplyScalar(yt.y),y.copy(S[0]).add(_).add(b),Ct(y.x,y.y,y.z)):Ct(yt.x,yt.y,0)}for(let nt=1;nt<=h;nt++)for(let yt=0;yt<H;yt++){let St=f?O(A[yt],K[yt],et):A[yt];M?(_.copy(w.normals[nt]).multiplyScalar(St.x),b.copy(w.binormals[nt]).multiplyScalar(St.y),y.copy(S[nt]).add(_).add(b),Ct(y.x,y.y,y.z)):Ct(St.x,St.y,u/h*nt)}for(let nt=p-1;nt>=0;nt--){let yt=nt/p,St=d*Math.cos(yt*Math.PI/2),j=m*Math.sin(yt*Math.PI/2)+x;for(let q=0,pt=N.length;q<pt;q++){let xt=O(N[q],B[q],j);Ct(xt.x,xt.y,u+St)}for(let q=0,pt=E.length;q<pt;q++){let xt=E[q];tt=W[q];for(let ie=0,jt=xt.length;ie<jt;ie++){let mt=O(xt[ie],tt[ie],j);M?Ct(mt.x,mt.y+S[h-1].y,S[h-1].x+St):Ct(mt.x,mt.y,u+St)}}}lt(),gt();function lt(){let nt=r.length/3;if(f){let yt=0,St=H*yt;for(let j=0;j<X;j++){let q=_t[j];de(q[2]+St,q[1]+St,q[0]+St)}yt=h+p*2,St=H*yt;for(let j=0;j<X;j++){let q=_t[j];de(q[0]+St,q[1]+St,q[2]+St)}}else{for(let yt=0;yt<X;yt++){let St=_t[yt];de(St[2],St[1],St[0])}for(let yt=0;yt<X;yt++){let St=_t[yt];de(St[0]+H*h,St[1]+H*h,St[2]+H*h)}}n.addGroup(nt,r.length/3-nt,0)}function gt(){let nt=r.length/3,yt=0;Q(N,yt),yt+=N.length;for(let St=0,j=E.length;St<j;St++){let q=E[St];Q(q,yt),yt+=q.length}n.addGroup(nt,r.length/3-nt,1)}function Q(nt,yt){let St=nt.length;for(;--St>=0;){let j=St,q=St-1;q<0&&(q=nt.length-1);for(let pt=0,xt=h+p*2;pt<xt;pt++){let ie=H*pt,jt=H*(pt+1),mt=yt+j+ie,U=yt+q+ie,te=yt+q+jt,Jt=yt+j+jt;Ot(mt,U,te,Jt)}}}function Ct(nt,yt,St){l.push(nt),l.push(yt),l.push(St)}function de(nt,yt,St){re(nt),re(yt),re(St);let j=r.length/3,q=v.generateTopUV(n,r,j-3,j-2,j-1);Vt(q[0]),Vt(q[1]),Vt(q[2])}function Ot(nt,yt,St,j){re(nt),re(yt),re(j),re(yt),re(St),re(j);let q=r.length/3,pt=v.generateSideWallUV(n,r,q-6,q-3,q-2,q-1);Vt(pt[0]),Vt(pt[1]),Vt(pt[3]),Vt(pt[1]),Vt(pt[2]),Vt(pt[3])}function re(nt){r.push(l[nt*3+0]),r.push(l[nt*3+1]),r.push(l[nt*3+2])}function Vt(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return AM(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new uu[r.type]().fromJSON(r)),new i(n,t.options)}},EM={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Mt(s,a),new Mt(o,l),new Mt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[r*3],d=t[r*3+1],m=t[r*3+2],x=t[s*3],p=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-u),new Mt(f,1-m),new Mt(x,1-g)]:[new Mt(o,1-l),new Mt(h,1-u),new Mt(d,1-m),new Mt(p,1-g)]}};function AM(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Oa=class i extends $e{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ce(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new V,f=new Mt,d=new V,m=new V,x=new V,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=e;v++){let S=n+v*h*r,M=Math.sin(S),w=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*w,a.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),o.push(f.x,f.y);let _=l[3*b+0]*M,y=l[3*b+1],P=l[3*b+0]*w;c.push(_,y,P)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,w=M,b=M+t.length,_=M+t.length+1,y=M+1;s.push(w,b,y),s.push(_,y,b)}this.setIndex(s),this.setAttribute("position",new Me(a,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pe=class i extends $e{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*f-a;for(let S=0;S<c;S++){let M=S*u-s;m.push(M,-v,0),x.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,M=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;d.push(S,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $s=class i extends $e{constructor(t=new ar([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(s,3)),this.setAttribute("uv",new Me(a,2));function c(h){let u=r.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Hr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];Hr.isClockWise(v)===!0&&(m[p]=v.reverse())}let x=Hr.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];d=d.concat(v)}for(let p=0,g=d.length;p<g;p++){let v=d[p];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=x.length;p<g;p++){let v=x[p],S=v[0]+u,M=v[1]+u,w=v[2]+u;n.push(S,M,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return RM(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function RM(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}var Ba=class i extends $e{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,f=new V,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=a+S*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){let P=y/e,A=r+P*s;u.x=-b*Math.cos(A),u.y=w,u.z=b*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(P+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&d.push(S,M,b),(g!==n-1||l<Math.PI)&&d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var uc=class i extends $e{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],h=[],u=[],f=new V,d=new V,m=new V;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let g=0;g<=r;g++){let v=g/r*s;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/r),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=r;p++){let g=(r+1)*x+p-1,v=(r+1)*(x-1)+p-1,S=(r+1)*(x-1)+p,M=(r+1)*x+p;l.push(g,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var fc=class i extends $e{constructor(t=new ac(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,l=new V,c=new Mt,h=new V,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(d,2));function x(){for(let S=0;S<e;S++)p(S);p(s===!1?e:0),v(),g()}function p(S){h=t.getPointAt(S/e,h);let M=a.normals[S],w=a.binormals[S];for(let b=0;b<=r;b++){let _=b/r*Math.PI*2,y=Math.sin(_),P=-Math.cos(_);l.x=P*M.x+y*w.x,l.y=P*M.y+y*w.y,l.z=P*M.z+y*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=r;M++){let w=(r+1)*(S-1)+(M-1),b=(r+1)*S+(M-1),_=(r+1)*S+M,y=(r+1)*(S-1)+M;m.push(w,b,y),m.push(b,_,y)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=r;M++)c.x=S/e,c.y=M/r,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new uu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function $a(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Gg(r))r.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Gg(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function fi(i){let t={};for(let e=0;e<i.length;e++){let n=$a(i[e]);for(let r in n)t[r]=n[r]}return t}function Gg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function CM(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var z_={clone:$a,merge:fi},PM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PM,this.fragmentShader=IM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$a(t.uniforms),this.uniformsGroups=CM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(r.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new V().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ye().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},du=class extends qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},un=class extends ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pu=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mu=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Js=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gu=class extends Js{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ip,endingEnd:ip}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rp:s=t,o=2*e-n;break;case sp:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rp:a=t,l=2*n-e;break;case sp:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(r-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+v*a[c+w]+S*a[l+w]+M*a[u+w];return s}},_u=class extends Js{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},xu=class extends Js{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},vu=class extends Js{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(r-e),x=1-m;for(let p=0;p!==o;++p)s[p]=a[c+p]*x+a[l+p]*m;return s}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=d*f+m*2,v=u[g],S=u[g+1],M=t*f+m*2,w=h[M],b=h[M+1],_=DM(n,e,v,w,r);s[m]=H_(_,x,S,b,p)}return s}};function H_(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function LM(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function DM(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=H_(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=LM(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Yi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Hh(t.settings)&&(n.settings={inTangents:Fo(t.settings.inTangents,Array),outTangents:Fo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _u(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xl:e=this.InterpolantFactoryMethodDiscrete;break;case eu:e=this.InterpolantFactoryMethodLinear;break;case Xh:e=this.InterpolantFactoryMethodSmooth;break;case np:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xl;case this.InterpolantFactoryMethodLinear:return eu;case this.InterpolantFactoryMethodSmooth:return Xh;case this.InterpolantFactoryMethodBezier:return np}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Hh(this.settings)&&(Vg(this.settings.inTangents,t),Vg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Hh(this.settings)&&(Wg(this.settings.inTangents,t),Wg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Iy(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Xh,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Hh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Vg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=eu;var Ks=class extends Yi{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Xl;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var yu=class extends Yi{constructor(t,e,n,r){super(t,e,n,r)}};yu.prototype.ValueTypeName="color";var Mu=class extends Yi{constructor(t,e,n,r){super(t,e,n,r)}};Mu.prototype.ValueTypeName="number";var Su=class extends Js{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ve.slerpFlat(s,0,a,c-o,a,c,l);return s}},dc=class extends Yi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Su(this.times,this.values,this.getValueSize(),t)}};dc.prototype.ValueTypeName="quaternion";dc.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Yi{constructor(t,e,n){super(t,e,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Xl;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends Yi{constructor(t,e,n,r){super(t,e,n,r)}};bu.prototype.ValueTypeName="vector";var Tu=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},G_=new Tu,wu=class{constructor(t){this.manager=t!==void 0?t:G_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wu.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends hi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tp=new ge,Xg=new V,qg=new V,pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xg),qg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){tp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tp,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Go||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gh=new V,Vh=new Ve,Br=new V,mc=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gh,Vh,Br),Br.x===1&&Br.y===1&&Br.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gh,Vh,Br.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gh,Vh,Br),Br.x===1&&Br.y===1&&Br.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gh,Vh,Br.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Xs=new V,Yg=new Mt,Zg=new Mt,ci=class extends mc{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ed*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nu*2*Math.atan(Math.tan(Ed*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z)}getViewSize(t,e){return this.getViewBounds(t,Yg,Zg),e.subVectors(Zg,Yg)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ed*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hp=class extends pc{constructor(){super(new ci(90,1,.5,500)),this.isPointLightShadow=!0}},Xr=class extends jo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},gc=class extends mc{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},up=class extends pc{constructor(){super(new gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new up}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Oo=-90,Bo=1,tl=class extends hi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ci(Oo,Bo,t,e);r.layers=this.layers,this.add(r);let s=new ci(Oo,Bo,t,e);s.layers=this.layers,this.add(s);let a=new ci(Oo,Bo,t,e);a.layers=this.layers,this.add(a);let o=new ci(Oo,Bo,t,e);o.layers=this.layers,this.add(o);let l=new ci(Oo,Bo,t,e);l.layers=this.layers,this.add(l);let c=new ci(Oo,Bo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===rr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Eu=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vp="\\[\\]\\.:\\/",NM=new RegExp("["+Vp+"]","g"),Wp="[^"+Vp+"]",UM="[^"+Vp.replace("\\.","")+"]",FM=/((?:WC+[\/:])*)/.source.replace("WC",Wp),OM=/(WCOD+)?/.source.replace("WCOD",UM),BM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wp),kM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wp),zM=new RegExp("^"+FM+OM+BM+kM+"$"),HM=["material","materials","bones","map"],Wh=["__proto__","constructor","prototype"],fp=class{constructor(t,e,n){let r=n||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(NM,"")}static parseTrackName(t){let e=zM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);HM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wh.includes(n)||Wh.includes(e.objectIndex)||Wh.includes(r)||Wh.includes(s)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=fp;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z3=new Float32Array(1);var $g=new ge,Ha=class{constructor(t,e,n=0,r=1/0){this.ray=new Ia(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $g.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($g),this}intersectObject(t,e=!0,n=[]){return dp(t,this,n,e),n.sort(Jg),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)dp(t[r],this,n,e);return n.sort(Jg),n}};function Jg(i,t){return i.distance-t.distance}function dp(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)dp(s[a],t,e,!0)}}var Jp=class Jp{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Jp.prototype.isMatrix2=!0;var pp=Jp;function Xp(i,t,e,n){let r=GM(n);switch(e){case Dp:return i*t;case Lu:return i*t/r.components*r.byteLength;case Du:return i*t/r.components*r.byteLength;case ta:return i*t*2/r.components*r.byteLength;case Nu:return i*t*2/r.components*r.byteLength;case Np:return i*t*3/r.components*r.byteLength;case or:return i*t*4/r.components*r.byteLength;case Uu:return i*t*4/r.components*r.byteLength;case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ou:case ku:return Math.max(i,16)*Math.max(t,8)/4;case Fu:case Bu:return Math.max(i,8)*Math.max(t,8)/2;case zu:case Hu:case Vu:case Wu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gu:case Tc:case Xu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $u:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ku:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ju:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ef:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case af:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case of:case lf:case cf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hf:case uf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wc:case ff:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function GM(i){switch(i){case Pi:case Cp:return{byteLength:1,components:1};case il:case Pp:case Ar:return{byteLength:2,components:1};case Pu:case Iu:return{byteLength:2,components:4};case Er:case Cu:case ui:return{byteLength:4,components:1};case Ip:case Lp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hx(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function JM(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(r);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var KM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QM=`#ifdef USE_ALPHAHASH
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
#endif`,jM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iS=`#ifdef USE_AOMAP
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
#endif`,rS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sS=`#ifdef USE_BATCHING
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
#endif`,aS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hS=`#ifdef USE_IRIDESCENCE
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
#endif`,uS=`#ifdef USE_BUMPMAP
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
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yS=`#define PI 3.141592653589793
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
} // validated`,MS=`vec3 transformedNormal = objectNormal;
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
#endif`,SS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ES="gl_FragColor = linearToOutputTexel( gl_FragColor );",AS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,PS=`#ifdef USE_ENVMAP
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
#endif`,IS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LS=`#ifdef USE_ENVMAP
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
#endif`,DS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,US=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OS=`#ifdef USE_GRADIENTMAP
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
}`,BS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,GS=`#ifdef USE_ANISOTROPY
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
#endif`,VS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YS=`PhysicalMaterial material;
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
#endif`,ZS=`uniform sampler2D dfgLUT;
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
}`,$S=`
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
#endif`,JS=`#if defined( RE_IndirectDiffuse )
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
#endif`,KS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a2=`#if defined( USE_POINTS_UV )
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
#endif`,o2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h2=`#if defined( USE_MORPHCOLORS )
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
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`#ifdef USE_MORPHTARGETS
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
#endif`,d2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v2=`#ifdef USE_NORMALMAP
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
#endif`,y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U2=`float getShadowMask() {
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
}`,F2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O2=`#ifdef USE_SKINNING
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
#endif`,B2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k2=`#ifdef USE_SKINNING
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
#endif`,z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W2=`#ifdef USE_TRANSMISSION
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
#endif`,X2=`#ifdef USE_TRANSMISSION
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
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K2=`uniform sampler2D t2D;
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
}`,Q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j2=`uniform float backgroundBlurriness;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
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
}`,ib=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,sb=`#define DISTANCE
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,cb=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,ub=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,db=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,mb=`#define MATCAP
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
}`,gb=`#define NORMAL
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
}`,_b=`#define NORMAL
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
}`,xb=`#define PHONG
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
}`,vb=`#define PHONG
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
}`,yb=`#define STANDARD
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
}`,Mb=`#define STANDARD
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
}`,Sb=`#define TOON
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
}`,bb=`#define TOON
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
}`,Tb=`uniform float size;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Ab=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:KM,alphahash_pars_fragment:QM,alphamap_fragment:jM,alphamap_pars_fragment:tS,alphatest_fragment:eS,alphatest_pars_fragment:nS,aomap_fragment:iS,aomap_pars_fragment:rS,batching_pars_vertex:sS,batching_vertex:aS,begin_vertex:oS,beginnormal_vertex:lS,bsdfs:cS,iridescence_fragment:hS,bumpmap_pars_fragment:uS,clipping_planes_fragment:fS,clipping_planes_pars_fragment:dS,clipping_planes_pars_vertex:pS,clipping_planes_vertex:mS,color_fragment:gS,color_pars_fragment:_S,color_pars_vertex:xS,color_vertex:vS,common:yS,defaultnormal_vertex:MS,displacementmap_pars_vertex:SS,displacementmap_vertex:bS,emissivemap_fragment:TS,emissivemap_pars_fragment:wS,colorspace_fragment:ES,colorspace_pars_fragment:AS,envmap_fragment:RS,envmap_common_pars_fragment:CS,envmap_pars_fragment:PS,envmap_pars_vertex:IS,envmap_physical_pars_fragment:GS,envmap_vertex:LS,fog_vertex:DS,fog_pars_vertex:NS,fog_fragment:US,fog_pars_fragment:FS,gradientmap_pars_fragment:OS,lightmap_pars_fragment:BS,lights_lambert_fragment:kS,lights_lambert_pars_fragment:zS,lights_pars_begin:HS,lights_toon_fragment:VS,lights_toon_pars_fragment:WS,lights_phong_fragment:XS,lights_phong_pars_fragment:qS,lights_physical_fragment:YS,lights_physical_pars_fragment:ZS,lights_fragment_begin:$S,lights_fragment_maps:JS,lights_fragment_end:KS,lightprobes_pars_fragment:QS,logdepthbuf_fragment:jS,logdepthbuf_pars_fragment:t2,logdepthbuf_pars_vertex:e2,logdepthbuf_vertex:n2,map_fragment:i2,map_pars_fragment:r2,map_particle_fragment:s2,map_particle_pars_fragment:a2,metalnessmap_fragment:o2,metalnessmap_pars_fragment:l2,morphinstance_vertex:c2,morphcolor_vertex:h2,morphnormal_vertex:u2,morphtarget_pars_vertex:f2,morphtarget_vertex:d2,normal_fragment_begin:p2,normal_fragment_maps:m2,normal_pars_fragment:g2,normal_pars_vertex:_2,normal_vertex:x2,normalmap_pars_fragment:v2,clearcoat_normal_fragment_begin:y2,clearcoat_normal_fragment_maps:M2,clearcoat_pars_fragment:S2,iridescence_pars_fragment:b2,opaque_fragment:T2,packing:w2,premultiplied_alpha_fragment:E2,project_vertex:A2,dithering_fragment:R2,dithering_pars_fragment:C2,roughnessmap_fragment:P2,roughnessmap_pars_fragment:I2,shadowmap_pars_fragment:L2,shadowmap_pars_vertex:D2,shadowmap_vertex:N2,shadowmask_pars_fragment:U2,skinbase_vertex:F2,skinning_pars_vertex:O2,skinning_vertex:B2,skinnormal_vertex:k2,specularmap_fragment:z2,specularmap_pars_fragment:H2,tonemapping_fragment:G2,tonemapping_pars_fragment:V2,transmission_fragment:W2,transmission_pars_fragment:X2,uv_pars_fragment:q2,uv_pars_vertex:Y2,uv_vertex:Z2,worldpos_vertex:$2,background_vert:J2,background_frag:K2,backgroundCube_vert:Q2,backgroundCube_frag:j2,cube_vert:tb,cube_frag:eb,depth_vert:nb,depth_frag:ib,distance_vert:rb,distance_frag:sb,equirect_vert:ab,equirect_frag:ob,linedashed_vert:lb,linedashed_frag:cb,meshbasic_vert:hb,meshbasic_frag:ub,meshlambert_vert:fb,meshlambert_frag:db,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:_b,meshphong_vert:xb,meshphong_frag:vb,meshphysical_vert:yb,meshphysical_frag:Mb,meshtoon_vert:Sb,meshtoon_frag:bb,points_vert:Tb,points_frag:wb,shadow_vert:Eb,shadow_frag:Ab,sprite_vert:Rb,sprite_frag:Cb},Rc=class extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new jl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new en(5,5,5),s=new qn({name:"CubemapFromEquirect",uniforms:$a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Va});s.uniforms.tEquirect.value=e;let a=new Te(r,s),o=e.minFilter;return e.minFilter===Xa&&(e.minFilter=Kn),new tl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},_f=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new tl(1,10,null),this._boxMesh=new Te(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ss||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=W_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xf(i,t,e){return new Rc(i,{minFilter:Xa,generateMipmaps:t,type:Ar,colorSpace:ql,depthBuffer:e})}function al(i,t,e){return new qn({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Bn,blending:Va,depthTest:!1,depthWrite:!1})}function V_(i){return al(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W_(i){return al(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pb=256,X_=256,Ib=512,jp=class{constructor(t){this._cubeMapGenerator=new _f(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(pf(6/s),16),Pb),o=Math.min(2*a,X_),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xf(a,!1,!1),n.texture.minFilter=Kn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Lb());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Ss||t.mapping===js?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(pf(r),X_),Ib);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xf(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Lb(){return al("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Jr={basic:{uniforms:fi([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:fi([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:fi([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:fi([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:fi([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new le(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:fi([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:fi([zt.points,zt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:fi([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:fi([zt.common,zt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:fi([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:fi([zt.sprite,zt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:fi([zt.common,zt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:fi([zt.lights,zt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Jr.physical={uniforms:fi([Jr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var mf={r:0,b:0,g:0},Db=new ge,ux=new ye;ux.set(-1,0,0,0,1,0,0,0,1);function Nb(i,t,e,n,r,s){let a=new le(0),o=r===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let _=b.mapping;(_===Ss||_===js||_===xc||_===vc)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let y=w.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==y){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new jp(i)),_.renderTarget=m.fromTexture(b,y,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function g(w){let b=!1,_=x(w);_===null?S(a,o):_&&_.isColor&&(S(_,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new Te(new en(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:$a(Jr.backgroundCube.uniforms),vertexShader:Jr.backgroundCube.vertexShader,fragmentShader:Jr.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Db.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ux),c.material.toneMapped=Ne.getTransfer(_.colorSpace)!==Xe,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Te(new Pe(2,2),new qn({name:"BackgroundMaterial",uniforms:$a(Jr.background.uniforms),vertexShader:Jr.background.vertexShader,fragmentShader:Jr.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(_.colorSpace)!==Xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(mf,Gp(i)),e.buffers.color.setClear(mf.r,mf.g,mf.b,b,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:g,addToRenderList:v,dispose:M}}function Ub(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(E,T,I,D,N){let O=!1,H=u(E,D,I,T);s!==H&&(s=H,c(s.object)),O=d(E,D,I,N),O&&m(E,D,I,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(E,T,I,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,T,I,D){let N=D.wireframe===!0,O=n[T.id];O===void 0&&(O={},n[T.id]=O);let H=E.isInstancedMesh===!0?E.id:0,Y=O[H];Y===void 0&&(Y={},O[H]=Y);let B=Y[I.id];B===void 0&&(B={},Y[I.id]=B);let W=B[N];return W===void 0&&(W=f(l()),B[N]=W),W}function f(E){let T=[],I=[],D=[];for(let N=0;N<e;N++)T[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:D,object:E,attributes:{},index:null}}function d(E,T,I,D){let N=s.attributes,O=T.attributes,H=0,Y=I.getAttributes();for(let B in Y)if(Y[B].location>=0){let tt=N[B],K=O[B];if(K===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),tt===void 0||tt.attribute!==K||K&&tt.data!==K.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function m(E,T,I,D){let N={},O=T.attributes,H=0,Y=I.getAttributes();for(let B in Y)if(Y[B].location>=0){let tt=O[B];tt===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor));let K={};K.attribute=tt,tt&&tt.data&&(K.data=tt.data),N[B]=K,H++}s.attributes=N,s.attributesNum=H,s.index=D}function x(){let E=s.newAttributes;for(let T=0,I=E.length;T<I;T++)E[T]=0}function p(E){g(E,0)}function g(E,T){let I=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;I[E]=1,D[E]===0&&(i.enableVertexAttribArray(E),D[E]=1),N[E]!==T&&(i.vertexAttribDivisor(E,T),N[E]=T)}function v(){let E=s.newAttributes,T=s.enabledAttributes;for(let I=0,D=T.length;I<D;I++)T[I]!==E[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function S(E,T,I,D,N,O,H){H===!0?i.vertexAttribIPointer(E,T,I,N,O):i.vertexAttribPointer(E,T,I,D,N,O)}function M(E,T,I,D){x();let N=D.attributes,O=I.getAttributes(),H=T.defaultAttributeValues;for(let Y in O){let B=O[Y];if(B.location>=0){let W=N[Y];if(W===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let tt=W.normalized,K=W.itemSize,_t=t.get(W);if(_t===void 0)continue;let X=_t.buffer,et=_t.type,lt=_t.bytesPerElement,gt=et===i.INT||et===i.UNSIGNED_INT||W.gpuType===Cu;if(W.isInterleavedBufferAttribute){let Q=W.data,Ct=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,de=W.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Ot=0;Ot<B.locationSize;Ot++)g(B.location+Ot,Q.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ot=0;Ot<B.locationSize;Ot++)p(B.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ot=0;Ot<B.locationSize;Ot++)S(B.location+Ot,K/B.locationSize,et,tt,Ct*lt,(de+K/B.locationSize*Ot)*lt,gt)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)g(B.location+Q,W.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<B.locationSize;Q++)p(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Q=0;Q<B.locationSize;Q++)S(B.location+Q,K/B.locationSize,et,tt,K*lt,K/B.locationSize*Q*lt,gt)}}else if(H!==void 0){let tt=H[Y];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}v()}function w(){P();for(let E in n){let T=n[E];for(let I in T){let D=T[I];for(let N in D){let O=D[N];for(let H in O)h(O[H].object),delete O[H];delete D[N]}}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let T=n[E.id];for(let I in T){let D=T[I];for(let N in D){let O=D[N];for(let H in O)h(O[H].object),delete O[H];delete D[N]}}delete n[E.id]}function _(E){for(let T in n){let I=n[T];for(let D in I){let N=I[D];if(N[E.id]===void 0)continue;let O=N[E.id];for(let H in O)h(O[H].object),delete O[H];delete N[E.id]}}}function y(E){for(let T in n){let I=n[T],D=E.isInstancedMesh===!0?E.id:0,N=I[D];if(N!==void 0){for(let O in N){let H=N[O];for(let Y in H)h(H[Y].object),delete H[Y];delete N[O]}delete I[D],Object.keys(I).length===0&&delete n[T]}}}function P(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Fb(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Ob(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==or&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let y=_===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Pi&&_!==ui&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Bb(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Vi,o=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!r||m===null||m.length===0||s&&!p)s?h(null):c();else{let v=s?0:n,S=v*4,M=g.clippingState||null;l.value=M,M=h(m,f,S,d);for(let w=0;w!==S;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,M=d;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var q_=256,kb=3,zb=20,fx=256,dx=16,Hb=3,Gb=new V,Vb=new le,sl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _f(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=Gb}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vb));let p=new tl(n,r,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(q_,pf(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===js?this._setSize(t.image.length===0?q_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xf(t,!1,!1),n=Math.log2(t)-kb;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wb(),this._integrationMaterial=Xb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/dx);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hb)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qb());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function Wb(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fx}u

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
	`)}function Xb(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dx}},`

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
	`)}function qb(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zb}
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
	`)}function Yb(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===xc||d===vc)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Rc(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===xc||d===vc,x=d===Ss||d===js;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new sl(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new sl(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===xc?f.mapping=Ss:d===vc&&(f.mapping=js),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Zb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&zr("WebGLRenderer: "+n+" extension not supported."),r}}}function $b(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let x=s.get(m);x&&(t.remove(x),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,S=p.count>=65535?Yo:qs,M=new S(Math.ceil(v/3)*6,1),w=M.array;if(x!==null){let _=x.array;g=x.version;for(let y=0,P=0;y<v;y+=3){let A=_[y+0],E=_[y+1],T=_[y+2];w[P++]=A,w[P++]=E,w[P++]=E,w[P++]=T,w[P++]=T,w[P++]=A}}else{g=p.version;for(let _=0,y=0;_<v;_+=3){let P=_+0,A=_+1,E=_+2;w[y++]=P,w[y++]=A,w[y++]=A,w[y++]=E,w[y++]=E,w[y++]=P}}M.version=g;let b=s.get(m);b&&t.remove(b),s.set(m,M)}function f(m){let x=s.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return s.get(m)}function d(){for(let m in r){let x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Jb(i,t,e){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,s,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,s,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Qb(i,t,e){let n=new WeakMap,r=new Fe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*u),_=new $l(b,M,w,u);_.type=ui,_.needsUpdate=!0;let y=S*4;for(let A=0;A<u;A++){let E=p[A],T=g[A],I=v[A],D=M*w*4*A;for(let N=0;N<E.count;N++){let O=N*y;d===!0&&(r.fromBufferAttribute(E,N),b[D+O+0]=r.x,b[D+O+1]=r.y,b[D+O+2]=r.z,b[D+O+3]=0),m===!0&&(r.fromBufferAttribute(T,N),b[D+O+4]=r.x,b[D+O+5]=r.y,b[D+O+6]=r.z,b[D+O+7]=0),x===!0&&(r.fromBufferAttribute(I,N),b[D+O+8]=r.x,b[D+O+9]=r.y,b[D+O+10]=r.z,b[D+O+11]=I.itemSize===4?r.w:1)}}f={count:u,texture:_,size:new Mt(M,w)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function jb(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var tT={[Mp]:"LINEAR_TONE_MAPPING",[Sp]:"REINHARD_TONE_MAPPING",[bp]:"CINEON_TONE_MAPPING",[_c]:"ACES_FILMIC_TONE_MAPPING",[wp]:"AGX_TONE_MAPPING",[Ep]:"NEUTRAL_TONE_MAPPING",[Tp]:"CUSTOM_TONE_MAPPING"};function eT(i,t,e,n,r,s){let a=new Wi(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Me([0,2,0,0,2,0],2));let u=new du({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Te(h,u),d=new gc(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,v=null,S=[],M=!1,w=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let y=0;y<S.length;y++){let P=S[y];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let _=a.width,y=a.height;S.length>0&&o===null&&(o=new Wi(_,y,{type:Ar,depthBuffer:!1,stencilBuffer:!1}),l=new Wi(_,y,{type:Ar,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&S.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ms(_,y),s===!0&&(c.format=Zr,c.type=qa)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<S.length;A++){let E=S[A];E.setSize&&E.setSize(_,y),P&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Yr&&S.length===0)return!1;if(v=_,_!==null){let y=_.width,P=_.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Yr,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),y=(_-w)/1e3;w=_;let P=a,A=o;for(let E=0;E<S.length;E++){let T=S[E];T.enabled!==!1&&(T.render(b,A,P,y),T.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},Ne.getTransfer(m)===Xe&&(u.defines.SRGB_TRANSFER="");let E=tT[x];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(v),b.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var px=new Si,mx=new Ms(1,1),gx=new tc(1),_x=new $l,xx=new su,vx=new jl,Y_=[],Z_=[],$_=new Float32Array(16),J_=new Float32Array(9),K_=new Float32Array(4);function ol(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Y_[r];if(s===void 0&&(s=new Float32Array(r),Y_[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yf(i,t){let e=Z_[t];e===void 0&&(e=new Int32Array(t),Z_[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nT(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),zn(e,t)}}function rT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),zn(e,t)}}function sT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),zn(e,t)}}function aT(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;K_.set(n),i.uniformMatrix2fv(this.addr,!1,K_),zn(e,n)}}function oT(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;J_.set(n),i.uniformMatrix3fv(this.addr,!1,J_),zn(e,n)}}function lT(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;$_.set(n),i.uniformMatrix4fv(this.addr,!1,$_),zn(e,n)}}function cT(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),zn(e,t)}}function uT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),zn(e,t)}}function fT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),zn(e,t)}}function dT(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),zn(e,t)}}function mT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),zn(e,t)}}function gT(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),zn(e,t)}}function Mf(i){return i.version===0&&(i.compareFunction=Op,i.needsUpdate=!0),i}function _T(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Mf(mx):s=px,e.setTexture2D(t||s,r)}function xT(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||xx,r)}function vT(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Mf(gx):s=vx,e.setTextureCube(t||s,r)}function yT(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||_x,r)}function MT(i){switch(i){case 5126:return nT;case 35664:return iT;case 35665:return rT;case 35666:return sT;case 35674:return aT;case 35675:return oT;case 35676:return lT;case 5124:case 35670:return cT;case 35667:case 35671:return hT;case 35668:case 35672:return uT;case 35669:case 35673:return fT;case 5125:return dT;case 36294:return pT;case 36295:return mT;case 36296:return gT;case 35678:case 36198:case 36298:case 36306:case 35682:return _T;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return vT;case 36289:case 36303:case 36311:case 36292:return yT}}function ST(i,t){i.uniform1fv(this.addr,t)}function bT(i,t){let e=ol(t,this.size,2);i.uniform2fv(this.addr,e)}function TT(i,t){let e=ol(t,this.size,3);i.uniform3fv(this.addr,e)}function wT(i,t){let e=ol(t,this.size,4);i.uniform4fv(this.addr,e)}function ET(i,t){let e=ol(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function AT(i,t){let e=ol(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function RT(i,t){let e=ol(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function CT(i,t){i.uniform1iv(this.addr,t)}function PT(i,t){i.uniform2iv(this.addr,t)}function IT(i,t){i.uniform3iv(this.addr,t)}function LT(i,t){i.uniform4iv(this.addr,t)}function DT(i,t){i.uniform1uiv(this.addr,t)}function NT(i,t){i.uniform2uiv(this.addr,t)}function UT(i,t){i.uniform3uiv(this.addr,t)}function FT(i,t){i.uniform4uiv(this.addr,t)}function OT(i,t,e){let n=this.cache,r=t.length,s=yf(e,r);kn(n,s)||(i.uniform1iv(this.addr,s),zn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mf(mx):a=px;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function BT(i,t,e){let n=this.cache,r=t.length,s=yf(e,r);kn(n,s)||(i.uniform1iv(this.addr,s),zn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||xx,s[a])}function kT(i,t,e){let n=this.cache,r=t.length,s=yf(e,r);kn(n,s)||(i.uniform1iv(this.addr,s),zn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mf(gx):a=vx;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function zT(i,t,e){let n=this.cache,r=t.length,s=yf(e,r);kn(n,s)||(i.uniform1iv(this.addr,s),zn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||_x,s[a])}function HT(i){switch(i){case 5126:return ST;case 35664:return bT;case 35665:return TT;case 35666:return wT;case 35674:return ET;case 35675:return AT;case 35676:return RT;case 5124:case 35670:return CT;case 35667:case 35671:return PT;case 35668:case 35672:return IT;case 35669:case 35673:return LT;case 5125:return DT;case 36294:return NT;case 36295:return UT;case 36296:return FT;case 35678:case 36198:case 36298:case 36306:case 35682:return OT;case 35679:case 36299:case 36307:return BT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return zT}}var t0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=MT(e.type)}},e0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=HT(e.type)}},n0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Kp=/(\w+)(\])?(\[|\.)?/g;function Q_(i,t){i.seq.push(t),i.map[t.id]=t}function GT(i,t,e){let n=i.name,r=n.length;for(Kp.lastIndex=0;;){let s=Kp.exec(n),a=Kp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Q_(e,c===void 0?new t0(o,i,t):new e0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new n0(o),Q_(e,u)),e=u}}}var rl=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);GT(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function j_(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var VT=37297,WT=0;function XT(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tx=new ye;function qT(i){Ne._getMatrix(tx,Ne.workingColorSpace,i);let t=`mat3( ${tx.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Yl:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ex(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+XT(i.getShaderSource(t),o)}else return s}function YT(i,t){let e=qT(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ZT={[Mp]:"Linear",[Sp]:"Reinhard",[bp]:"Cineon",[_c]:"ACESFilmic",[wp]:"AgX",[Ep]:"Neutral",[Tp]:"Custom"};function $T(i,t){let e=ZT[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gf=new V;function JT(){Ne.getLuminanceCoefficients(gf);let i=gf.x.toFixed(4),t=gf.y.toFixed(4),e=gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function QT(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jT(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ac(i){return i!==""}function nx(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ix(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tw=/^[ \t]*#include +<([\w\d./]+)>/gm;function i0(i){return i.replace(tw,ew)}function ew(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return i0(e)}var nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rx(i){return i.replace(nw,iw)}function iw(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sx(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var rw={[Ga]:"SHADOWMAP_TYPE_PCF",[el]:"SHADOWMAP_TYPE_VSM"};function sw(i){return rw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var aw={[js]:"ENVMAP_MODE_REFRACTION"};function ow(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":aw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lw={[yp]:"ENVMAP_BLENDING_MULTIPLY",[x_]:"ENVMAP_BLENDING_MIX",[v_]:"ENVMAP_BLENDING_ADD"};function cw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lw[i.combine]||"ENVMAP_BLENDING_NONE"}function hw(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ow(e),u=cw(e),f=KT(e),d=QT(s),m=r.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ac).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ac).join(`
`),p.length>0&&(p+=`
`)):(x=[sx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),p=[sx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yr?"#define TONE_MAPPING":"",e.toneMapping!==Yr?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Yr?$T("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,YT("linearToOutputTexel",e.outputColorSpace),JT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ac).join(`
`)),a=i0(a),a=nx(a,e),a=ix(a,e),o=i0(o),o=nx(o,e),o=ix(o,e),a=rx(a),o=rx(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Bp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+x+a,S=g+p+o,M=j_(r,r.VERTEX_SHADER,v),w=j_(r,r.FRAGMENT_SHADER,S);r.attachShader(m,M),r.attachShader(m,w),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let E=r.getProgramInfoLog(m)||"",T=r.getShaderInfoLog(M)||"",I=r.getShaderInfoLog(w)||"",D=E.trim(),N=T.trim(),O=I.trim(),H=!0,Y=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,M,w);else{let B=ex(r,M,"vertex"),W=ex(r,w,"fragment");ue("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+B+`
`+W)}else D!==""?he("WebGLProgram: Program Info Log:",D):(N===""||O==="")&&(Y=!1);Y&&(A.diagnostics={runnable:H,programLog:D,vertexShader:{log:N,prefix:x},fragmentShader:{log:O,prefix:p}})}r.deleteShader(M),r.deleteShader(w),_=new rl(r,m),y=jT(r,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,VT)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WT++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=w,this}var uw=0,r0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new s0(t),e.set(t,n)),n}},s0=class{constructor(t){this.id=uw++,this.code=t,this.usedTimes=0}};function fw(i){return i===ta||i===Tc||i===wc}function dw(i,t,e,n,r,s){let a=new Xo,o=new r0,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,P,A,E,T){let I=A.fog,D=E.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=t.get(_.envMap||N,O),Y=f[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&he("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,tt=W!==void 0?W.length:0,K=0;D.morphAttributes.position!==void 0&&(K=1),D.morphAttributes.normal!==void 0&&(K=2),D.morphAttributes.color!==void 0&&(K=3);let _t,X,et,lt;if(Y){let Bt=Jr[Y];_t=Bt.vertexShader,X=Bt.fragmentShader}else{_t=_.vertexShader,X=_.fragmentShader;let Bt=o.getVertexShaderStage(_),be=o.getFragmentShaderStage(_);o.update(_,Bt,be),et=Bt.id,lt=be.id}let gt=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),Ct=E.isInstancedMesh===!0,de=E.isBatchedMesh===!0,Ot=!!_.map,re=!!_.matcap,Vt=!!H,nt=Vt&&H.isPMREMTexture===!0,yt=!!_.aoMap,St=!!_.lightMap,j=!!_.bumpMap&&_.wireframe===!1,q=!!_.normalMap,pt=!!_.displacementMap,xt=!!_.emissiveMap,ie=!!_.metalnessMap,jt=!!_.roughnessMap,mt=_.anisotropy>0,U=_.clearcoat>0,te=_.diffuseRoughness>0,Jt=_.dispersion>0,pe=_.retroreflectivity>0,Tt=_.iridescence>0,me=_.sheen>0,Yt=_.transmission>0,oe=mt&&!!_.anisotropyMap,L=U&&!!_.clearcoatMap,R=U&&!!_.clearcoatNormalMap,$=U&&!!_.clearcoatRoughnessMap,ft=te&&!!_.diffuseRoughnessMap,at=Tt&&!!_.iridescenceMap,bt=Tt&&!!_.iridescenceThicknessMap,Dt=me&&!!_.sheenColorMap,st=me&&!!_.sheenRoughnessMap,ot=!!_.specularMap,Pt=!!_.specularColorMap,Wt=!!_.specularIntensityMap,F=Yt&&!!_.transmissionMap,it=Yt&&!!_.thicknessMap,vt=!!_.gradientMap,Et=!!_.alphaMap,Nt=_.alphaTest>0,Ut=!!_.alphaHash,ee=!!_.extensions,ct=Yr;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ve=nt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ht={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:X,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:de,batchingColor:de&&E._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&E.instanceColor!==null,instancingMorph:Ct&&E.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:re,envMap:Vt,envMapMode:Vt&&H.mapping,envMapPMREM:nt,envMapMaxLod:nt?ve.length-1:null,envMapSize:nt?ve[0].width:null,aoMap:yt,lightMap:St,bumpMap:j,normalMap:q,displacementMap:pt,emissiveMap:xt,normalMapObjectSpace:q&&_.normalMapType===b_,normalMapTangentSpace:q&&_.normalMapType===df,packedNormalMap:q&&_.normalMapType===df&&fw(_.normalMap.format),metalnessMap:ie,roughnessMap:jt,anisotropy:mt,anisotropyMap:oe,clearcoat:U,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:te,diffuseRoughnessMap:ft,dispersion:Jt,retroreflection:pe,iridescence:Tt,iridescenceMap:at,iridescenceThicknessMap:bt,sheen:me,sheenColorMap:Dt,sheenRoughnessMap:st,specularMap:ot,specularColorMap:Pt,specularIntensityMap:Wt,transmission:Yt,transmissionMap:F,thicknessMap:it,gradientMap:vt,opaque:_.transparent===!1&&_.blending===nl&&_.alphaToCoverage===!1,alphaMap:Et,alphaTest:Nt,alphaHash:Ut,combine:_.combine,mapUv:Ot&&d(_.map.channel),aoMapUv:yt&&d(_.aoMap.channel),lightMapUv:St&&d(_.lightMap.channel),bumpMapUv:j&&d(_.bumpMap.channel),normalMapUv:q&&d(_.normalMap.channel),displacementMapUv:pt&&d(_.displacementMap.channel),emissiveMapUv:xt&&d(_.emissiveMap.channel),metalnessMapUv:ie&&d(_.metalnessMap.channel),roughnessMapUv:jt&&d(_.roughnessMap.channel),anisotropyMapUv:oe&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(_.sheenRoughnessMap.channel),specularMapUv:ot&&d(_.specularMap.channel),specularColorMapUv:Pt&&d(_.specularColorMap.channel),specularIntensityMapUv:Wt&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:it&&d(_.thicknessMap.channel),alphaMapUv:Et&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(q||mt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(Ot||Et),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&q===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:K,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:T.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===Xe,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===Xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qe,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ee&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&_.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function x(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)y.push(P),y.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(y,_),g(y,_)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let y=f[_.type],P;if(y){let A=Jr[y];P=z_.clone(A.uniforms)}else P=_.uniforms;return P}function S(_,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new hw(i,y,_,r),c.push(P),h.set(y,P)),P}function M(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function pw(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function mw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ox(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=g),t++,v}function l(f,d,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);let S=o(f,d,m,x,p,g);m.transmission>0?n.push(S):m.transparent===!0?r.push(S):e.push(S)}function c(f,d,m,x,p,g){let v=o(f,d,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?r.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||mw),n.length>1&&n.sort(d||ax),r.length>1&&r.sort(d||ax)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function gw(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new ox,i.set(n,[a])):r>=s.length?(a=new ox,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _w(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new le};break;case"SpotLight":e={position:new V,direction:new V,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function xw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vw=0;function yw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mw(i){let t=new _w,e=xw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new ge,a=new ge;function o(c){let h=0,u=0,f=0,d=0,m=0,x=0,p=0,g=0,v=0,S=0,M=0,w=0,b=0,_=0,y=0,P=0;c.sort(yw);for(let E=0,T=c.length;E<T;E++){let I=c[E],D=I.color,N=I.intensity,O=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ta?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=H;let tt=B.getViewportCount();for(let K=0;K<tt;K++)n.sunShadowMatrix[x+K]=B.getMatrix(K),n.sunShadowCascade[x+K]=B._cascadeData[K];x+=tt,m++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,w++}n.directional[p]=Y,p++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(D).multiplyScalar(N),Y.distance=O,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;let B=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,B.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[v]=B.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=H,_++}v++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(D).multiplyScalar(N),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=Y,S++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let B=I.shadow,W=e.get(I);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=Y,g++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(N),Y.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[M]=Y,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=y,n.version=vw++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),f++}else if(M.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function lx(i){let t=new Mw(i),e=[],n=[],r=[];function s(u){h.camera=u,e.length=0,n.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sw(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new lx(i),t.set(r,[o])):s>=a.length?(o=new lx(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var bw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tw=`uniform sampler2D shadow_pass;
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
}`,ww=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ew=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],cx=new ge,Ec=new V,Qp=new V;function Aw(i,t,e){let n=new Zs,r=new Mt,s=new Mt,a=new Fe,o=new pu,l=new mu,c={},h=e.maxTextureSize,u={[qr]:Bn,[Bn]:qr,[qe]:qe},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:bw,fragmentShader:Tw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new $e;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let g=this.type;this.render=function(b,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===jg&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ga);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Va),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=b.length;D<N;D++){let O=b[D],H=O.shadow;if(H===void 0){he("WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Y=H.getFrameExtents();r.multiply(Y),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Y.x),r.x=s.x*Y.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Y.y),r.y=s.y*Y.y,H.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===el){if(O.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Wi(r.x,r.y,{format:ta,type:Ar,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),H.map.texture.name=O.name+".shadowMap",H.map.depthTexture=new Ms(r.x,r.y,ui),H.map.depthTexture.name=O.name+".shadowMapDepth",H.map.depthTexture.format=Gr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn}else O.isPointLight?(H.map=new Rc(r.x),H.map.depthTexture=new tc(r.x,Er)):(H.map=new Wi(r.x,r.y),H.map.depthTexture=new Ms(r.x,r.y,Er)),H.map.depthTexture.name=O.name+".shadowMap",H.map.depthTexture.format=Gr,this.type===Ga?(H.map.depthTexture.compareFunction=B?Fp:Up,H.map.depthTexture.minFilter=Kn,H.map.depthTexture.magFilter=Kn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();O.isPointLight!==!0&&H.updateMatrices(O,y);let tt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let K=0;K<W;K++){let _t=H.getCamera(K);if(O.isPointLight){let X=H.camera,et=H.matrix,lt=O.distance||X.far;lt!==X.far&&(X.far=lt,X.updateProjectionMatrix()),Ec.setFromMatrixPosition(O.matrixWorld),X.position.copy(Ec),Qp.copy(X.position),Qp.add(ww[K]),X.up.copy(Ew[K]),X.lookAt(Qp),X.updateMatrixWorld(),et.makeTranslation(-Ec.x,-Ec.y,-Ec.z),cx.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cx,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,K),i.clear();else{K===0&&(i.setRenderTarget(H.map),i.clear());let X=H.getViewport(K);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),T.viewport(a)}n=H.getFrustum(K),M(_,y,_t,O,tt,this.type)}H.isPointLightShadow!==!0&&this.type===el&&v(H,y),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,E)};function v(b,_){let y=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Wi(r.x,r.y,{format:ta,type:Ar}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,y,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,y,d,x,null)}function S(b,_,y,P){let A=null,E=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)A=E;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let T=A.uuid,I=_.uuid,D=c[T];D===void 0&&(D={},c[T]=D);let N=D[I];N===void 0&&(N=A.clone(),D[I]=N,_.addEventListener("dispose",w)),A=N}if(A.visible=_.visible,A.wireframe=_.wireframe,P===el?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let T=i.properties.get(A);T.light=y}return A}function M(b,_,y,P,A,E){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===el)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let D=t.update(b),N=b.material;if(Array.isArray(N)){let O=D.groups;for(let H=0,Y=O.length;H<Y;H++){let B=O[H],W=N[B.materialIndex];if(W&&W.visible){let tt=S(b,W,P,E);b.onBeforeShadow(i,b,_,y,D,tt,B),i.renderBufferDirect(y,null,D,tt,b,B),b.onAfterShadow(i,b,_,y,D,tt,B)}}}else if(N.visible){let O=S(b,N,P,E);b.onBeforeShadow(i,b,_,y,D,O,null),i.renderBufferDirect(y,null,D,O,b,null),b.onAfterShadow(i,b,_,y,D,O,null)}}let I=b.children;for(let D=0,N=I.length;D<N;D++)M(I[D],_,y,P,A,E)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let P=c[y],A=b.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Rw(i,t){function e(){let F=!1,it=new Fe,vt=null,Et=new Fe(0,0,0,0);return{setMask:function(Nt){vt!==Nt&&!F&&(i.colorMask(Nt,Nt,Nt,Nt),vt=Nt)},setLocked:function(Nt){F=Nt},setClear:function(Nt,Ut,ee,ct,ve){ve===!0&&(Nt*=ct,Ut*=ct,ee*=ct),it.set(Nt,Ut,ee,ct),Et.equals(it)===!1&&(i.clearColor(Nt,Ut,ee,ct),Et.copy(it))},reset:function(){F=!1,vt=null,Et.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,vt=null,Et=null,Nt=null;return{setReversed:function(Ut){if(it!==Ut){let ee=t.get("EXT_clip_control");Ut?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),it=Ut;let ct=Nt;Nt=null,this.setClear(ct)}},getReversed:function(){return it},setTest:function(Ut){Ut?Q(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(Ut){vt!==Ut&&!F&&(i.depthMask(Ut),vt=Ut)},setFunc:function(Ut){if(it&&(Ut=N_[Ut]),Et!==Ut){switch(Ut){case Yh:i.depthFunc(i.NEVER);break;case Zh:i.depthFunc(i.ALWAYS);break;case $h:i.depthFunc(i.LESS);break;case zo:i.depthFunc(i.LEQUAL);break;case Jh:i.depthFunc(i.EQUAL);break;case Kh:i.depthFunc(i.GEQUAL);break;case Qh:i.depthFunc(i.GREATER);break;case jh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ut}},setLocked:function(Ut){F=Ut},setClear:function(Ut){Nt!==Ut&&(Nt=Ut,it&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){F=!1,vt=null,Et=null,Nt=null,it=!1}}}function r(){let F=!1,it=null,vt=null,Et=null,Nt=null,Ut=null,ee=null,ct=null,ve=null;return{setTest:function(Ht){F||(Ht?Q(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!F&&(i.stencilMask(Ht),it=Ht)},setFunc:function(Ht,Bt,be){(vt!==Ht||Et!==Bt||Nt!==be)&&(i.stencilFunc(Ht,Bt,be),vt=Ht,Et=Bt,Nt=be)},setOp:function(Ht,Bt,be){(Ut!==Ht||ee!==Bt||ct!==be)&&(i.stencilOp(Ht,Bt,be),Ut=Ht,ee=Bt,ct=be)},setLocked:function(Ht){F=Ht},setClear:function(Ht){ve!==Ht&&(i.clearStencil(Ht),ve=Ht)},reset:function(){F=!1,it=null,vt=null,Et=null,Nt=null,Ut=null,ee=null,ct=null,ve=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,S=null,M=null,w=null,b=null,_=null,y=new le(0,0,0),P=0,A=!1,E=null,T=null,I=null,D=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=Y>=2);let W=null,tt={},K=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),X=new Fe().fromArray(K),et=new Fe().fromArray(_t);function lt(F,it,vt,Et){let Nt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(F,Ut),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<vt;ee++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(it+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ut}let gt={};gt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(zo),q(!1),pt(mp),Q(i.CULL_FACE),St(Va);function Q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ct(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function de(F,it){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===it&&f[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),f[i.DRAW_FRAMEBUFFER]=it,f[i.READ_FRAMEBUFFER]=it,!0):f[F]===it?!1:(i.bindFramebuffer(F,it),f[F]=it,!0)}function Ot(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function re(F,it){let vt=m,Et=!1;if(F){vt=d.get(it),vt===void 0&&(vt=[],d.set(it,vt));let Nt=F.textures;if(vt.length!==Nt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ee=Nt.length;Ut<ee;Ut++)vt[Ut]=i.COLOR_ATTACHMENT0+Ut;vt.length=Nt.length,Et=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(vt)}function Vt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let nt={[Wa]:i.FUNC_ADD,[e_]:i.FUNC_SUBTRACT,[n_]:i.FUNC_REVERSE_SUBTRACT};nt[i_]=i.MIN,nt[r_]=i.MAX;let yt={[s_]:i.ZERO,[a_]:i.ONE,[o_]:i.SRC_COLOR,[xp]:i.SRC_ALPHA,[d_]:i.SRC_ALPHA_SATURATE,[u_]:i.DST_COLOR,[c_]:i.DST_ALPHA,[l_]:i.ONE_MINUS_SRC_COLOR,[vp]:i.ONE_MINUS_SRC_ALPHA,[f_]:i.ONE_MINUS_DST_COLOR,[h_]:i.ONE_MINUS_DST_ALPHA,[p_]:i.CONSTANT_COLOR,[m_]:i.ONE_MINUS_CONSTANT_COLOR,[g_]:i.CONSTANT_ALPHA,[__]:i.ONE_MINUS_CONSTANT_ALPHA};function St(F,it,vt,Et,Nt,Ut,ee,ct,ve,Ht){if(F===Va){p===!0&&(Ct(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),F!==t_){if(F!==g||Ht!==A){if((v!==Wa||w!==Wa)&&(i.blendEquation(i.FUNC_ADD),v=Wa,w=Wa),Ht)switch(F){case nl:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wr:i.blendFunc(i.ONE,i.ONE);break;case gp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _p:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",F);break}else switch(F){case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gp:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _p:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",F);break}S=null,M=null,b=null,_=null,y.set(0,0,0),P=0,g=F,A=Ht}return}Nt=Nt||it,Ut=Ut||vt,ee=ee||Et,(it!==v||Nt!==w)&&(i.blendEquationSeparate(nt[it],nt[Nt]),v=it,w=Nt),(vt!==S||Et!==M||Ut!==b||ee!==_)&&(i.blendFuncSeparate(yt[vt],yt[Et],yt[Ut],yt[ee]),S=vt,M=Et,b=Ut,_=ee),(ct.equals(y)===!1||ve!==P)&&(i.blendColor(ct.r,ct.g,ct.b,ve),y.copy(ct),P=ve),g=F,A=!1}function j(F,it){F.side===qe?Ct(i.CULL_FACE):Q(i.CULL_FACE);let vt=F.side===Bn;it&&(vt=!vt),q(vt),F.blending===nl&&F.transparent===!1?St(Va):St(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let Et=F.stencilWrite;o.setTest(Et),Et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ie(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function pt(F){F!==Kg?(Q(i.CULL_FACE),F!==T&&(F===mp?i.cullFace(i.BACK):F===Qg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),T=F}function xt(F){F!==I&&(H&&i.lineWidth(F),I=F)}function ie(F,it,vt){F?(Q(i.POLYGON_OFFSET_FILL),(D!==it||N!==vt)&&(D=it,N=vt,a.getReversed()&&(it=-it,vt=-vt),i.polygonOffset(it,vt))):Ct(i.POLYGON_OFFSET_FILL)}function jt(F){F?Q(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function mt(F){F===void 0&&(F=i.TEXTURE0+O-1),W!==F&&(i.activeTexture(F),W=F)}function U(F,it,vt){vt===void 0&&(W===null?vt=i.TEXTURE0+O-1:vt=W);let Et=tt[vt];Et===void 0&&(Et={type:void 0,texture:void 0},tt[vt]=Et),(Et.type!==F||Et.texture!==it)&&(W!==vt&&(i.activeTexture(vt),W=vt),i.bindTexture(F,it||gt[F]),Et.type=F,Et.texture=it)}function te(){let F=tt[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function me(){try{i.texSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function L(){try{i.texStorage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function R(){try{i.texStorage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function $(){try{i.texImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function ft(){try{i.texImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function at(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function bt(F,it){u[F]!==it&&(i.pixelStorei(F,it),u[F]=it)}function Dt(F){X.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function st(F){et.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),et.copy(F))}function ot(F,it){let vt=c.get(it);vt===void 0&&(vt=new WeakMap,c.set(it,vt));let Et=vt.get(F);Et===void 0&&(Et=i.getUniformBlockIndex(it,F.name),i.uniformBlockBinding(it,Et,Et),vt.set(F,Et))}function Pt(F,it,vt){let Nt=c.get(it).get(F);l[Nt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,vt),l[Nt]=vt)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,tt={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,S=null,M=null,w=null,b=null,_=null,y=new le(0,0,0),P=0,A=!1,E=null,T=null,I=null,D=null,N=null,X.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:Ct,bindFramebuffer:de,getBoundFramebuffer:Ot,drawBuffers:re,useProgram:Vt,setBlending:St,setMaterial:j,setFlipSided:q,setCullFace:pt,setLineWidth:xt,setPolygonOffset:ie,setScissorTest:jt,activeTexture:mt,bindTexture:U,unbindTexture:te,compressedTexImage2D:Jt,compressedTexImage3D:pe,texImage2D:$,texImage3D:ft,pixelStorei:bt,getParameter:at,updateUBOMapping:ot,uniformBlockBinding:Pt,texStorage2D:L,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:me,compressedTexSubImage2D:Yt,compressedTexSubImage3D:oe,scissor:Dt,viewport:st,reset:Wt}}function Cw(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return p?new OffscreenCanvas(L,R):Zl("canvas")}function v(L,R,$){let ft=1,at=oe(L);if((at.width>$||at.height>$)&&(ft=$/Math.max(at.width,at.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let bt=Math.floor(ft*at.width),Dt=Math.floor(ft*at.height);f===void 0&&(f=g(bt,Dt));let st=R?g(bt,Dt):f;return st.width=bt,st.height=Dt,st.getContext("2d").drawImage(L,0,0,bt,Dt),he("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+bt+"x"+Dt+")."),st}else return"data"in L&&he("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function S(L){return L.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,R,$,ft,at,bt=!1){if(L!==null){if(i[L]!==void 0)return i[L];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Dt;ft&&(Dt=t.get("EXT_texture_norm16"),Dt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=R;if(R===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8),$===i.UNSIGNED_SHORT&&Dt&&(st=Dt.R16_EXT),$===i.SHORT&&Dt&&(st=Dt.R16_SNORM_EXT)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),R===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8),$===i.UNSIGNED_SHORT&&Dt&&(st=Dt.RG16_EXT),$===i.SHORT&&Dt&&(st=Dt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),R===i.RGB&&($===i.UNSIGNED_SHORT&&Dt&&(st=Dt.RGB16_EXT),$===i.SHORT&&Dt&&(st=Dt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),R===i.RGBA){let ot=bt?Yl:Ne.getTransfer(at);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=ot===Xe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Dt&&(st=Dt.RGBA16_EXT),$===i.SHORT&&Dt&&(st=Dt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(L,R){let $;return L?R===null||R===Er||R===qa?$=i.DEPTH24_STENCIL8:R===ui?$=i.DEPTH32F_STENCIL8:R===il&&($=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Er||R===qa?$=i.DEPTH_COMPONENT24:R===ui?$=i.DEPTH_COMPONENT32F:R===il&&($=i.DEPTH_COMPONENT16),$}function y(L,R){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==Kn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function P(L){let R=new WeakRef(L);n.get(L).__ref=R,m.add(R),x.register(L,R,R)}function A(L){let R=n.get(L).__ref;R!==void 0&&(m.delete(R),x.unregister(R))}function E(L){I(L.target)}function T(L){D(L.target)}function I(L){L.removeEventListener("dispose",E),A(L),O(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function D(L){L.removeEventListener("dispose",T),A(L),Y(L)}function N(){for(let L of m){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):I(R))}m.clear(),u.clear()}function O(L){let R=n.get(L);if(R.__webglInit===void 0)return;let $=L.source,ft=d.get($);if(ft){let at=ft[R.__cacheKey];at.usedTimes--,at.usedTimes===0&&H(L),Object.keys(ft).length===0&&d.delete($)}n.remove(L)}function H(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let $=L.source,ft=d.get($);delete ft[R.__cacheKey],a.memory.textures--}function Y(L){let R=n.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=L.depthTexture;if($&&$.renderTarget===L&&I($),L.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(R.__webglFramebuffer[at]))for(let bt=0;bt<R.__webglFramebuffer[at].length;bt++)i.deleteFramebuffer(R.__webglFramebuffer[at][bt]);else i.deleteFramebuffer(R.__webglFramebuffer[at]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[at])}else{if(Array.isArray(R.__webglFramebuffer))for(let at=0;at<R.__webglFramebuffer.length;at++)i.deleteFramebuffer(R.__webglFramebuffer[at]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let at=0;at<R.__webglColorRenderbuffer.length;at++)R.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[at]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ft=L.textures;for(let at=0,bt=ft.length;at<bt;at++){let Dt=n.get(ft[at]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(ft[at])}n.remove(L)}let B=0;function W(){B=0}function tt(){return B}function K(L){B=L}function _t(){let L=B;return L>=r.maxTextures&&he("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,L}function X(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function et(L,R){let $=n.get(L);if(L.isVideoTexture&&me(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){let ft=L.image;if(ft===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{St($,L,R);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function lt(L,R){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){St($,L,R);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function gt(L,R){let $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){St($,L,R);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function Q(L,R){let $=n.get(L);if(L.version>0&&$.__version!==L.version){j($,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let Ct={[Ho]:i.REPEAT,[kr]:i.CLAMP_TO_EDGE,[tu]:i.MIRRORED_REPEAT},de={[vn]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[Rp]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[M_]:i.LINEAR_MIPMAP_NEAREST,[Xa]:i.LINEAR_MIPMAP_LINEAR},Ot={[w_]:i.NEVER,[Op]:i.ALWAYS,[E_]:i.LESS,[Up]:i.LEQUAL,[A_]:i.EQUAL,[Fp]:i.GEQUAL,[R_]:i.GREATER,[C_]:i.NOTEQUAL};function re(L,R){let $=R.magFilter,ft=R.minFilter;if(R.type===ui&&R.format!==Gr&&R.format!==Zr&&t.has("OES_texture_float_linear")===!1&&(($!==vn||ft!==vn&&ft!==Ru)&&zr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=vn,ft=ft!==vn&&ft!==Kn&&R.mipmaps.length>0?Ru:vn),i.texParameteri(L,i.TEXTURE_WRAP_S,Ct[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ct[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ct[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,de[$]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,de[ft]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ot[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===vn||R.minFilter!==Rp&&R.minFilter!==Xa||R.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Vt(L,R){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",E),P(R));let ft=R.source,at=d.get(ft);at===void 0&&(at={},d.set(ft,at));let bt=X(R);if(bt!==L.__cacheKey){at[bt]===void 0&&(at[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),at[bt].usedTimes++;let Dt=at[L.__cacheKey];Dt!==void 0&&(at[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&H(R)),L.__cacheKey=bt,L.__webglTexture=at[bt].texture}return $}function nt(L,R,$){return Math.floor(Math.floor(L/$)/R)}function yt(L,R,$,ft){let bt=L.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,$,ft,R.data);else{bt.sort((Wt,F)=>Wt.start-F.start);let Dt=0;for(let Wt=1;Wt<bt.length;Wt++){let F=bt[Dt],it=bt[Wt],vt=F.start+F.count,Et=nt(it.start,R.width,4),Nt=nt(F.start,R.width,4);it.start<=vt+1&&Et===Nt&&nt(it.start+it.count-1,R.width,4)===Et?F.count=Math.max(F.count,it.start+it.count-F.start):(++Dt,bt[Dt]=it)}bt.length=Dt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Wt=0,F=bt.length;Wt<F;Wt++){let it=bt[Wt],vt=Math.floor(it.start/4),Et=Math.ceil(it.count/4),Nt=vt%R.width,Ut=Math.floor(vt/R.width),ee=Et,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ut,ee,ct,$,ft,R.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function St(L,R,$){let ft=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ft=i.TEXTURE_3D);let at=Vt(L,R),bt=R.source;e.bindTexture(ft,L.__webglTexture,i.TEXTURE0+$);let Dt=n.get(bt);if(bt.version!==Dt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ct=Ne.getPrimaries(Ne.workingColorSpace),ve=R.colorSpace===bs?null:Ne.getPrimaries(R.colorSpace),Ht=R.colorSpace===bs||ct===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ot=v(R.image,!1,r.maxTextureSize);ot=Yt(R,ot);let Pt=s.convert(R.format,R.colorSpace),Wt=s.convert(R.type),F=b(R.internalFormat,Pt,Wt,R.normalized,R.colorSpace,R.isVideoTexture);re(ft,R);let it,vt=R.mipmaps,Et=R.isVideoTexture!==!0,Nt=Dt.__version===void 0||at===!0,Ut=bt.dataReady,ee=y(R,ot);if(R.isDepthTexture)F=_(R.format===Zr,R.type),Nt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,F,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,F,ot.width,ot.height,0,Pt,Wt,null));else if(R.isDataTexture)if(vt.length>0){Et&&Nt&&e.texStorage2D(i.TEXTURE_2D,ee,F,vt[0].width,vt[0].height);for(let ct=0,ve=vt.length;ct<ve;ct++)it=vt[ct],Et?Ut&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,Pt,Wt,it.data):e.texImage2D(i.TEXTURE_2D,ct,F,it.width,it.height,0,Pt,Wt,it.data);R.generateMipmaps=!1}else Et?(Nt&&e.texStorage2D(i.TEXTURE_2D,ee,F,ot.width,ot.height),Ut&&yt(R,ot,Pt,Wt)):e.texImage2D(i.TEXTURE_2D,0,F,ot.width,ot.height,0,Pt,Wt,ot.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Et&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,F,vt[0].width,vt[0].height,ot.depth);for(let ct=0,ve=vt.length;ct<ve;ct++)if(it=vt[ct],R.format!==or)if(Pt!==null)if(Et){if(Ut)if(R.layerUpdates.size>0){let Ht=Xp(it.width,it.height,R.format,R.type);for(let Bt of R.layerUpdates){let be=it.data.subarray(Bt*Ht/it.data.BYTES_PER_ELEMENT,(Bt+1)*Ht/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Bt,it.width,it.height,1,Pt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,it.width,it.height,ot.depth,Pt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,F,it.width,it.height,ot.depth,0,it.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,it.width,it.height,ot.depth,Pt,Wt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,F,it.width,it.height,ot.depth,0,Pt,Wt,it.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Et&&Nt&&e.texStorage2D(i.TEXTURE_2D,ee,F,vt[0].width,vt[0].height);for(let ct=0,ve=vt.length;ct<ve;ct++)it=vt[ct],R.format!==or?Pt!==null?Et?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,Pt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,F,it.width,it.height,0,it.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Ut&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,Pt,Wt,it.data):e.texImage2D(i.TEXTURE_2D,ct,F,it.width,it.height,0,Pt,Wt,it.data)}else if(R.isDataArrayTexture)if(Et){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,F,ot.width,ot.height,ot.depth),Ut)if(R.layerUpdates.size>0){let ct=Xp(ot.width,ot.height,R.format,R.type);for(let ve of R.layerUpdates){let Ht=ot.data.subarray(ve*ct/ot.data.BYTES_PER_ELEMENT,(ve+1)*ct/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,ot.width,ot.height,1,Pt,Wt,Ht)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Pt,Wt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ot.width,ot.height,ot.depth,0,Pt,Wt,ot.data);else if(R.isData3DTexture)Et?(Nt&&e.texStorage3D(i.TEXTURE_3D,ee,F,ot.width,ot.height,ot.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Pt,Wt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,F,ot.width,ot.height,ot.depth,0,Pt,Wt,ot.data);else if(R.isFramebufferTexture){if(Nt)if(Et)e.texStorage2D(i.TEXTURE_2D,ee,F,ot.width,ot.height);else{let ct=ot.width,ve=ot.height;for(let Ht=0;Ht<ee;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,F,ct,ve,0,Pt,Wt,null),ct>>=1,ve>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==ct){ct.appendChild(ot),u.add(R),ct.onpaint=be=>{let _n=be.changedElements;for(let Ai of u)_n.includes(Ai.image)&&(Ai.needsUpdate=!0)},ct.requestPaint();return}let ve;try{ve=ct.getElementImageDefaultSize(ot)}catch(be){if(be.name!=="InvalidStateError")throw be;ct.requestPaint();return}let Ht=Math.ceil(ve.width),Bt=Math.ceil(ve.height);if(Ht===0||Bt===0)return;(Nt||L.__width!==Ht||L.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ht,L.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Ht,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Et&&Nt){let ct=oe(vt[0]);e.texStorage2D(i.TEXTURE_2D,ee,F,ct.width,ct.height)}for(let ct=0,ve=vt.length;ct<ve;ct++)it=vt[ct],Et?Ut&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Pt,Wt,it):e.texImage2D(i.TEXTURE_2D,ct,F,Pt,Wt,it);R.generateMipmaps=!1}else if(Et){if(Nt){let ct=oe(ot);e.texStorage2D(i.TEXTURE_2D,ee,F,ct.width,ct.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Wt,ot)}else e.texImage2D(i.TEXTURE_2D,0,F,Pt,Wt,ot);S(R)&&R.mipmapsAutoUpdate===!0&&M(ft),Dt.__version=bt.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function j(L,R,$){if(R.image.length!==6)return;let ft=Vt(L,R),at=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let bt=n.get(at);if(at.version!==bt.__version||ft===!0){e.activeTexture(i.TEXTURE0+$);let Dt=Ne.getPrimaries(Ne.workingColorSpace),st=R.colorSpace===bs?null:Ne.getPrimaries(R.colorSpace),ot=R.colorSpace===bs||Dt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Pt=R.isCompressedTexture||R.image[0].isCompressedTexture,Wt=R.image[0]&&R.image[0].isDataTexture,F=[];for(let Bt=0;Bt<6;Bt++)!Pt&&!Wt?F[Bt]=v(R.image[Bt],!0,r.maxCubemapSize):F[Bt]=Wt?R.image[Bt].image:R.image[Bt],F[Bt]=Yt(R,F[Bt]);let it=F[0],vt=s.convert(R.format,R.colorSpace),Et=s.convert(R.type),Nt=b(R.internalFormat,vt,Et,R.normalized,R.colorSpace),Ut=R.isVideoTexture!==!0,ee=bt.__version===void 0||ft===!0,ct=at.dataReady,ve=y(R,it);re(i.TEXTURE_CUBE_MAP,R);let Ht;if(R.isDepthTexture){if(Nt=_(R.format===Zr,R.type),ee)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,it.width,it.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,it.width,it.height,0,vt,Et,null)}else if(Pt){Ut&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Nt,it.width,it.height);for(let Bt=0;Bt<6;Bt++){Ht=F[Bt].mipmaps;for(let be=0;be<Ht.length;be++){let _n=Ht[be];R.format!==or?vt!==null?Ut?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be,0,0,_n.width,_n.height,vt,_n.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be,Nt,_n.width,_n.height,0,_n.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be,0,0,_n.width,_n.height,vt,Et,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be,Nt,_n.width,_n.height,0,vt,Et,_n.data)}}}else{if(Ht=R.mipmaps,Ut&&ee){Ht.length>0&&ve++;let Bt=oe(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Nt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Wt){Ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,F[Bt].width,F[Bt].height,vt,Et,F[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,F[Bt].width,F[Bt].height,0,vt,Et,F[Bt].data);for(let be=0;be<Ht.length;be++){let Ai=Ht[be].image[Bt].image;Ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be+1,0,0,Ai.width,Ai.height,vt,Et,Ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be+1,Nt,Ai.width,Ai.height,0,vt,Et,Ai.data)}}else{Ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,vt,Et,F[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Nt,vt,Et,F[Bt]);for(let be=0;be<Ht.length;be++){let _n=Ht[be];Ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be+1,0,0,vt,Et,_n.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,be+1,Nt,vt,Et,_n.image[Bt])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),bt.__version=at.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function q(L,R,$,ft,at,bt){let Dt=s.convert($.format,$.colorSpace),st=s.convert($.type),ot=b($.internalFormat,Dt,st,$.normalized,$.colorSpace),Pt=n.get(R),Wt=n.get($);if(Wt.__renderTarget=R,!Pt.__hasExternalTextures){let F=Math.max(1,R.width>>bt),it=Math.max(1,R.height>>bt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,bt,ot,F,it,R.depth,0,Dt,st,null):e.texImage2D(at,bt,ot,F,it,0,Dt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,at,Wt.__webglTexture,0,pe(R)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,at,Wt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let ft=R.depthTexture,at=ft&&ft.isDepthTexture?ft.type:null,bt=_(R.stencilBuffer,at),Dt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(R),bt,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(R),bt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,bt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{let ft=R.textures;for(let at=0;at<ft.length;at++){let bt=ft[at],Dt=s.convert(bt.format,bt.colorSpace),st=s.convert(bt.type),ot=b(bt.internalFormat,Dt,st,bt.normalized,bt.colorSpace);Tt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(R),ot,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(R),ot,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ot,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(L,R,$){let ft=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(R.depthTexture);at.__renderTarget=R;let bt=ft?R.depthTexture.image[0]:R.depthTexture.image;(!at.__webglTexture||bt.width!==R.width||bt.height!==R.height)&&(bt.width=R.width,bt.height=R.height,R.depthTexture.needsUpdate=!0),ft?Q(R.depthTexture,0):et(R.depthTexture,0);let Dt=at.__webglTexture,st=pe(R),ot=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Pt=R.depthTexture.format===Zr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Gr)Tt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ot,Dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ot,Dt,0);else if(R.depthTexture.format===Zr)Tt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ot,Dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ot,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(L){let R=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let ft=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ft){let at=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ft.removeEventListener("dispose",at)};ft.addEventListener("dispose",at),R.__depthDisposeCallback=at}R.__boundDepthTexture=ft}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let ft=0;ft<6;ft++)xt(R.__webglFramebuffer[ft],L,ft);else L.texture.mipmaps.length>0?xt(R.__webglFramebuffer[0],L,0):xt(R.__webglFramebuffer,L,0);else if($){R.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ft]),R.__webglDepthbuffer[ft]===void 0)R.__webglDepthbuffer[ft]=i.createRenderbuffer(),pt(R.__webglDepthbuffer[ft],L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,bt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),pt(R.__webglDepthbuffer,L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(L,R,$){let ft=n.get(L);R!==void 0&&q(ft.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ie(L)}function mt(L){let R=L.texture,$=n.get(L),ft=n.get(R);L.addEventListener("dispose",T),P(L);let at=L.textures,bt=L.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=R.version,a.memory.textures++),bt){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(R.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let ot=0;ot<R.mipmaps.length;ot++)$.__webglFramebuffer[st][ot]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<R.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let st=0,ot=at.length;st<ot;st++){let Pt=n.get(at[st]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Tt(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let ot=at[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let Pt=s.convert(ot.format,ot.colorSpace),Wt=s.convert(ot.type),F=b(ot.internalFormat,Pt,Wt,ot.normalized,ot.colorSpace,L.isXRRenderTarget===!0),it=pe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,F,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),pt($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),re(i.TEXTURE_CUBE_MAP,R);for(let st=0;st<6;st++)if(R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)q($.__webglFramebuffer[st][ot],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ot);else q($.__webglFramebuffer[st],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);S(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let st=0,ot=at.length;st<ot;st++){let Pt=at[st],Wt=n.get(Pt),F=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Wt.__webglTexture),re(F,Pt),q($.__webglFramebuffer,L,Pt,i.COLOR_ATTACHMENT0+st,F,0),S(Pt)&&M(F)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ft.__webglTexture),re(st,R),R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)q($.__webglFramebuffer[ot],L,R,i.COLOR_ATTACHMENT0,st,ot);else q($.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,st,0);S(R)?M(st):R.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ie(L)}function U(L){let R=L.textures;for(let $=0,ft=R.length;$<ft;$++){let at=R[$];if(S(at)&&at.mipmapsAutoUpdate===!0){let bt=w(L),Dt=n.get(at).__webglTexture;e.bindTexture(bt,Dt),M(bt),e.unbindTexture()}}}let te=[];function Jt(L){if(L.samples>0){if(Tt(L)===!1){let R=L.textures,$=L.width,ft=L.height,at=i.COLOR_BUFFER_BIT,bt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),st=R.length>1;if(st)for(let Pt=0;Pt<R.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<R.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let Wt=n.get(R[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,$,ft,0,0,$,ft,at,i.NEAREST),l===!0&&(te.length=0,te.push(i.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&te.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Pt=0;Pt<R.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let Wt=n.get(R[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function pe(L){return Math.min(r.maxSamples,L.samples)}function Tt(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function me(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Yt(L,R){let $=L.colorSpace,ft=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==ql&&$!==bs&&(Ne.getTransfer($)===Xe?(ft!==or||at!==Pi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",$)),R}function oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=W,this.getTextureUnits=tt,this.setTextureUnits=K,this.setTexture2D=et,this.setTexture2DArray=lt,this.setTexture3D=gt,this.setTextureCube=Q,this.rebindTextures=jt,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Tt,this.dispose=N}function Pw(i,t){function e(n,r=bs){let s,a=Ne.getTransfer(r);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Pu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Iu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ip)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cp)return i.BYTE;if(n===Pp)return i.SHORT;if(n===il)return i.UNSIGNED_SHORT;if(n===Cu)return i.INT;if(n===Er)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Ar)return i.HALF_FLOAT;if(n===Dp)return i.ALPHA;if(n===Np)return i.RGB;if(n===or)return i.RGBA;if(n===Gr)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===Lu)return i.RED;if(n===Du)return i.RED_INTEGER;if(n===ta)return i.RG;if(n===Nu)return i.RG_INTEGER;if(n===Uu)return i.RGBA_INTEGER;if(n===yc||n===Mc||n===Sc||n===bc)if(a===Xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fu||n===Ou||n===Bu||n===ku)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ou)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zu||n===Hu||n===Gu||n===Vu||n===Wu||n===Tc||n===Xu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zu||n===Hu)return a===Xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gu)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vu)return s.COMPRESSED_R11_EAC;if(n===Wu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Tc)return s.COMPRESSED_RG11_EAC;if(n===Xu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qu||n===Yu||n===Zu||n===$u||n===Ju||n===Ku||n===Qu||n===ju||n===tf||n===ef||n===nf||n===rf||n===sf||n===af)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qu)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yu)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zu)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$u)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ju)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ku)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qu)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ju)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tf)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ef)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nf)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rf)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sf)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===af)return a===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===of||n===lf||n===cf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===of)return a===Xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hf||n===uf||n===wc||n===ff)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===hf)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ff)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Iw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lw=`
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

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ec(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:Iw,fragmentShader:Lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o0=class extends Vr{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new a0,g={},v=e.getContextAttributes(),S=null,M=null,w=[],b=[],_=new Mt,y=null,P=null,A=new ci;A.viewport=new Fe;let E=new ci;E.viewport=new Fe;let T=[A,E],I=new Eu,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=w[X];return et===void 0&&(et=new qo,w[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=w[X];return et===void 0&&(et=new qo,w[X]=et),et.getGripSpace()},this.getHand=function(X){let et=w[X];return et===void 0&&(et=new qo,w[X]=et),et.getHandSpace()};function O(X){let et=b.indexOf(X.inputSource);if(et===-1)return;let lt=w[et];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||a),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",Y);for(let X=0;X<w.length;X++){let et=b[X];et!==null&&(b[X]=null,w[X].disconnect(et))}D=null,N=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(S),d=null,f=null,u=null,r=null,M=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",H),r.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,gt=null,Q=null;v.depth&&(Q=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?Zr:Gr,gt=v.stencil?qa:Er);let Ct={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ct),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Wi(f.textureWidth,f.textureHeight,{format:or,type:Pi,depthTexture:new Ms(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,lt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Wi(d.framebufferWidth,d.framebufferHeight,{format:or,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),_t.setContext(r),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(X){for(let et=0;et<X.removed.length;et++){let lt=X.removed[et],gt=b.indexOf(lt);gt>=0&&(b[gt]=null,w[gt].disconnect(lt))}for(let et=0;et<X.added.length;et++){let lt=X.added[et],gt=b.indexOf(lt);if(gt===-1){for(let Ct=0;Ct<w.length;Ct++)if(Ct>=b.length){b.push(lt),gt=Ct;break}else if(b[Ct]===null){b[Ct]=lt,gt=Ct;break}if(gt===-1)break}let Q=w[gt];Q&&Q.connect(lt)}}function B(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let et=X.near,lt=X.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(lt=p.depthFar)),I.near=E.near=A.near=et,I.far=E.far=A.far=lt,(D!==I.near||N!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,N=I.far),I.layers.mask=X.layers.mask|6,A.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let gt=X.parent,Q=I.cameras;B(I,gt);for(let Ct=0;Ct<Q.length;Ct++)B(Q[Ct],gt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),W(X,I,gt)};function W(X,et,lt){lt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(X){return g[X]};let tt=null;function K(X,et){if(h=et.getViewerPose(c||a),m=et,h!==null){let lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let gt=!1;lt.length!==I.cameras.length&&(I.cameras.length=0,gt=!0);for(let Ot=0;Ot<lt.length;Ot++){let re=lt[Ot],Vt=null;if(d!==null)Vt=d.getViewport(re);else{let yt=u.getViewSubImage(f,re);Vt=yt.viewport,Ot===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let nt=T[Ot];nt===void 0&&(nt=new ci,nt.layers.enable(Ot),nt.viewport=new Fe,T[Ot]=nt),nt.matrix.fromArray(re.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(re.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ot===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),gt===!0&&I.cameras.push(nt)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ot=u.getDepthInformation(lt[0]);Ot&&Ot.isValid&&Ot.texture&&p.init(Ot,r.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<lt.length;Ot++){let re=lt[Ot].camera;if(re){let Vt=g[re];Vt||(Vt=new ec,g[re]=Vt);let nt=u.getCameraImage(re);Vt.sourceTexture=nt}}}}for(let lt=0;lt<w.length;lt++){let gt=b[lt],Q=w[lt];gt!==null&&Q!==void 0&&Q.update(gt,et,c||a)}tt&&tt(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let _t=new hx;_t.setAnimationLoop(K),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},Dw=new ge,yx=new ye;yx.set(-1,0,0,0,1,0,0,0,1);function Nw(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Gp(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,v,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),u(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Bn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Bn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,M=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Dw.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yx),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Uw(i,t,e,n){let r={},s={};function a(v,S){let M=S.program;n.uniformBlockBinding(v,M,r[v.id])}function o(v,S){let M=r[v.id];M===void 0&&(m(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",p));let w=S.program;n.updateUBOMapping(v,w);let b=t.render.frame;s[v.id]!==b&&(c(v),s[v.id]=b)}function l(v){let S=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=r[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,_=M.length;b<_;b++){let y=M[b];if(Array.isArray(y))for(let P=0,A=y.length;P<A;P++)h(y[P],b,P,w);else h(y,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,w){if(f(v,S,M,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let P=0;P<_.length;P++){let A=_[P],E=x(A,!0);u(A,v.__data,y),y+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,w){let b=v.value,_=S+"_"+M;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let y=w[_],P=!1;for(let A=0;A<b.length;A++)d(b[A],y,A)===!0&&(P=!0);return P}return d(b,w,_)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let w=S[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let S=v.uniforms,M=0,w=16;for(let _=0,y=S.length;_<y;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,E=P.length;A<E;A++){let T=P[A],I=Array.isArray(T.value)?T.value:[T.value],D=Array.isArray(S[_])||Array.isArray(T.value),N=M;for(let H=0,Y=I.length;H<Y;H++){let B=I[H],W=x(B,D),tt=M%w,K=tt%W.boundary,_t=tt+K;M+=K,_t!==0&&w-_t<W.storage&&(M+=w-_t),H===0&&(N=M),M+=W.storage}let O=T.type==="int"?Int32Array:T.type==="uint"?Uint32Array:Float32Array;T.__data=new O((M-N)/Float32Array.BYTES_PER_ELEMENT),T.__offset=N}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):he("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let S=v.target;S.removeEventListener("dispose",p),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:g}}var Fw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$r=null;function Ow(){return $r===null&&($r=new $o(Fw,16,16,ta,Ar),$r.name="DFG_LUT",$r.minFilter=Kn,$r.magFilter=Kn,$r.wrapS=kr,$r.wrapT=kr,$r.generateMipmaps=!1,$r.needsUpdate=!0),$r}var vf=class{constructor(t={}){let{canvas:e=I_(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pi}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([Uu,Nu,Du]),g=new Set([Pi,Er,il,qa,Pu,Iu]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,_=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,T=null,I=null,D=null,N=null;this._outputColorSpace=On;let O=0,H=0,Y=null,B=-1,W=null,tt=new Fe,K=new Fe,_t=null,X=new le(0),et=0,lt=e.width,gt=e.height,Q=1,Ct=null,de=null,Ot=new Fe(0,0,lt,gt),re=new Fe(0,0,lt,gt),Vt=!1,nt=new Zs,yt=new au,St=!1,j=!1,q=new ge,pt=new V,xt=new Fe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function mt(){return Y===null?Q:1}let U=n;function te(C,G){return e.getContext(C,G)}let Jt,pe,Tt,me,Yt,oe,L,R,$,ft,at,bt,Dt,st,ot,Pt,Wt,F,it,vt,Et,Nt,Ut;try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),U===null){let G="webgl2";if(U=te(G,C),U===null)throw te(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(C){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ue("WebGLRenderer: "+C.message),C}function ee(){Jt=new Zb(U),Jt.init(),Et=new Pw(U,Jt),pe=new Ob(U,Jt,t,Et),Tt=new Rw(U,Jt),pe.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),I=U.createFramebuffer(),D=U.createFramebuffer(),N=U.createFramebuffer(),me=new Kb(U),Yt=new pw,oe=new Cw(U,Jt,Tt,Yt,pe,Et,me),L=new Yb(A),R=new JM(U),Nt=new Ub(U,R),$=new $b(U,R,me,Nt),ft=new jb(U,$,R,Nt,me),F=new Qb(U,pe,oe),ot=new Bb(Yt),at=new dw(A,L,Jt,pe,Nt,ot),bt=new Nw(A,Yt),Dt=new gw,st=new Sw(Jt),Wt=new Nb(A,L,Tt,ft,m,l),Pt=new Aw(A,ft,pe),Ut=new Uw(U,me,pe,Tt),it=new Fb(U,Jt,me),vt=new Jb(U,Jt,me),me.programs=at.programs,A.capabilities=pe,A.extensions=Jt,A.properties=Yt,A.renderLists=Dt,A.shadowMap=Pt,A.state=Tt,A.info=me}x!==Pi&&(P=new eT(x,e.width,e.height,o,r,s));let ct=new o0(A,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C===void 0||C===Q||(Q=C,this.setSize(lt,gt,!1))},this.getSize=function(C){return C.set(lt,gt)},this.setSize=function(C,G,J=!0){if(ct.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=C,gt=G,e.width=Math.floor(C*Q),e.height=Math.floor(G*Q),J===!0&&(e.style.width=C+"px",e.style.height=G+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(lt*Q,gt*Q).floor()},this.setDrawingBufferSize=function(C,G,J){lt=C,gt=G,Q=J,e.width=Math.floor(C*J),e.height=Math.floor(G*J),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(x===Pi){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(Ot)},this.setViewport=function(C,G,J,Z){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,G,J,Z),Tt.viewport(tt.copy(Ot).multiplyScalar(mt()).round())},this.getScissor=function(C){return C.copy(re)},this.setScissor=function(C,G,J,Z){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,G,J,Z),Tt.scissor(K.copy(re).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){Tt.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){Ct=C},this.setTransparentSort=function(C){de=C},this.getClearColor=function(C){return C.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,J=!0){let Z=0;if(C){let k=!1;if(Y!==null){let ht=Y.texture.format;k=p.has(ht)}if(k){let ht=Y.texture.type,It=g.has(ht),dt=Wt.getClearColor(),Lt=Wt.getClearAlpha(),ne=dt.r,ce=dt.g,De=dt.b;It?(v[0]=ne,v[1]=ce,v[2]=De,v[3]=Lt,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=ne,S[1]=ce,S[2]=De,S[3]=Lt,U.clearBufferiv(U.COLOR,0,S))}else Z|=U.COLOR_BUFFER_BIT}G&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),T=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),P!==null&&P.dispose(),Wt.dispose(),Dt.dispose(),st.dispose(),oe.dispose(),Yt.dispose(),L.dispose(),ft.dispose(),$.dispose(),Nt.dispose(),Ut.dispose(),at.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ll),ct.removeEventListener("sessionend",bo),Ur.stop()};function ve(C){C.preventDefault(),kp("WebGLRenderer: Context Lost."),E=!0}function Ht(){kp("WebGLRenderer: Context Restored."),E=!1;let C=me.autoReset,G=Pt.enabled,J=Pt.autoUpdate,Z=Pt.needsUpdate,k=Pt.type;ee(),me.autoReset=C,Pt.enabled=G,Pt.autoUpdate=J,Pt.needsUpdate=Z,Pt.type=k}function Bt(C){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function be(C){let G=C.target;G.removeEventListener("dispose",be),_n(G)}function _n(C){Ai(C),Yt.remove(C)}function Ai(C){let G=Yt.get(C).programs;G!==void 0&&(G.forEach(function(J){at.releaseProgram(J)}),(C.isShaderMaterial||C.isNodeMaterial)&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,J,Z,k,ht){G===null&&(G=ie);let It=k.isMesh&&k.matrixWorld.determinantAffine()<0,dt=Ft(C,G,J,Z,k);Tt.setMaterial(Z,It);let Lt=J.index,ne=1;if(Z.wireframe===!0){if(Lt=$.getWireframeAttribute(J),Lt===void 0)return;ne=2}let ce=J.drawRange,De=J.attributes.position,Qt=ce.start*ne,Le=(ce.start+ce.count)*ne;ht!==null&&(Qt=Math.max(Qt,ht.start*ne),Le=Math.min(Le,(ht.start+ht.count)*ne)),Lt!==null?(Qt=Math.max(Qt,0),Le=Math.min(Le,Lt.count)):De!=null&&(Qt=Math.max(Qt,0),Le=Math.min(Le,De.count));let Tn=Le-Qt;if(Tn<0||Tn===1/0)return;Nt.setup(k,Z,dt,J,Lt);let ln,tn=it;if(Lt!==null&&(ln=R.get(Lt),tn=vt,tn.setIndex(ln)),k.isMesh)Z.wireframe===!0?(Tt.setLineWidth(Z.wireframeLinewidth*mt()),tn.setMode(U.LINES)):tn.setMode(U.TRIANGLES);else if(k.isLine){let si=Z.linewidth;si===void 0&&(si=1),Tt.setLineWidth(si*mt()),k.isLineSegments?tn.setMode(U.LINES):k.isLineLoop?tn.setMode(U.LINE_LOOP):tn.setMode(U.LINE_STRIP)}else k.isPoints?tn.setMode(U.POINTS):k.isSprite&&tn.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))tn.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let si=k._multiDrawStarts,Kt=k._multiDrawCounts,Mi=k._multiDrawCount,Ge=Lt?R.get(Lt).bytesPerElement:1,ba=Yt.get(Z).currentProgram.getUniforms();for(let ai=0;ai<Mi;ai++)ba.setValue(U,"_gl_DrawID",ai),tn.render(si[ai]/Ge,Kt[ai])}else if(k.isInstancedMesh)tn.renderInstances(Qt,Tn,k.count);else if(J.isInstancedBufferGeometry){let si=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Kt=Math.min(J.instanceCount,si);tn.renderInstances(Qt,Tn,Kt)}else tn.render(Qt,Tn)};function Mo(C,G,J,Z){T!==null&&C.isNodeMaterial&&T.setObject(Z,C),St===!0&&ot.setState(C,J,!1),C.transparent===!0&&C.side===qe&&C.forceSinglePass===!1?(C.side=Bn,C.needsUpdate=!0,wt(C,G,Z),C.side=qr,C.needsUpdate=!0,wt(C,G,Z),C.side=qe):wt(C,G,Z)}this.compile=function(C,G,J=null){J===null&&(J=C),T!==null&&T.renderStart(C,G,J),b=st.get(J),b.init(G),y.push(b),J.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),C!==J&&C.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),T!==null&&T.updateLights(b.state.lightsArray),j=this.localClippingEnabled,St=ot.init(this.clippingPlanes,j),St===!0&&ot.setGlobalState(this.clippingPlanes,G),T!==null&&Pt.render(b.state.shadowsArray,J,G);let Z=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ht=k.material;if(ht)if(Array.isArray(ht))for(let It=0;It<ht.length;It++){let dt=ht[It];Mo(dt,J,G,k),Z.add(dt)}else Mo(ht,J,G,k),Z.add(ht)}),b=y.pop(),T!==null&&T.renderEnd(),Z},this.compileAsync=function(C,G,J=null){let Z=this.compile(C,G,J);return new Promise(k=>{function ht(){if(Z.forEach(function(It){let Lt=Yt.get(It).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(It)}),Z.size===0){k(C);return}setTimeout(ht,10)}Jt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Sa=null;function So(C){Sa&&Sa(C)}function Ll(){Ur.stop()}function bo(){Ur.start()}let Ur=new hx;Ur.setAnimationLoop(So),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(C){Sa=C,ct.setAnimationLoop(C),C===null?Ur.stop():Ur.start()},ct.addEventListener("sessionstart",Ll),ct.addEventListener("sessionend",bo),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;T!==null&&T.renderStart(C,G);let J=ct.enabled===!0&&ct.isPresenting===!0,Z=P!==null&&(Y===null||J)&&P.begin(A,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(G),G=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,G,Y),b=st.get(C,y.length),b.init(G),b.state.textureUnits=oe.getTextureUnits(),y.push(b),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?yt.setFromArrayCamera(G):nt.setFromProjectionMatrix(q,rr,G.reversedDepth),j=this.localClippingEnabled,St=ot.init(this.clippingPlanes,j),w=Dt.get(C,_.length),w.init(),_.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let It=A.xr.getDepthSensingMesh();It!==null&&zs(It,G,-1/0,A.sortObjects)}zs(C,G,0,A.sortObjects),w.finish(),T!==null&&T.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Ct,de),jt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,jt&&Wt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),St===!0&&ot.beginShadows();let k=b.state.shadowsArray;if(Pt.render(k,C,G),St===!0&&ot.endShadows(),(Z&&P.hasRenderPass())===!1){let It=w.opaque,dt=w.transmissive;if(b.setupLights(),G.isArrayCamera){let Lt=G.cameras;if(dt.length>0)for(let ne=0,ce=Lt.length;ne<ce;ne++){let De=Lt[ne];To(It,dt,C,De)}jt&&Wt.render(C);for(let ne=0,ce=Lt.length;ne<ce;ne++){let De=Lt[ne];Dl(w,C,De,De.viewport)}}else dt.length>0&&To(It,dt,C,G),jt&&Wt.render(C),Dl(w,C,G)}Y!==null&&H===0&&(oe.updateMultisampleRenderTarget(Y),oe.updateRenderTargetMipmap(Y)),Z&&P.end(A),C.isScene===!0&&C.onAfterRender(A,C,G),Nt.resetDefaultState(),B=-1,W=null,y.pop(),y.length>0?(b=y[y.length-1],oe.setTextureUnits(b.state.textureUnits),St===!0&&ot.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,T!==null&&T.renderEnd()};function zs(C,G,J,Z){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let It=G.isArrayCamera?yt:nt;if(!C.frustumCulled||C.intersectsFrustum(It)){Z&&xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(q);let dt=ft.update(C),Lt=C.material;Lt.visible&&w.push(C,dt,Lt,J,xt.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let It=G.isArrayCamera?yt:nt;if(!C.frustumCulled||C.intersectsFrustum(It)){let dt=ft.update(C),Lt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xt.copy(C.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),xt.copy(dt.boundingSphere.center)),xt.applyMatrix4(C.matrixWorld).applyMatrix4(q)),Array.isArray(Lt)){let ne=dt.groups;for(let ce=0,De=ne.length;ce<De;ce++){let Qt=ne[ce],Le=Lt[Qt.materialIndex];Le&&Le.visible&&w.push(C,dt,Le,J,xt.z,Qt,G)}}else Lt.visible&&w.push(C,dt,Lt,J,xt.z,null,G)}}}let ht=C.children;for(let It=0,dt=ht.length;It<dt;It++)zs(ht[It],G,J,Z)}function Dl(C,G,J,Z){let{opaque:k,transmissive:ht,transparent:It}=C;b.setupLightsView(J),St===!0&&ot.setGlobalState(A.clippingPlanes,J),Z&&Tt.viewport(tt.copy(Z)),k.length>0&&fs(k,G,J),ht.length>0&&fs(ht,G,J),It.length>0&&fs(It,G,J),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function To(C,G,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Qt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Wi(1,1,{generateMipmaps:!0,type:Qt?Ar:Pi,minFilter:Xa,samples:Math.max(4,pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let ht=b.state.transmissionRenderTarget[Z.id],It=Z.viewport||tt;ht.setSize(It.z*A.transmissionResolutionScale,It.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),Lt=A.getActiveCubeFace(),ne=A.getActiveMipmapLevel();A.setRenderTarget(ht),A.getClearColor(X),et=A.getClearAlpha(),et<1&&A.setClearColor(16777215,.5),A.clear(),jt&&Wt.render(J);let ce=A.toneMapping;A.toneMapping=Yr;let De=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),St===!0&&ot.setGlobalState(A.clippingPlanes,Z),fs(C,J,Z),oe.updateMultisampleRenderTarget(ht),oe.updateRenderTargetMipmap(ht),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Le=0,Tn=G.length;Le<Tn;Le++){let ln=G[Le],{object:tn,geometry:si,material:Kt,group:Mi}=ln;if(Kt.side===qe&&tn.layers.test(Z.layers)){let Ge=Kt.side;Kt.side=Bn,Kt.needsUpdate=!0,wd(tn,J,Z,si,Kt,Mi),Kt.side=Ge,Kt.needsUpdate=!0,Qt=!0}}Qt===!0&&(oe.updateMultisampleRenderTarget(ht),oe.updateRenderTargetMipmap(ht))}A.setRenderTarget(dt,Lt,ne),A.setClearColor(X,et),De!==void 0&&(Z.viewport=De),A.toneMapping=ce}function fs(C,G,J){let Z=G.isScene===!0?G.overrideMaterial:null;for(let k=0,ht=C.length;k<ht;k++){let It=C[k],{object:dt,geometry:Lt,group:ne}=It,ce=It.material;ce.allowOverride===!0&&Z!==null&&(ce=Z),dt.layers.test(J.layers)&&wd(dt,G,J,Lt,ce,ne)}}function wd(C,G,J,Z,k,ht){T!==null&&k.isNodeMaterial&&T.setObject(C,k),C.onBeforeRender(A,G,J,Z,k,ht),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(A,G,J,Z,C,ht),k.transparent===!0&&k.side===qe&&k.forceSinglePass===!1?(k.side=Bn,k.needsUpdate=!0,A.renderBufferDirect(J,G,Z,k,C,ht),k.side=qr,k.needsUpdate=!0,A.renderBufferDirect(J,G,Z,k,C,ht),k.side=qe):A.renderBufferDirect(J,G,Z,k,C,ht),C.onAfterRender(A,G,J,Z,k,ht)}function z(C){let G=0;for(let J of C)J.texture!==null&&G++;return G}function wt(C,G,J){G.isScene!==!0&&(G=ie);let Z=Yt.get(C),k=b.state.lights,ht=b.state.shadowsArray,It=k.state.version,dt=at.getParameters(C,k.state,ht,G,J,b.state.lightProbeGridArray),Lt=at.getProgramCacheKey(dt),ne=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let ce=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=L.get(C.envMap||Z.environment,ce),Z.envMapRotation=Z.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",be),ne=new Map,Z.programs=ne,Z.programVariants=new Map);let De=ne.get(Lt);if(De!==void 0){if(Z.currentProgram===De&&Z.lightsStateVersion===It)return qt(C,dt),De}else dt.uniforms=at.getUniforms(C),T!==null&&C.isNodeMaterial&&T.build(C,J,dt),C.onBeforeCompile(dt,A),De=at.acquireProgram(dt,Lt),ne.set(Lt,De),Z.uniforms=dt.uniforms;let Qt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qt.clippingPlanes=ot.uniform),qt(C,dt),Z.needsLights=Ze(C),Z.lightsStateVersion=It,Z.needsLights&&(Qt.ambientLightColor.value=k.state.ambient,Qt.sunLights.value=k.state.sun,Qt.sunLightShadows.value=k.state.sunShadow,Qt.directionalLights.value=k.state.directional,Qt.directionalLightShadows.value=k.state.directionalShadow,Qt.spotLights.value=k.state.spot,Qt.spotLightShadows.value=k.state.spotShadow,Qt.rectAreaLights.value=k.state.rectArea,Qt.ltc_1.value=k.state.rectAreaLTC1,Qt.ltc_2.value=k.state.rectAreaLTC2,Qt.pointLights.value=k.state.point,Qt.pointLightShadows.value=k.state.pointShadow,Qt.hemisphereLights.value=k.state.hemi,Qt.sunShadowMatrix.value=k.state.sunShadowMatrix,Qt.sunShadowCascade.value=k.state.sunShadowCascade,Qt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Qt.spotLightMatrix.value=k.state.spotLightMatrix,Qt.spotLightMap.value=k.state.spotLightMap,Qt.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.numLightProbeGrids=z(b.state.lightProbeGridArray),Z.currentProgram=De,Z.uniformsList=null,De}function ut(C,G,J,Z,k){let ht=Yt.get(C),It=ht.currentProgram.id+","+Z+","+k,dt=ht.programVariants.get(It);return dt===void 0?(dt=wt(C,G,J),ht.programVariants.set(It,dt)):(ht.currentProgram=dt,ht.uniformsList=null,ht.outputColorSpace=Z,ht.toneMapping=k),dt}function Xt(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=rl.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function qt(C,G){let J=Yt.get(C);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Ft(C,G,J,Z,k){G.isScene!==!0&&(G=ie),oe.resetTextureUnits();let ht=G.fog,It=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,dt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ne.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ne=L.get(Z.envMap||It,Lt),ce=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,De=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Qt=!!J.morphAttributes.position,Le=!!J.morphAttributes.normal,Tn=!!J.morphAttributes.color,ln=Yr;Z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ln=A.toneMapping);let tn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,si=tn!==void 0?tn.length:0,Kt=Yt.get(Z),Mi=b.state.lights;if(St===!0&&(j===!0||C!==W)){let cn=C===W&&Z.id===B;ot.setState(Z,C,cn)}let Ge=!1,ba=!1;Z.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Mi.state.version||k.isBatchedMesh&&Kt.batching===!1||!k.isBatchedMesh&&Kt.batching===!0||k.isBatchedMesh&&Kt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Kt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Kt.instancing===!1||!k.isInstancedMesh&&Kt.instancing===!0||k.isSkinnedMesh&&Kt.skinning===!1||!k.isSkinnedMesh&&Kt.skinning===!0||k.isInstancedMesh&&Kt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Kt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Kt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Kt.instancingMorph===!1&&k.morphTexture!==null||Kt.envMap!==ne||Z.fog===!0&&Kt.fog!==ht||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==ot.numPlanes||Kt.numIntersection!==ot.numIntersection)||Kt.vertexAlphas!==ce||Kt.vertexTangents!==De||Kt.morphTargets!==Qt||Kt.morphNormals!==Le||Kt.morphColors!==Tn||Kt.morphTargetsCount!==si||Kt.numLightProbeGrids!==z(b.state.lightProbeGridArray)?Ge=!0:(Kt.outputColorSpace!==dt||Kt.toneMapping!==ln)&&(ba=!0):(Ge=!0,Kt.__version=Z.version);let ai=Kt.currentProgram;(Ge===!0||ba===!0)&&(ai=ba===!0?ut(Z,G,k,dt,ln):wt(Z,G,k),T&&Z.isNodeMaterial&&T.onUpdateProgram(Z,ai,Kt));let dh=!1,Hs=!1,Ta=!1,ke=ai.getUniforms(),Wn=Kt.uniforms;if(Tt.useProgram(ai.program)&&(dh=!0,Hs=!0,Ta=!0),Z.id!==B&&(B=Z.id,Hs=!0),dh||W!==C){Tt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ke.setValue(U,"projectionMatrix",C.projectionMatrix),ke.setValue(U,"viewMatrix",C.matrixWorldInverse);let Fn=ke.map.cameraPosition;Fn!==void 0&&Fn.setValue(U,pt.setFromMatrixPosition(C.matrixWorld)),pe.logarithmicDepthBuffer&&ke.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ke.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,Hs=!0,Ta=!0)}if(Kt.needsLights&&(Mi.state.sunShadowMap.length>0&&ke.setValue(U,"sunShadowMap",Mi.state.sunShadowMap,oe),Mi.state.directionalShadowMap.length>0&&ke.setValue(U,"directionalShadowMap",Mi.state.directionalShadowMap,oe),Mi.state.spotShadowMap.length>0&&ke.setValue(U,"spotShadowMap",Mi.state.spotShadowMap,oe),Mi.state.pointShadowMap.length>0&&ke.setValue(U,"pointShadowMap",Mi.state.pointShadowMap,oe)),k.isSkinnedMesh){ke.setOptional(U,k,"bindMatrix"),ke.setOptional(U,k,"bindMatrixInverse");let cn=k.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ke.setValue(U,"boneTexture",cn.boneTexture,oe))}k.isBatchedMesh&&(ke.setOptional(U,k,"batchingTexture"),ke.setValue(U,"batchingTexture",k._matricesTexture,oe),ke.setOptional(U,k,"batchingIdTexture"),ke.setValue(U,"batchingIdTexture",k._indirectTexture,oe),ke.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&ke.setValue(U,"batchingColorTexture",k._colorsTexture,oe));let vr=J.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&F.update(k,J,ai),(Hs||Kt.receiveShadow!==k.receiveShadow)&&(Kt.receiveShadow=k.receiveShadow,ke.setValue(U,"receiveShadow",k.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Wn.envMapIntensity.value=G.environmentIntensity),Wn.dfgLUT!==void 0&&(Wn.dfgLUT.value=Ow()),Hs){if(ke.setValue(U,"toneMappingExposure",A.toneMappingExposure),Kt.needsLights&&we(Wn,Ta),ht&&Z.fog===!0&&bt.refreshFogUniforms(Wn,ht),bt.refreshMaterialUniforms(Wn,Z,Q,gt,b.state.transmissionRenderTarget[C.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let cn=M,Fn=0;for(let Fr of b.state.lightProbeGridArray)Fr.texture!==null&&(cn.textures[Fn]=Fr.texture,cn.min[Fn]=Fr.boundingBox.min,cn.max[Fn]=Fr.boundingBox.max,cn.resolution[Fn]=Fr.resolution,cn.intensity[Fn]=Fr.intensity,Fn++);for(let Fr in cn)cn[Fr].length=Fn;Wn.probesSH.value=cn.textures,Wn.probesMin.value=cn.min,Wn.probesMax.value=cn.max,Wn.probesResolution.value=cn.resolution,Wn.probesIntensity.value=cn.intensity}rl.upload(U,Xt(Kt),Wn,oe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(rl.upload(U,Xt(Kt),Wn,oe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ke.setValue(U,"center",k.center),ke.setValue(U,"modelViewMatrix",k.modelViewMatrix),ke.setValue(U,"normalMatrix",k.normalMatrix),ke.setValue(U,"modelMatrix",k.matrixWorld),Z.uniformsGroups!==void 0){let cn=Z.uniformsGroups;for(let Fn=0,Fr=cn.length;Fn<Fr;Fn++){let og=cn[Fn];Ut.update(og,ai),Ut.bind(og,ai)}}return ai}function we(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Ze(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,G,J){let Z=Yt.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Yt.get(C.texture).__webglTexture=G,Yt.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:J,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let J=Yt.get(C);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,J=0){Y=C,O=G,H=J;let Z=null,k=!1,ht=!1;if(C){let dt=Yt.get(C);if(dt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),tt.copy(C.viewport),K.copy(C.scissor),_t=C.scissorTest,Tt.viewport(tt),Tt.scissor(K),Tt.setScissorTest(_t),B=-1;return}else if(dt.__webglFramebuffer===void 0)oe.setupRenderTarget(C);else if(dt.__hasExternalTextures)oe.rebindTextures(C,Yt.get(C.texture).__webglTexture,Yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ce=C.depthTexture;if(dt.__boundDepthTexture!==ce){if(ce!==null&&Yt.has(ce)&&(C.width!==ce.image.width||C.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(C)}}let Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);let ne=Yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[G])?Z=ne[G][J]:Z=ne[G],k=!0):C.samples>0&&oe.useMultisampledRTT(C)===!1?Z=Yt.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?Z=ne[J]:Z=ne,tt.copy(C.viewport),K.copy(C.scissor),_t=C.scissorTest}else tt.copy(Ot).multiplyScalar(Q).round(),K.copy(re).multiplyScalar(Q).round(),_t=Vt;if(J!==0&&(Z=I),Tt.bindFramebuffer(U.FRAMEBUFFER,Z)&&Tt.drawBuffers(C,Z),Tt.viewport(tt),Tt.scissor(K),Tt.setScissorTest(_t),k){let dt=Yt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,dt.__webglTexture,J)}else if(ht){let dt=G;for(let Lt=0;Lt<C.textures.length;Lt++){let ne=Yt.get(C.textures[Lt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Lt,ne.__webglTexture,J,dt)}}else if(C!==null&&J!==0){let dt=Yt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,J)}B=-1};function zi(C){let G=Yt.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=pe.textureFormatReadable(C.format),G.__typeReadable=pe.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,J,Z,k,ht,It,dt=0){if(!(C&&C.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let ne=Tt.getBoundFramebuffer(U.READ_FRAMEBUFFER);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);try{let ce=C.textures[dt],De=ce.format,Qt=ce.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let Le=zi(ce);if(Le.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Z&&J>=0&&J<=C.height-k&&U.readPixels(G,J,Z,k,Et.convert(De),Et.convert(Qt),ht)}finally{Tt.bindFramebuffer(U.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,G,J,Z,k,ht,It,dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(G>=0&&G<=C.width-Z&&J>=0&&J<=C.height-k){let ne=Tt.getBoundFramebuffer(U.READ_FRAMEBUFFER);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);let ce=C.textures[dt],De=ce.format,Qt=ce.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let Le=zi(ce);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Tn),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(G,J,Z,k,Et.convert(De),Et.convert(Qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(U.READ_FRAMEBUFFER,ne);let ln=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await D_(U,ln,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Tn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Tn),U.deleteSync(ln),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,J=0){let Z=Math.pow(2,-J),k=Math.floor(C.image.width*Z),ht=Math.floor(C.image.height*Z),It=G!==null?G.x:0,dt=G!==null?G.y:0;oe.setTexture2D(C,0),Tt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,It,dt,k,ht),Tt.unbindTexture()},this.copyTextureToTexture=function(C,G,J=null,Z=null,k=0,ht=0){let It,dt,Lt,ne,ce,De,Qt,Le,Tn,ln=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(J!==null)It=J.max.x-J.min.x,dt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,ne=J.min.x,ce=J.min.y,De=J.isBox3?J.min.z:0;else{let ke=Math.pow(2,-k);It=Math.floor(C.width*ke),dt=Math.floor(C.height*ke),C.isDataArrayTexture?Lt=ln.depth:C.isData3DTexture?Lt=Math.floor(ln.depth*ke):Lt=1,ne=0,ce=0,De=0}Z!==null?(Qt=Z.x,Le=Z.y,Tn=Z.z):(Qt=0,Le=0,Tn=0);let tn=Et.convert(G.format),si=Et.convert(G.type),Kt;G.isData3DTexture?(oe.setTexture3D(G,0),Kt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(oe.setTexture2DArray(G,0),Kt=U.TEXTURE_2D_ARRAY):(oe.setTexture2D(G,0),Kt=U.TEXTURE_2D),Tt.activeTexture(U.TEXTURE0),Tt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),Tt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Tt.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let Mi=Tt.getParameter(U.UNPACK_ROW_LENGTH),Ge=Tt.getParameter(U.UNPACK_IMAGE_HEIGHT),ba=Tt.getParameter(U.UNPACK_SKIP_PIXELS),ai=Tt.getParameter(U.UNPACK_SKIP_ROWS),dh=Tt.getParameter(U.UNPACK_SKIP_IMAGES);Tt.pixelStorei(U.UNPACK_ROW_LENGTH,ln.width),Tt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ln.height),Tt.pixelStorei(U.UNPACK_SKIP_PIXELS,ne),Tt.pixelStorei(U.UNPACK_SKIP_ROWS,ce),Tt.pixelStorei(U.UNPACK_SKIP_IMAGES,De);let Hs=C.isDataArrayTexture||C.isData3DTexture,Ta=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let ke=Yt.get(C),Wn=Yt.get(G),vr=Yt.get(ke.__renderTarget),cn=Yt.get(Wn.__renderTarget);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,vr.__webglFramebuffer),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let Fn=0;Fn<Lt;Fn++)Hs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(C).__webglTexture,k,De+Fn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(G).__webglTexture,ht,Tn+Fn)),U.blitFramebuffer(ne,ce,ne+It,ce+dt,Qt,Le,Qt+It,Le+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||Yt.has(C)){let ke=Yt.get(C),Wn=Yt.get(G);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,D),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let vr=0;vr<Lt;vr++)Hs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ke.__webglTexture,k,De+vr):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ke.__webglTexture,k),Ta?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wn.__webglTexture,ht,Tn+vr):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wn.__webglTexture,ht),k!==0?U.blitFramebuffer(ne,ce,ne+It,ce+dt,Qt,Le,Qt+It,Le+dt,U.COLOR_BUFFER_BIT,U.NEAREST):Ta?U.copyTexSubImage3D(Kt,ht,Qt,Le,Tn+vr,ne,ce,It,dt):U.copyTexSubImage2D(Kt,ht,Qt,Le,ne,ce,It,dt);Tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ta?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Kt,ht,Qt,Le,Tn,It,dt,Lt,tn,si,ln.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Kt,ht,Qt,Le,Tn,ln.width,ln.height,Lt,tn,ln.data):U.texSubImage3D(Kt,ht,Qt,Le,Tn,It,dt,Lt,tn,si,ln):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,Qt,Le,It,dt,tn,si,ln.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,Qt,Le,ln.width,ln.height,tn,ln.data):U.texSubImage2D(U.TEXTURE_2D,ht,Qt,Le,It,dt,tn,si,ln);Tt.pixelStorei(U.UNPACK_ROW_LENGTH,Mi),Tt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ge),Tt.pixelStorei(U.UNPACK_SKIP_PIXELS,ba),Tt.pixelStorei(U.UNPACK_SKIP_ROWS,ai),Tt.pixelStorei(U.UNPACK_SKIP_IMAGES,dh),ht===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap(Kt),Tt.unbindTexture()},this.initRenderTarget=function(C){Yt.get(C).__webglFramebuffer===void 0&&oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?oe.setTextureCube(C,0):C.isData3DTexture?oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?oe.setTexture2DArray(C,0):oe.setTexture2D(C,0),Tt.unbindTexture()},this.resetState=function(){O=0,H=0,Y=null,Tt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};function Ts(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Cx(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}var Ni={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Nc={duration:.5,overwrite:!1,delay:0},b0,Qn,mn,cr=1e8,Ke=1/cr,m0=Math.PI*2,Bw=m0/4,kw=0,Px=Math.sqrt,zw=Math.cos,Hw=Math.sin,Hn=function(t){return typeof t=="string"},wn=function(t){return typeof t=="function"},Es=function(t){return typeof t=="number"},Df=function(t){return typeof t>"u"},jr=function(t){return typeof t=="object"},Di=function(t){return t!==!1},T0=function(){return typeof window<"u"},Sf=function(t){return wn(t)||Hn(t)},Ix=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},pi=Array.isArray,Gw=/random\([^)]+\)/g,Vw=/,\s*/g,Mx=/(?:-?\.?\d|\.)+/gi,w0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ja=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,l0=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,E0=/[+-]=-?[.\d]+/,Ww=/[^,'"\[\]\s]+/gi,Xw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Mn,Kr,g0,A0,Ji={},Ef={},Lx,Dx=function(t){return(Ef=cl(t,Ji))&&mi},Nf=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Uc=function(t,e){return!e&&console.warn(t)},Nx=function(t,e){return t&&(Ji[t]=e)&&Ef&&(Ef[t]=e)||Ji},Fc=function(){return 0},qw={suppressEvents:!0,isStart:!0,kill:!1},bf={suppressEvents:!0,kill:!1},Yw={suppressEvents:!0},R0={},na=[],_0={},Ux,Ii={},c0={},Sx=30,Tf=[],C0="",P0=function(t){var e=t[0],n,r;if(jr(e)||wn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(r=Tf.length;r--&&!Tf[r].targetTest(e););n=Tf[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new N0(t[r],n)))||t.splice(r,1);return t},ia=function(t){return t._gsap||P0(hr(t))[0]._gsap},I0=function(t,e,n){return(n=t[e])&&wn(n)?t[e]():Df(n)&&t.getAttribute&&t.getAttribute(e)||n},bi=function(t,e){return(t=t.split(",")).forEach(e)||t},En=function(t){return Math.round(t*1e5)/1e5||0},yn=function(t){return Math.round(t*1e7)/1e7||0},to=function(t,e){var n=e.charAt(0),r=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+r:n==="-"?t-r:n==="*"?t*r:t/r},Zw=function(t,e){for(var n=e.length,r=0;t.indexOf(e[r])<0&&++r<n;);return r<n},Af=function(){var t=na.length,e=na.slice(0),n,r;for(_0={},na.length=0,n=0;n<t;n++)r=e[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},L0=function(t){return!!(t._initted||t._startAt||t.add)},Fx=function(t,e,n,r){na.length&&!Qn&&Af(),t.render(e,n,r||!!(Qn&&e<0&&L0(t))),na.length&&!Qn&&Af()},Ox=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Ww).length<2?e:Hn(t)?t.trim():t},Bx=function(t){return t},Ki=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},$w=function(t){return function(e,n){for(var r in n)r in e||r==="duration"&&t||r==="ease"||(e[r]=n[r])}},cl=function(t,e){for(var n in e)t[n]=e[n];return t},bx=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=jr(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},Rf=function(t,e){var n={},r;for(r in t)r in e||(n[r]=t[r]);return n},Ic=function(t){var e=t.parent||Mn,n=t.keyframes?$w(pi(t.keyframes)):Ki;if(Di(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Jw=function(t,e){for(var n=t.length,r=n===e.length;r&&n--&&t[n]===e[n];);return n<0},kx=function(t,e,n,r,s){n===void 0&&(n="_first"),r===void 0&&(r="_last");var a=t[r],o;if(s)for(o=e[s];a&&a[s]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[r]=e,e._prev=a,e.parent=e._dp=t,e},Uf=function(t,e,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=e._prev,a=e._next;s?s._next=a:t[n]===e&&(t[n]=a),a?a._prev=s:t[r]===e&&(t[r]=s),e._next=e._prev=e.parent=null},ra=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ja=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Kw=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},x0=function(t,e,n,r){return t._startAt&&(Qn?t._startAt.revert(bf):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,r))},Qw=function i(t){return!t||t._ts&&i(t.parent)},Tx=function(t){return t._repeat?hl(t._tTime,t=t.duration()+t._rDelay)*t:0},hl=function(t,e){var n=Math.floor(t=yn(t/e));return t&&n===t?n-1:n},Cf=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ff=function(t){return t._end=yn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ke)||0))},Of=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=yn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ff(t),n._dirty||Ja(n,t)),t},zx=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Cf(t.rawTime(),e),(!e._dur||zc(0,e.totalDuration(),n)-e._tTime>Ke)&&e.render(n,!0)),Ja(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ke}},Qr=function(t,e,n,r){return e.parent&&ra(e),e._start=yn((Es(n)?n:!n&&Pf(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Mn?lr(t,n,e):t._time)+e._delay),e._end=yn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),kx(t,e,"_first","_last",t._sort?"_start":0),Pf(e)||(t._recent=e),r||zx(t,e),t._ts<0&&Of(t,t._tTime),t},Hx=function(t,e){return(Ji.ScrollTrigger||Nf("scrollTrigger",e))&&Ji.ScrollTrigger.create(e,t)},Gx=function(t,e,n,r,s){if(O0(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Qn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Ux!==Li.frame)return na.push(t),t._lazy=[s,r],1},jw=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Pf=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},tE=function(t,e,n,r){var s=t.ratio,a=e<0||!e&&(!t._start&&jw(t)&&!(!t._initted&&Pf(t))||(t._ts<0||t._dp._ts<0)&&!Pf(t))?0:1,o=t._rDelay,l=0,c,h,u;if(o&&t._repeat&&(l=zc(0,t._tDur,e),h=hl(l,o),t._yoyo&&h&1&&(a=1-a),h!==hl(t._tTime,o)&&(s=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==s||Qn||r||t._zTime===Ke||!e&&t._zTime){if(!t._initted&&Gx(t,e,r,n,l))return;for(u=t._zTime,t._zTime=e||(n?Ke:0),n||(n=e&&!u),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&x0(t,e,n,!0),t._onUpdate&&!n&&$i(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&$i(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&ra(t,1),!n&&!Qn&&($i(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},eE=function(t,e,n){var r;if(n>e)for(r=t._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>e)return r;r=r._next}else for(r=t._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<e)return r;r=r._prev}},ul=function(t,e,n,r){var s=t._repeat,a=yn(e)||0,o=t._tTime/t._tDur;return o&&!r&&(t._time*=a/t._dur),t._dur=a,t._tDur=s?s<0?1e10:yn(a*(s+1)+t._rDelay*s):a,o>0&&!r&&Of(t,t._tTime=t._tDur*o),t.parent&&Ff(t),n||Ja(t.parent,t),t},wx=function(t){return t instanceof di?Ja(t):ul(t,t._dur)},nE={_start:0,endTime:Fc,totalDuration:Fc},lr=function i(t,e,n){var r=t.labels,s=t._recent||nE,a=t.duration()>=cr?s.endTime(!1):t._dur,o,l,c;return Hn(e)&&(isNaN(e)||e in r)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(e in r||(r[e]=a),r[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(pi(n)?n[0]:n).totalDuration()),o>1?i(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Lc=function(t,e,n){var r=Es(e[1]),s=(r?2:1)+(t<2?0:1),a=e[s],o,l;if(r&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Di(l.vars.inherit)&&l.parent;a.immediateRender=Di(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[s-1]}return new In(e[0],a,e[s+1])},sa=function(t,e){return t||t===0?e(t):e},zc=function(t,e,n){return n<t?t:n>e?e:n},jn=function(t,e){return!Hn(t)||!(e=Xw.exec(t))?"":e[1]},iE=function(t,e,n){return sa(n,function(r){return zc(t,e,r)})},v0=[].slice,Vx=function(t,e){return t&&jr(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&jr(t[0]))&&!t.nodeType&&t!==Kr},rE=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(r){var s;return Hn(r)&&!e||Vx(r,1)?(s=n).push.apply(s,hr(r)):n.push(r)})||n},hr=function(t,e,n){return mn&&!e&&mn.selector?mn.selector(t):Hn(t)&&!n&&(g0||!fl())?v0.call((e||A0).querySelectorAll(t),0):pi(t)?rE(t,n):Vx(t)?v0.call(t,0):t?[t]:[]},y0=function(t){return t=hr(t)[0]||Uc("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return hr(e,n.querySelectorAll?n:n===t?Uc("Invalid scope")||A0.createElement("div"):t)}},Wx=function(t){return t.sort(function(){return .5-Math.random()})},Xx=function(t){if(wn(t))return t;var e=jr(t)?t:{each:t},n=Ka(e.ease),r=e.from||0,s=parseFloat(e.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=e.axis,h=r,u=r;return Hn(r)?h=u={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(h=r[0],u=r[1]),function(f,d,m){var x=(m||e).length,p=a[x],g,v,S,M,w,b,_,y,P;if(!p){if(P=e.grid==="auto"?0:(e.grid||[1,cr])[1],!P){for(_=-cr;_<(_=m[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(p=a[x]=[],g=l?Math.min(P,x)*h-.5:r%P,v=P===cr?0:l?x*u/P-.5:r/P|0,_=0,y=cr,b=0;b<x;b++)S=b%P-g,M=v-(b/P|0),p[b]=w=c?Math.abs(c==="y"?M:S):Px(S*S+M*M),w>_&&(_=w),w<y&&(y=w);r==="random"&&Wx(p),p.max=_-y,p.min=y,p.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(P>x?x-1:c?c==="y"?x/P:P:Math.max(P,x/P))||0)*(r==="edges"?-1:1),p.b=x<0?s-x:s,p.u=jn(e.amount||e.each)||0,n=n&&x<0?_E(n):n}return x=(p[f]-p.min)/p.max||0,yn(p.b+(n?n(x):x)*p.v)+p.u}},M0=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var r=yn(Math.round(parseFloat(n)/t)*t*e);return(r-r%1)/e+(Es(n)?0:jn(n))}},qx=function(t,e){var n=pi(t),r,s;return!n&&jr(t)&&(r=n=t.radius||cr,t.values?(t=hr(t.values),(s=!Es(t[0]))&&(r*=r)):t=M0(t.increment)),sa(e,n?wn(t)?function(a){return s=t(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=cr,h=0,u=t.length,f,d;u--;)s?(f=t[u].x-o,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-o),f<c&&(c=f,h=u);return h=!r||c<=r?t[h]:a,s||h===a||Es(a)?h:h+jn(a)}:M0(t))},Yx=function(t,e,n,r){return sa(pi(t)?!e:n===!0?!!(n=0):!r,function(){return pi(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*r)/r})},sE=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(r){return e.reduce(function(s,a){return a(s)},r)}},aE=function(t,e){return function(n){return t(parseFloat(n))+(e||jn(n))}},oE=function(t,e,n){return $x(t,e,0,1,n)},Zx=function(t,e,n){return sa(n,function(r){return t[~~e(r)]})},lE=function i(t,e,n){var r=e-t;return pi(t)?Zx(t,i(0,t.length),e):sa(n,function(s){return(r+(s-t)%r)%r+t})},cE=function i(t,e,n){var r=e-t,s=r*2;return pi(t)?Zx(t,i(0,t.length-1),e):sa(n,function(a){return a=(s+(a-t)%s)%s||0,t+(a>r?s-a:a)})},dl=function(t){return t.replace(Gw,function(e){var n=e.indexOf("[")+1,r=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Vw);return Yx(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},$x=function(t,e,n,r,s){var a=e-t,o=r-n;return sa(s,function(l){return n+((l-t)/a*o||0)})},hE=function i(t,e,n,r){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var a=Hn(t),o={},l,c,h,u,f;if(n===!0&&(r=1)&&(n=null),a)t={p:t},e={p:e};else if(pi(t)&&!pi(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(i(t[c-1],t[c]));u--,s=function(m){m*=u;var x=Math.min(f,~~m);return h[x](m-x)},n=e}else r||(t=cl(pi(t)?[]:{},t));if(!h){for(l in e)U0.call(o,t,l,"get",e[l]);s=function(m){return z0(m,o)||(a?t.p:t)}}}return sa(n,s)},Ex=function(t,e,n){var r=t.labels,s=cr,a,o,l;for(a in r)o=r[a]-e,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},$i=function(t,e,n){var r=t.vars,s=r[e],a=mn,o=t._ctx,l,c,h;if(s)return l=r[e+"Params"],c=r.callbackScope||t,n&&na.length&&Af(),o&&(mn=o),h=l?s.apply(c,l):s.call(c),mn=a,h},Cc=function(t){return ra(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Qn),t.progress()<1&&$i(t,"onInterrupt"),t},ll,Jx=[],Kx=function(t){if(t)if(t=!t.name&&t.default||t,T0()||t.headless){var e=t.name,n=wn(t),r=e&&!n&&t.init?function(){this._props=[]}:t,s={init:Fc,render:z0,add:U0,kill:AE,modifier:EE,rawVars:0},a={targetTest:0,get:0,getSetter:Bf,aliases:{},register:0};if(fl(),t!==r){if(Ii[e])return;Ki(r,Ki(Rf(t,s),a)),cl(r.prototype,cl(s,Rf(t,a))),Ii[r.prop=e]=r,t.targetTest&&(Tf.push(r),R0[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Nx(e,r),t.register&&t.register(mi,r,Ti)}else Jx.push(t)},nn=255,Pc={aqua:[0,nn,nn],lime:[0,nn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,nn],navy:[0,0,128],white:[nn,nn,nn],olive:[128,128,0],yellow:[nn,nn,0],orange:[nn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[nn,0,0],pink:[nn,192,203],cyan:[0,nn,nn],transparent:[nn,nn,nn,0]},h0=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*nn+.5|0},Qx=function(t,e,n){var r=t?Es(t)?[t>>16,t>>8&nn,t&nn]:0:Pc.black,s,a,o,l,c,h,u,f,d,m;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Pc[t])r=Pc[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+s+s+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&nn,r&nn,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&nn,t&nn]}else if(t.substr(0,3)==="hsl"){if(r=m=t.match(Mx),!e)l=+r[0]%360/360,c=+r[1]/100,h=+r[2]/100,a=h<=.5?h*(c+1):h+c-h*c,s=h*2-a,r.length>3&&(r[3]*=1),r[0]=h0(l+1/3,s,a),r[1]=h0(l,s,a),r[2]=h0(l-1/3,s,a);else if(~t.indexOf("="))return r=t.match(w0),n&&r.length<4&&(r[3]=1),r}else r=t.match(Mx)||Pc.transparent;r=r.map(Number)}return e&&!m&&(s=r[0]/nn,a=r[1]/nn,o=r[2]/nn,u=Math.max(s,a,o),f=Math.min(s,a,o),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===s?(a-o)/d+(a<o?6:0):u===a?(o-s)/d+2:(s-a)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(h*100+.5)),n&&r.length<4&&(r[3]=1),r},jx=function(t){var e=[],n=[],r=-1;return t.split(ws).forEach(function(s){var a=s.match(ja)||[];e.push.apply(e,a),n.push(r+=a.length+1)}),e.c=n,e},Ax=function(t,e,n){var r="",s=(t+r).match(ws),a=e?"hsla(":"rgba(",o=0,l,c,h,u;if(!s)return t;if(s=s.map(function(f){return(f=Qx(f,e,1))&&a+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=jx(t),l=n.c,l.join(r)!==h.c.join(r)))for(c=t.replace(ws,"1").split(ja),u=c.length-1;o<u;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(ws),u=c.length-1;o<u;o++)r+=c[o]+s[o];return r+c[u]},ws=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Pc)i+="|"+t+"\\b";return new RegExp(i+")","gi")})(),uE=/hsl[a]?\(/,D0=function(t){var e=t.join(" "),n;if(ws.lastIndex=0,ws.test(e))return n=uE.test(e),t[1]=Ax(t[1],n),t[0]=Ax(t[0],n,jx(t[1])),!0},Oc,Li=(function(){var i=Date.now,t=500,e=33,n=i(),r=n,s=1e3/240,a=s,o=[],l,c,h,u,f,d,m=function x(p){var g=i()-r,v=p===!0,S,M,w,b;if((g>t||g<0)&&(n+=g-e),r+=g,w=r-n,S=w-a,(S>0||v)&&(b=++u.frame,f=w-u.time*1e3,u.time=w=w/1e3,a+=S+(S>=s?0:s-S),M=1),v||(l=c(x)),M)for(d=0;d<o.length;d++)o[d](w,f,b,p)};return u={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Lx&&(!g0&&T0()&&(Kr=g0=window,A0=Kr.document||{},Ji.gsap=mi,(Kr.gsapVersions||(Kr.gsapVersions=[])).push(mi.version),Dx(Ef||Kr.GreenSockGlobals||!Kr.gsap&&Kr||{}),Jx.forEach(Kx)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,a-u.time*1e3+1|0)},Oc=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Oc=0,c=Fc},lagSmoothing:function(p,g){t=p||1/0,e=Math.min(g||33,t)},fps:function(p){s=1e3/(p||240),a=u.time*1e3+s},add:function(p,g,v){var S=g?function(M,w,b,_){p(M,w,b,_),u.remove(S)}:p;return u.remove(p),o[v?"unshift":"push"](S),fl(),S},remove:function(p,g){~(g=o.indexOf(p))&&o.splice(g,1)&&d>=g&&d--},_listeners:o},u})(),fl=function(){return!Oc&&Li.wake()},Oe={},fE=/^[\d.\-M][\d.\-,\s]/,dE=/["']/g,pE=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),r=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[r]=isNaN(c)?c.replace(dE,"").trim():+c,r=l.substr(o+1).trim();return e},mE=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),r=t.indexOf("(",e);return t.substring(e,~r&&r<n?t.indexOf(")",n+1):n)},gE=function(t){var e=(t+"").split("("),n=Oe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[pE(e[1])]:mE(t).split(",").map(Ox)):Oe._CE&&fE.test(t)?Oe._CE("",t):n},_E=function(t){return function(e){return 1-t(1-e)}},Ka=function(t,e){return t&&(wn(t)?t:Oe[t]||gE(t))||e},eo=function(t,e,n,r){n===void 0&&(n=function(l){return 1-e(1-l)}),r===void 0&&(r=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:r},a;return bi(t,function(o){Oe[o]=Ji[o]=s,Oe[a=o.toLowerCase()]=n;for(var l in s)Oe[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Oe[o+"."+l]=s[l]}),s},t1=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},u0=function i(t,e,n){var r=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),a=s/m0*(Math.asin(1/r)||0),o=function(h){return h===1?1:r*Math.pow(2,-10*h)*Hw((h-a)*s)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:t1(o);return s=m0/s,l.config=function(c,h){return i(t,c,h)},l},f0=function i(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},r=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:t1(n);return r.config=function(s){return i(t,s)},r};bi("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;eo(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Oe.Linear.easeNone=Oe.none=Oe.Linear.easeIn;eo("Elastic",u0("in"),u0("out"),u0());(function(i,t){var e=1/t,n=2*e,r=2.5*e,s=function(o){return o<e?i*o*o:o<n?i*Math.pow(o-1.5/t,2)+.75:o<r?i*(o-=2.25/t)*o+.9375:i*Math.pow(o-2.625/t,2)+.984375};eo("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);eo("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});eo("Circ",function(i){return-(Px(1-i*i)-1)});eo("Sine",function(i){return i===1?1:-zw(i*Bw)+1});eo("Back",f0("in"),f0("out"),f0());Oe.SteppedEase=Oe.steps=Ji.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,r=t+(e?0:1),s=e?1:0,a=1-Ke;return function(o){return((r*zc(0,a,o)|0)+s)*n}}};Nc.ease=Oe["quad.out"];bi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return C0+=i+","+i+"Params,"});var N0=function(t,e){this.id=kw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:I0,this.set=e?e.getSetter:Bf},Bc=(function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ul(this,+e.duration,1,1),this.data=e.data,mn&&(this._ctx=mn,mn.data.push(this)),Oc||Li.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ul(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,r){if(fl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Of(this,n),!s._dp||s.parent||zx(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Qr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Ke||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Fx(this,n,r)),this},t.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Tx(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},t.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Tx(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?hl(this._tTime,s)+1:1},t.timeScale=function(n,r){if(!arguments.length)return this._rts===-Ke?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Cf(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ke?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(zc(-Math.abs(this._delay),o,s),r!==!1),Ff(this),Kw(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ke,a;if(s)for(this._tTime-=Ke,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+Ke){s=!1;break}a=a._next}this.totalTime(r,s)}return this},t.startTime=function(n){if(arguments.length){this._start=yn(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Qr(r,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Di(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Cf(r.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Yw);var r=Qn;return Qn=n,L0(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Qn=r,this},t.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,wx(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,wx(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,r){return this.totalTime(lr(this,n),Di(r))},t.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Di(r)),this._dur||(this._zTime=-Ke),this},t.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},t.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ke:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ke,this},t.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-Ke)},t.eventCallback=function(n,r,s){var a=this.vars;return arguments.length>1?(r?(a[n]=r,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete a[n],this):a[n]},t.then=function(n){var r=this,s=r._prom;return new Promise(function(a){var o=wn(n)?n:Bx,l=function(){var h=r.then;r.then=null,s&&s(),wn(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=h),a(o),r.then=h};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},t.kill=function(){Cc(this)},i})();Ki(Bc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ke,_prom:0,_ps:!1,_rts:1});var di=(function(i){Cx(t,i);function t(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Di(n.sortChildren),Mn&&Qr(n.parent||Mn,Ts(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Hx(Ts(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(r,s,a){return Lc(0,arguments,this),this},e.from=function(r,s,a){return Lc(1,arguments,this),this},e.fromTo=function(r,s,a,o){return Lc(2,arguments,this),this},e.set=function(r,s,a){return s.duration=0,s.parent=this,Ic(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new In(r,s,lr(this,a),1),this},e.call=function(r,s,a){return Qr(this,In.delayedCall(0,r,s),a)},e.staggerTo=function(r,s,a,o,l,c,h){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new In(r,a,lr(this,l)),this},e.staggerFrom=function(r,s,a,o,l,c,h){return a.runBackwards=1,Ic(a).immediateRender=Di(a.immediateRender),this.staggerTo(r,s,a,o,l,c,h)},e.staggerFromTo=function(r,s,a,o,l,c,h,u){return o.startAt=a,Ic(o).immediateRender=Di(o.immediateRender),this.staggerTo(r,s,o,l,c,h,u)},e.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=r<=0?0:yn(r),u=this._zTime<0!=r<0&&(this._initted||!c),f,d,m,x,p,g,v,S,M,w,b,_;if(this!==Mn&&h>l&&r>=0&&(h=l),h!==this._tTime||a||u){if(o!==this._time&&c&&(h+=this._time-o,r+=this._time-o),f=h,M=this._start,S=this._ts,g=!S,u&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,a);if(f=yn(h%p),h===l?(x=this._repeat,f=c):(w=yn(h/p),x=~~w,x&&x===w&&(f=c,x--),f>c&&(f=c)),w=hl(this._tTime,p),!o&&this._tTime&&w!==x&&this._tTime-w*p-this._dur<=0&&(w=x),b&&x&1&&(f=c-f,_=1),x!==w&&!this._lock){var y=b&&w&1,P=y===(b&&x&1);if(x<w&&(y=!y),o=y?0:h%c?c:h,this._lock=1,this.render(o||(_?0:yn(x*p)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&$i(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,w=x),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=y?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=eE(this,yn(o),yn(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&h&&c&&!s&&!w&&($i(this,"onStart"),this._tTime!==h))return this;if(f>=o&&r>=0)for(d=this._first;d;){if(m=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,a),f!==this._time||!this._ts&&!g){v=0,m&&(h+=this._zTime=-Ke);break}}d=m}else{d=this._last;for(var A=r<0?r:f;d;){if(m=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,a);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,s,a||Qn&&L0(d)),f!==this._time||!this._ts&&!g){v=0,m&&(h+=this._zTime=A?-Ke:Ke);break}}d=m}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-Ke)._zTime=f>=o?1:-1,this._ts))return this._start=M,Ff(this),this.render(r,s,a);this._onUpdate&&!s&&$i(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&ra(this,1),!s&&!(r<0&&!o)&&(h||o||!l)&&($i(this,h===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(r,s){var a=this;if(Es(s)||(s=lr(this,s,r)),!(r instanceof Bc)){if(pi(r))return r.forEach(function(o){return a.add(o,s)}),this;if(Hn(r))return this.addLabel(r,s);if(wn(r))r=In.delayedCall(0,r);else return this}return this!==r?Qr(this,r,s):this},e.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-cr);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof In?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},e.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},e.remove=function(r){return Hn(r)?this.removeLabel(r):wn(r)?this.killTweensOf(r):(r.parent===this&&Uf(this,r),r===this._recent&&(this._recent=this._last),Ja(this))},e.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=yn(Li.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},e.addLabel=function(r,s){return this.labels[r]=lr(this,s),this},e.removeLabel=function(r){return delete this.labels[r],this},e.addPause=function(r,s,a){var o=In.delayedCall(0,s||Fc,a);return o.data="isPause",this._hasPause=1,Qr(this,o,lr(this,r))},e.removePause=function(r){var s=this._first;for(r=lr(this,r);s;)s._start===r&&s.data==="isPause"&&ra(s),s=s._next},e.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)ea!==o[l]&&o[l].kill(r,s);return this},e.getTweensOf=function(r,s){for(var a=[],o=hr(r),l=this._first,c=Es(s),h;l;)l instanceof In?Zw(l._targets,o)&&(c?(!ea||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(h=l.getTweensOf(o,s)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(r,s){s=s||{};var a=this,o=lr(a,r),l=s,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,m=In.to(a,Ki({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Ke,onStart:function(){if(a.pause(),!d){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&ul(m,p,0,1).render(m._time,!0,!0),d=1}h&&h.apply(m,u||[])}},s));return f?m.render(0):m},e.tweenFromTo=function(r,s,a){return this.tweenTo(s,Ki({startAt:{time:lr(this,r)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(r){return r===void 0&&(r=this._time),Ex(this,lr(this,r))},e.previousLabel=function(r){return r===void 0&&(r=this._time),Ex(this,lr(this,r),1)},e.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Ke)},e.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=yn(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return Ja(this)},e.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},e.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Ja(this)},e.totalDuration=function(r){var s=0,a=this,o=a._last,l=cr,c,h,u;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(u=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Qr(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(s-=h,(!u&&!a._dp||u&&u.smoothChildTiming)&&(a._start+=yn(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;ul(a,a===Mn&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(r){if(Mn._ts&&(Fx(Mn,Cf(r,Mn)),Ux=Li.frame),Li.frame>=Sx){Sx+=Ni.autoSleep||120;var s=Mn._first;if((!s||!s._ts)&&Ni.autoSleep&&Li._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Li.sleep()}}},t})(Bc);Ki(di.prototype,{_lock:0,_hasPause:0,_forcing:0});var xE=function(t,e,n,r,s,a,o){var l=new Ti(this._pt,t,e,0,1,k0,null,s),c=0,h=0,u,f,d,m,x,p,g,v;for(l.b=n,l.e=r,n+="",r+="",(g=~r.indexOf("random("))&&(r=dl(r)),a&&(v=[n,r],a(v,t,e),n=v[0],r=v[1]),f=n.match(l0)||[];u=l0.exec(r);)m=u[0],x=r.substring(c,u.index),d?d=(d+1)%5:x.substr(-5)==="rgba("&&(d=1),m!==f[h++]&&(p=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:x||h===1?x:",",s:p,c:m.charAt(1)==="="?to(p,m)-p:parseFloat(m)-p,m:d&&d<4?Math.round:0},c=l0.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(E0.test(r)||g)&&(l.e=0),this._pt=l,l},U0=function(t,e,n,r,s,a,o,l,c,h){wn(r)&&(r=r(s||0,t,a));var u=t[e],f=n!=="get"?n:wn(u)?c?t[e.indexOf("set")||!wn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=wn(u)?c?bE:n1:B0,m;if(Hn(r)&&(~r.indexOf("random(")&&(r=dl(r)),r.charAt(1)==="="&&(m=to(f,r)+(jn(f)||0),(m||m===0)&&(r=m))),!h||f!==r||S0)return!isNaN(f*r)&&r!==""?(m=new Ti(this._pt,t,e,+f||0,r-(f||0),typeof u=="boolean"?wE:i1,0,d),c&&(m.fp=c),o&&m.modifier(o,this,t),this._pt=m):(!u&&!(e in t)&&Nf(e,r),xE.call(this,t,e,f,r,d,l||Ni.stringFilter,c))},vE=function(t,e,n,r,s){if(wn(t)&&(t=Dc(t,s,e,n,r)),!jr(t)||t.style&&t.nodeType||pi(t)||Ix(t))return Hn(t)?Dc(t,s,e,n,r):t;var a={},o;for(o in t)a[o]=Dc(t[o],s,e,n,r);return a},F0=function(t,e,n,r,s,a){var o,l,c,h;if(Ii[t]&&(o=new Ii[t]).init(s,o.rawVars?e[t]:vE(e[t],r,s,a,n),n,r,a)!==!1&&(n._pt=l=new Ti(n._pt,s,t,0,1,o.render,o,0,o.priority),n!==ll))for(c=n._ptLookup[n._targets.indexOf(s)],h=o._props.length;h--;)c[o._props[h]]=l;return o},ea,S0,O0=function i(t,e,n){var r=t.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,h=r.runBackwards,u=r.yoyoEase,f=r.keyframes,d=r.autoRevert,m=t._dur,x=t._startAt,p=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:p,S=t._overwrite==="auto"&&!b0,M=t.timeline,w=r.easeReverse||u,b,_,y,P,A,E,T,I,D,N,O,H,Y;if(M&&(!f||!s)&&(s="none"),t._ease=Ka(s,Nc.ease),t._rEase=w&&(Ka(w)||t._ease),t._from=!M&&!!r.runBackwards,t._from&&(t.ratio=1),!M||f&&!r.stagger){if(I=p[0]?ia(p[0]).harness:0,H=I&&r[I.prop],b=Rf(r,R0),x&&(x._zTime<0&&x.progress(1),e<0&&h&&o&&!d?x.render(-1,!0):x.revert(h&&m?bf:qw),x._lazy=0),a){if(ra(t._startAt=In.set(p,Ki({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&Di(l),startAt:null,delay:0,onUpdate:c&&function(){return $i(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Qn||!o&&!d)&&t._startAt.revert(bf),o&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!x){if(e&&(o=!1),y=Ki({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Di(l),immediateRender:o,stagger:0,parent:g},b),H&&(y[I.prop]=H),ra(t._startAt=In.set(p,y)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Qn?t._startAt.revert(bf):t._startAt.render(-1,!0)),t._zTime=e,!o)i(t._startAt,Ke,Ke);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&Di(l)||l&&!m,_=0;_<p.length;_++){if(A=p[_],T=A._gsap||P0(p)[_]._gsap,t._ptLookup[_]=N={},_0[T.id]&&na.length&&Af(),O=v===p?_:v.indexOf(A),I&&(D=new I).init(A,H||b,t,O,v)!==!1&&(t._pt=P=new Ti(t._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(B){N[B]=P}),D.priority&&(E=1)),!I||H)for(y in b)Ii[y]&&(D=F0(y,b,t,O,A,v))?D.priority&&(E=1):N[y]=P=U0.call(t,A,y,"get",b[y],O,v,0,r.stringFilter);t._op&&t._op[_]&&t.kill(A,t._op[_]),S&&t._pt&&(ea=t,Mn.killTweensOf(A,N,t.globalTime(e)),Y=!t.parent,ea=0),t._pt&&l&&(_0[T.id]=1)}E&&H0(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Y,f&&e<=0&&M.render(cr,!0,!0)},yE=function(t,e,n,r,s,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return S0=1,t.vars[e]="+=0",O0(t,o),S0=0,l?Uc(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(r||r===0)&&!s?r:h.s+(r||0)+a*h.c,h.c=n-h.s,u.e&&(u.e=En(n)+jn(u.e)),u.b&&(u.b=h.s+jn(u.b))},ME=function(t,e){var n=t[0]?ia(t[0]).harness:0,r=n&&n.aliases,s,a,o,l;if(!r)return e;s=cl({},e);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},SE=function(t,e,n,r){var s=e.ease||r||"power1.inOut",a,o;if(pi(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:s})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:s})},Dc=function(t,e,n,r,s){return wn(t)?t.call(e,n,r,s):Hn(t)&&~t.indexOf("random(")?dl(t):t},If=C0+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",e1={};bi(If+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return e1[i]=1});If=If.split(",");var In=(function(i){Cx(t,i);function t(n,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=i.call(this,a?r:Ic(r))||this;var l=o.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,m=l.keyframes,x=l.defaults,p=l.scrollTrigger,g=r.parent||Mn,v=(pi(n)||Ix(n)?Es(n[0]):"length"in r)?[n]:hr(n),S,M,w,b,_,y,P,A;if(o._targets=v.length?P0(v):Uc("GSAP target "+n+" not found. https://gsap.com",!Ni.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,m||f||Sf(c)||Sf(h)){r=o.vars;var E=r.easeReverse||r.yoyoEase;if(S=o.timeline=new di({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),S.kill(),S.parent=S._dp=Ts(o),S._start=0,f||Sf(c)||Sf(h)){if(b=v.length,P=f&&Xx(f),jr(f))for(_ in f)~If.indexOf(_)&&(A||(A={}),A[_]=f[_]);for(M=0;M<b;M++)w=Rf(r,e1),w.stagger=0,E&&(w.easeReverse=E),A&&cl(w,A),y=v[M],w.duration=+Dc(c,Ts(o),M,y,v),w.delay=(+Dc(h,Ts(o),M,y,v)||0)-o._delay,!f&&b===1&&w.delay&&(o._delay=h=w.delay,o._start+=h,w.delay=0),S.to(y,w,P?P(M,y,v):0),S._ease=Oe.none;S.duration()?c=h=0:o.timeline=0}else if(m){Ic(Ki(S.vars.defaults,{ease:"none"})),S._ease=Ka(m.ease||r.ease||"none");var T=0,I,D,N;if(pi(m))m.forEach(function(O){return S.to(v,O,">")}),S.duration();else{w={};for(_ in m)_==="ease"||_==="easeEach"||SE(_,m[_],w,m.easeEach);for(_ in w)for(I=w[_].sort(function(O,H){return O.t-H.t}),T=0,M=0;M<I.length;M++)D=I[M],N={ease:D.e,duration:(D.t-(M?I[M-1].t:0))/100*c},N[_]=D.v,S.to(v,N,T),T+=N.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return d===!0&&!b0&&(ea=Ts(o),Mn.killTweensOf(v),ea=0),Qr(g,Ts(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(u||!c&&!m&&o._start===yn(g._time)&&Di(u)&&Qw(Ts(o))&&g.data!=="nested")&&(o._tTime=-Ke,o.render(Math.max(0,-h)||0)),p&&Hx(Ts(o),p),o}var e=t.prototype;return e.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,h=r<0,u=r>l-Ke&&!h?l:r<Ke?0:r,f,d,m,x,p,g,v,S;if(!c)tE(this,r,s,a);else if(u!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,S=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(x*100+r,s,a);if(f=yn(u%x),u===l?(m=this._repeat,f=c):(p=yn(u/x),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),g=this._yoyo&&m&1,g&&(f=c-f),p=hl(this._tTime,x),f===o&&!a&&this._initted&&m===p)return this._tTime=u,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==x&&this._initted&&(this._lock=a=1,this.render(yn(x*m),!0).invalidate()._lock=0)}if(!this._initted){if(Gx(this,h?r:f,a,s,u))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var M=f<o;if(M!==this._inv){var w=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&u&&!s&&!p&&($i(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;S&&S.render(r<0?r:S._dur*S._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(h&&x0(this,r,s,a),$i(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&$i(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&x0(this,r,!0,!0),(r||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&ra(this,1),!s&&!(h&&!o)&&(u||o||g)&&($i(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},e.resetTo=function(r,s,a,o,l){Oc||Li.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||O0(this,c),h=this._ease(c/this._dur),yE(this,r,s,a,o,h,c,l)?this.resetTo(r,s,a,o,1):(Of(this,0),this.parent||kx(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Cc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Qn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ea&&ea.vars.overwrite!==!0)._first||Cc(this),this.parent&&a!==this.timeline.totalDuration()&&ul(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?hr(r):o,c=this._ptLookup,h=this._pt,u,f,d,m,x,p,g;if((!s||s==="all")&&Jw(o,l))return s==="all"&&(this._pt=0),Cc(this);for(u=this._op=this._op||[],s!=="all"&&(Hn(s)&&(x={},bi(s,function(v){return x[v]=1}),s=x),s=ME(o,s)),g=o.length;g--;)if(~l.indexOf(o[g])){f=c[g],s==="all"?(u[g]=s,m=f,d={}):(d=u[g]=u[g]||{},m=s);for(x in m)p=f&&f[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&Uf(this,p,"_pt"),delete f[x]),d!=="all"&&(d[x]=1)}return this._initted&&!this._pt&&h&&Cc(this),this},t.to=function(r,s){return new t(r,s,arguments[2])},t.from=function(r,s){return Lc(1,arguments)},t.delayedCall=function(r,s,a,o){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(r,s,a){return Lc(2,arguments)},t.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(r,s)},t.killTweensOf=function(r,s,a){return Mn.killTweensOf(r,s,a)},t})(Bc);Ki(In.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});bi("staggerTo,staggerFrom,staggerFromTo",function(i){In[i]=function(){var t=new di,e=v0.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var B0=function(t,e,n){return t[e]=n},n1=function(t,e,n){return t[e](n)},bE=function(t,e,n,r){return t[e](r.fp,n)},TE=function(t,e,n){return t.setAttribute(e,n)},Bf=function(t,e){return wn(t[e])?n1:Df(t[e])&&t.setAttribute?TE:B0},i1=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},wE=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},k0=function(t,e){var n=e._pt,r="";if(!t&&e.b)r=e.b;else if(t===1&&e.e)r=e.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+r,n=n._next;r+=e.c}e.set(e.t,e.p,r,e)},z0=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},EE=function(t,e,n,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(t,e,n),s=a},AE=function(t){for(var e=this._pt,n,r;e;)r=e._next,e.p===t&&!e.op||e.op===t?Uf(this,e,"_pt"):e.dep||(n=1),e=r;return!n},RE=function(t,e,n,r){r.mSet(t,e,r.m.call(r.tween,n,r.mt),r)},H0=function(t){for(var e=t._pt,n,r,s,a;e;){for(n=e._next,r=s;r&&r.pr>e.pr;)r=r._next;(e._prev=r?r._prev:a)?e._prev._next=e:s=e,(e._next=r)?r._prev=e:a=e,e=n}t._pt=s},Ti=(function(){function i(e,n,r,s,a,o,l,c,h){this.t=n,this.s=s,this.c=a,this.p=r,this.r=o||i1,this.d=l||this,this.set=c||B0,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=RE,this.m=n,this.mt=s,this.tween=r},i})();bi(C0+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return R0[i]=1});Ji.TweenMax=Ji.TweenLite=In;Ji.TimelineLite=Ji.TimelineMax=di;Mn=new di({sortChildren:!1,defaults:Nc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ni.stringFilter=D0;var Qa=[],wf={},CE=[],Rx=0,PE=0,d0=function(t){return(wf[t]||CE).map(function(e){return e()})},kc=function(){var t=Date.now(),e=[];t-Rx>2&&(d0("matchMediaInit"),Qa.forEach(function(n){var r=n.queries,s=n.conditions,a,o,l,c;for(o in r)a=Kr.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),d0("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Rx=t,d0("matchMedia"))},r1=(function(){function i(e,n){this.selector=n&&y0(n),this.data=[],this._r=[],this.isReverted=!1,this.id=PE++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,r,s){wn(n)&&(s=r,r=n,n=wn);var a=this,o=function(){var c=mn,h=a.selector,u;return c&&c!==a&&c.data.push(a),s&&(a.selector=y0(s)),mn=a,u=r.apply(a,arguments),wn(u)&&a._r.push(u),mn=c,a.selector=h,a.isReverted=!1,u};return a.last=o,n===wn?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var r=mn;mn=null,n(this),mn=r},t.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof In&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,r){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof di?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof In)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Qa.length;a--;)Qa[a].id===this.id&&Qa.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(kc):o.removeEventListener("change",kc)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},i})(),IE=(function(){function i(e){this.contexts=[],this.scope=e,mn&&mn.data.push(this)}var t=i.prototype;return t.add=function(n,r,s){jr(n)||(n={matches:n});var a=new r1(0,s||this.scope),o=a.conditions={},l,c,h;mn&&!a.selector&&(a.selector=mn.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=n;for(c in n)c==="all"?h=1:(l=Kr.matchMedia(n[c]),l&&(Qa.indexOf(a)<0&&Qa.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(kc):l.addEventListener("change",kc),(a._mqs||(a._mqs=[])).push(l)));return h&&r(a,function(u){return a.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),Lf={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(r){return Kx(r)})},timeline:function(t){return new di(t)},getTweensOf:function(t,e){return Mn.getTweensOf(t,e)},getProperty:function(t,e,n,r){Hn(t)&&(t=hr(t)[0]);var s=ia(t||{}).get,a=n?Bx:Ox;return n==="native"&&(n=""),t&&(e?a((Ii[e]&&Ii[e].get||s)(t,e,n,r)):function(o,l,c){return a((Ii[o]&&Ii[o].get||s)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=hr(t),t.length>1){var r=t.map(function(h){return mi.quickSetter(h,e,n)}),s=r.length;return function(h){for(var u=s;u--;)r[u](h)}}t=t[0]||{};var a=Ii[e],o=ia(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var u=new a;ll._pt=0,u.init(t,n?h+n:h,ll,0,[t]),u.render(1,u),ll._pt&&z0(1,ll)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var r,s=mi.to(t,Ki((r={},r[e]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),a=function(l,c,h){return s.resetTo(e,l,c,h)};return a.tween=s,a},isTweening:function(t){return Mn.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ka(t.ease,Nc.ease)),bx(Nc,t||{})},config:function(t){return bx(Ni,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,r=t.plugins,s=t.defaults,a=t.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!Ii[o]&&!Ji[o]&&Uc(e+" effect requires "+o+" plugin.")}),c0[e]=function(o,l,c){return n(hr(o),Ki(l||{},s),c)},a&&(di.prototype[e]=function(o,l,c){return this.add(c0[e](o,jr(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Oe[t]=Ka(e)},parseEase:function(t,e){return arguments.length?Ka(t,e):Oe},getById:function(t){return Mn.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new di(t),r,s;for(n.smoothChildTiming=Di(t.smoothChildTiming),Mn.remove(n),n._dp=0,n._time=n._tTime=Mn._time,r=Mn._first;r;)s=r._next,(e||!(!r._dur&&r instanceof In&&r.vars.onComplete===r._targets[0]))&&Qr(n,r,r._start-r._delay),r=s;return Qr(Mn,n,0),n},context:function(t,e){return t?new r1(t,e):mn},matchMedia:function(t){return new IE(t)},matchMediaRefresh:function(){return Qa.forEach(function(t){var e=t.conditions,n,r;for(r in e)e[r]&&(e[r]=!1,n=1);n&&t.revert()})||kc()},addEventListener:function(t,e){var n=wf[t]||(wf[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=wf[t],r=n&&n.indexOf(e);r>=0&&n.splice(r,1)},utils:{wrap:lE,wrapYoyo:cE,distribute:Xx,random:Yx,snap:qx,normalize:oE,getUnit:jn,clamp:iE,splitColor:Qx,toArray:hr,selector:y0,mapRange:$x,pipe:sE,unitize:aE,interpolate:hE,shuffle:Wx},install:Dx,effects:c0,ticker:Li,updateRoot:di.updateRoot,plugins:Ii,globalTimeline:Mn,core:{PropTween:Ti,globals:Nx,Tween:In,Timeline:di,Animation:Bc,getCache:ia,_removeLinkedListItem:Uf,reverting:function(){return Qn},context:function(t){return t&&mn&&(mn.data.push(t),t._ctx=mn),mn},suppressOverwrites:function(t){return b0=t}}};bi("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Lf[i]=In[i]});Li.add(di.updateRoot);ll=Lf.to({},{duration:0});var LE=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},DE=function(t,e){var n=t._targets,r,s,a;for(r in e)for(s=n.length;s--;)a=t._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=LE(a,r)),a&&a.modifier&&a.modifier(e[r],t,n[s],r))},p0=function(t,e){return{name:t,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(Hn(s)&&(l={},bi(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}DE(o,s)}}}},mi=Lf.registerPlugin({name:"attr",init:function(t,e,n,r,s){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)Qn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},p0("roundProps",M0),p0("modifiers"),p0("snap",qx))||Lf;In.version=di.version=mi.version="3.15.1";Lx=1;T0()&&fl();var NE=Oe.Power0,UE=Oe.Power1,FE=Oe.Power2,OE=Oe.Power3,BE=Oe.Power4,kE=Oe.Linear,zE=Oe.Quad,HE=Oe.Cubic,GE=Oe.Quart,VE=Oe.Quint,WE=Oe.Strong,XE=Oe.Elastic,qE=Oe.Back,YE=Oe.SteppedEase,ZE=Oe.Bounce,$E=Oe.Sine,JE=Oe.Expo,KE=Oe.Circ;var s1,aa,ml,Y0,so,QE,a1,Z0,jE=function(){return typeof window<"u"},Rs={},ro=180/Math.PI,gl=Math.PI/180,pl=Math.atan2,o1=1e8,$0=/([A-Z])/g,tA=/(left|right|width|margin|padding|x)/i,eA=/[\s,\(]\S/,ts={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},V0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},nA=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},iA=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},rA=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},sA=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},m1=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},g1=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},aA=function(t,e,n){return t.style[e]=n},oA=function(t,e,n){return t.style.setProperty(e,n)},lA=function(t,e,n){return t._gsap[e]=n},cA=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},hA=function(t,e,n,r,s){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},uA=function(t,e,n,r,s){var a=t._gsap;a[e]=n,a.renderTransform(s,a)},Sn="transform",Ui=Sn+"Origin",fA=function i(t,e){var n=this,r=this.target,s=r.style,a=r._gsap;if(t in Rs&&s){if(this.tfm=this.tfm||{},t!=="transform")t=ts[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=As(r,o)}):this.tfm[t]=a.x?a[t]:As(r,t),t===Ui&&(this.tfm.zOrigin=a.zOrigin);else return ts.transform.split(",").forEach(function(o){return i.call(n,o,e)});if(this.props.indexOf(Sn)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ui,e,"")),t=Sn}(s||e)&&this.props.push(t,e,s[t])},_1=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},dA=function(){var t=this.props,e=this.target,n=e.style,r=e._gsap,s,a;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace($0,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Z0(),(!s||!s.isStart)&&!n[Sn]&&(_1(n),r.zOrigin&&n[Ui]&&(n[Ui]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},x1=function(t,e){var n={target:t,props:[],revert:dA,save:fA};return t._gsap||mi.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(r){return n.save(r)}),n},v1,W0=function(t,e){var n=aa.createElementNS?aa.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):aa.createElement(t);return n&&n.style?n:aa.createElement(t)},Qi=function i(t,e,n){var r=getComputedStyle(t);return r[e]||r.getPropertyValue(e.replace($0,"-$1").toLowerCase())||r.getPropertyValue(e)||!n&&i(t,_l(e)||e,1)||""},l1="O,Moz,ms,Ms,Webkit".split(","),_l=function(t,e,n){var r=e||so,s=r.style,a=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(l1[a]+t in s););return a<0?null:(a===3?"ms":a>=0?l1[a]:"")+t},X0=function(){jE()&&window.document&&(s1=window,aa=s1.document,ml=aa.documentElement,so=W0("div")||{style:{}},QE=W0("div"),Sn=_l(Sn),Ui=Sn+"Origin",so.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",v1=!!_l("perspective"),Z0=mi.core.reverting,Y0=1)},c1=function(t){var e=t.ownerSVGElement,n=W0("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),s;r.style.display="block",n.appendChild(r),ml.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),ml.removeChild(n),s},h1=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},y1=function(t){var e,n;try{e=t.getBBox()}catch{e=c1(t),n=1}return e&&(e.width||e.height)||n||(e=c1(t)),e&&!e.width&&!e.x&&!e.y?{x:+h1(t,["x","cx","x1"])||0,y:+h1(t,["y","cy","y1"])||0,width:0,height:0}:e},M1=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&y1(t))},la=function(t,e){if(e){var n=t.style,r;e in Rs&&e!==Ui&&(e=Sn),n.removeProperty?(r=e.substr(0,2),(r==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(r==="--"?e:e.replace($0,"-$1").toLowerCase())):n.removeAttribute(e)}},oa=function(t,e,n,r,s,a){var o=new Ti(t._pt,e,n,0,1,a?g1:m1);return t._pt=o,o.b=r,o.e=s,t._props.push(n),o},u1={deg:1,rad:1,turn:1},pA={grid:1,flex:1},ca=function i(t,e,n,r){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=so.style,l=tA.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=r==="px",d=r==="%",m,x,p,g;if(r===a||!s||u1[r]||u1[a])return s;if(a!=="px"&&!f&&(s=i(t,e,n,"px")),g=t.getCTM&&M1(t),(d||a==="%")&&(Rs[e]||~e.indexOf("adius")))return m=g?t.getBBox()[l?"width":"height"]:t[h],En(d?s/m*u:s/100*m);if(o[l?"width":"height"]=u+(f?a:r),x=r!=="rem"&&~e.indexOf("adius")||r==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(x=(t.ownerSVGElement||{}).parentNode),(!x||x===aa||!x.appendChild)&&(x=aa.body),p=x._gsap,p&&d&&p.width&&l&&p.time===Li.time&&!p.uncache)return En(s/p.width*u);if(d&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+r,m=t[h],v?t.style[e]=v:la(t,e)}else(d||a==="%")&&!pA[Qi(x,"display")]&&(o.position=Qi(t,"position")),x===t&&(o.position="static"),x.appendChild(so),m=so[h],x.removeChild(so),o.position="absolute";return l&&d&&(p=ia(x),p.time=Li.time,p.width=x[h]),En(f?m*s/u:m&&s?u/m*s:0)},As=function(t,e,n,r){var s;return Y0||X0(),e in ts&&e!=="transform"&&(e=ts[e],~e.indexOf(",")&&(e=e.split(",")[0])),Rs[e]&&e!=="transform"?(s=Vc(t,r),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:zf(Qi(t,Ui))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=kf[e]&&kf[e](t,e,n)||Qi(t,e)||I0(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ca(t,e,s,n)+n:s},mA=function(t,e,n,r){if(!n||n==="none"){var s=_l(e,t,1),a=s&&Qi(t,s,1);a&&a!==n?(e=s,n=a):e==="borderColor"&&(n=Qi(t,"borderTopColor"))}var o=new Ti(this._pt,t.style,e,0,1,k0),l=0,c=0,h,u,f,d,m,x,p,g,v,S,M,w;if(o.b=n,o.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Qi(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=t.style[e],t.style[e]=r,r=Qi(t,e)||r,x?t.style[e]=x:la(t,e)),h=[n,r],D0(h),n=h[0],r=h[1],f=n.match(ja)||[],w=r.match(ja)||[],w.length){for(;u=ja.exec(r);)p=u[0],v=r.substring(l,u.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(x=f[c++]||"")&&(d=parseFloat(x)||0,M=x.substr((d+"").length),p.charAt(1)==="="&&(p=to(d,p)+M),g=parseFloat(p),S=p.substr((g+"").length),l=ja.lastIndex-S.length,S||(S=S||Ni.units[e]||M,l===r.length&&(r+=S,o.e+=S)),M!==S&&(d=ca(t,e,x,S)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:g-d,m:m&&m<4||e==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=e==="display"&&r==="none"?g1:m1;return E0.test(r)&&(o.e=0),this._pt=o,o},f1={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},gA=function(t){var e=t.split(" "),n=e[0],r=e[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(t=n,n=r,r=t),e[0]=f1[n]||n,e[1]=f1[r]||r,e.join(" ")},_A=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,r=n.style,s=e.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Rs[o]&&(l=1,o=o==="transformOrigin"?Ui:Sn),la(n,o);l&&(la(n,Sn),a&&(a.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Vc(n,1),a.uncache=1,_1(r)))}},kf={clearProps:function(t,e,n,r,s){if(s.data!=="isFromStart"){var a=t._pt=new Ti(t._pt,e,n,0,0,_A);return a.u=r,a.pr=-10,a.tween=s,t._props.push(n),1}}},Gc=[1,0,0,1,0,0],S1={},b1=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},d1=function(t){var e=Qi(t,Sn);return b1(e)?Gc:e.substr(7).match(w0).map(En)},J0=function(t,e){var n=t._gsap||ia(t),r=t.style,s=d1(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Gc:s):(s===Gc&&!t.offsetParent&&t!==ml&&!n.svg&&(l=r.display,r.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,ml.appendChild(t)),s=d1(t),l?r.display=l:la(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):ml.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},q0=function(t,e,n,r,s,a){var o=t._gsap,l=s||J0(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,u=o.xOffset||0,f=o.yOffset||0,d=l[0],m=l[1],x=l[2],p=l[3],g=l[4],v=l[5],S=e.split(" "),M=parseFloat(S[0])||0,w=parseFloat(S[1])||0,b,_,y,P;n?l!==Gc&&(_=d*p-m*x)&&(y=M*(p/_)+w*(-x/_)+(x*v-p*g)/_,P=M*(-m/_)+w*(d/_)-(d*v-m*g)/_,M=y,w=P):(b=y1(t),M=b.x+(~S[0].indexOf("%")?M/100*b.width:M),w=b.y+(~(S[1]||S[0]).indexOf("%")?w/100*b.height:w)),r||r!==!1&&o.smooth?(g=M-c,v=w-h,o.xOffset=u+(g*d+v*x)-g,o.yOffset=f+(g*m+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=w,o.smooth=!!r,o.origin=e,o.originIsAbsolute=!!n,t.style[Ui]="0px 0px",a&&(oa(a,o,"xOrigin",c,M),oa(a,o,"yOrigin",h,w),oa(a,o,"xOffset",u,o.xOffset),oa(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",M+" "+w)},Vc=function(t,e){var n=t._gsap||new N0(t);if("x"in n&&!e&&!n.uncache)return n;var r=t.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Qi(t,Ui)||"0",h,u,f,d,m,x,p,g,v,S,M,w,b,_,y,P,A,E,T,I,D,N,O,H,Y,B,W,tt,K,_t,X,et;return h=u=f=x=p=g=v=S=M=0,d=m=1,n.svg=!!(t.getCTM&&M1(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Sn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Sn]!=="none"?l[Sn]:"")),r.scale=r.rotate=r.translate="none"),_=J0(t,n.svg),n.svg&&(n.uncache?(Y=t.getBBox(),c=n.xOrigin-Y.x+"px "+(n.yOrigin-Y.y)+"px",H=""):H=!e&&t.getAttribute("data-svg-origin"),q0(t,H||c,!!H||n.originIsAbsolute,n.smooth!==!1,_)),w=n.xOrigin||0,b=n.yOrigin||0,_!==Gc&&(E=_[0],T=_[1],I=_[2],D=_[3],h=N=_[4],u=O=_[5],_.length===6?(d=Math.sqrt(E*E+T*T),m=Math.sqrt(D*D+I*I),x=E||T?pl(T,E)*ro:0,v=I||D?pl(I,D)*ro+x:0,v&&(m*=Math.abs(Math.cos(v*gl))),n.svg&&(h-=w-(w*E+b*I),u-=b-(w*T+b*D))):(et=_[6],_t=_[7],W=_[8],tt=_[9],K=_[10],X=_[11],h=_[12],u=_[13],f=_[14],y=pl(et,K),p=y*ro,y&&(P=Math.cos(-y),A=Math.sin(-y),H=N*P+W*A,Y=O*P+tt*A,B=et*P+K*A,W=N*-A+W*P,tt=O*-A+tt*P,K=et*-A+K*P,X=_t*-A+X*P,N=H,O=Y,et=B),y=pl(-I,K),g=y*ro,y&&(P=Math.cos(-y),A=Math.sin(-y),H=E*P-W*A,Y=T*P-tt*A,B=I*P-K*A,X=D*A+X*P,E=H,T=Y,I=B),y=pl(T,E),x=y*ro,y&&(P=Math.cos(y),A=Math.sin(y),H=E*P+T*A,Y=N*P+O*A,T=T*P-E*A,O=O*P-N*A,E=H,N=Y),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,g=180-g),d=En(Math.sqrt(E*E+T*T+I*I)),m=En(Math.sqrt(O*O+et*et)),y=pl(N,O),v=Math.abs(y)>2e-4?y*ro:0,M=X?1/(X<0?-X:X):0),n.svg&&(H=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!b1(Qi(t,Sn)),H&&t.setAttribute("transform",H))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=En(d),n.scaleY=En(m),n.rotation=En(x)+o,n.rotationX=En(p)+o,n.rotationY=En(g)+o,n.skewX=v+o,n.skewY=S+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(r[Ui]=zf(c)),n.xOffset=n.yOffset=0,n.force3D=Ni.force3D,n.renderTransform=n.svg?vA:v1?T1:xA,n.uncache=0,n},zf=function(t){return(t=t.split(" "))[0]+" "+t[1]},G0=function(t,e,n){var r=jn(e);return En(parseFloat(e)+parseFloat(ca(t,"x",n+"px",r)))+r},xA=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,T1(t,e)},no="0deg",Hc="0px",io=") ",T1=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,h=n.rotationY,u=n.rotationX,f=n.skewX,d=n.skewY,m=n.scaleX,x=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,S=n.zOrigin,M="",w=g==="auto"&&t&&t!==1||g===!0;if(S&&(u!==no||h!==no)){var b=parseFloat(h)*gl,_=Math.sin(b),y=Math.cos(b),P;b=parseFloat(u)*gl,P=Math.cos(b),a=G0(v,a,_*P*-S),o=G0(v,o,-Math.sin(b)*-S),l=G0(v,l,y*P*-S+S)}p!==Hc&&(M+="perspective("+p+io),(r||s)&&(M+="translate("+r+"%, "+s+"%) "),(w||a!==Hc||o!==Hc||l!==Hc)&&(M+=l!==Hc||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+io),c!==no&&(M+="rotate("+c+io),h!==no&&(M+="rotateY("+h+io),u!==no&&(M+="rotateX("+u+io),(f!==no||d!==no)&&(M+="skew("+f+", "+d+io),(m!==1||x!==1)&&(M+="scale("+m+", "+x+io),v.style[Sn]=M||"translate(0, 0)"},vA=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,h=n.skewY,u=n.scaleX,f=n.scaleY,d=n.target,m=n.xOrigin,x=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,S=parseFloat(a),M=parseFloat(o),w,b,_,y,P;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=gl,c*=gl,w=Math.cos(l)*u,b=Math.sin(l)*u,_=Math.sin(l-c)*-f,y=Math.cos(l-c)*f,c&&(h*=gl,P=Math.tan(c-h),P=Math.sqrt(1+P*P),_*=P,y*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),w*=P,b*=P)),w=En(w),b=En(b),_=En(_),y=En(y)):(w=u,y=f,b=_=0),(S&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(S=ca(d,"x",a,"px"),M=ca(d,"y",o,"px")),(m||x||p||g)&&(S=En(S+m-(m*w+x*_)+p),M=En(M+x-(m*b+x*y)+g)),(r||s)&&(P=d.getBBox(),S=En(S+r/100*P.width),M=En(M+s/100*P.height)),P="matrix("+w+","+b+","+_+","+y+","+S+","+M+")",d.setAttribute("transform",P),v&&(d.style[Sn]=P)},yA=function(t,e,n,r,s){var a=360,o=Hn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ro:1),c=l-r,h=r+c+"deg",u,f;return o&&(u=s.split("_")[1],u==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),u==="cw"&&c<0?c=(c+a*o1)%a-~~(c/a)*a:u==="ccw"&&c>0&&(c=(c-a*o1)%a-~~(c/a)*a)),t._pt=f=new Ti(t._pt,e,n,r,c,nA),f.e=h,f.u="deg",t._props.push(n),f},p1=function(t,e){for(var n in e)t[n]=e[n];return t},MA=function(t,e,n){var r=p1({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,h,u,f,d,m;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Sn]=e,o=Vc(n,1),la(n,Sn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Sn],a[Sn]=e,o=Vc(n,1),a[Sn]=c);for(l in Rs)c=r[l],h=o[l],c!==h&&s.indexOf(l)<0&&(d=jn(c),m=jn(h),u=d!==m?ca(n,l,c,m):parseFloat(c),f=parseFloat(h),t._pt=new Ti(t._pt,o,l,u,f-u,V0),t._pt.u=m||0,t._props.push(l));p1(o,r)};bi("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",r="Bottom",s="Left",a=(t<3?[e,n,r,s]:[e+s,e+n,r+n,r+s]).map(function(o){return t<2?i+o:"border"+o+i});kf[t>1?"border"+i:i]=function(o,l,c,h,u){var f,d;if(arguments.length<4)return f=a.map(function(m){return As(o,m,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},a.forEach(function(m,x){return d[m]=f[x]=f[x]||f[(x-1)/2|0]}),o.init(l,d,u)}});var K0={name:"css",register:X0,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,r,s){var a=this._props,o=t.style,l=n.vars.startAt,c,h,u,f,d,m,x,p,g,v,S,M,w,b,_,y,P;Y0||X0(),this.styles=this.styles||x1(t),y=this.styles.props,this.tween=n;for(x in e)if(x!=="autoRound"&&(h=e[x],!(Ii[x]&&F0(x,e,n,r,t,s)))){if(d=typeof h,m=kf[x],d==="function"&&(h=h.call(n,r,t,s),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=dl(h)),m)m(this,t,x,h,n)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(x)+"").trim(),h+="",ws.lastIndex=0,ws.test(c)||(p=jn(c),g=jn(h),g?p!==g&&(c=ca(t,x,c,g)+g):p&&(h+=p)),this.add(o,"setProperty",c,h,r,s,0,0,x),a.push(x),y.push(x,0,o[x]);else if(d!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,r,t,s):l[x],Hn(c)&&~c.indexOf("random(")&&(c=dl(c)),jn(c+"")||c==="auto"||(c+=Ni.units[x]||jn(As(t,x))||""),(c+"").charAt(1)==="="&&(c=As(t,x))):c=As(t,x),f=parseFloat(c),v=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),x in ts&&(x==="autoAlpha"&&(f===1&&As(t,"visibility")==="hidden"&&u&&(f=0),y.push("visibility",0,o.visibility),oa(this,o,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),x!=="scale"&&x!=="transform"&&(x=ts[x],~x.indexOf(",")&&(x=x.split(",")[0]))),S=x in Rs,S){if(this.styles.save(x),P=h,d==="string"&&h.substring(0,6)==="var(--"){if(h=Qi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=Qi(t,"perspective"),A?t.style.perspective=A:la(t,"perspective")}u=parseFloat(h)}if(M||(w=t._gsap,w.renderTransform&&!e.parseTransform||Vc(t,e.parseTransform),b=e.smoothOrigin!==!1&&w.smooth,M=this._pt=new Ti(this._pt,o,Sn,0,1,w.renderTransform,w,0,-1),M.dep=1),x==="scale")this._pt=new Ti(this._pt,w,"scaleY",w.scaleY,(v?to(w.scaleY,v+u):u)-w.scaleY||0,V0),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){y.push(Ui,0,o[Ui]),h=gA(h),w.svg?q0(t,h,0,b,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==w.zOrigin&&oa(this,w,"zOrigin",w.zOrigin,g),oa(this,o,x,zf(c),zf(h)));continue}else if(x==="svgOrigin"){q0(t,h,1,b,0,this);continue}else if(x in S1){yA(this,w,x,f,v?to(f,v+h):h);continue}else if(x==="smoothOrigin"){oa(this,w,"smooth",w.smooth,h);continue}else if(x==="force3D"){w[x]=h;continue}else if(x==="transform"){MA(this,h,t);continue}}else x in o||(x=_l(x)||x);if(S||(u||u===0)&&(f||f===0)&&!eA.test(h)&&x in o)p=(c+"").substr((f+"").length),u||(u=0),g=jn(h)||(x in Ni.units?Ni.units[x]:p),p!==g&&(f=ca(t,x,c,g)),this._pt=new Ti(this._pt,S?w:o,x,f,(v?to(f,v+u):u)-f,!S&&(g==="px"||x==="zIndex")&&e.autoRound!==!1?sA:V0),this._pt.u=g||0,S&&P!==h?(this._pt.b=c,this._pt.e=P,this._pt.r=rA):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=iA);else if(x in o)mA.call(this,t,x,c,v?v+h:h);else if(x in t)this.add(t,x,c||t[x],v?v+h:h,r,s);else if(x!=="parseTransform"){Nf(x,h);continue}S||(x in o?y.push(x,0,o[x]):typeof t[x]=="function"?y.push(x,2,t[x]()):y.push(x,1,c||t[x])),a.push(x)}}_&&H0(this)},render:function(t,e){if(e.tween._time||!Z0())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:As,aliases:ts,getSetter:function(t,e,n){var r=ts[e];return r&&r.indexOf(",")<0&&(e=r),e in Rs&&e!==Ui&&(t._gsap.x||As(t,"x"))?n&&a1===n?e==="scale"?cA:lA:(a1=n||{})&&(e==="scale"?hA:uA):t.style&&!Df(t.style[e])?aA:~e.indexOf("-")?oA:Bf(t,e)},core:{_removeProperty:la,_getMatrix:J0}};mi.utils.checkPrefix=_l;mi.core.getStyleSaver=x1;(function(i,t,e,n){var r=bi(i+","+t+","+e,function(s){Rs[s]=1});bi(t,function(s){Ni.units[s]="deg",S1[s]=1}),ts[r[13]]=i+","+t,bi(n,function(s){var a=s.split(":");ts[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");bi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Ni.units[i]="px"});mi.registerPlugin(K0);var wi=mi.registerPlugin(K0)||mi,HP=wi.core.Tween;var Rr=(i=1,t=0)=>t+Math.random()*(i-t);function Yn(i,t){let e=Math.round(i*44100),n=new Float32Array(e);t(n,e);let r=0;for(let a=0;a<e;a++)r=Math.max(r,Math.abs(n[a]));if(r)for(let a=0;a<e;a++)n[a]/=r;let s=Math.min(200,e>>2);for(let a=0;a<s;a++)n[e-1-a]*=a/s;return n}var rn=(i,t,e,n,r,s=0)=>{let a=Math.round(t*44100),o=6.28318*e/44100;for(let l=a;l<i.length;l++){let c=(l-a)/44100,h=Math.exp(-c/r);if(h<8e-4)break;i[l]+=n*h*Math.sin(o*(l-a)+s)}},sn=(i,t,e,n,r,s,a=4e-4)=>{let o=Math.round(t*44100),l=1-Math.exp(-6.283*s/44100),c=1-Math.exp(-6.283*r/44100),h=0,u=0;for(let f=o;f<i.length;f++){let d=(f-o)/44100,m=Math.min(1,d/a)*Math.exp(-d/n);if(d>a&&m<8e-4)break;h+=l*(Math.random()*2-1-h),u+=c*(h-u),i[f]+=e*m*(h-u)*2.2}},Hf=(i,t,e,n,r,s,a)=>{for(let o=0;o<n;o++){let l=t+(e-t)*Math.random(),c=Math.sin(Math.PI*(l-t)/(e-t));sn(i,l,r*c*Rr(1,.2),Rr(.012,.002),s,a)}},Gf={key:()=>Yn(.17,i=>{let t=Rr(1.08,.93);sn(i,0,.3,.003,900,6e3),sn(i,.012,1,.006,500,5200),rn(i,.012,185*t,.75,.022),rn(i,.012,410*t,.5,.014),rn(i,.012,1240*t,.22,.01),rn(i,.012,2750*t,.12,.012),rn(i,.013,4300*t,.05,.016),sn(i,.072,.22,.004,700,4500),rn(i,.072,330*t,.12,.012)}),space:()=>Yn(.16,i=>{sn(i,0,.7,.007,200,2600),rn(i,0,142*Rr(1.05,.95),.9,.028),rn(i,0,305,.4,.016),sn(i,.066,.25,.005,400,3e3)}),bell:()=>Yn(1.7,i=>{for(let[t,e,n]of[[1,1,.55],[2.01,.28,.38],[2.74,.5,.3],[5.2,.2,.12],[8.1,.08,.05]])rn(i,0,2210*t,e,n),rn(i,0,2217*t,e*.4,n*.9);sn(i,0,.4,.002,2e3,9e3)}),carriage:()=>Yn(.62,i=>{let t=0;for(;t<.4;){let e=Math.sin(Math.PI*(t/.4));sn(i,t,.18+.22*e,.0025,1300,6500),rn(i,t,Rr(2700,2300),.05,.004),t+=.01+.012*(1-e)}sn(i,0,.1,.28,250,2200,.08),sn(i,.43,.9,.009,200,3200),rn(i,.43,128,1,.035),rn(i,.43,510,.35,.022),rn(i,.43,1820,.12,.03)}),ratchet:()=>Yn(.1,i=>{for(let t of[0,.034])sn(i,t,.8,.003,900,6e3),rn(i,t,960,.3,.008),rn(i,t,2300,.12,.007)}),paper:()=>Yn(.55,i=>{sn(i,0,.22,.16,900,6500,.07),Hf(i,.02,.46,90,.55,1500,9e3)}),crease:()=>Yn(.38,i=>{sn(i,0,.45,.1,700,5200,.05),Hf(i,0,.2,60,.6,1400,9e3),sn(i,.21,.5,.03,300,2400,.006)}),tear:()=>Yn(.62,i=>{let t=0;for(;t<.5;)sn(i,t,Rr(.8,.25)*(.5+t),Rr(.01,.003),900,7500),t+=Rr(.013,.003);sn(i,.1,.2,.25,600,5e3,.1)}),pad:()=>Yn(.26,i=>{sn(i,0,.8,.045,60,700,.006),rn(i,0,96,.6,.035),sn(i,.1,.18,.05,500,2600,.03)}),thud:()=>Yn(.55,i=>{let t=i.length,e=0;for(let n=0;n<t;n++){let r=n/44100;e+=6.283*(62+75*Math.exp(-r/.018))/44100,i[n]+=1.1*Math.exp(-r/.085)*Math.sin(e)}sn(i,0,1,.012,120,2600),rn(i,0,236,.5,.045),rn(i,0,518,.28,.026),rn(i,0,870,.12,.018),Hf(i,.04,.22,9,.1,900,4e3)}),clank:()=>Yn(1.1,i=>{for(let[t,e]of[[0,1],[.105,.42],[.172,.22],[.215,.1]]){for(let[n,r,s]of[[312,.8,.11],[738,.7,.16],[1184,.55,.2],[1893,.38,.15],[2741,.24,.1],[4120,.12,.05]])rn(i,t,n*Rr(1.01,.99),r*e,s);sn(i,t,.9*e,.006,400,6e3)}}),drop:()=>Yn(.5,i=>{sn(i,0,.8,.035,60,900,.003),rn(i,0,118,.8,.1),rn(i,0,205,.4,.08),Hf(i,.02,.16,14,.2,700,4e3)}),tring:()=>Yn(1.9,i=>{for(let[t,e]of[[0,9],[.62,11]])for(let n=0;n<e;n++){let r=t+n*.043+Rr(.004),s=.55+.45*Math.sin(Math.PI*(n+1)/(e+1)),a=n%2?1:1.006;for(let[o,l,c]of[[2320,1,.26],[3410,.55,.2],[5180,.4,.13],[7350,.16,.07]])rn(i,r,o*a,l*s,c,Rr(6));sn(i,r,.25*s,.0015,2500,1e4)}}),slide:()=>Yn(.95,i=>{let t=0,e=0;for(let n=0;n<i.length;n++){let r=n/i.length,s=Math.pow(Math.sin(Math.PI*Math.min(1,r*1.02)),1.4)*(1-r*.5);t+=.24*(Math.random()*2-1-t),e+=.035*(t-e),i[n]=(t-e)*s*(.8+.2*Math.sin(n*.011))}}),receipt:()=>Yn(.8,i=>{for(let t=0;t<.7;t+=.022)sn(i,t,.5,.006,700,4500);sn(i,0,.25,.5,900,5e3,.1)}),whoosh:()=>Yn(.7,i=>{let t=0,e=0;for(let n=0;n<i.length;n++){let r=n/i.length,s=Math.sin(Math.PI*r)**2;t+=(.03+.1*s)*(Math.random()*2-1-t),e+=.01*(t-e),i[n]=(t-e)*s}}),hiss:()=>Yn(1.3,i=>{let t=0;for(let e=0;e<i.length;e++){let n=e/i.length;t+=.5*(Math.random()*2-1-t),i[e]=t*Math.min(1,n*40)*(1-n)**1.5}sn(i,0,1.4,.01,200,3e3),rn(i,0,96,1,.06)}),knob:()=>Yn(.16,i=>{sn(i,0,1,.004,500,4200),rn(i,0,260,.9,.022),rn(i,.001,1350,.25,.012),sn(i,.05,.3,.004,700,4e3)})},Q0={key:7,space:3,ratchet:3,paper:4,crease:3,clank:2};var Je=null,ha,Vf,em=!1,Cs=null,P1=!1,I1={},w1=!1,j0=(i=1,t=0)=>t+Math.random()*(i-t),bA={key:.42,space:.34,bell:.2,carriage:.34,ratchet:.22,paper:.2,crease:.26,tear:.28,pad:.4,thud:.95,clank:.42,drop:.5,tring:.2,slide:.34,receipt:.2,whoosh:.12,hiss:.16,knob:.5};async function ao(){if(Je){Je.state==="suspended"&&Je.resume().catch(()=>{});return}let i=window.AudioContext||window.webkitAudioContext;if(!(!i||w1))try{Je=new i({latencyHint:"interactive"});let t=Je.sampleRate;ha=Je.createGain(),ha.gain.value=em?0:1;let e=Je.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,ha.connect(e),e.connect(Je.destination);let n=Je.createConvolver(),r=Je.createBuffer(2,t*.9,t);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<a.length;l++)o+=.35*(Math.random()*2-1-o),a[l]=o*Math.exp(-l/t/.19)*(l<300?l/300:1)}n.buffer=r,Vf=Je.createGain(),Vf.gain.value=.22,Vf.connect(n),n.connect(ha),qf(),Wf&&oo(Wf)}catch{Je=null,w1=!0}}var xl={},L1={},E1=!1,Wf=null,Xf=.09,D1=40;function qf(){if(E1)return;E1=!0;let i=()=>{let t=Object.keys(Gf).flatMap(n=>Array(Q0[n]||1).fill(n)),e=()=>{let n=t.shift();n&&((xl[n]||[]).length+(I1[n]||[]).length<(Q0[n]||1)&&(xl[n]||=[]).push(Gf[n]()),setTimeout(e,40))};setTimeout(e,60)};try{let t=new Worker("snd.js?v=5");t.onerror=()=>{t.terminate(),i()},t.onmessage=e=>{let n=e.data;(xl[n.k]||=[]).push(n.d)},t.postMessage(1)}catch{i()}}var A1=i=>{let t=Je.createBuffer(i.length,i[0].length,44100);return i.forEach((e,n)=>t.copyToChannel(e,n)),t};function TA(i){let t=I1[i]||=[];return xl[i]&&xl[i].length&&t.push(A1([xl[i].shift()])),t.length||t.push(A1([Gf[i]()])),t}var R1={},C1={};function fe(i,{gain:t=1,rate:e=1,pan:n=0,delay:r=0}={}){if(!(!Je||em||document.hidden)){P1&&(t*=.25);try{C1[i]=(C1[i]||0)+1;let s=TA(i),a=Math.floor(Math.random()*s.length);s.length>1&&a===R1[i]&&(a=(a+1)%s.length),R1[i]=a;let o=Je.createBufferSource(),l=Je.createGain();o.buffer=s[a],o.playbackRate.value=e*j0(1.045,.955),l.gain.value=(bA[i]||.3)*t*j0(1.12,.86),o.connect(l);let c=l;Je.createStereoPanner&&(c=Je.createStereoPanner(),c.pan.value=Math.max(-1,Math.min(1,n+j0(.08,-.08))),l.connect(c)),c.connect(ha),c.connect(Vf),o.start(Je.currentTime+r)}catch{}}}function nm(i){P1=i}var wA=i=>L1[i]||=fetch("snd/"+i+".mp3").then(t=>{if(!t.ok)throw t.status;return t.arrayBuffer()}).then(t=>new Promise((e,n)=>Je.decodeAudioData(t,e,n))).then(t=>{let e=t.sampleRate,n=Math.round(.5*e),r=n+D1*e,s=Math.round(.4*e);for(let a=0;a<t.numberOfChannels;a++){let o=t.getChannelData(a);for(let l=0;l<s;l++){let c=(l+1)/s;o[r-s+l]=o[r-s+l]*(1-c)+o[n-s+l]*c}}return t}),tm=(i,t,e)=>{let n=Je.currentTime;i.cancelScheduledValues(n),i.setValueAtTime(i.value,n),i.linearRampToValueAtTime(t,n+e)};async function oo(i){if(Wf=i,!Je||Cs&&Cs.kind===i)return;let t;try{t=await wA(i)}catch{delete L1[i];return}if(Wf!==i||Cs&&Cs.kind===i)return;if(Cs){let r=Cs;tm(r.g.gain,0,2),setTimeout(()=>{try{r.s.stop()}catch{}},2300)}let e=Je.createBufferSource(),n=Je.createGain();e.buffer=t,e.loop=!0,e.loopStart=Math.round(.5*t.sampleRate)/t.sampleRate,e.loopEnd=e.loopStart+D1,n.gain.value=0,e.connect(n),n.connect(ha),e.start(0,.5+Math.random()*30),Cs={s:e,g:n,kind:i},tm(n.gain,U1?Xf*.1:Xf,4)}function N1(i){em=i,ha&&ha.gain.linearRampToValueAtTime(i?0:1,Je.currentTime+.08)}document.addEventListener("visibilitychange",()=>{Je&&(document.hidden?Je.suspend().catch(()=>{}):Je.resume().catch(()=>{}))});var U1=!1;function F1(i){U1=i,Cs&&Je&&tm(Cs.g.gain,i?Xf*.1:Xf,.8)}var O1={},Yf=!0;try{localStorage.setItem("chitthi.t","1"),localStorage.removeItem("chitthi.t")}catch{Yf=!1}function vl(i,t){try{let e=Yf?localStorage.getItem("chitthi."+i):O1[i];return e?JSON.parse(e):t}catch{return t}}function es(i,t){let e=JSON.stringify(t);if(O1[i]=e,Yf)try{localStorage.setItem("chitthi."+i,e)}catch{Yf=!1}}function B1(i){let t=vl("sent",[]),e=Array.isArray(t)?t:[];e.unshift(i),es("sent",e.slice(0,40))}var gi=Uint8Array,ji=Uint16Array,hm=Int32Array,Zf=new gi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$f=new gi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),am=new gi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),G1=function(i,t){for(var e=new ji(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new hm(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},V1=G1(Zf,2),W1=V1.b,om=V1.r;W1[28]=258,om[258]=28;var X1=G1($f,0),RA=X1.b,k1=X1.r,lm=new ji(32768);for(We=0;We<32768;++We)Ps=(We&43690)>>1|(We&21845)<<1,Ps=(Ps&52428)>>2|(Ps&13107)<<2,Ps=(Ps&61680)>>4|(Ps&3855)<<4,lm[We]=((Ps&65280)>>8|(Ps&255)<<8)>>1;var Ps,We,ns=(function(i,t,e){for(var n=i.length,r=0,s=new ji(t);r<n;++r)i[r]&&++s[i[r]-1];var a=new ji(t);for(r=1;r<t;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(e){o=new ji(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=t-i[r],u=a[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[lm[u]>>l]=c}else for(o=new ji(n),r=0;r<n;++r)i[r]&&(o[r]=lm[a[i[r]-1]++]>>15-i[r]);return o}),ua=new gi(288);for(We=0;We<144;++We)ua[We]=8;var We;for(We=144;We<256;++We)ua[We]=9;var We;for(We=256;We<280;++We)ua[We]=7;var We;for(We=280;We<288;++We)ua[We]=8;var We,qc=new gi(32);for(We=0;We<32;++We)qc[We]=5;var We,CA=ns(ua,9,0),PA=ns(ua,9,1),IA=ns(qc,5,0),LA=ns(qc,5,1),im=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Cr=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},rm=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},um=function(i){return(i+7)/8|0},q1=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new gi(i.subarray(t,e))};var DA=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ls=function(i,t,e){var n=new Error(t||DA[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ls),!e)throw n;return n},NA=function(i,t,e,n){var r=i.length,s=n?n.length:0,a=r*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,x=t.m,p=t.n;if(!r||h&&!d)return o?new gi(0):e.subarray(0,t.b||0);o&&(e=new gi(r*3));var g=function(Ot){var re=e.length;if(Ot>re){var Vt=new gi(Math.max(re*2,Ot));Vt.set(e),e=Vt}};do{if(!d){h=Cr(i,u,1);var v=Cr(i,u+1,3);if(u+=3,v)if(v==1)d=PA,m=LA,x=9,p=5;else if(v==2){var b=Cr(i,u,31)+257,_=Cr(i,u+10,15)+4,y=b+Cr(i,u+5,31)+1;u+=14;for(var P=new gi(y),A=new gi(19),E=0;E<_;++E)A[am[E]]=Cr(i,u+E*3,7);u+=_*3;for(var T=im(A),I=(1<<T)-1,D=ns(A,T,1),E=0;E<y;){var N=D[Cr(i,u,I)];u+=N&15;var S=N>>4;if(S<16)P[E++]=S;else{var O=0,H=0;for(S==16?(H=3+Cr(i,u,3),u+=2,O=P[E-1]):S==17?(H=3+Cr(i,u,7),u+=3):S==18&&(H=11+Cr(i,u,127),u+=7);H--;)P[E++]=O}}var Y=P.subarray(0,b),B=P.subarray(b);x=im(Y),p=im(B),d=ns(Y,x,1),m=ns(B,p,1)}else Ls(1);else{var S=um(u)+4,M=i[S-4]|i[S-3]<<8,w=S+M;if(w>r){l&&Ls(0);break}c&&g(f+M),e.set(i.subarray(S,Math.min(w,S+e.length-f)),f),t.b=f+=M,t.p=u=w*8,t.f=h;continue}if(u>a){l&&Ls(0);break}}c&&g(f+131072);for(var W=(1<<x)-1,tt=(1<<p)-1,K=u;;K=u){var O=d[rm(i,u)&W],_t=O>>4;if(u+=O&15,u>a){l&&Ls(0);break}if(O||Ls(2),_t<256)e[f++]=_t;else if(_t==256){K=u,d=null;break}else{var X=_t-254;if(_t>264){var E=_t-257,et=Zf[E];X=Cr(i,u,(1<<et)-1)+W1[E],u+=et}var lt=m[rm(i,u)&tt],gt=lt>>4;lt||Ls(3),u+=lt&15;var B=RA[gt];if(gt>3){var et=$f[gt];B+=rm(i,u)&(1<<et)-1,u+=et}if(u>a){l&&Ls(0);break}c&&g(f+131072);var Q=f+X;if(f<B){var Ct=s-B,de=Math.min(B,Q);for(Ct+f<0&&Ls(3);f<de;++f)e[f]=n[Ct+f]}for(;f<Q;++f)e[f]=e[f-B]}}t.l=d,t.p=K,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=m,t.n=p)}while(!h&&(c||f<e.length));return f!=e.length&&o?q1(e,0,f):e.subarray(0,f)},Is=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Wc=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},sm=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var r=e.length,s=e.slice();if(r<=1){var a=r&&e[0].s,o=new gi(a+1);return o[a]=1,{t:o,l:1}}e.sort(function(b,_){return b.f-_.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,u=1,f=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};u!=r-1;)l=e[e[h].f<e[f].f?h++:f++],c=e[h!=u&&e[h].f<e[f].f?h++:f++],e[u++]={s:-1,f:l.f+c.f,l,r:c};for(var d=s[0].s,n=1;n<r;++n)s[n].s>d&&(d=s[n].s);var m=new ji(d+1),x=cm(e[u-1],m,0);if(x>t){var n=0,p=0,g=x-t,v=1<<g;for(s.sort(function(_,y){return m[y.s]-m[_.s]||_.f-y.f});n<r;++n){var S=s[n].s;if(m[S]>t)p+=v-(1<<x-m[S]),m[S]=t;else break}for(p>>=g;p>0;){var M=s[n].s;m[M]<t?p-=1<<t-m[M]++-1:++n}for(;n>=0&&p;--n){var w=s[n].s;m[w]==t&&(--m[w],++p)}x=t}return{t:new gi(m),l:x}},cm=function(i,t,e){return i.s==-1?Math.max(cm(i.l,t,e+1),cm(i.r,t,e+1)):t[i.s]=e},z1=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new ji(++t),n=0,r=i[0],s=1,a=function(l){e[n++]=l},o=1;o<=t;++o)if(i[o]==r&&o!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=i[o]}return{c:e.subarray(0,n),n:t}},Xc=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},Y1=function(i,t,e){var n=e.length,r=um(t+2);i[r]=n,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=e[s];return(r+4+n)*8},H1=function(i,t,e,n,r,s,a,o,l,c,h){Is(t,h++,e),++r[256];for(var u=sm(r,15),f=u.t,d=u.l,m=sm(s,15),x=m.t,p=m.l,g=z1(f),v=g.c,S=g.n,M=z1(x),w=M.c,b=M.n,_=new ji(19),y=0;y<v.length;++y)++_[v[y]&31];for(var y=0;y<w.length;++y)++_[w[y]&31];for(var P=sm(_,7),A=P.t,E=P.l,T=19;T>4&&!A[am[T-1]];--T);var I=c+5<<3,D=Xc(r,ua)+Xc(s,qc)+a,N=Xc(r,f)+Xc(s,x)+a+14+3*T+Xc(_,A)+2*_[16]+3*_[17]+7*_[18];if(l>=0&&I<=D&&I<=N)return Y1(t,h,i.subarray(l,l+c));var O,H,Y,B;if(Is(t,h,1+(N<D)),h+=2,N<D){O=ns(f,d,0),H=f,Y=ns(x,p,0),B=x;var W=ns(A,E,0);Is(t,h,S-257),Is(t,h+5,b-1),Is(t,h+10,T-4),h+=14;for(var y=0;y<T;++y)Is(t,h+3*y,A[am[y]]);h+=3*T;for(var tt=[v,w],K=0;K<2;++K)for(var _t=tt[K],y=0;y<_t.length;++y){var X=_t[y]&31;Is(t,h,W[X]),h+=A[X],X>15&&(Is(t,h,_t[y]>>5&127),h+=_t[y]>>12)}}else O=CA,H=ua,Y=IA,B=qc;for(var y=0;y<o;++y){var et=n[y];if(et>255){var X=et>>18&31;Wc(t,h,O[X+257]),h+=H[X+257],X>7&&(Is(t,h,et>>23&31),h+=Zf[X]);var lt=et&31;Wc(t,h,Y[lt]),h+=B[lt],lt>3&&(Wc(t,h,et>>5&8191),h+=$f[lt])}else Wc(t,h,O[et]),h+=H[et]}return Wc(t,h,O[256]),h+H[256]},UA=new hm([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),FA=new gi(0),OA=function(i,t,e,n,r,s){var a=s.z==null?i.length:s.z,o=new gi(n+a+5*(1+Math.ceil(a/7e3))+r),l=o.subarray(n,o.length-r),c=s.l,h=(s.r||0)&7,u=s.w||0;if(t){h&&(l[0]=s.r>>3);for(var f=UA[t-1],d=f>>13,m=f&8191,x=(1<<e)-1,p=s.p||new ji(32768),g=s.h||new ji(x+1),v=Math.ceil(e/3),S=2*v,M=function(yt){return(i[yt]^i[yt+1]<<v^i[yt+2]<<S)&x},w=new hm(25e3),b=new ji(288),_=new ji(32),y=0,P=0,A=s.i||0,E=0,T=u;A+2<a;++A){var I=M(A),D=A&32767,N=g[I];if(p[D]=N,g[I]=D,u<=A){var O=a-A;if((y>7e3||E>24576)&&(O>423||!c)){h=H1(i,l,0,w,b,_,P,E,T,A-T,h),E=y=P=0,T=A;for(var H=0;H<286;++H)b[H]=0;for(var H=0;H<30;++H)_[H]=0}var Y=2,B=0,W=m,tt=D-N&32767;if(O>2&&I==M(A-tt))for(var K=Math.min(d,O)-1,_t=Math.min(32767,A),X=Math.min(258,O);tt<=_t&&--W&&D!=N;){if(i[A+Y]==i[A+Y-tt]){for(var et=0;et<X&&i[A+et]==i[A+et-tt];++et);if(et>Y){if(Y=et,B=tt,et>K)break;for(var lt=Math.min(tt,et-2),gt=0,H=0;H<lt;++H){var Q=A-tt+H&32767,Ct=p[Q],de=Q-Ct&32767;de>gt&&(gt=de,N=Q)}}}D=N,N=p[D],tt+=D-N&32767}if(B){w[E++]=268435456|om[Y]<<18|k1[B];var Ot=om[Y]&31,re=k1[B]&31;P+=Zf[Ot]+$f[re],++b[257+Ot],++_[re],u=A+Y,++y}else w[E++]=i[A],++b[i[A]]}}for(A=Math.max(A,u);A<a;++A)w[E++]=i[A],++b[i[A]];h=H1(i,l,c,w,b,_,P,E,T,A-T,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=g,s.p=p,s.i=A)}else{for(var Vt=Math.max(a,u+c),A=u;A<Vt;A+=65535){var nt=A+65535;nt>=a&&(l[h/8|0]=c,nt=a),h=Y1(l,h+1,i.subarray(A,nt))}s.i=a}return q1(o,0,n+um(h)+r)};var BA=function(i,t,e,n,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),a=new gi(s.length+i.length);a.set(s),a.set(i,s.length),i=a,r.w=s.length}return OA(i,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,r)};function Z1(i,t){return BA(i,t||{},0,0)}function Jf(i,t){return NA(i,{i:2},t&&t.out,t&&t.dictionary)}var kA=typeof TextDecoder<"u"&&new TextDecoder,zA=0;try{kA.decode(FA,{stream:!0}),zA=1}catch{}var yl=i=>{let t=new le(i);return[t.r,t.g,t.b]},ur=[{id:"chitthi",name:"Chitthi",lines:19,top:.0125,flaps:!0,fold:!0,ink:"#2a4a94",dark:"#1c3778",head:["अन्तर्देशीय पत्र","INLAND LETTER"],mote:[-.027,.02],write:"Nayi chitthi likho",close:"Chitthi band karo",open:"Kholne ke liye chitthi par tap karo",wa:"ek chitthi aayi hai ✉️"},{id:"postcard",name:"Postcard",lines:9,top:.0135,flaps:!1,fold:!1,paper:yl("#e6cf98"),out:yl("#e6cf98"),ink:"#8a3a20",dark:"#6a2814",head:["पोस्टकार्ड","POST CARD"],mote:[.0062,.008],write:"Postcard likho",close:"Card palto",open:"Palatne ke liye card par tap karo",wa:"ek postcard aaya hai 📮"},{id:"invite",name:"Invitation",lines:14,top:.0515,flaps:!1,fold:!0,paper:yl("#f3e6c9"),out:yl("#efdcb8"),ink:"#a0281c",dark:"#7c1a12",gold:"#b5832c",head:["निमंत्रण पत्र","INVITATION"],mote:[.2235,.013],write:"Invitation likho",close:"Card band karo",open:"Kholne ke liye card par tap karo",wa:"ek nyota aaya hai 🌼",sample:`Priya dost,

Humare ghar ek chhoti si daawat hai.
Aap zaroor aaiye.

Kab: Ravivaar, shaam 7 baje
Kahan: Humare ghar ki chhat par

Aapke bina mehfil adhoori rahegi.`},{id:"official",name:"Official",lines:16,top:.0435,flaps:!0,fold:!0,paper:yl("#ece6d6"),out:yl("#c2a06c"),ink:"#2d2a28",dark:"#1d1a18",head:["कार्यालय पत्र","OFFICIAL LETTER"],mote:[-.027,.02],write:"Official letter likho",close:"Letter band karo",open:"Kholne ke liye letter par tap karo",wa:"ek official letter aaya hai ✉️",sample:`Seva mein,
Shrimaan ji,

Vishay: Ek din ki chhutti ke liye

Mahoday,
Savinay nivedan hai ki mujhe ghar ke
zaroori kaam se ek din ki chhutti
chahiye. Kripya anumati dein.

Dhanyavaad.
Bhavdiya,`}],Gn=0,$t=ur[0],Pr=$t.lines,Ds=$t.top,fa=i=>i===1||i===2||i===3?i:0;function Kf(i){Gn=fa(i),$t=ur[Gn],Pr=$t.lines,Ds=$t.top}var Fi=36,HA=1500,K1='"Courier Prime"',Q1='"Tiro Devanagari Hindi"',j1=1/.6,tv=1.04,$1="[\\u0915-\\u0939\\u0958-\\u095F\\u0978-\\u097F]\\u093C?",J1="[\\u0900-\\u0903\\u093A\\u093B\\u093E-\\u094C\\u094E\\u094F\\u0951-\\u0957\\u0962\\u0963]",GA=new RegExp(`^(?:${$1}(?:\\u094D[\\u200C\\u200D]?${$1})*(?:\\u094D[\\u200C\\u200D]?)?${J1}*|[\\u0904-\\u0914\\u0950\\u0960\\u0961\\u0972-\\u0977]\\u093C?${J1}*)`),mm=null;try{mm=new Intl.Segmenter("hi",{granularity:"grapheme"})}catch{}function jf(i){let t=[],e=0;for(;e<i.length;){let n=i.charCodeAt(e);if(n<768){let a=i.charCodeAt(e+1);if(!(a>=768&&a<880)&&a!==8205&&a!==65039&&a!==8419){t.push(i[e]),e++;continue}}let r=n>=2304&&n<2432?GA.exec(i.slice(e,e+40)):null,s=r&&r[0];if(!s){let a=i.slice(e,e+40);mm?s=mm.segment(a)[Symbol.iterator]().next().value.segment:s=/^(?:[\ud800-\udbff][\udc00-\udfff]|[\s\S])[\u0300-\u036f\u0900-\u0903\u093a-\u094f\ufe0f\u200d]*/.exec(a)[0]}t.push(s),e+=s.length}return t}var gm=i=>{let t=i.charCodeAt(0);return t>=2304&&t<2432||t===8377},_m=new Map,Qf=null,VA=i=>(Qf||(Qf=document.createElement("canvas").getContext("2d")),Qf.font=`100px ${gm(i)?Q1:K1}, "Tiro Devanagari Hindi", serif`,Qf.measureText(i).width/100*j1*(gm(i)?tv:1));var ev=()=>_m.clear();function fm(i){if(i===`
`)return 0;let t=i.charCodeAt(0);if(i.length===1&&t>=32&&t<592)return 1;let e=_m.get(i);return e===void 0&&(e=Math.min(Fi,Math.max(.25,VA(i))),_m.set(i,e)),e}function is(i){let t=jf(i),e=[],n=new Array(i.length+1),r=0,s=0,a=0,o=0,l=c=>{let h=fm(c),u={s:c,i:a,x:s,line:r,w:h};c!==`
`&&e.push(u);for(let f=0;f<c.length;f++)n[a+f]={line:r,x:Math.min(s,Fi)};return a+=c.length,h};for(;o<t.length;){let c=t[o];if(c===`
`){l(c),r++,s=0,o++;continue}if(c===" "){let f=l(c);s=Math.min(Fi,s+f),o++;continue}let h=o,u=0;for(;h<t.length&&t[h]!==" "&&t[h]!==`
`;)u+=fm(t[h++]);for(s>0&&s+u>Fi+.01&&(r++,s=0);o<h;o++){let f=fm(t[o]);s>0&&s+f>Fi+.01&&(r++,s=0),s+=l(t[o])}}return n[i.length]={line:r,x:Math.min(s,Fi)},{glyphs:e,pos:n,lines:r+1}}var da=i=>String(i).replace(/\r\n?/g,`
`).replace(/\t/g,"  ").replace(/\u00a0/g," ").replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ufeff]/g,"").replace(new RegExp("[\\ud800-\\udbff](?![\\udc00-\\udfff])|(?<![\\ud800-\\udbff])[\\udc00-\\udfff]","g"),""),xm=(i,t=Pr)=>i.length<=HA&&is(i).lines<=t;function vm(i,t,e,n=Pr){if(xm(i+t+e,n))return t;let r=jf(t),s=0,a=r.length;for(;s<a;){let o=s+a+1>>1;xm(i+r.slice(0,o).join("")+e,n)?s=o:a=o-1}return r.slice(0,s).join("")}function Yc(i,t=Pr){return xm(i,t)?i:vm("",i,"",t)}function pa(i,t,e,n){e=Math.max(0,Math.min(i.lines-1,e));let r=t.length,s=1e9,a=i.glyphs.map(o=>o.i);a.push(t.length);for(let o=0;o<t.length;o++)t[o]===`
`&&a.push(o);for(let o of a){let l=i.pos[o];if(!l||l.line!==e)continue;let c=Math.abs(l.x-n);c<s&&(s=c,r=o)}if(s===1e9)for(let o of a){let l=i.pos[o];l&&l.line<=e&&(r=o)}return r}var dm=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},pm=null;function WA(){if(pm)return pm;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createImageData(128,128);for(let n=0;n<16384;n++){let r=Math.random();e.data[n*4+3]=r>.93?210:r>.7?60:0}return t.putImageData(e,0,0),pm=i}function ym(i,t,e,n="13,17,42"){if(t.s===" ")return;let r=gm(t.s),s=e.cw*j1*(r?tv:1),a=dm(t.i+1,t.line+1),o=dm(t.i+7,t.line+3),l=dm(t.i+13,t.line+9),c=e.ox+t.x*e.cw,h=e.oy+(t.line+.7)*e.lh;i.save(),i.translate(c+t.w*e.cw/2,h+(a-.5)*s*(r?.012:.06)),r||i.rotate((o-.5)*.035),i.font=`${s}px ${r?Q1:K1}, "Tiro Devanagari Hindi", serif`,i.textAlign="left",i.textBaseline="alphabetic";let u=-t.w*e.cw/2,f=.84+l*.16;i.fillStyle=i.strokeStyle=`rgba(${n},${f})`,i.lineWidth=s*(.018+o*.022),i.lineJoin="round",i.fillText(t.s,u,0),i.strokeText(t.s,u,0),i.fillStyle=`rgba(${n},.13)`,i.fillText(t.s,u+s*.025,s*.02),i.globalCompositeOperation="destination-out",i.globalAlpha=.1+a*.25;let d=WA(),m=Math.floor(o*90),x=Math.floor(l*80);i.beginPath(),i.rect(u,-s*.85,t.w*e.cw,s*1.15),i.clip(),i.drawImage(d,m,x,38,48,u,-s*.85,t.w*e.cw,s*1.15),i.restore()}function td(i,t,e,n){for(let r of t.glyphs)ym(i,r,e,n)}var nv=i=>i.match(/[\u0900-\u097f\u200c\u200d]+|[^\u0900-\u097f\u200c\u200d]+/g)||[],iv=(i,t)=>/[\u0900-\u097f]/.test(i)?`${t*.92}px "Kalam"`:`${t*1.12}px "Damion", "Kalam", cursive`;function XA(i,t,e){let n=0;for(let r of nv(t))i.font=iv(r,e),n+=i.measureText(r).width;return n}function Zc(i,t,e,n,r,s,a="#1b2f7c"){let o=XA(i,t,r);o>s&&(r*=s/o,o=s),i.save(),i.translate(e,n),i.rotate(-.012),i.textAlign="left",i.textBaseline="alphabetic",i.fillStyle=a;let l=0;for(let c of nv(t))i.font=iv(c,r),i.fillText(c,l,0),l+=i.measureText(c).width;return i.restore(),o}var rv="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",qA={to:28,place:28,pin:6,from:28,fromPlace:22},sv=Date.UTC(2020,0,1);function av(i){let t=[];for(let e of i){let n=e.codePointAt(0);n<128?t.push(n):n>=2304&&n<2432?t.push(n-2304+128):t.push(2,n&255,n>>8&255,n>>16)}return Uint8Array.from(t)}function YA(i){let t="";for(let e=0;e<i.length;e++)if(i[e]===2){let n=i[e+1]|i[e+2]<<8|i[e+3]<<16;if(!(n<=1114111))throw Error("bad");t+=String.fromCodePoint(n),e+=3}else t+=i[e]<128?String.fromCharCode(i[e]):String.fromCharCode(i[e]-128+2304);return t}var ov=av(`यहाँ सब कुशल मंगल है और आशा करता हूँ करती हूँ कि आप भी सकुशल होंगे। बहुत दिनों से तुम्हारी कोई चिट्ठी नहीं आई। मुझे तुम्हारी बहुत याद आती है। घर में सब लोग ठीक हैं। माँ पापा दादी नानी भाई बहन बच्चों को प्यार देना। बड़ों को प्रणाम कहना। जल्दी मिलेंगे। अपना ख्याल रखना। जवाब ज़रूर देना। तुम्हारा दोस्त तुम्हारी आपका आपकी मेरे प्रिय नमस्ते के लिए था थी थे हो गया गई रहा रही रहे क्या क्यों कैसे कैसी जब तक साथ अब बात पत्र 
How are you? I hope you are doing well. I am fine here. It has been a long time since we met. Do you remember when we used to with that this have was were the and for your from will would could because about there their what when where which happy birthday thank you so much for everything. I miss you a lot. Please write back soon. Take care of yourself. Give my love to everyone at home. With love, Yours sincerely, Your friend, See you soon. My dear Dear friend, 
Namaste, kaise ho? Yahan sab theek hai. Umeed hai tum bhi theek hoge. Bahut din ho gaye mile hue. Tumhari bahut yaad aati hai. Ghar par sab kaise hain? Mummy papa ko mera pranam kehna. Jaldi milte hain. Apna khayal rakhna. Jawab zaroor likhna. Tumhara dost, Tumhari dost, Mera Meri pyaar mein nahi nahin kya kyun aur lekin `),lv=i=>{let t=65535;for(let e of i){t^=e<<8;for(let n=0;n<8;n++)t=t&32768?t<<1^4129:t<<1;t&=65535}return t};function ZA(i){let t=1n;for(let n of i)t=t<<8n|BigInt(n);let e="";for(;t;)e=rv[Number(t%62n)]+e,t/=62n;return e}function $A(i){let t=0n;for(let n of i){let r=rv.indexOf(n);if(r<0)throw Error("char");t=t*62n+BigInt(r)}let e=[];for(;t>1n;)e.push(Number(t&255n)),t>>=8n;if(t!==1n)throw Error("len");return Uint8Array.from(e.reverse())}var ed=(i,t)=>da(i||"").replace(/[\n\s]+/g," ").trim().slice(0,qA[t]);function $c(i){return{to:ed(i.to,"to"),place:ed(i.place,"place"),pin:String(i.pin||"").replace(/\D/g,"").slice(0,6),from:ed(i.from,"from"),fromPlace:ed(i.fromPlace,"fromPlace"),kind:fa(i.kind),text:Yc(da(i.text||"").normalize("NFC"),ur[fa(i.kind)].lines),day:i.day|0,mark:(i.mark||[128,128,128]).map(t=>Math.max(0,Math.min(255,t|0)))}}var nd=()=>{let i=new Date;return Math.round((Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())-sv)/864e5)},Ml=i=>{let t=new Date(sv+i*864e5),e=n=>String(n).padStart(2,"0");return[e(t.getUTCDate()),e(t.getUTCMonth()+1),e(t.getUTCFullYear()%100)]};function Mm(i){i=$c(i);let t=av([i.to,i.place,i.pin,i.from,i.fromPlace,i.text].join("")),e=Z1(t,{level:9,mem:8,dictionary:ov}),n=e.length<t.length,r=n?e:t,s=new Uint8Array(r.length+8);s.set([(n?17:16)|i.kind<<1,i.day&255,i.day>>8,...i.mark],0),s.set(r,6);let a=lv(s.subarray(0,s.length-2));return s[s.length-2]=a>>8,s[s.length-1]=a&255,ZA(s)}function cv(i){if(!i||i.length>9e3)throw Error("size");let t=$A(i);if(t.length<9)throw Error("short");if(lv(t.subarray(0,t.length-2))!==(t[t.length-2]<<8|t[t.length-1]))throw Error("crc");if(t[0]>>4!==1)throw Error("version");let e=t.subarray(6,t.length-2);if(t[0]&1&&(e=Jf(e,{dictionary:ov})),e.length>12e3)throw Error("big");let n=YA(e).split("");if(n.length!==6)throw Error("fields");return $c({kind:t[0]>>1&3,to:n[0],place:n[1],pin:n[2],from:n[3],fromPlace:n[4],text:n[5],day:t[1]|t[2]<<8,mark:[t[3],t[4],t[5]]})}var Ir={size:1,aniso:4},xi=(i,t)=>{let e=document.createElement("canvas");return e.width=Math.round(i),e.height=Math.round(t),e},Sm=7,Rt=()=>(Sm=Sm*16807%2147483647)/2147483647,rs=i=>{Sm=i};function Zn(i,t,e=4,n=1,r=1){let s=new Float32Array(i*i),a=.5,o=0;for(let l=0;l<e;l++){let c=Math.max(1,Math.round(t*n*2**l)),h=Math.max(1,Math.round(t*r*2**l)),u=new Float32Array(c*h);for(let x=0;x<u.length;x++)u[x]=Rt();let f=new Int32Array(i),d=new Int32Array(i),m=new Float32Array(i);for(let x=0;x<i;x++){let p=x/i*c,g=p|0,v=p-g;f[x]=g,d[x]=(g+1)%c,m[x]=v*v*(3-2*v)}for(let x=0;x<i;x++){let p=x/i*h,g=p|0,v=(g+1)%h,S=p-g;S=S*S*(3-2*S);let M=g*c,w=v*c;for(let b=0;b<i;b++){let _=f[b],y=d[b],P=m[b],A=u[M+_],E=u[M+y],T=u[w+_],I=u[w+y];s[x*i+b]+=a*(A+(E-A)*P+(T-A)*S+(A-E-T+I)*P*S)}}o+=a,a*=.5}for(let l=0;l<s.length;l++)s[l]/=o;return s}var ti=(i,t,e)=>i+(t-i)*e,Ns=i=>i<0?0:i>1?1:i,_i=(i,t,e)=>(e=Ns((e-i)/(t-i)),e*e*(3-2*e));function Oi(i,t,e=i){let n=xi(i,e),r=n.getContext("2d"),s=r.createImageData(i,e);for(let a=0;a<i*e;a++){let o=t(a,a%i,a/i|0);s.data[a*4]=o[0],s.data[a*4+1]=o[1],s.data[a*4+2]=o[2],s.data[a*4+3]=255}return r.putImageData(s,0,0),n}function An(i,{srgb:t=!0,repeat:e=!0,mip:n=!0}={}){let r=new Da(i);return t&&(r.colorSpace=On),e&&(r.wrapS=r.wrapT=Ho),r.anisotropy=Ir.aniso,n||(r.generateMipmaps=!1,r.minFilter=Kn),r}var ma=(i,t,e)=>[ti(i[0],t[0],e),ti(i[1],t[1],e),ti(i[2],t[2],e)],bm=()=>Ir.size>.7?512:256;function Sl(i,t,e,n=.3,r=0){let a=Zn(512,2,4,1,16),o=Zn(512,3,4),l=Zn(512,3,3,1,90),c=new Uint8Array(512*512),h=Oi(512,(u,f,d)=>{let m=.5+.5*Math.sin((d/512*9+o[u]*1.6+a[u]*1.1)*6.28),x=Ns(a[u]*.45+m*.16+l[u]*.55-.1),p=ma(i,t,x),g=_i(.52,.82,o[u]*.7+l[u]*.32)*n*1.5;p=ma(p,e,Ns(g));let v=1;if(r){let S=d%(512/r)/(512/r);v=S<.012||S>.988?.35:1}return v*=1-_i(.62,.8,l[u])*.28,c[u]=(x*130+60-g*60)*v,[p[0]*v,p[1]*v,p[2]*v]});return{map:An(h),bump:An(Oi(512,u=>[c[u],c[u],c[u]]),{srgb:!1})}}function lo(i,t,e){let n=bm(),r=Zn(n,2,5),s=Zn(n,7,4),a=Zn(n,40,2),o=new Uint8Array(n*n),l=Oi(n,c=>{let h=ma(i,t,_i(.45,.8,r[c])*.55),u=_i(.7,.73,s[c]*.75+r[c]*.3);h=ma(h,e,u*.55);let f=.95+a[c]*.1;return o[c]=150-u*60+a[c]*50+s[c]*40,[h[0]*f,h[1]*f,h[2]*f]});return{map:An(l),bump:An(Oi(n,c=>[o[c],o[c],o[c]]),{srgb:!1})}}function hv(i,t,e,n=4){let r=bm(),s=Zn(r,4,5),a=Zn(r,24,3),o=[];for(let h=0;h<n*n;h++)o.push(Rt());let l=new Uint8Array(r*r),c=Oi(r,(h,u,f)=>{let d=r/n,m=u/d|0,x=f/d|0,p=u%d/d,g=f%d/d,v=Math.min(p,1-p,g,1-g),S=ma(i,t,Ns(o[x*n+m]*.6+s[h]*.5)),M=1-_i(.008,.022,v+(a[h]-.5)*.02);S=ma(S,e,M*.9);let w=.86+a[h]*.22;return l[h]=95+s[h]*90+M*70,[S[0]*w,S[1]*w,S[2]*w]});return{map:An(c),rough:An(Oi(r,h=>[l[h],l[h],l[h]]),{srgb:!1})}}function bl(i,t,e=.5,n=i){let r=bm(),s=Zn(r,6,5),a=Zn(r,34,4),o=new Uint8Array(r*r),l=Oi(r,c=>{let h=ma(i,n,_i(.4,.75,s[c])),u=_i(.712-e*.05,.722-e*.05,s[c]*.52+a[c]*.48);h=ma(h,t,u*.85),o[c]=70+a[c]*90+u*110;let f=.93+a[c]*.14;return[h[0]*f,h[1]*f,h[2]*f]});return{map:An(l),rough:An(Oi(r,c=>[o[c],o[c],o[c]]),{srgb:!1})}}function uv(i,t=128){let e=xi(t,t),n=e.getContext("2d"),r=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[s,a]of i)r.addColorStop(s,a);return n.fillStyle=r,n.fillRect(0,0,t,t),An(e,{repeat:!1})}function an(i,t,e){let n=xi(i,t);return e(n.getContext("2d"),n.width,n.height),An(n,{repeat:!1})}var $n={ok:!1};async function pv(i){let t=e=>new Promise((n,r)=>{let s=new Image;s.onload=()=>n(s),s.onerror=r,s.src="gate/"+e+".webp"+i});try{[$n.cards,$n.washes,$n.stamp,$n.seal]=await Promise.all(["cards","washes","stamp","seal"].map(t)),$n.ok=!0}catch{}}var Am=(i,t,e,n,r,s,a,o=0)=>i.drawImage(t,e%2*960+o,(e>>1)*632+o,960-o*2,632-o*2,n,r,s,a);function Rm(i,t,e){let n=t*se/Zt;if($n.ok){Am(i,$n.cards,e,0,0,t,n,3);return}i.fillStyle=["#b9d3df","#e6cf98","#efdcb8","#c2a06c"][e],i.fillRect(0,0,t,n),i.fillStyle=ur[e].ink,i.font=`${t*.07}px "Tiro Devanagari Hindi"`,i.fillText(ur[e].head[0],t*.06,t*.11),i.fillRect(t*.8,t*.06,t*.12,t*.15)}var Zt=.19,se=.125,Cn=.118,Rn=.073,tr=.027,Lr=.0095,ga=(Zt-2*Lr)/Fi,Us=.0113,ss=Zt+2*tr,Jc=se+Cn+Rn,mv=45e-5,gv=8e-4,_v=.0013,Cm=i=>Ds+(i+.7)*Us,sd=i=>-Zt/2+Lr+i*ga,ad=.0195,xv=.27,vv=.5,wm=ad*(Math.PI-vv);function Em(i,t,e=2.2){let n=ad;if(i<=0){let r=Math.min(xv,-i/n),s=r*n,a=n*Math.sin(r),o=-n*(1-Math.cos(r)),l=-i-s,c=r,h=Math.min(l,.1);if(a+=h*Math.cos(c),o-=h*Math.sin(c),l-=h,l>0&&e<.01&&(a+=l*Math.cos(c),o-=l*Math.sin(c),l=0),l>0){let u=c+e*l;a+=(Math.sin(u)-Math.sin(c))/e,o+=(Math.cos(u)-Math.cos(c))/e,c=u}t.y=a,t.z=o,t.th=c}else if(i<wm){let r=i/n;t.y=-n*Math.sin(r),t.z=-n+n*Math.cos(r),t.th=-r}else{let r=Math.PI-vv,s=i-wm;t.th=-r,t.y=-n*Math.sin(r)-s*Math.cos(r),t.z=-n+n*Math.cos(r)+s*Math.sin(-r)}}var ho=-Rn-wm-.004,yv=()=>se+($t.fold?Cn:0)+ad*xv+5e-4,Un=[];{let i=(n,r,s,a)=>{for(let o=0;o<s+(a?1:0);o++)Un.push(n+(r-n)*o/s)},t=Math.PI*_v/2,e=Math.PI*mv/2;for(let n=0;n<12;n++)Un.push(-Rn+Rn*.14*(n/12)**2);i(-Rn*.86,-t,12),i(-t,t,10),i(t,se-e,34),i(se-e,se+e,8),i(se+e,se+Cn,32,!0)}var fr=Un.length,co=9,Mv=[-1,-.75,-.5,-.25,0,.25,.5,.75,1],id=i=>{if(i>=0)return Zt/2;let t=-i/Rn;return Zt/2*(t<.86?1-.92*t:.2088*Math.sqrt(Math.max(0,(1-t)/.14))*(1-.117*(t-.86)/.14))},Tl=[];{let i=Math.PI*gv;for(let t=0;t<=7;t++)Tl.push(i*t/7);for(let t=1;t<=5;t++)Tl.push(i+(tr-i)*t/5)}var Kc=[];for(let i=0;i<=14;i++)Kc.push(i/14);function JA(i,t){if(t.flaps)return i;let e=[],n=(fr-1)*(co-1)*6,r=t.fold?se+Cn:se;for(let s=0;s<n;s+=6){let a=s/6/(co-1)|0;if(Un[a]>-1e-7&&Un[a+1]<r+1e-7)for(let o=0;o<6;o++)e.push(i[s+o])}return e}function KA(){let i=[],t=[],e=(a,o)=>i.push((a+ss/2)/ss,1-(o+Rn)/Jc);for(let a of Un)for(let o of Mv)e(o*id(a)+Math.sin(a*900+o*3)*12e-5,a);for(let a=0;a<fr-1;a++)for(let o=0;o<co-1;o++){let l=a*co+o,c=l+co;t.push(l,c,l+1,c,c+1,l+1)}let n=fr*co;for(let a of[-1,1]){for(let l of Kc)for(let c of Tl)e(a*(Zt/2+c),Sv(l,c));let o=Tl.length;for(let l=0;l<Kc.length-1;l++)for(let c=0;c<o-1;c++){let h=n+l*o+c,u=h+o;a>0?t.push(h,u,h+1,u,u+1,h+1):t.push(h,h+1,u,u,h+1,u+1)}n+=Kc.length*o}let r=new $e,s=i.length/2;return r.setAttribute("position",new ze(new Float32Array(s*3),3).setUsage(Ya)),r.setAttribute("normal",new ze(new Float32Array(s*3),3).setUsage(Ya)),r.setAttribute("uv",new Me(i,2)),r.userData.idx=ur.map(a=>new qs(JA(t,a),1)),r.setIndex(r.userData.idx[Gn]),r}var Sv=(i,t)=>{let e=.005+.013*Math.pow(t/tr,.8);return e+(se-2*e)*i},Qc;function QA(){let i=Ir.size>.7?1024:512;rs(91);let t=Zn(256,3,4),e=Zn(256,60,2),n=Zn(256,9,4,1,1),r=Zn(256,20,2,5,1),s=Math.round(i*Jc/ss),a=i/ss,o=new Uint8Array(i*s),l=(h,u,f)=>h[(Math.floor(f)&255)<<8|Math.floor(u)&255];return{c:Oi(i,(h,u,f)=>{let d=u/a-ss/2,m=f/a-Rn,x=u*.5,p=f*.5,g=1+(l(t,x*.5,p*.5)-.5)*.1+(l(e,u,f)-.5)*.07+(l(r,u*.7,f*.7)-.5)*.05,v=0;for(let E of[0,se])v=Math.max(v,1-_i(0,9e-4,Math.abs(m-E)));m>0&&m<se&&(v=Math.max(v,1-_i(0,8e-4,Math.abs(Math.abs(d)-Zt/2))));let S=Math.abs(l(n,x*.35+m*200,p*.35+d*160)-.5),M=(1-_i(0,.008,S))*_i(.45,.7,l(t,x+90,p+40)),w=m<0?Math.max(0,1-Math.abs(id(m)-Math.abs(d))/.004):Math.max(0,1-Math.min(Math.abs(Zt/2-Math.abs(d)),Math.abs(se+Cn-m))/.0035),b=_i(.68,.84,l(t,u*.22+33,f*.22))*.25+w*.14;g+=v*.09+M*.045-w*.03,o[h]=Ns(.5+(l(e,u,f)-.5)*.4-v*.35+M*.3)*255;let _=m<-.004&&m<0?(1-_i(.002,.011,id(m)-Math.abs(d)))*.5:0,y=[148,199,224],P=[184,196,184],A=[138,180,188];return[0,1,2].map(E=>ti(ti(y[E],P[E],b),A[E],_*.5)*g)},s),bump:Oi(i,h=>[o[h],o[h],o[h]],s)}}function fv(i,t,e){let n=new un({map:Qc.map,bumpMap:Qc.bump,bumpScale:.6,roughness:.93,metalness:0,side:i,shadowSide:qe,envMapIntensity:.5}),r=n.userData.u={inkMap:{value:t},inkRect:{value:new Fe(...e)},glow:{value:0},tint:{value:new V(1,1,1)},paper:{value:new Fe(1,1,1,0)}};return n.onBeforeCompile=s=>{Object.assign(s.uniforms,r),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D inkMap; uniform vec4 inkRect; uniform float glow; uniform vec3 tint; uniform vec4 paper;`).replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, paper.rgb * (.25 + .75 * dot(diffuseColor.rgb, vec3(.2126, .7152, .0722)) / .52), paper.a);
        vec2 iuv = (vMapUv - inkRect.xy) / inkRect.zw; vec4 ink = texture2D(inkMap, iuv);
        float inR = step(0., iuv.x) * step(iuv.x, 1.) * step(0., iuv.y) * step(iuv.y, 1.);
        diffuseColor.rgb = mix(diffuseColor.rgb, ink.rgb, ink.a * inR);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance = diffuseColor.rgb * glow;").replace("#include <opaque_fragment>",`outgoingLight *= tint;
#include <opaque_fragment>`)},n}var dv=(i,t,e,n,r)=>{let s=(i+ss/2)/ss,a=1-(t+n+Rn)/Jc;return r?[s+e/ss,a,-e/ss,n/Jc]:[s,a,e/ss,n/Jc]},jA="#2a4a94";function bv(i,t,e,n,r,s=jA,a="#1c3778"){i.save(),i.translate(t,e),i.globalAlpha=.16,i.fillStyle=s,i.fillRect(0,0,n,r),i.globalAlpha=1,i.strokeStyle=i.fillStyle=s,i.lineWidth=n*.018,i.strokeRect(n*.05,r*.04,n*.9,r*.92),i.setLineDash([n*.025,n*.035]),i.strokeRect(0,0,n,r),i.setLineDash([]),i.save(),i.beginPath(),i.rect(n*.1,r*.08,n*.8,r*.6),i.clip(),i.lineWidth=n*.012;for(let u=0;u<24;u++){let f=Math.PI+u/23*Math.PI;i.beginPath(),i.moveTo(n*.5+Math.cos(f)*n*.2,r*.46+Math.sin(f)*n*.2),i.lineTo(n*.5+Math.cos(f)*n*.7,r*.46+Math.sin(f)*n*.7),i.stroke()}i.beginPath(),i.arc(n*.5,r*.46,n*.16,Math.PI,0),i.fill(),i.globalAlpha=.35,i.fillRect(n*.1,r*.46,n*.8,r*.3),i.restore(),i.lineWidth=n*.028;let o=r*.56,l=n*.125,c=n*.3,h=n*.7;i.strokeStyle=a;for(let u of[c,h])i.beginPath(),i.arc(u,o,l,0,7),i.stroke();i.beginPath(),i.moveTo(c,o),i.lineTo(n*.42,r*.43),i.lineTo(n*.62,r*.43),i.lineTo(n*.48,o),i.lineTo(c,o),i.moveTo(n*.48,o),i.lineTo(n*.4,r*.4),i.moveTo(h,o),i.lineTo(n*.6,r*.38),i.lineTo(n*.67,r*.365),i.moveTo(n*.35,r*.4),i.lineTo(n*.45,r*.4),i.stroke(),i.fillStyle=a,i.fillRect(n*.2,r*.425,n*.16,r*.065),i.fillStyle=s,i.textAlign="center",i.font=`${n*.23}px "Tiro Devanagari Hindi"`,i.fillText("चिट्ठी",n*.5,r*.845),i.font=`700 ${n*.1}px "Courier Prime"`,i.fillText("DOSTI",n*.24,r*.16),i.fillText("35",n*.82,r*.16),i.restore()}function t3(i,t,e,n,r){let s=xi(n,r),a=s.getContext("2d");a.drawImage($n.stamp,0,0,n,r);let o=n*.118,l=r*.098,c=n*.762,h=r*.8;a.globalCompositeOperation="source-atop",a.globalAlpha=.84,a.fillStyle=$t.ink,a.fillRect(o,l,c,h),a.globalAlpha=.3,a.drawImage($n.stamp,28,28,150,172,o,l,c,h),a.globalAlpha=1,bv(a,o+c*.03,l+h*.02,c*.94,h*.96,"#f3e6c6","#fff6de"),i.drawImage(s,t,e)}function e3(i,t,e,n,r,s=.92){let a=xi(n*5.2,n*2.7),o=a.getContext("2d",{willReadFrequently:!0}),l=n*1.35,c=n*1.35;rs(1+r.mark[0]*7+r.mark[1]*131+r.mark[2]),o.strokeStyle=o.fillStyle="#17191f",o.lineCap="round";let h=(g,v)=>{for(let S=0;S<90;S++)o.lineWidth=v*(.55+Rt()*.75),o.beginPath(),o.arc(l+(Rt()-.5)*n*.012,c,g,S/90*6.283,(S+1.3)/90*6.283),o.stroke()};h(n,n*.05),h(n*.6,n*.026);let u=(g,v,S,M,w)=>{let b=jf(g);o.font=`700 ${M}px "Courier Prime","Tiro Devanagari Hindi"`;let _=b.map(E=>o.measureText(E).width*(/[\u0900-\u097f]/.test(E)?1:.92)),y=_.reduce((E,T)=>E+T,0),P=Math.min(1,2.75*v/y),A=-y*P/v/2;o.textAlign="center",o.textBaseline="middle",b.forEach((E,T)=>{let I=A+_[T]*P/v/2;o.save(),o.translate(l,c),o.rotate(w?S-I:S+I),o.translate(0,w?v:-v),o.scale(P,P),o.fillText(E,0,0),o.restore(),A+=_[T]*P/v})};u((r.fromPlace||"डाकघर").toUpperCase(),n*.8,0,n*.3,!1),u("चिट्ठी घर",n*.8,0,n*.25,!0);let[f,d,m]=Ml(r.day);o.textAlign="center",o.textBaseline="middle",o.font=`700 ${n*.27}px "Courier Prime"`,o.fillText(`${f}-${d}-${m}`,l,c+n*.02),o.font=`${n*.2}px "Tiro Devanagari Hindi"`,o.fillText("डाक",l,c-n*.3),o.fillText("✶",l,c+n*.32);for(let g=0;g<6;g++){o.beginPath();for(let v=0;v<=40;v++){let S=l+n*1.02+v/40*n*2.7,M=c+(g-2.5)*n*.24+Math.sin(v/40*12.5)*n*.055;o.lineWidth=n*.05,v?o.lineTo(S,M):o.moveTo(S,M)}o.stroke()}o.globalCompositeOperation="destination-out";let x=Rt()*6.28;for(let g=0;g<900;g++){let v=Rt()*a.width,S=Rt()*a.height,M=((v-l)*Math.cos(x)+(S-c)*Math.sin(x))/n;Rt()<.25+M*.3&&(o.globalAlpha=.3+Rt()*.6,o.beginPath(),o.arc(v,S,n*(.006+Rt()*.024),0,7),o.fill())}o.globalAlpha=1;let p=o.createRadialGradient(l+Math.cos(x)*n*1.25,c+Math.sin(x)*n*1.25,0,l+Math.cos(x)*n*1.25,c+Math.sin(x)*n*1.25,n*.75);p.addColorStop(0,"rgba(0,0,0,.6)"),p.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=p,o.fillRect(0,0,n*2.6,a.height),i.save(),i.translate(t,e),i.rotate((r.mark[2]/255-.5)*.7),i.globalAlpha=s,i.drawImage(a,-l,-c),i.restore()}var Pm=i=>({x:ti(.052,.098,i[0]/255),y:ti(.022,.042,i[1]/255)}),Tm=(i,t,e,n,r)=>{i.fillStyle=r;for(let s=0;s<9;s++){let a=s/9*6.283;i.beginPath(),i.arc(t+Math.cos(a)*n*.62,e+Math.sin(a)*n*.62,n*.4,0,7),i.fill()}i.fillStyle="rgba(120,40,10,.45)",i.beginPath(),i.arc(t,e,n*.34,0,7),i.fill()};function Tv(i,t,e,n){i.strokeStyle=$t.gold,i.lineWidth=t(9e-4),i.strokeRect(t(.0036),t(.0036),e-t(.0072),n-t(.0072)),i.strokeStyle=$t.ink,i.lineWidth=t(3e-4),i.strokeRect(t(.005),t(.005),e-t(.01),n-t(.01))}function Im(i,t,e){let n=t/Zt,r=s=>s*n;if($n.ok&&(i.save(),i.globalAlpha=.55,Am(i,$n.washes,Gn,0,0,t,r($t.fold?se+Cn:se),26),i.restore()),!(Gn<2)){if(i.save(),i.textAlign="center",i.textBaseline="alphabetic",Gn===2){let s=r(se+Cn);Tv(i,r,t,s);for(let a=0;a<4;a++){let o=.012+a*(Zt-.024)/4,l=o+(Zt-.024)/4;for(let c=0;c<=12;c++){let h=c/12,u=r(o+(l-o)*h),f=r(.0068+.0088*4*h*(1-h));Tm(i,u,f,r(.00185),c%4===2?"#c9402a":c%2?"#e39a25":"#d9791c")}}for(let a=0;a<=4;a++){let o=r(.012+a*(Zt-.024)/4);i.fillStyle="#5f7a3a";for(let l of[-1,0,1])i.beginPath(),i.ellipse(o+l*r(.0014),r(.0125-Math.abs(l)*8e-4),r(9e-4),r(.0036),l*-.35,0,7),i.fill()}i.fillStyle=$t.ink,i.font=`${r(.0135)}px "Tiro Devanagari Hindi"`,i.fillText("निमंत्रण",t/2,r(.0335)),i.font=`700 ${r(.0046)}px "Courier Prime"`,i.fillText("I N V I T A T I O N",t/2,r(.0412)),i.strokeStyle=$t.gold,i.lineWidth=r(4e-4);for(let a of[-1,1])i.beginPath(),i.moveTo(t/2+a*r(.005),r(.0465)),i.lineTo(t/2+a*r(.044),r(.0465)),i.stroke();Tm(i,t/2,r(.0465),r(.0021),"#d9791c");for(let a of[-1,1])for(let o=0;o<3;o++)Tm(i,t/2+a*r(.081-o*.0052),s-r(.0095+(o===1?.0012:0)),r(.0023-o*3e-4),o%2?"#c9402a":"#e39a25")}else{i.fillStyle=$t.ink,i.font=`${r(.0098)}px "Tiro Devanagari Hindi"`,i.fillText("कार्यालय पत्र",t/2,r(.015)),i.font=`700 ${r(.0044)}px "Courier Prime"`,i.fillText("OFFICE LETTER",t/2,r(.0212)),i.strokeStyle=$t.ink;for(let[l,c]of[[.0248,7e-4],[.0261,25e-5]])i.lineWidth=r(c),i.beginPath(),i.moveTo(r(Lr),r(l)),i.lineTo(t-r(Lr),r(l)),i.stroke();i.font=`${r(.005)}px "Tiro Devanagari Hindi"`;let[s,a,o]=Ml(e||nd());i.textAlign="left",i.fillText(`पत्र संख्या / No.  CH/${o}/${a}${s}`,r(Lr),r(.0335)),i.textAlign="right",i.fillText(`दिनांक / Date  ${s}-${a}-${o}`,t-r(Lr),r(.0335))}i.restore()}}function n3(i,t,e,n,r){let s=$t.ink,a=t/Zt,o=se*a,l=p=>p*a;i.clearRect(0,0,t,o),$n.ok&&Am(i,$n.washes,Gn,0,0,t,o,3),Gn===2&&(Tv(i,l,t,o),$n.ok&&i.drawImage($n.seal,l(.0285),l(.0405),l(.029),l(.0287))),Gn===0&&$n.ok&&(i.save(),i.globalAlpha=.75,i.strokeStyle=$t.ink,i.lineWidth=l(6e-4),i.setLineDash([l(.0024),l(.0017)]),i.strokeRect(l(.0055),l(.0055),t-l(.011),o-l(.011)),i.restore()),Gn===1&&$n.ok&&(i.save(),i.globalAlpha=.6,i.strokeStyle="#6b4a2c",i.lineWidth=l(45e-5),i.beginPath(),i.moveTo(l(.0705),l(.036)),i.lineTo(l(.0705),o-l(.012)),i.stroke(),i.restore()),i.fillStyle=s,i.textAlign="left",i.textBaseline="alphabetic",i.font=`${l(.0088)}px "Tiro Devanagari Hindi"`,i.fillText($t.head[0],l(.011),l(.0185)),i.font=`700 ${l(.0058)}px "Courier Prime"`,i.fillText($t.head[1],l(.011),l(.0262)),$n.ok?t3(i,l(.1445),l(.0085),l(.0365),l(.0405)):bv(i,l(.147),l(.01),l(.031),l(.038),$t.ink,$t.dark),i.strokeStyle=s,i.lineWidth=l(35e-5);let c=l(.076),h=l(.179);i.font=`${l(.0056)}px "Tiro Devanagari Hindi"`,i.fillText("सेवा में / To,",c,l(.0605));for(let p of[.0725,.086])i.beginPath(),i.moveTo(c,l(p)),i.lineTo(h,l(p)),i.stroke();i.font=`700 ${l(.0055)}px "Courier Prime"`,i.fillText("PIN",l(.105),l(.1045));let u=l(.1165),f=l(.0104),d=l(.0965),m=l(.0115);i.strokeRect(u,d,f*6,m);for(let p=1;p<6;p++)i.beginPath(),i.moveTo(u+f*p,d),i.lineTo(u+f*p,d+m),i.stroke();i.font=`${l(.0056)}px "Tiro Devanagari Hindi"`,i.fillText("भेजने वाला / From",l(.011),l(.0885)),i.beginPath(),i.moveTo(l(.011),l(.1005)),i.lineTo(l(.066),l(.1005)),i.moveTo(l(.011),l(.1135)),i.lineTo(l(.066),l(.1135)),i.stroke(),Zc(i,e.to||"",c+l(.003),l(.0705),l(.0125),h-c-l(.004)),Zc(i,e.place||"",c+l(.003),l(.0845),l(.0115),h-c-l(.004)),Zc(i,e.from||"",l(.0125),l(.0987),l(.0098),l(.053)),Zc(i,e.fromPlace||"",l(.0125),l(.1118),l(.0092),l(.053));let x=String(e.pin||"");i.textAlign="center";for(let p=0;p<x.length;p++){let g=l(.0098);i.font=`${g}px "Kalam"`,i.fillStyle="#1b2f7c",i.fillText(x[p],u+f*(p+.5),d+m*.8)}if(n){let p=Pm(e.mark);e3(i,l(p.x),l(p.y),l(.0182),e)}}var rd=class{constructor(){if(!Qc){let n=QA();Qc={map:An(n.c,{repeat:!1}),bump:An(n.bump,{srgb:!1,repeat:!1}),canvas:n.c}}this.geo=KA(),this.group=new Ue,this.group.name="letter";let t=Ir.size>.7?1440:1080;this.inC=xi(t,t*(se+Cn)/Zt),this.inX=this.inC.getContext("2d"),this.outC=xi(Ir.size>.7?1280:960,(Ir.size>.7?1280:960)*se/Zt),this.outX=this.outC.getContext("2d"),this.inT=An(this.inC,{repeat:!1}),this.outT=An(this.outC,{repeat:!1}),this.inT.anisotropy=this.outT.anisotropy=Math.max(8,Ir.aniso),this.mIn=fv(qr,this.inT,dv(-Zt/2,0,Zt,se+Cn)),this.mOut=fv(Bn,this.outT,dv(-Zt/2,0,Zt,se,!0));for(let n of[this.mIn,this.mOut]){let r=new Te(this.geo,n);r.castShadow=n===this.mIn,r.receiveShadow=!0,r.frustumCulled=!1,this.group.add(r)}let e=this.inC.width/Zt;this.o={ox:Lr*e,oy:Ds*e,cw:ga*e,lh:Us*e},this.kind(),this.st={path:!1,sl:ho,B:0,C:0,D:0,curl:0,curlB:0,k:2.2},this.key="",this.data={to:"",place:"",pin:"",from:"",fromPlace:"",text:"",day:0,mark:[128,128,128]},this.update()}kind(){let t=this.inC.width/Zt;this.o.oy=Ds*t,this.geo.setIndex(this.geo.userData.idx[Gn]);for(let[e,n]of[[this.mIn,$t.paper],[this.mOut,$t.out]])n?e.userData.u.paper.value.set(...n,1):e.userData.u.paper.value.setW(0)}flush(t){let e=this.dirty;if(!e)return;if(this.dirty=null,this.inT.version!==this.inV){this.inV=this.inT.version;return}let n=this.inC.width,r=this.inC.height,s=Math.max(0,Math.floor(e[0])),a=Math.max(0,Math.floor(e[1])),o=Math.min(n,Math.ceil(e[2]))-s,l=Math.min(r,Math.ceil(e[3]))-a;if(o<1||l<1)return;if(o*l>n*r*.35){this.inT.needsUpdate=!0,this.inV=this.inT.version;return}let c=xi(o,l);c.getContext("2d").drawImage(this.inC,s,a,o,l,0,0,o,l);let h=new Da(c);h.colorSpace=On,h.generateMipmaps=!1,t.copyTextureToTexture(h,this.inT,null,new Mt(s,r-a-l)),h.dispose()}glow(t){this.mIn.userData.u.glow.value=this.mOut.userData.u.glow.value=t}tint(t){this.mIn.userData.u.tint.value.copy(t),this.mOut.userData.u.tint.value.copy(t)}drawInside(t,e){let n=this.inX,r=this.o;if(n.clearRect(0,0,this.inC.width,this.inC.height),Im(n,this.inC.width,this.data.day),e){n.fillStyle="rgba(240,190,70,.55)";for(let s of t.glyphs)s.i>=e[0]&&s.i<e[1]&&n.fillRect(r.ox+s.x*r.cw-.5,r.oy+s.line*r.lh+r.lh*.02,s.w*r.cw+1,r.lh*.94)}td(n,t,r),this.inT.needsUpdate=!0,this.inV=this.inT.version,this.dirty=null}strike(t){let e=this.o;ym(this.inX,t,e);let n=e.ox+(t.x-1)*e.cw,r=e.oy+(t.line-.5)*e.lh,s=n+(t.w+2)*e.cw,a=r+2*e.lh,o=this.dirty;this.dirty=o?[Math.min(o[0],n),Math.min(o[1],r),Math.max(o[2],s),Math.max(o[3],a)]:[n,r,s,a]}drawCard(){this.outX.clearRect(0,0,this.outC.width,this.outC.height),Rm(this.outX,this.outC.width,Gn),this.outT.needsUpdate=!0}drawOutside(t){n3(this.outX,this.outC.width,this.data,t),this.outT.needsUpdate=!0}theta(t){let e=this.st,n=Math.PI*mv/2,r=Math.PI*_v/2,s=e.curl*(t-se/2)*(e.B>.5?.2:1);return s+=e.B*Math.PI*Ns((t-se+n)/(2*n)),t>se&&(s+=e.curlB*(t-se)),s-=e.C*Math.PI*Ns((r-t)/(2*r)),t<0&&(s+=e.curlB*t*.6),s}update(){let t=this.st,e=`${t.path}|${t.sl}|${t.B}|${t.C}|${t.D}|${t.curl}|${t.curlB}|${t.k}`;if(e===this.key)return!1;this.key=e;let n=this.geo.attributes.position.array,r=this.geo.attributes.normal.array,s=this._y||(this._y=new Float32Array(fr)),a=this._z||(this._z=new Float32Array(fr)),o=this._t||(this._t=new Float32Array(fr));if(t.path){let v={};for(let S=0;S<fr;S++)Em(Un[S]-t.sl,v,t.k),s[S]=v.y,a[S]=v.z,o[S]=v.th}else{for(let b=0;b<fr;b++)o[b]=this.theta(Un[b]);s[0]=a[0]=0;for(let b=1;b<fr;b++){let _=Un[b]-Un[b-1],y=(o[b]-o[b-1])/2,P=_*(Math.abs(y)<1e-4?1:Math.sin(y)/y),A=o[b-1]+y;s[b]=s[b-1]-Math.cos(A)*P,a[b]=a[b-1]+Math.sin(A)*P}let v=0;for(;Un[v+1]<se/2;)v++;let S=(se/2-Un[v])/(Un[v+1]-Un[v]),M=ti(s[v],s[v+1],S),w=ti(a[v],a[v+1],S);for(let b=0;b<fr;b++)s[b]-=M,a[b]-=w}let l=0;for(let v=0;v<fr;v++){let S=id(Un[v]),M=Math.sin(o[v]),w=Math.cos(o[v]);for(let b=0;b<co;b++,l+=3)n[l]=Mv[b]*S,n[l+1]=s[v],n[l+2]=a[v],r[l]=0,r[l+1]=M,r[l+2]=w}let c=t.D*Math.PI,h=Math.PI*gv,u=[],f=[],d=[],m=0,x=0,p=0,g=0;for(let v of Tl){let S=c*Ns(v/h),M=(S-g)/2,w=(v-p)*(Math.abs(M)<1e-4?1:Math.sin(M)/M),b=g+M;m+=Math.cos(b)*w,x+=Math.sin(b)*w,u.push(m),d.push(x),f.push(S),p=v,g=S}for(let v of[-1,1])for(let S of Kc)Tl.forEach((M,w)=>{let b=Sv(S,M),_=this._r||0;for(;_>0&&Un[_]>b;)_--;for(;_<fr-2&&Un[_+1]<b;)_++;this._r=_;let y=(b-Un[_])/(Un[_+1]-Un[_]),P=ti(o[_],o[_+1],y),A=Math.sin(P),E=Math.cos(P);n[l]=v*(Zt/2+u[w]),n[l+1]=ti(s[_],s[_+1],y)+A*d[w],n[l+2]=ti(a[_],a[_+1],y)+E*d[w];let T=Math.cos(f[w]),I=Math.sin(f[w]);r[l]=-v*I,r[l+1]=A*T,r[l+2]=E*T,l+=3});return this.geo.attributes.position.needsUpdate=this.geo.attributes.normal.needsUpdate=!0,!0}pathPose(){let t={};return Em(se/2-this.st.sl,t,this.st.k),{p:new V(0,t.y,t.z),q:new Ve().setFromAxisAngle(new V(1,0,0),-t.th)}}setPath(t){this.st.path=t,this.key=""}},wv=()=>Qc.canvas;function Ev(i){let t={};return Em(i,t),t}var as=ad;var os=V,Rv=new ge,dr=new Ve,i3=new Ve,Lm=new os,Dm=new os(0,1,0),Av=(i,t,e=Dm)=>new Ve().setFromRotationMatrix(Rv.lookAt(i,t,e)),od=class{constructor(t){this.cam=t,this.k=1,this.from=null,this.shot=null,this.yaw=this.pitch=this.ty=this.tp=0,this.lim=[0,0],this.inset={t:0,b:0,l:0,r:0},this.cur={p:new os,q:new Ve},this.w=this.h=1,this.sway=1,this.shake=0,this.track=null,this.reduced=!1,this.onCut=null,this.vel=new os,this.wv=new os,this.v0=new os,this.w0=new os,this.el=0,this.prev=null,this.fast=!1}size(t,e){this.w=t,this.h=e,this.cam.aspect=t/e,this.cam.fov=t<e||t<600?52:41,this.cam.updateProjectionMatrix()}scale(t,e){let n=this.inset;return Math.min((this.w-n.l-n.r)/t,(this.h-n.t-n.b)/e)}frame({c:t,n:e,up:n=Dm,w:r,h:s}){let a=this.inset,o=this.scale(r,s),l=Math.tan(this.cam.fov*Math.PI/360),c=this.h/(2*l*o),h=e.clone().normalize(),u=new os().crossVectors(n,h).normalize(),f=new os().crossVectors(h,u),d=(a.l-a.r)/2,m=(a.t-a.b)/2;return{p:t.clone().addScaledVector(h,c).addScaledVector(u,-d/o).addScaledVector(f,m/o),q:new Ve().setFromRotationMatrix(Rv.makeBasis(u,f,h))}}look(t,e){return{p:t.clone(),q:Av(t,e)}}begin(t,e={}){this.from={p:this.cur.p.clone(),q:this.cur.q.clone()},this.shot=t,this.k=0,this.lift=e.lift||0,this.track=e.track||null,this.trackW=e.trackW??1,this.lim=e.lim||[0,0],this.ty=this.tp=0,this.el=0,this.v0.copy(this.vel).clampLength(0,this.fast?0:1.1),this.w0.copy(this.wv).clampLength(0,this.fast?0:1.6)}go(t,e,n={}){let r={k:0};return this.reduced?wi.to(r,{k:1,duration:.05,onStart:()=>{this.onCut&&this.onCut(),this.begin(t,n),this.k=1}}):wi.to(r,{k:1,duration:e,ease:n.ease||"sine.inOut",onStart:()=>{this.move=r,this.begin(t,n)},onUpdate:()=>{this.move===r&&(this.k=r.k)}})}set(t,e){this.move=null,this.shot=t,this.k=1,this.lim=e||[0,0],this.prev=null,this.vel.set(0,0,0),this.wv.set(0,0,0)}drag(t,e){let n=this.cam.fov*Math.PI/180/this.h;this.ty=Math.max(-this.lim[0],Math.min(this.lim[0],this.ty+t*n*1.15)),this.tp=Math.max(-this.lim[1]*.8,Math.min(this.lim[1],this.tp+e*n*1.1))}update(t,e){if(!this.shot)return;let n=this.shot(),r=this.k,s=this.cur;if(r>=1||!this.from)s.p.copy(n.p),s.q.copy(n.q);else if(s.p.lerpVectors(this.from.p,n.p,r),this.lift&&(s.p.y+=Math.sin(Math.PI*r)*this.lift),s.q.slerpQuaternions(this.from.q,n.q,r),this.track){let l=Math.sin(Math.PI*r)**2*this.trackW;s.q.slerp(Av(s.p,this.track()),Math.min(1,l))}if(r<1&&this.from){this.el+=e;let l=this.el*Math.exp(-this.el/.26)*(1-r);s.p.addScaledVector(this.v0,l);let c=this.w0.length()*l;c>1e-6&&s.q.premultiply(dr.setFromAxisAngle(Lm.copy(this.w0).normalize(),c))}if(this.prev&&e>.001){let l=this.prev,c=Math.min(1,e*40);this.vel.lerp(Lm.copy(s.p).sub(l.p).divideScalar(e),c),dr.copy(l.q).invert().premultiply(s.q),dr.w<0&&dr.set(-dr.x,-dr.y,-dr.z,-dr.w),this.wv.lerp(Lm.set(dr.x,dr.y,dr.z).multiplyScalar(2/e),c),l.p.copy(s.p),l.q.copy(s.q)}else this.prev||(this.prev={p:s.p.clone(),q:s.q.clone()});let a=1-Math.exp(-e*7);this.yaw+=(this.ty-this.yaw)*a,this.pitch+=(this.tp-this.pitch)*a;let o=this.cam;if(o.position.copy(s.p),o.quaternion.copy(s.q),Math.abs(this.yaw)+Math.abs(this.pitch)>1e-5&&(o.quaternion.premultiply(dr.setFromAxisAngle(Dm,this.yaw)),o.quaternion.multiply(i3.setFromAxisAngle(new os(1,0,0),this.pitch))),this.sway&&!this.reduced){let l=this.sway;o.position.x+=Math.sin(t*.31)*.006*l,o.position.y+=Math.sin(t*.43+1)*.004*l}this.shake>1e-4&&(o.position.y+=(Math.random()-.5)*this.shake,o.position.x+=(Math.random()-.5)*this.shake*.6,this.shake*=Math.exp(-e*16))}};function Pv(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Cv(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=Cv(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Cv(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?ui:h.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ze(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}var r3=new Float64Array(1),hI=new Int32Array(r3.buffer);var jc=new V;function pr(i,t,e,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;jc.copy(t),jc[n]=0,jc.normalize();let c=.5*a/(a+o),h=1-jc.angleTo(i)/l;return Math.sign(jc[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ld=class i extends en{constructor(t=1,e=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new V,c=new V,h=new V(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new V,p=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*s,u[g+1]=h.y*Math.sign(l.y)+c.y*s,u[g+2]=h.z*Math.sign(l.z)+c.z*s,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),d[v+0]=pr(x,c,"z","y",s,n),d[v+1]=1-pr(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),d[v+0]=1-pr(x,c,"z","y",s,n),d[v+1]=1-pr(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),d[v+0]=1-pr(x,c,"x","z",s,t),d[v+1]=pr(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[v+0]=1-pr(x,c,"x","z",s,t),d[v+1]=1-pr(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[v+0]=1-pr(x,c,"x","y",s,t),d[v+1]=1-pr(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),d[v+0]=pr(x,c,"x","y",s,t),d[v+1]=1-pr(x,c,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Iv=new ge,s3=new Ve,a3=new Xi,Se=(...i)=>new V(...i);function uo(i,t=1,e=!1,n=0){i.index&&(i=i.toNonIndexed());let r=i.attributes.position,s=new Float32Array(r.count*2),a=Se(),o=Se(),l=Se();for(let c=0;c<r.count;c+=3){a.fromBufferAttribute(r,c),o.fromBufferAttribute(r,c+1),l.fromBufferAttribute(r,c+2);let h=o.clone().sub(a).cross(l.clone().sub(a)),u=Math.abs(h.x),f=Math.abs(h.y),d=Math.abs(h.z);[a,o,l].forEach((m,x)=>{let p,g;u>=f&&u>=d?(p=m.z,g=m.y):f>=d?(p=m.x,g=m.z):(p=m.x,g=m.y),e&&([p,g]=[g,p]),s[(c+x)*2]=p*t+n,s[(c+x)*2+1]=g*t+n*.37})}return i.setAttribute("uv",new ze(s,2)),i}var Qe=class{constructor(){this.by=new Map,this.n=0}add(t,e,n=[0,0,0],r=[0,0,0],s=1){t=t.index?t.toNonIndexed():t.clone();for(let a of Object.keys(t.attributes))["position","normal","uv"].includes(a)||t.deleteAttribute(a);if(t.attributes.uv||t.setAttribute("uv",new ze(new Float32Array(t.attributes.position.count*2),2)),e.userData.metre){t.computeBoundingBox();let a=t.boundingBox,o=Math.max(.03,a.max.y-a.min.y),l=t.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*2,l.getY(c)*o*1.35)}return Iv.compose(Se(...n),s3.setFromEuler(a3.set(...r)),typeof s=="number"?Se(s,s,s):Se(...s)),t.applyMatrix4(Iv),this.by.has(e)||this.by.set(e,[]),this.by.get(e).push(t),this}box(t,e,n,r,s,a,o={}){let l=Math.min(t,e,n),c=o.r===void 0?0:Math.min(o.r,l*.49),h=c?new ld(t,e,n,o.seg||2,c):new en(t,e,n),u=o.swap!==void 0?o.swap:e>t&&e>n;return h=uo(h,o.k||1,u,this.n++*.173%1),this.add(h,r,s,a)}cyl(t,e,n,r,s,a,o=24,l=!1){return this.add(new Xn(t,e,n,o,1,l),r,s,a)}lathe(t,e,n,r,s=32){if(!t[0][0]||!t[t.length-1][0]){let a=0;t.forEach((o,l)=>{let c=t[(l+1)%t.length];a+=o[0]*c[1]-c[0]*o[1]}),a<0&&(t=[...t].reverse())}return this.add(new Oa(t.map(a=>new Mt(...a)),s),e,n,r)}torus(t,e,n,r,s,a=32,o=Math.PI*2,l=8){return this.add(new uc(t,e,l,a,o),n,r,s)}sphere(t,e,n,r=1,s=16){return this.add(new Ba(t,s,Math.ceil(s*.7)),e,n,[0,0,0],r)}tube(t,e,n,r=24,s=8,a=!1){return this.add(new fc(new Ko(t.map(o=>Se(...o)),a),r,e,s,a),n)}extrude(t,e,n,r,s,a={}){let o=new Fa(t,{depth:e,bevelEnabled:!!a.bevel,bevelSize:a.bevel||0,bevelThickness:a.bevel||0,bevelSegments:a.bs||2,curveSegments:a.cs||16});return this.add(uo(o,a.k||1,a.swap),n,r,s)}build(t,{cast:e=!0,receive:n=!0}={}){let r=[];for(let[s,a]of this.by){let o=new Te(Pv(a),s);o.castShadow=e&&!s.userData.noCast,o.receiveShadow=n,t.add(o),r.push(o),a.forEach(l=>l.dispose())}return this.by.clear(),r}},er=i=>{let t=new ar;return i.forEach((e,n)=>e.length===2?n?t.lineTo(...e):t.moveTo(...e):e.length===4?t.quadraticCurveTo(...e):t.bezierCurveTo(...e)),t};var o3=["1234567890-","QWERTYUIOP","ASDFGHJKL;","ZXCVBNM,.?"],Nm={Q:"ौ",W:"ै",E:"ा",R:"ी",T:"ू",Y:"ब",U:"ह",I:"ग",O:"द",P:"ज",A:"ो",S:"े",D:"्",F:"ि",G:"ु",H:"प",J:"र",K:"क",L:"त",";":"च",Z:"ॆ",X:"ं",C:"म",V:"न",B:"व",N:"ल",M:"स",",":",",".":"।","?":"य"},cd={};for(let i in Nm)cd[Nm[i]]=i;Object.assign(cd,{भ:"Y",ङ:"U",घ:"I",ध:"O",झ:"P",ओ:"A",ए:"S",अ:"D",इ:"F",उ:"G",फ:"H",ख:"K",थ:"L",छ:";",ण:"C",श:"M",ष:",",आ:"E",ई:"R",ऊ:"T",ऐ:"W",औ:"Q",ट:"'",ठ:";",ड:"O",ढ:"P",य:"?",ञ:"U",ळ:"N"});var ei=Se(0,.148,-.038),fo=.0078;function Lv(){let i=new Ue;i.name="typewriter";let t=new Qe,e=bl([22,23,25],[82,74,62],-.2,[34,33,33]),n=new un({map:e.map,roughnessMap:e.rough,roughness:.85,metalness:.25,envMapIntensity:1.25}),r=new un({color:789517,roughness:.85,metalness:.2}),s=new un({color:1513242,roughness:.62,metalness:0,envMapIntensity:.7}),a=new un({color:12170408,roughness:.34,metalness:.92,envMapIntensity:1.2}),o=new un({color:9275260,roughness:.5,metalness:.85,envMapIntensity:1.1}),l=(j,q,pt,xt,ie,jt=.004)=>t.box(j,q,pt,n,xt,ie,{r:jt,k:3}),c=er([[-.172,0],[.176,0],[.184,.002,.186,.012],[.186,.024],[.184,.034,.172,.037],[.142,.043],[.11,.05,.092,.078],[.08,.1,.06,.104],[-.15,.104],[-.172,.104,-.172,.084]]);for(let j of[-.146,.134])t.extrude(c,.012,n,[j+.012,.01,0],[0,-Math.PI/2,0],{bevel:.003,bs:3,k:3});for(let j of[-.13,.13])for(let q of[-.145,.16])t.cyl(.012,.014,.012,s,[j,.006,q],[0,0,0],16);l(.292,.013,.352,[0,.0165,.008]),l(.29,.02,.016,[0,.026,.178],[0,0,0],.006),l(.27,.086,.01,[0,.062,-.168]);let h=new ar;h.moveTo(-.143,-.072),h.lineTo(.143,-.072),h.lineTo(.143,.12),h.lineTo(.104,.12),h.absarc(0,.098,.104,.2,Math.PI-.2,!1),h.lineTo(-.104,.12),h.lineTo(-.143,.12),h.closePath();let u=new ar;u.moveTo(-.143,.16),u.lineTo(.143,.16),u.lineTo(.143,-.066),u.lineTo(.062,-.066),u.absarc(0,.015,.09,-.9,Math.PI+.9,!1),u.lineTo(-.143,-.066),u.closePath(),t.extrude(u,.005,n,[0,.11,0],[-Math.PI/2,0,0],{bevel:.0025,k:3,cs:40}),t.add(new Xn(.091,.084,.044,48,1,!0,-2,4),n,[0,.0925,-.015]),t.torus(.0905,.0026,n,[0,.1165,-.015],[Math.PI/2,0,Math.PI/2-2+.43],48,4),t.add(new sr(.09,40),r,[0,.071,-.015],[-Math.PI/2,0,0]),l(.272,.03,.006,[0,.0935,.0755],[-.3,0,0]),l(.272,.05,.004,[0,.055,.072],[.1,0,0]);for(let j of[-1,1]){let q=j*.108,pt=-.01;t.lathe([[0,.012],[.026,.012],[.031,.01],[.033,.005],[.033,0]],n,[q,.1155,pt],[0,0,0],40),t.cyl(.033,.034,.004,r,[q,.1155,pt]),t.torus(.0275,8e-4,o,[q,.1277,pt],[Math.PI/2,0,0],40),t.lathe([[0,.0075],[.004,.007],[.0055,.004],[.0055,0]],a,[q,.1272,pt],[0,0,0],20)}t.torus(.043,.0075,o,[0,.118,-.012],[-.55,0,Math.PI],40,Math.PI,10),t.box(.0022,.015,.0022,a,[-.0085,ei.y-.012,ei.z+.0035]),t.box(.0022,.015,.0022,a,[.0085,ei.y-.012,ei.z+.0035]),t.box(.026,.0025,.003,a,[0,ei.y-.0195,ei.z+.004]);let f=new un({color:1380376,roughness:.95,side:qe});for(let j of[-1,1])t.tube([[j*.108,.1215,.02],[j*.066,.121,.004],[j*.03,.1235,ei.z+.012],[j*.006,.127,ei.z+.0062]],.0022,f,20,5);t.box(.014,.0075,6e-4,f,[0,ei.y-.0215,ei.z+.0058]),t.cyl(.0032,.0032,.3,a,[0,.1195,-.082],[0,0,Math.PI/2],12),t.cyl(.0032,.0032,.3,a,[0,.1195,-.12],[0,0,Math.PI/2],12),l(.285,.006,.016,[0,.1135,-.1]);let d=new un({map:an(512,96,(j,q,pt)=>{j.fillStyle="#121213",j.fillRect(0,0,q,pt),j.fillStyle="#c9a75c",j.textAlign="center",j.textBaseline="middle",j.font='62px "Tiro Devanagari Hindi"',j.fillText("चिट्ठी  ·  Chitthi",q/2,pt/2+4)}),roughness:.5,metalness:.3});t.add(new Pe(.082,.0154),d,[0,.0945,.079],[-.3,0,0]),i.userData.space=new Te(new en(.15,.008,.011),n),i.userData.space.position.set(0,.035,.1705),i.add(i.userData.space),t.build(i);let m=[];o3.forEach((j,q)=>[...j].forEach((pt,xt)=>{let ie=j.length;m.push({ch:pt,x:(xt-(ie-1)/2)*.0212+[-.002,0,.004,.009][q]-.002,y:.077-q*.0108,z:.0965+q*.0186})}));let x=m.length,p=7,g=xi(p*96,p*96),v=g.getContext("2d");v.fillStyle="#141413",v.fillRect(0,0,g.width,g.height),v.textAlign="center",v.textBaseline="middle",m.forEach((j,q)=>{let pt=(q%p+.5)*96,xt=((q/p|0)+.5)*96,ie=v.createRadialGradient(pt,xt,4,pt,xt,48);ie.addColorStop(0,"#24251f"),ie.addColorStop(1,"#121210"),v.fillStyle=ie,v.fillRect(pt-48,xt-48,96,96),v.fillStyle="#e9e2c6";let jt=Nm[j.ch];jt&&jt!==j.ch?(v.font='700 48px "Courier Prime"',v.fillText(j.ch,pt-13,xt-6),v.font='34px "Tiro Devanagari Hindi"',v.fillStyle="#d9c58c",v.fillText(jt,pt+20,xt+20)):(v.font='700 60px "Courier Prime"',v.fillText(j.ch,pt,xt+4))});let S=new sr(fo*.86,20);S.rotateX(-Math.PI/2);let M=new Float32Array(x*2);m.forEach((j,q)=>{M[q*2]=q%p,M[q*2+1]=p-1-(q/p|0)}),S.setAttribute("aOff",new Ys(M,2));let w=new un({map:An(g,{repeat:!1}),roughness:.22,metalness:0,envMapIntensity:1.1});w.onBeforeCompile=j=>{j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aOff;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = (uv*.92+.04 + aOff) / ${p}.;`)};let b=new Wr(S,w,x),_=new Wr(new Oa([[fo*.8,-.0028],[fo,-.0022],[fo*1.03,0],[fo*.98,.0011],[fo*.86,9e-4],[fo*.84,0]].map(j=>new Mt(...j)),20),a,x),y=new en(.0018,.0035,1);y.translate(0,0,-.5);let P=new Wr(y,o,x),A=new Xn(.0013,.0013,.016,6);A.translate(0,-.01,0);let E=new Wr(A,o,x);for(let j of[b,_,P,E])j.instanceMatrix.setUsage(Ya),j.frustumCulled=!1,j.receiveShadow=!0,i.add(j);_.castShadow=!0;let T=new ge,I=new Ve().setFromAxisAngle(Se(1,0,0),.16),D=Se(1,1,1),N=(j,q)=>{let pt=m[j];T.compose(Se(pt.x,pt.y-q*.0075,pt.z),I,D);for(let xt of[b,_,E])xt.setMatrixAt(j,T),xt.instanceMatrix.needsUpdate=!0;T.compose(Se(pt.x,pt.y-.018-q*.006,pt.z),new Ve().setFromAxisAngle(Se(1,0,0),.05),Se(1,1,pt.z-.06)),P.setMatrixAt(j,T),P.instanceMatrix.needsUpdate=!0};m.forEach((j,q)=>N(q,0));let O=40,H=.058,Y=[],B=new en(.0013,1,.0026);B.translate(0,.5,0);let W=new Wr(B,o,O),tt=new en(.003,.0085,.0042),K=new Wr(tt,a,O);for(let j=0;j<O;j++){let q=(j/(O-1)-.5)*2.75,pt=Se(Math.sin(q)*.62,-Math.cos(q)*.52-.22,.5).normalize(),xt=ei.clone().add(Se(0,0,.004)).addScaledVector(pt,H),ie=Se(Math.sin(q)*1.05,.1,Math.cos(q)*.92+.1).normalize(),jt=ei.clone().add(Se(0,0,.004)).sub(xt).normalize();Y.push({P:xt,q0:new Ve().setFromUnitVectors(Se(0,1,0),ie),q1:new Ve().setFromUnitVectors(Se(0,1,0),jt)})}for(let j of[W,K])j.instanceMatrix.setUsage(Ya),j.frustumCulled=!1,i.add(j);let _t=(j,q)=>{let pt=Y[j],xt=pt.q0.clone().slerp(pt.q1,q);T.compose(pt.P,xt,Se(1,H,1)),W.setMatrixAt(j,T);let ie=Se(0,H,0).applyQuaternion(xt).add(pt.P);T.compose(ie,xt,D),K.setMatrixAt(j,T),W.instanceMatrix.needsUpdate=K.instanceMatrix.needsUpdate=!0};Y.forEach((j,q)=>_t(q,0));let X=new Ue;i.add(X);let et=new Qe,lt=ei.y,gt=ei.z-as,Q=.122;et.box(.262,.012,.052,n,[0,.1265,-.098],[0,0,0],{r:.003,k:3});for(let j of[-1,1]){let q=er([[-.036,-.022],[.018,-.022],[.022,-.006],[.02,.012,.002,.022],[-.018,.026,-.034,.018]]);et.extrude(q,.005,n,[j*(Q+.008)+.0025,lt,gt],[0,-Math.PI/2,0],{bevel:.0015,k:3}),et.cyl(.0055,.0055,.022,a,[j*(Q+.019),lt,gt],[0,0,Math.PI/2],16),et.lathe([[0,0],[.013,0],[.0155,.003],[.0155,.012],[.013,.015],[0,.0155]],s,[j*(Q+.026),lt,gt],[0,0,-j*Math.PI/2],28)}let Ct=Ev(.1);et.box(.225,.062,.0022,n,[0,lt+.04,gt-as-.036],[-.52,0,0],{r:.001,k:3});let de=new un({map:an(1024,32,(j,q,pt)=>{j.fillStyle="#c9c3b2",j.fillRect(0,0,q,pt),j.fillStyle="#222";for(let xt=0;xt<=80;xt++)j.fillRect(xt*q/80,xt%5?pt*.55:pt*.3,2,pt);j.font='700 15px "Courier Prime"';for(let xt=1;xt<8;xt++)j.fillText(xt*10,xt*q/8+4,14)}),roughness:.45,metalness:.5});et.add(new Pe(.226,.0055),de,[0,lt-.0225,gt+as*.45],[.55,0,0]),et.tube([[-Q-.012,lt+.004,gt+.012],[-Q-.02,lt+.012,gt+.03],[-Q-.03,lt+.02,gt+.052],[-Q-.034,lt+.021,gt+.066]],.0026,a,16,8),et.sphere(.005,a,[-Q-.034,lt+.021,gt+.067]),et.build(X);let Ot=new Ue;Ot.position.set(0,lt,gt),X.add(Ot);let re=new Qe;re.cyl(as-6e-4,as-6e-4,Q*2+.004,s,[0,0,0],[0,0,Math.PI/2],40);for(let j of[-1,1])for(let q=0;q<10;q++){let pt=q/10*6.283;re.box(.011,.0022,.0022,s,[j*(Q+.0325),Math.cos(pt)*.0155,Math.sin(pt)*.0155])}re.build(Ot);let Vt=new Ue;Vt.position.copy(ei),Vt.position.z+=4e-4,X.add(Vt);let nt=[],yt=0,St=j=>{let q=j[0].toUpperCase();cd[q]&&(q=cd[q]);let pt=m.findIndex(xt=>xt.ch===q);return pt<0&&(pt=j.codePointAt(0)*7%x),pt};return{group:i,car:X,anchor:Vt,roller:Ot,hit(j,q){if(j===" "){nt.push({sp:1,t:0});return}let pt=St(j);if(nt.push({i:pt,b:pt%O,t:0,quick:q}),nt.length>8){let xt=nt.shift();xt.sp?i.userData.space.position.y=.035:(N(xt.i,0),_t(xt.b,0))}},tick(j){for(let q=nt.length-1;q>=0;q--){let pt=nt[q];pt.t+=j;let xt=pt.t,ie=xt<.045?xt/.045:Math.max(0,1-(xt-.055)/.085),jt=Math.min(1,ie);pt.sp?i.userData.space.position.y=.035-jt*.006:(N(pt.i,jt),_t(pt.b,jt*jt*(3-2*jt))),xt>.15&&(pt.sp?i.userData.space.position.y=.035:(N(pt.i,0),_t(pt.b,0)),nt.splice(q,1))}},busy:()=>nt.length>0}}var wl={w:.47,h:.3525,r:.03,y:.861},th=(i,t,e)=>{let n=new ar,r=i/2,s=t/2;return n.moveTo(-r+e,-s),n.lineTo(r-e,-s),n.quadraticCurveTo(r,-s,r,-s+e),n.lineTo(r,s-e),n.quadraticCurveTo(r,s,r-e,s),n.lineTo(-r+e,s),n.quadraticCurveTo(-r,s,-r,s-e),n.lineTo(-r,-s+e),n.quadraticCurveTo(-r,-s,-r+e,-s),n};function Dv({wood:i,brass:t,black:e,std:n}){let r=new Ue,s=new Qe,a=wl,o=.6,l=.555,c=1.075,h=.34,u=h/2,f=n({map:i.map,bumpMap:i.bumpMap,bumpScale:.5,color:14264440,roughness:.34,envMapIntensity:1.1}),d=n({color:2762274,roughness:.45,envMapIntensity:.9}),m=n({color:14206882,roughness:.6}),x=n({color:15853779,roughness:1});s.box(.66,.026,.42,i,[0,.533,0],[0,0,0],{r:.006}),s.box(.58,.022,.34,i,[0,.2,0],[0,0,0],{r:.005});for(let _ of[-1,1])for(let y of[-1,1])s.cyl(.017,.011,.53,i,[_*.29,.262,y*.175],[y*.05,0,-_*.05],12);for(let _ of[-1,1])s.box(.58,.05,.016,i,[0,.497,_*.175]);for(let _=0;_<4;_++)s.box(.24-_*.012,.022,.17,[n({color:8136224}),n({color:4150080}),m,n({color:3228255})][_],[-.12,.223+_*.0225,.02],[0,.08*(_%2?1:-1),0],{r:.002});s.box(o,.02,h,f,[0,c-.01,0],[0,0,0],{r:.009}),s.box(o,.02,h,f,[0,l+.01,0],[0,0,0],{r:.008});for(let _ of[-1,1])s.box(.022,c-l,h,f,[_*(o/2-.011),(l+c)/2,0],[0,0,0],{r:.009,swap:!0});s.box(o-.03,c-l-.03,.02,e,[0,(l+c)/2,-u+.012]),s.lathe([[.19,0],[.17,.05],[.09,.09],[0,.1]],e,[0,.84,-u],[-Math.PI/2,0,0],24);{let _=th(o-.04,c-l-.036,.012);_.holes.push(new Ci(th(a.w+.022,a.h+.022,a.r+.01).getPoints(6)));let y=a.y-(l+c)/2;_.holes[0]=new Ci(_.holes[0].getPoints().map(P=>new Mt(P.x,P.y+y))),s.extrude(_,.016,d,[0,(l+c)/2,u-.02],[0,0,0],{bevel:.0025,cs:8})}{let _=th(a.w+.024,a.h+.024,a.r+.01);_.holes.push(new Ci(th(a.w-.002,a.h-.002,a.r).getPoints(6))),s.extrude(_,.01,t,[0,a.y,u-.011],[0,0,0],{cs:8})}let p=.626;for(let _=0;_<13;_++)s.box(.0052,.062,.006,m,[-.24+_*.0125,p,u+.001],[0,0,0],{r:.002});s.add(new Pe(.112,.03),n({map:an(448,120,(_,y,P)=>{_.fillStyle="#c9a75c",_.fillRect(0,0,y,P),_.fillStyle="#2c1d10",_.textAlign="center",_.textBaseline="middle",_.font='62px "Tiro Devanagari Hindi"',_.fillText("चलचित्र",y/2,P/2+5),_.strokeStyle="#2c1d10",_.lineWidth=3,_.strokeRect(7,7,y-14,P-14)}),roughness:.4,metalness:.5}),[-.005,p,u+2e-4]),s.lathe([[.017,0],[.015,.016],[.012,.02],[0,.02]],m,[.108,p,u],[Math.PI/2,0,0],28),s.box(.0025,.024,.002,d,[.108,p,u+.0205]),s.box(.4,.0025,.25,x,[0,c+.0015,.02],[0,.03,0],{r:.001});for(let _=0;_<17;_++)s.lathe([[0,0],[.011,6e-4],[.0125,.002],[0,.0026]],x,[-.19+_*.0238,c+2e-4,.146-_*7e-4],[0,0,0],10);s.lathe([[.042,0],[.035,.018],[.02,.032],[0,.034]],d,[.03,c+.003,-.04],[0,0,0],24);for(let _ of[-1,1]){let P=_*.52;s.cyl(.0016,.0024,.4,t,[.03+Math.sin(P)*.4/2,c+.03+Math.cos(P)*.4/2,-.04],[0,0,-P],8),s.sphere(.005,t,[.03+Math.sin(P)*.4,c+.03+Math.cos(P)*.4,-.04])}s.build(r);let g=new Ue;{let _=new Qe;_.lathe([[.0325,0],[.0325,.002],[.028,.004],[.0265,.022],[.022,.026],[0,.026]],m,[0,0,0],[Math.PI/2,0,0],40);for(let y=0;y<22;y++){let P=y/22*6.283;_.box(.0028,.0028,.018,d,[Math.sin(P)*.0272,Math.cos(P)*.0272,.013],[0,0,-P])}_.lathe([[.0145,.0262],[.013,.027],[0,.0272]],t,[0,0,0],[Math.PI/2,0,0],28),_.box(.004,.015,.003,n({color:9184281,roughness:.5}),[0,.0175,.0262]),_.build(g)}g.position.set(.198,p,u),r.add(g);let v=new Te(new en(.115,.105,.07),new Nn({visible:!1}));v.position.set(.205,p,u+.02),r.add(v);let S=new $s(th(a.w,a.h,a.r),8),M=S.attributes.uv;for(let _=0;_<M.count;_++)M.setXY(_,M.getX(_)/a.w+.5,M.getY(_)/a.h+.5);let w=new qn({uniforms:{t:{value:0},on:{value:0},col:{value:0}},vertexShader:"varying vec2 v; varying vec3 n; void main(){ v=uv; n=(modelViewMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; varying vec3 n; uniform float t,on,col; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+t*3.17)*43758.5453); }
    void main(){ vec2 q=v-.5; float r=dot(q,q); vec3 g=mix(vec3(.050,.062,.056),vec3(.012,.016,.015),smoothstep(0.,.42,r)); g+=vec3(.20,.17,.11)*smoothstep(.16,.0,abs(q.x*.9+q.y*.6+.20))*smoothstep(.0,.35,v.y)*.55; g+=vec3(.35,.28,.16)*smoothstep(.055,.0,length((q-vec2(-.30,.27))*vec2(1.,1.5)));
    float s=h(floor(v*vec2(190.,140.))); s=mix(s,h(floor(v*vec2(60.,140.))+7.),.4); s*=.75+.35*sin(v.y*9.+t*4.); vec3 snow=vec3(.72,.78,.86)*s*(1.-r*1.5); float beam=smoothstep(.012,.0,abs(q.y)/max(.02,col)-.5); snow=col<.995?mix(vec3(.9,.95,1.)*beam,snow,step(abs(q.y),col*.5)*col):snow;
    gl_FragColor=vec4(on>1.5?vec3(0.):mix(g,snow,on),1.); #include <colorspace_fragment>
    }`.replace("#include <colorspace_fragment>",`
#include <colorspace_fragment>
`)}),b=new Te(S,w);return b.position.set(0,a.y,u-.004),r.add(b),{group:r,knob:g,pick:v,mat:w,glass:b,front:u,tick(_){w.uniforms.on.value>0&&(w.uniforms.t.value=Math.floor(_*24)%97)}}}var eh='"Tiro Devanagari Hindi"',l3='"Courier Prime"',c3=(i,t,e,n,r,s=n*.055)=>{let a=n*.66,o=t-n/2,l=e-a/2;i.save(),i.strokeStyle=i.fillStyle=r,i.lineWidth=s,i.lineJoin="round",i.strokeRect(o,l,n,a),i.beginPath(),i.moveTo(o,l),i.lineTo(t,l+a*.6),i.lineTo(o+n,l),i.stroke(),i.beginPath(),i.arc(t,l+a*.6,n*.1,0,7),i.fill(),i.restore()},h3=(i,t,e,n=512,r=128,s="#7d1f17",a="#f0dfb4")=>i({map:an(n,r,o=>{o.fillStyle=s,o.fillRect(0,0,n,r),o.strokeStyle=a,o.lineWidth=4,o.strokeRect(8,8,n-16,r-16),o.fillStyle=a,o.textAlign="center",o.textBaseline="middle",o.font=`${r*.42}px ${eh}`,o.fillText(t,n/2,r*.37),o.font=`700 ${r*.23}px ${l3}`,o.fillText(e,n/2,r*.73);for(let l=0;l<90;l++)o.fillStyle=`rgba(50,24,12,${Rt()*.3})`,o.fillRect(Rt()*n,Rt()*r,Rt()*4,Rt()*3)}),roughness:.5});function Nv(i,t,{std:e,brass:n,steel:r,iron:s,mDark:a,mDesk:o,twine:l,papers:c,redB:h,greenB:u,white:f,black:d,cream:m,bundle:x,DESK:p,X1:g,Z0:v,counter:S}){let M=e({color:986637,roughness:.22,envMapIntensity:1.5}),w=e({color:10910281,roughness:.92}),b=e({color:10123852,roughness:1}),_=e({color:8482892,roughness:1}),y=e({color:4859927,roughness:.7}),P=e({color:9181726,roughness:.38}),A=e({color:7157017,roughness:.42}),E=new un({color:14674146,roughness:.06,transparent:!0,opacity:.34,envMapIntensity:2});E.userData.noCast=!0;{let B=new Ue,W=new Qe;B.position.set(.43,p,-.29),B.rotation.y=-.3,i.add(B);let tt=er([[-.075,0],[.085,0],[.078,.03],[.03,.08],[.012,.098],[-.045,.098],[-.066,.06]]);W.extrude(tt,.15,M,[.075,.01,0],[0,-Math.PI/2,0],{bevel:.006,bs:3}),W.box(.176,.012,.172,M,[0,.006,.004],[0,0,0],{r:.005});for(let Q of[-1,1])W.box(.016,.03,.04,M,[Q*.046,.118,-.018],[0,0,0],{r:.005}),W.lathe([[0,-.02],[.024,-.018],[.03,-.004],[.026,.012],[.014,.022],[0,.024]],M,[Q*.094,.128,-.01],[.25,0,Q*-.18],20);W.tube([[-.092,.146,-.012],[-.05,.166,-.02],[0,.171,-.022],[.05,.166,-.02],[.092,.146,-.012]],.0125,M,24,10);let K=Se(0,.05,.0555).normalize(),_t=Math.atan2(K.y,K.z),X=[0,.062,.062];W.cyl(.043,.046,.01,M,X,[Math.PI/2-_t,0,0],32),W.cyl(.04,.04,.003,e({color:14274746,roughness:.5}),[X[0],X[1]+K.y*.0055,X[2]+K.z*.0055],[Math.PI/2-_t,0,0],32);let et=new ge().makeRotationX(-_t),lt=(Q,Ct,de)=>{let Ot=Se(Math.cos(Q)*Ct,Math.sin(Q)*Ct,de).applyMatrix4(et);return[X[0]+Ot.x,X[1]+Ot.y,X[2]+Ot.z]};W.torus(.03,.0098,M,lt(0,0,.008),[-_t,0,0],36,Math.PI*2,5);for(let Q=0;Q<10;Q++)W.cyl(.0052,.0052,.0022,e({color:15130312,roughness:.6}),lt(.3+Q*.53,.03,.0172),[Math.PI/2-_t,0,0],10);W.cyl(.013,.013,.004,e({color:13616294,roughness:.5}),lt(0,0,.012),[Math.PI/2-_t,0,0],20),W.box(.012,.003,.02,r,lt(-.6,.04,.014),[-_t,0,0]);let gt=[];for(let Q=0;Q<=150;Q++){let Ct=Q/150,de=Ct*62;gt.push([-.1-.05*Math.sin(Ct*3)+Math.cos(de)*.0065,.118-.112*Math.sin(Ct*1.62)+Math.sin(de)*.005+.004,0-.075*Ct+Math.sin(de)*.005])}W.tube(gt,.0021,M,300,5),W.build(B)}let T;{let B=new Ue,W=new Qe;B.position.set(-.655,p,-.3),B.rotation.y=.34,i.add(B);let tt=e({color:1139247,roughness:.16,envMapIntensity:1.7,emissive:670230,emissiveIntensity:.9,side:qe});W.lathe([[0,.034],[.018,.033],[.03,.024],[.068,.016],[.076,.008],[.076,0]],n,[0,0,0],[0,0,0],32),W.lathe([[0,.15],[.007,.146],[.007,.118],[.015,.108],[.009,.096],[.016,.078],[.019,.062],[.01,.046],[.014,.034]],n,[0,0,0],[0,0,0],20),W.tube([[0,.14,0],[-.004,.2,-.012],[0,.255,-.04],[0,.292,-.02],[0,.296,.02]],.0055,n,24,8);let K=new Xn(.062,.062,.23,28,1,!0,-1.62,3.24);W.add(K,tt,[0,.262,.02],[0,0,Math.PI/2]);for(let X of[-1,1])W.add(new Ba(.062,20,10,0,Math.PI,0,Math.PI/2),tt,[X*.115,.262,.02],[0,X>0?Math.PI/2:-Math.PI/2,0],[1,1,.45]);for(let X=0;X<9;X++)W.sphere(.0018,n,[.055,.255-X*.0085,.05],1,6);W.build(B),T=new Te(new nc(.014,.12,4,10),new Nn({color:new le(1.5,1.15,.68)})),T.rotation.z=Math.PI/2,T.position.set(0,.262,.02),B.add(T);let _t=new Te(new Pe(.42,.34),new Nn({map:an(64,64,X=>{let et=X.createRadialGradient(32,32,0,32,32,32);et.addColorStop(0,"rgba(255,196,104,.85)"),et.addColorStop(1,"rgba(255,170,80,0)"),X.clearRect(0,0,64,64),X.fillStyle=et,X.fillRect(0,0,64,64)}),transparent:!0,opacity:.42,depthWrite:!1,blending:wr}));_t.rotation.x=-Math.PI/2,_t.position.set(0,.0022,.05),B.add(_t)}let I=new Ue,D=new Ue,N=new Ue;{let[B,W,tt]=[.98,S.y,S.z+.1],K=new Qe,_t=e({color:3354667,roughness:.5,metalness:.5});I.position.set(B,W,tt),i.add(I),K.box(.15,.02,.13,_t,[0,.01,0],[0,0,0],{r:.009}),K.lathe([[0,.15],[.013,.148],[.015,.1],[.03,.04],[.052,.02]],_t,[0,0,0],[0,0,0],20),K.build(I),N.position.y=.205,I.add(N),K.lathe([[0,-.06],[.032,-.054],[.04,-.02],[.036,.02],[.014,.04],[0,.042]],_t,[0,0,0],[Math.PI/2,0,0],20);for(let[lt,gt]of[[.13,.062],[.13,.022],[.092,.088],[.048,.098],[.092,-.004]])K.torus(lt,.0022,_t,[0,0,gt],[0,0,0],40,Math.PI*2,5);for(let lt=0;lt<14;lt++){let gt=lt/14*6.283,Q=Math.cos(gt),Ct=Math.sin(gt);K.tube([[Q*.018,Ct*.018,.1],[Q*.092,Ct*.092,.088],[Q*.13,Ct*.13,.058],[Q*.13,Ct*.13,.022],[Q*.092,Ct*.092,-.004],[Q*.034,Ct*.034,-.014]],.0015,_t,14,4)}K.cyl(.017,.017,.006,n,[0,0,.1],[Math.PI/2,0,0],16),K.build(N);let X=new Qe,et=e({color:10125132,roughness:.4,metalness:.6,side:qe});for(let lt=0;lt<4;lt++){let gt=lt/4*6.283;X.add(new sr(.05,18),et,[Math.cos(gt)*.066,Math.sin(gt)*.066,.046],[.42,0,gt],[1,.72,1])}X.cyl(.02,.02,.034,_t,[0,0,.046],[Math.PI/2,0,0],14),X.build(D),N.add(D)}let O=p;{let B=e({map:an(768,512,(K,_t,X)=>{K.fillStyle="#e9dcba",K.fillRect(0,0,_t,X);for(let lt of[0,_t/2]){K.fillStyle="#3a2a1e",K.textAlign="center",K.font=`30px ${eh}`,K.fillText("डाक रजिस्टर",lt+_t/4,44),K.strokeStyle="rgba(70,90,130,.35)",K.lineWidth=1.5;for(let Q=0;Q<17;Q++)K.beginPath(),K.moveTo(lt+14,86+Q*24),K.lineTo(lt+_t/2-14,86+Q*24),K.stroke();K.strokeStyle="rgba(170,50,40,.45)";for(let Q of[52,210,300])K.beginPath(),K.moveTo(lt+Q,62),K.lineTo(lt+Q,X-14),K.stroke();K.textAlign="left",K.fillStyle="#22347a",K.font="19px Kalam";let gt=lt?5:12;for(let Q=0;Q<gt;Q++)K.fillText(String(Q+1+(lt?12:0)),lt+22,104+Q*24),K.fillText(["चिट्ठी","पार्सल","तार","पोस्टकार्ड","मनीऑर्डर"][Q*3%5],lt+64,104+Q*24),K.fillText(["भोपाल","नागपुर","पुणे","पटना"][Q*5%4],lt+218,104+Q*24)}let et=K.createLinearGradient(_t/2-40,0,_t/2+40,0);et.addColorStop(0,"rgba(80,50,20,0)"),et.addColorStop(.5,"rgba(80,50,20,.5)"),et.addColorStop(1,"rgba(80,50,20,0)"),K.fillStyle=et,K.fillRect(_t/2-40,0,80,X)}),roughness:.95}),W=[.63,.215],tt=-.1;t.box(.276,.01,.19,h,[W[0],O+.005,W[1]],[0,tt,0],{r:.003}),t.box(.264,.01,.18,f,[W[0],O+.014,W[1]],[0,tt,0]),t.add(new Pe(.264,.18),B,[W[0],O+.0195,W[1]],[-Math.PI/2,0,tt]),t.tube([[.6,O+.026,.305],[.655,O+.026,.27],[.69,O+.026,.247]],.0042,A,10,8),t.add(new Na(.0042,.022,8),n,[.59,O+.025,.3115],[0,.56,Math.PI/2]),t.torus(.03,.0036,n,[.7,O+.025,.175],[Math.PI/2,0,0],36),t.add(new sr(.029,28),E,[.7,O+.0265,.175],[-Math.PI/2,0,0]),t.tube([[.722,O+.025,.195],[.742,O+.024,.214],[.768,O+.024,.238]],.0056,A,10,8),t.box(.046,.034,.046,E,[.56,O+.017,.055],[0,.3,0],{r:.006}),t.box(.038,.02,.038,e({color:857392,roughness:.2}),[.56,O+.013,.055],[0,.3,0],{r:.005}),t.cyl(.015,.017,.014,n,[.56,O+.04,.055],[0,0,0],20),t.lathe([[0,.013],[.012,.01],[.0165,0]],n,[.56,O+.047,.055],[0,0,0],20)}{let B=[-.655,.245];t.box(.19,.0022,.12,m,[B[0],O+.0011,B[1]],[0,.22,0]),t.box(.18,.0016,.112,c[1],[B[0]+.012,O+.003,B[1]-.012],[0,.06,0]),t.lathe([[0,.0046],[.009,.0044],[.0125,.0036],[.0165,.0046],[.0185,.002],[.0175,0]],P,[B[0]+.012,O+.0038,B[1]-.008],[0,0,0],24),t.box(.08,.009,.01,P,[B[0]+.06,O+.0084,B[1]+.05],[0,.9,0],{r:.002}),t.lathe([[0,.074],[.009,.072],[.012,.062],[.008,.046],[.007,.036],[.011,.03],[.011,.024]],A,[B[0]-.085,O,B[1]+.03],[0,0,0],24),t.lathe([[.0085,.026],[.013,.02],[.0145,.004],[.0145,0]],n,[B[0]-.085,O,B[1]+.03],[0,0,0],24)}let H=[["पूछताछ","INQUIRY"],["मनीऑर्डर","MONEY ORDER"],["डाक टिकट","STAMPS"],["पार्सल","PARCEL"]];S.bays.forEach((B,W)=>{t.box(.44,.118,.014,a,[B,1.88,S.gz+.05],[0,0,0],{r:.004}),t.add(new Pe(.42,.1),h3(e,...H[W]),[B,1.88,S.gz+.058]);for(let tt of[-.16,.16])t.cyl(.002,.002,.05,s,[B+tt,1.955,S.gz+.048],[0,0,0],5)});let Y=(B,W,tt,K,_t,X,et)=>{t.box(K,_t,X,w,[B,W+_t/2,tt],[0,et,0],{r:.008});for(let[lt,gt]of[[K+.004,.004],[.004,X+.004]])t.box(lt,_t+.004,gt,l,[B,W+_t/2,tt],[0,et,0]);t.box(K*.34,.001,X*.26,f,[B+K*.2,W+_t+.001,tt+X*.18],[0,et,0])};Y(-2.18,0,-1.42,.42,.28,.34,.16),Y(-2.2,.28,-1.42,.3,.2,.26,-.1),Y(-1.8,0,-1.5,.26,.22,.24,.3),Y(2.96,.485,.28,.24,.15,.3,.1);{let B=S.x1+.035,W=S.gz+.05;t.cyl(.008,.008,.07,n,[B+.01,1.72,W],[0,0,Math.PI/2],8),t.tube([[B+.02,1.72,W-.01],[B+.03,1.6,W-.11],[B+.03,1.44,W-.14]],.007,y,12,6),t.tube([[B+.02,1.72,W+.01],[B+.03,1.6,W+.11],[B+.03,1.44,W+.14]],.007,y,12,6)}{let B=S.x1+.075,W=S.gz+.05;t.box(.085,.25,.32,_,[B,1.32,W],[0,0,0],{r:.03,seg:3}),t.box(.02,.15,.33,y,[B+.042,1.39,W],[0,0,0],{r:.008}),t.box(.012,.05,.03,n,[B+.052,1.32,W],[0,0,0],{r:.003})}{let B=[2.92,0,-2.6];t.lathe([[.165,0],[.2,.06],[.198,.18],[.15,.31],[.066,.395],[.052,.42],[.075,.465],[.092,.51],[.08,.515],[.04,.47]],b,B,[0,.3,.03],26),t.torus(.056,.01,l,[2.905,.418,-2.6],[Math.PI/2,0,0],18);let W=e({map:an(256,160,(tt,K,_t)=>{tt.fillStyle="#d9c398",tt.fillRect(0,0,K,_t),c3(tt,K/2,56,74,"#7a231b"),tt.fillStyle="#4a2a18",tt.textAlign="center",tt.font=`44px ${eh}`,tt.fillText("डाक थैला",K/2,134)}),roughness:1,side:qe});t.add(new Pe(.11,.07),W,[2.84,.3,-2.415],[-.32,-.28,.12])}return{fan:I,tick(B,W,tt){tt||(D.rotation.z-=W*13,N.rotation.y=Math.sin(B*.42)*.62)}}}var u3={x:-.352,z:.03,ry:.2,lean:.3,pitch:.07,back:.044,lip:.036,strip:.084,y0:.014,z0:.078};function Uv({std:i,mDark:t,mDesk:e,brass:n,DESK:r}){let s=new Ue,a=new Qe,o=u3,l=Math.cos(o.lean),c=Math.sin(o.lean),h=.262;s.position.set(o.x,r,o.z),s.rotation.y=o.ry;let u=x=>Se(0,o.y0+x*o.pitch,o.z0-x*o.back),f=(x,p,g)=>{let v=u(x);return[0,v.y+p*l+g*c,v.z-p*c+g*l]},d=[[o.z0+.024,0],[o.z0+.024,.03]];for(let x=0;x<4;x++){let p=f(x,o.lip+.012,.014),g=f(x,o.lip+.012,-.012);d.push([p[2],p[1]],[g[2],g[1]])}d.push([o.z0-3*o.back-.06,.3],[o.z0-3*o.back-.06,0]);for(let x of[-1,1])a.extrude(er(d.map(([p,g])=>[-p,g])),.008,e,[x*(h/2+.004)-.004,0,0],[0,Math.PI/2,0],{k:3});a.box(h,.01,.25,e,[0,.005,o.z0-.1],[0,0,0],{k:2}),a.box(h,.27,.008,e,[0,.15,o.z0-3*o.back-.056],[0,0,0],{k:2,swap:!1});let m=ur.map((x,p)=>{let g=new Ue,v=new Qe,S=x.out?new le().setRGB(...x.out):new le(12178399),M=i({color:S,roughness:.92}),w=Zt,b=o.strip-.006,_=i({map:an(960,Math.round(960*b/Zt),(E,T)=>{Rm(E,T,p)}),roughness:.92});for(let E=0;E<7;E++)v.box(w-E%3*.002,b,.0011,M,f(p,b/2+E%2*.0012,-.01+E*.0016),[-o.lean,(E-3)*.003,0]);v.add(new Pe(w,b),_,f(p,b/2+8e-4,.0021),[-o.lean,0,0]),v.build(g),s.add(g),a.box(h,o.lip,.007,e,f(p,o.lip/2,.0125),[-o.lean,0,0],{r:.002,k:2,swap:!1});let y=[["चिट्ठी","Chitthi"],["पोस्टकार्ड","Postcard"],["निमंत्रण","Invitation"],["सरकारी पत्र","Official"]][p],P=i({map:an(640,90,(E,T,I)=>{E.fillStyle="#f1e4c2",E.fillRect(0,0,T,I),E.strokeStyle="#7d1f17",E.lineWidth=3,E.strokeRect(7,7,T-14,I-14),E.fillStyle="#7d1f17",E.textBaseline="middle",E.textAlign="left",E.font=`50px ${eh}`,E.fillText(y[0],34,I/2+4),E.textAlign="right",E.fillStyle="#33231a",E.font=`44px ${eh}`,E.fillText(y[1],T-34,I/2+2)}),roughness:.8});a.box(.206,.031,.0016,n,f(p,o.lip/2,.0166),[-o.lean,0,0]),a.add(new Pe(.2,.0281),P,f(p,o.lip/2,.0176),[-o.lean,0,0]);let A=new Te(new Pe(h,o.pitch+.012),new Nn({visible:!1}));return A.position.set(...f(p,o.strip/2-.002,.02)),A.rotation.x=-o.lean,A.userData.kind=p,s.add(A),{hold:g,hit:A}});return a.build(s),{group:s,tiers:m,localUp:Se(0,l,-c),up:()=>Se(0,l,-c).applyQuaternion(s.quaternion),normal:()=>Se(0,c,l).applyQuaternion(s.quaternion),top:x=>(s.updateMatrixWorld(),s.localToWorld(Se(...f(x,o.strip-.008,.0036)))),corners:x=>(s.updateMatrixWorld(),[[-h/2,-.002],[h/2,-.002],[h/2,o.strip-.012],[-h/2,o.strip-.012]].map(([p,g])=>{let v=f(x,g,.017);return s.localToWorld(Se(p,v[1],v[2]))})),centre:()=>(s.updateMatrixWorld(),s.localToWorld(Se(0,.15,.01)))}}var Fv=["root","spine","head","ur","fr","ul","fl","tr","cr","tl","cl"],hd=[-1,0,1,1,3,1,5,0,7,0,9],Ov;async function Bv(i,t=async()=>{}){let e=await fetch(i);if(!e.ok)throw e.status;let n=new Uint8Array(await e.arrayBuffer());await t();let r=Jf(n),s=new DataView(r.buffer,r.byteOffset).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(r.subarray(4,4+s))),o=r.byteOffset+4+Math.ceil(s/4)*4,l={};Ov||=new un({vertexColors:!0,color:13617860,roughness:.86,envMapIntensity:.6});for(let c of a){await t();let h=c.n,u=(E,T,I)=>new E(r.buffer.slice(o+T,o+T+I*E.BYTES_PER_ELEMENT)),f=E=>{for(let T=1;T<E.length;T++)E[T]+=E[T-1];return E},d=f(u(Uint16Array,c.p,h*3)),m=u(Int8Array,c.q,h*3),x=u(Uint8Array,c.c,h*3),p=u(Uint8Array,c.b,h*3),g=f(u(Uint16Array,c.i,c.t)),v=new Float32Array(h*3),S=new Int8Array(h*4),M=new Uint8Array(h*4),w=new Uint8Array(h*4),b=new Uint8Array(h*4);for(let E=0;E<h;E++){for(let T=0;T<3;T++){v[E*3+T]=c.lo[T]+d[T*h+E]/65535*(c.hi[T]-c.lo[T]),S[E*4+T]=m[T*h+E];let I=x[T*h+E]/255;M[E*4+T]=I*I*255+.5}w[E*4]=p[E],w[E*4+1]=p[h+E],b[E*4]=p[2*h+E],b[E*4+1]=255-p[2*h+E]}let _=new $e;_.setAttribute("position",new ze(v,3)),_.setAttribute("normal",new ze(S,4,!0)),_.setAttribute("color",new ze(M,4,!0)),_.setAttribute("skinIndex",new ze(w,4)),_.setAttribute("skinWeight",new ze(b,4,!0)),_.setIndex(new ze(g,1));let y=Fv.map((E,T)=>{let I=new Zo,D=c.piv[T],N=hd[T]<0?[0,0,0]:c.piv[hd[T]];return I.position.set(D[0]-N[0],D[1]-N[1],D[2]-N[2]),I});y.forEach((E,T)=>{hd[T]>=0&&y[hd[T]].add(E)});let P=new Kl(_,Ov);P.add(y[0]),P.updateMatrixWorld(!0),P.bind(new Ql(y)),P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1;let A=new Ue;A.add(P),l[c.name]={group:A,mesh:P,tris:c.t/3,B:Object.fromEntries(Fv.map((E,T)=>[E,y[T]]))}}return l}var gn=Math.sin,Fs=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),ls=(i,t,e,n,r=.35)=>{let s=(i%t+t)%t;return Fs(e,e+r,s)*(1-Fs(n-r,n,s))};async function kv(i,t,{std:e,mDesk:n,blob:r,step:s}){let a=await Bv(t,s),o=(E,T,I,D,N=1)=>{let O=a[E].group;return O.position.set(T,0,I),O.rotation.y=D,O.scale.setScalar(N),i.add(O),a[E]},l={},c=E=>{for(let T in E.B)l[T]||={}},h=o("clerk",-.2,-2.42,.06),u=o("sorter",-1.36,-2.66,Math.PI+.12),f=o("woman",-.7,-1.4,Math.PI-.48),d=o("oldman",.66,-1.36,-.14),m=o("postman",-1.62,-.86,.72),x=o("peon",3.3,-2.8,-Math.PI/2);x.mesh.castShadow=!1,u.mesh.castShadow=!1;{let E=new Qe,T=.72,I=-1.42;E.box(1.02,.04,.34,n,[T,.425,I],[0,0,0],{r:.008,swap:!1});for(let D of[-.42,.42])E.box(.05,.41,.3,n,[T+D,.205,I],[0,0,0],{r:.006});E.box(.84,.05,.025,n,[T,.22,I],[0,0,0],{r:.005,swap:!1}),E.build(i),r(i,T,I,.0045,1.25,.62,.7)}for(let[E,T,I,D]of[[-.7,-1.4,.62,.56],[-1.62,-.86,.66,.6]])r(i,E,T,.0045,I,D,.72);let p=r(i,3,-2.8,.0045,.6,.5,.6),g=an(768,512,(E,T,I)=>{E.fillStyle="#ddd3ba",E.fillRect(0,0,T,I),E.fillStyle="#2d2620",E.textAlign="center";for(let D of[0,T/2]){E.font='46px "Tiro Devanagari Hindi"',E.fillText(D?"चिट्ठी समाचार":"मौसम सुहाना",D+T/4,60),E.fillRect(D+22,78,T/2-44,3);for(let N=0;N<3;N++)for(let O=0;O<30;O++)D&&N>0&&O<13||(E.globalAlpha=.55,E.fillRect(D+24+N*116,96+O*13,100*(O%7===6?.5:.93+Rt()*.07),5),E.globalAlpha=1)}E.fillStyle="#8d8571",E.fillRect(T/2+140,96,216,150),E.fillStyle="#4b443a",E.beginPath(),E.moveTo(T/2+140,246),E.lineTo(T/2+215,150),E.lineTo(T/2+270,214),E.lineTo(T/2+310,176),E.lineTo(T/2+356,246),E.fill(),E.fillStyle="rgba(70,50,30,.25)",E.fillRect(T/2-3,0,6,I)}),v=new Pe(.52,.36,24,1),S=v.attributes.position;for(let E=0;E<S.count;E++){let T=S.getX(E)/.26;S.setZ(E,.075*(1-Math.abs(T))**1.2-.012*gn(T*7))}v.computeVertexNormals();let M=new Te(v,e({map:g,roughness:.95,side:qe}));M.castShadow=M.receiveShadow=!0,M.position.set(0,.215,.385),M.rotation.set(.38,0,0),d.B.spine.add(M);let w=[h,u,f,d,m,x],b=(E,T,I=0,D=0)=>E.rotation.set(T,I,D),_=(E,T,I)=>{E.B.spine.rotation.x=gn(T*1.35+I)*.008,E.B.spine.rotation.z=gn(T*.37+I*2)*.012},y=27;function P(E){let T=E%y,I=x.group,D=x.B,N,O,H=0;T<7?(N=3.1-T/7*1.75,O=-1,H=1):T<13?(N=1.35,O=0):T<20?(N=1.35+(T-13)/7*1.75,O=1,H=1):(N=3.1,O=2);let Y=T<7?Fs(0,.5,T)*(1-Fs(6.5,7,T)):T>13&&T<20?Fs(13,13.5,T)*(1-Fs(19.5,20,T)):0,B=N*7.4,W=gn(B)*.4*Y,tt=O===-1?-Math.PI/2:O===0?-Math.PI/2+(Math.PI/2-.1)*Fs(7,7.8,T)+(Math.PI/2+.1)*Fs(12.2,13,T):Math.PI/2-(O===2?Math.PI*Fs(24,25.5,T):0);I.position.set(N,Math.abs(Math.cos(B))*.014*Y,-2.86),I.rotation.y=tt,b(D.tr,-W),b(D.tl,W),b(D.cr,Math.max(0,Math.cos(B))*.62*Y),b(D.cl,Math.max(0,-Math.cos(B))*.62*Y),D.spine.rotation.set(.02*Y,gn(B)*.04*Y,gn(B)*.015*Y),D.head.rotation.set(0,O===0?gn(E*.8)*.35:0,0),p.position.x=N,p.position.z=-2.86}function A(E){{let T=h.B,I=E*.55%3,D=I<2?Math.max(0,gn(I*Math.PI))**1.6:0,N=ls(E,13,8.2,11.4);_(h,E,0),b(T.ur,-D*.34,0,-D*.05),b(T.fr,-D*.42),b(T.fl,ls(E*.55,3,2.05,2.95,.3)*.1,-ls(E*.55,3,2.05,2.95,.3)*.3),T.head.rotation.set(.16-N*.22,N*-.52,gn(E*.4)*.03)}{let T=u.B,I=ls(E,5.2,.4,3,.8),D=gn(Math.floor(E/5.2)*2.4);_(u,E,2),b(T.ur,-I*.42-.05,D*.22*I,0),b(T.fr,-I*.1),T.spine.rotation.y=D*.2*I,T.head.rotation.set(-I*.12+.1*(1-I),D*.25*I,0)}{let T=f.B,I=ls(E,13,8.5,12,.7),D=ls(E,17,1.5,5,.8);_(f,E,4),T.head.rotation.set(-.05+gn(E*2.3)*.035*I,.1-D*.75,gn(E*.5)*.04),b(T.fl,-I*.22*(1+gn(E*3.1)*.5),I*.15),b(T.ur,gn(E*.6)*.02),T.spine.rotation.y=-D*.1}{let T=d.B,I=ls(E,19,12,16.5,.9);_(d,E,6),T.head.rotation.set(.2-I*.26,gn(E*.33)*.1+I*.45,0),M.rotation.x=.38+gn(E*.9)*.012-I*.03,b(T.ur,gn(E*.9)*.008),b(T.ul,gn(E*.9+1)*.008),b(T.cl,gn(E*2.6)*.025*ls(E,11,2,8))}{let T=m.B,I=ls(E,9,1,5.5,.8),D=ls(E,15,9,13,.9);_(m,E,8),T.head.rotation.set(.24-D*.28,gn(E*.5)*.06-D*.55,0),b(T.fl,-I*.2*(.6+.4*gn(E*2.6)),I*.28*gn(E*2.6)*.5),b(T.ur,gn(E*.7)*.02),T.root.rotation.z=gn(E*.21)*.01}P(E)}return A(3.2),{all:w,tick(E){A(E)},show(E){for(let T of w)T.group.visible=E}}}var ae=.76,po=Se(2.9,-.97,.9).normalize(),Ae=i=>new un({roughness:.8,metalness:0,envMapIntensity:.7,...i}),bn=(i,t,e,n,r,s,a=.5,o=0)=>{let l=new Te(new Pe(r,s),new Nn({map:bn.t||(bn.t=uv([[0,"rgba(20,10,4,1)"],[.45,"rgba(20,10,4,.62)"],[1,"rgba(20,10,4,0)"]])),transparent:!0,opacity:a,depthWrite:!1,toneMapped:!1}));return l.rotation.set(-Math.PI/2,0,o),l.position.set(t,n,e),l.renderOrder=1,i.add(l),l};function nh(i,t,e,n,r,s,a,o=.2,l=.12,c){let h=0;for(let u=0;u<a;u++){let f=.0018+Rt()*.0022;i.add(uo(new en(o-Rt()*.014,f,l-Rt()*.012),2,!1,Rt()),t[Rt()*t.length|0],[e+(Rt()-.5)*.006,n+h+f/2,r+(Rt()-.5)*.006],[0,s+(Rt()-.5)*.07,0]),h+=f+4e-4}if(c){let u=Math.cos(s),f=Math.sin(s);i.add(new en(.0028,h+.003,l+.003),c,[e,n+h/2,r],[0,s,0]),i.add(new en(o+.003,h+.003,.0028),c,[e,n+h/2,r],[0,s,0]),i.torus(.011,.0013,c,[e+u*.011,n+h+.003,r-f*.011],[1.35,.3,s],16),i.torus(.011,.0013,c,[e-u*.011,n+h+.003,r+f*.011],[1.35,-.3,s],16)}return h}var f3=(i,t,e,n)=>{let r=er([[i,0],[t,0],[t,e],[i,e]]);for(let s of n){let a=new Ci;a.moveTo(s.a,s.y0),a.lineTo(s.b,s.y0),a.lineTo(s.b,s.y1),s.arch?a.quadraticCurveTo((s.a+s.b)/2,s.y1+s.arch*2,s.a,s.y1):a.lineTo(s.a,s.y1),a.lineTo(s.a,s.y0),r.holes.push(a)}return r};async function zv(i,t=async()=>{},e=""){rs(4242);let n=new vs;n.background=new le(3811868),n.fog=new Pa(11898720,5,17);let r=Sl([62,32,17],[116,66,36],[158,108,66],.22),s=Sl([92,56,30],[152,101,58],[186,142,94],.34),a=Ae({map:r.map,bumpMap:r.bump,bumpScale:1.2,roughness:.58,envMapIntensity:.8}),o=Ae({map:s.map,bumpMap:s.bump,bumpScale:1,roughness:.55,envMapIntensity:.8}),l=lo([225,208,172],[188,160,116],[170,140,104]),c=lo([124,141,118],[98,110,88],[196,180,146]),h=lo([206,192,162],[168,146,110],[140,112,80]),u=Ae({map:l.map,bumpMap:l.bump,bumpScale:1.6,roughness:.95}),f=Ae({map:c.map,bumpMap:c.bump,bumpScale:1.4,roughness:.75}),d=Ae({map:h.map,roughness:.97}),m=hv([150,104,74],[180,138,100],[74,54,40]),x=Ae({map:m.map,roughnessMap:m.rough,roughness:1,envMapIntensity:.9}),p=Ae({color:12028478,roughness:.34,metalness:.9,envMapIntensity:1.25}),g=Ae({color:14605268,roughness:.3,metalness:.72,envMapIntensity:1.35}),v=Ae({color:2302238,roughness:.7,metalness:.5}),S=Ae({color:14469536,roughness:.92}),M=Ae({color:12160854,roughness:.95}),w=Ae({color:10733263,roughness:.92}),b=Ae({color:15261641,roughness:.92}),_=Ae({color:9202236,roughness:1}),y=Ae({color:8136224,roughness:.8}),P=Ae({color:4150080,roughness:.8}),A=Ae({color:1381135,roughness:.9}),E=[S,M,w,b,S,w],T=new Qe,I=-2.5,D=3.3,N=-3.4,O=4.2,H=3.4,Y={a:.3,b:1.62,y0:1,y1:2.35,arch:.2};for(let[z,wt,ut,Xt]of[[0,u]])T.extrude(f3(-O,-N,H,[Y]),.24,u,[I-.24,0,0],[0,Math.PI/2,0],{k:.42});let B=(z,wt,ut,Xt,qt,Ft)=>T.add(uo(new Pe(z,wt),Ft),ut,Xt,qt);B(D-I,H,u,[(I+D)/2,H/2,N],[0,0,0],.42),B(O-N,H,u,[D,H/2,(N+O)/2],[0,-Math.PI/2,0],.42),B(D-I,O-N,d,[(I+D)/2,H,(N+O)/2],[Math.PI/2,0,0],.3);{let z=new Pe(D-I,O-N),wt=z.attributes.uv;for(let ut=0;ut<wt.count;ut++)wt.setXY(ut,wt.getX(ut)*(D-I)/1.28,wt.getY(ut)*(O-N)/1.28);T.add(z,x,[(I+D)/2,0,(N+O)/2],[-Math.PI/2,0,0])}let W=.98;B(D-I,W,f,[(I+D)/2,W/2,N+.004],[0,0,0],.5),B(O-N,W,f,[D-.004,W/2,(N+O)/2],[0,-Math.PI/2,0],.5),B(O-N,W,f,[I+.004,W/2,(N+O)/2],[0,Math.PI/2,0],.5),T.box(D-I,.022,.012,a,[(I+D)/2,W+.01,N+.008]),T.box(.012,.022,O-N,a,[I+.008,W+.01,(N+O)/2]),T.box(.012,.022,O-N,a,[D-.008,W+.01,(N+O)/2]);for(let z of[-2.6,-1,.6,2.2])T.box(D-I,.16,.12,a,[.1,H-.08,z],[0,0,0],{k:.8});await t();let tt=-(Y.a+Y.b)/2,K=Y.b-Y.a,_t=(Y.y0+Y.y1)/2;T.box(.34,.05,K+.12,a,[I-.05,Y.y0-.02,tt],[0,0,0],{r:.008});for(let z of[-1,0,1])T.box(.05,Y.y1-Y.y0+(z?.02:.19),.05,a,[I-.12,_t+(z?0:.09),tt+z*(K/2-.02)]);T.box(.05,.05,K,a,[I-.12,Y.y1-.02,tt]);for(let z=1;z<11;z++)z!==5.5&&T.cyl(.0085,.0085,Y.y1-Y.y0+.16,v,[I-.06,_t+.08,tt-K/2+z*K/11],[0,0,0],8);for(let z of[1.42,1.88])T.box(.012,.026,K,v,[I-.06,z,tt]);let X=an(256,256,(z,wt,ut)=>{let Xt=z.createLinearGradient(0,0,0,ut);Xt.addColorStop(0,"#ffeec4"),Xt.addColorStop(.55,"#ffd890"),Xt.addColorStop(1,"#c79a55"),z.fillStyle=Xt,z.fillRect(0,0,wt,ut),z.filter="blur(7px)";for(let qt=0;qt<70;qt++){z.fillStyle=`rgba(${120+Rt()*60},${120+Rt()*40},${50+Rt()*30},${.25+Rt()*.3})`;let Ft=Rt()*wt,we=ut*(.45+Rt()*.55);z.beginPath(),z.arc(Ft,we,8+Rt()*24,0,7),z.fill()}}),et=new Nn({map:X,color:new le(1.7,1.55,1.3),fog:!1}),lt=new Te(new Pe(4.5,3),et);lt.position.set(I-1.1,1.9,tt),lt.rotation.y=Math.PI/2,n.add(lt),await t();let gt=I,Q=1.22,Ct=-1.98,de=1.06,Ot=Q-gt;T.box(Ot,de-.12,.4,a,[(gt+Q)/2,(de-.12)/2+.08,Ct],[0,0,0],{k:.9,swap:!1}),T.box(Ot+.02,.1,.44,a,[(gt+Q)/2,.05,Ct]),T.box(Ot+.1,.045,.6,a,[(gt+Q)/2+.03,de,Ct+.02],[0,0,0],{r:.012,k:.9}),T.box(Ot+.04,.03,.47,a,[(gt+Q)/2,de-.04,Ct],[0,0,0],{r:.01});let re=7;for(let z=0;z<re;z++){let wt=gt+(z+.5)*Ot/re,ut=Ot/re-.1;for(let[Xt,qt,Ft,we]of[[0,.36,ut,.035],[0,-.36,ut,.035],[-ut/2,0,.035,.755],[ut/2,0,.035,.755]])T.box(Ft,we,.022,a,[wt+Xt,.54+qt,Ct+.205],[0,0,0],{r:.007});T.box(ut-.1,.58,.016,a,[wt,.54,Ct+.203],[0,0,0],{r:.007,k:1.3})}let Vt=Ct-.02,nt=de+.02,yt=1.98,St=[gt+.05,-1.6,-.68,.26,Q-.05];for(let z of St)T.box(.06,yt-nt,.06,a,[z,(nt+yt)/2,Vt],[0,0,0],{r:.008}),T.lathe([[0,.1],[.012,.097],[.026,.075],[.026,.05],[.014,.036],[.03,.02],[.034,0]],a,[z,yt+.08,Vt],[0,0,0],16);T.box(Ot,.1,.075,a,[(gt+Q)/2,yt+.02,Vt],[0,0,0],{r:.012}),T.box(Ot+.02,.022,.11,a,[(gt+Q)/2,yt+.078,Vt],[0,0,0],{r:.006}),T.box(Ot,.03,.05,a,[(gt+Q)/2,nt+.3,Vt]);for(let z=0;z<St.length-1;z++){let wt=St[z]+.03,ut=St[z+1]-.03,Xt=Math.round((ut-wt)/.062);for(let qt=1;qt<Xt;qt++){let Ft=wt+(ut-wt)*qt/Xt,we=Math.abs(Ft-(wt+ut)/2)<.16;T.cyl(.0052,.0052,we?yt-nt-.3:yt-nt,p,[Ft,we?(nt+.3+yt)/2:(nt+yt)/2,Vt],[0,0,0],6)}T.box(ut-wt,.012,.01,p,[(wt+ut)/2,yt-.16,Vt])}let j=Ae({map:an(1024,150,(z,wt,ut)=>{z.fillStyle="#7d1f17",z.fillRect(0,0,wt,ut),z.strokeStyle="#e4cf9a",z.lineWidth=5,z.strokeRect(12,12,wt-24,ut-24),z.fillStyle="#efdcae",z.textAlign="center",z.textBaseline="middle",z.font='74px "Tiro Devanagari Hindi"',z.fillText("डाकघर",wt*.27,ut/2+8),z.font='700 62px "Courier Prime"',z.fillText("POST OFFICE",wt*.66,ut/2+5);for(let Xt=0;Xt<260;Xt++)z.fillStyle=`rgba(60,30,16,${Rt()*.35})`,z.fillRect(Rt()*wt,Rt()*ut,Rt()*5,Rt()*4)}),roughness:.45});T.box(1.28,.016,.024,a,[-.18,2.345,Vt+.005]),T.add(new en(1.24,.182,.018),j,[-.18,2.245,Vt+.02]);for(let z of[-.74,.38])T.box(.02,.1,.02,a,[z,2.1,Vt+.01]);await t();let q={x0:-2.4,x1:.95,y0:.92,y1:2.18,nx:13,ny:7},pt=(q.x1-q.x0)/q.nx,xt=(q.y1-q.y0)/q.ny;T.box(q.x1-q.x0,q.y1-q.y0,.02,a,[(q.x0+q.x1)/2,(q.y0+q.y1)/2,N+.02],[0,0,0],{k:.6});for(let z=0;z<=q.nx;z++)T.box(.016,q.y1-q.y0,.26,a,[q.x0+z*pt,(q.y0+q.y1)/2,N+.15]);for(let z=0;z<=q.ny;z++)T.box(q.x1-q.x0+.02,.016,.26,a,[(q.x0+q.x1)/2,q.y0+z*xt,N+.15]);T.box(q.x1-q.x0+.1,.05,.32,a,[(q.x0+q.x1)/2,q.y1+.03,N+.16],[0,0,0],{r:.01}),T.box(q.x1-q.x0+.1,q.y0,.5,a,[(q.x0+q.x1)/2,q.y0/2,N+.25],[0,0,0],{k:.8});for(let z=0;z<q.nx;z++)for(let wt=0;wt<q.ny;wt++){let ut=Rt()<.2?0:2+Rt()*9|0,Xt=q.y0+wt*xt+.01;for(let qt=0;qt<ut&&Xt<q.y0+(wt+.9)*xt;qt++){let Ft=.004+Rt()*.008;T.add(new en(pt*(.62+Rt()*.26),Ft,.17),E[Rt()*E.length|0],[q.x0+(z+.5)*pt+(Rt()-.5)*.02,Xt+Ft/2,N+.17+Rt()*.03],[(Rt()-.5)*.04,(Rt()-.5)*.16,(Rt()-.5)*.05]),Xt+=Ft+.001}}for(let z=0;z<6;z++)nh(T,E,q.x0+.3+z*.54+Rt()*.1,q.y1+.055,N+.16,Rt()*.5-.25,9+Rt()*12|0,.26,.17,_);for(let[z,wt,ut]of[[-2.2,16,.2],[-1.32,22,-.12],[-1.02,9,.4]])nh(T,E,z,de+.024,Ct+.15,ut,wt,.22,.13,_);for(let z=0;z<4;z++)T.box(.3,.032,.21,[y,P,A,y][z],[-1.85,de+.04+z*.033,Ct+.14],[0,.1+Rt()*.2,0],{r:.003});await t();{let wt=de+.023,ut=Ct+.16,Xt=p;T.box(.3,.022,.13,a,[.62,wt+.011,ut],[0,0,0],{r:.005}),T.lathe([[0,.3],[.006,.298],[.007,.27],[.013,.262],[.007,.25],[.008,.09],[.016,.075],[.01,.06],[.03,.02],[.034,0]],Xt,[.62,wt+.022,ut],[0,0,0],20);let qt=.05;T.box(.3,.009,.006,Xt,[.62,wt+.295,ut],[0,0,qt],{r:.002}),T.sphere(.01,Xt,[.62,wt+.3,ut]),T.box(.003,.09,.002,Xt,[.62,wt+.245,ut+.008],[0,0,qt]);for(let Ft of[-1,1]){let we=.62+Ft*.145,Ze=wt+.295+Ft*.145*qt;for(let zi=0;zi<3;zi++){let C=zi/3*6.283+.4,G=we+Math.cos(C)*.05,J=ut+Math.sin(C)*.05,Z=Math.hypot(.05,.17),k=Se(G-we,-.17,J-ut).normalize(),ht=new Xi().setFromQuaternion(new Ve().setFromUnitVectors(Se(0,1,0),k));T.cyl(.0011,.0011,Z,Xt,[(we+G)/2,Ze-.085,(ut+J)/2],[ht.x,ht.y,ht.z],5)}T.lathe([[0,-.012],[.03,-.009],[.05,0],[.053,.002],[.05,.002],[.03,-.006],[0,-.009]],Xt,[we,Ze-.17,ut],[0,0,0],28)}for(let Ft=0;Ft<4;Ft++)T.lathe([[0,.024-Ft*.003],[.004,.023-Ft*.003],[.003,.017],[.01-Ft*.0015,.015],[.01-Ft*.0015,0]],Xt,[.62+.2+Ft*.028,wt,ut+.02],[0,0,0],14)}await t();let ie=bl([72,98,84],[120,92,62],.5,[58,80,70]),jt=Ae({map:ie.map,roughnessMap:ie.rough,roughness:.9}),mt=new Nn({map:an(128,256,(z,wt,ut)=>{let Xt=z.createLinearGradient(0,0,0,ut);Xt.addColorStop(0,"#ffe2a6"),Xt.addColorStop(.6,"#e9b266"),Xt.addColorStop(1,"#a87a45"),z.fillStyle=Xt,z.fillRect(0,0,wt,ut);for(let qt=0;qt<40;qt++)z.fillStyle=`rgba(${Rt()>.5?"255,240,200":"110,90,50"},.10)`,z.beginPath(),z.arc(Rt()*wt,Rt()*ut,10+Rt()*26,0,7),z.fill()})});mt.userData.noCast=!0;let U=2.24,te=3.12,Jt=(U+te)/2;for(let z of[U-.05,te+.05])T.box(.1,2.62,.12,a,[z,1.31,N+.05],[0,0,0],{r:.01});T.box(te-U+.24,.1,.14,a,[Jt,2.64,N+.055],[0,0,0],{r:.01}),T.box(te-U,.06,.1,a,[Jt,2.12,N+.05]);for(let z of[-1,1]){let wt=Jt+z*.222;T.box(.434,2.08,.045,jt,[wt,1.045,N+.045],[0,0,0],{k:1.2});for(let[ut,Xt]of[[.42,.56],[1.06,.46]])T.box(.3,Xt,.012,jt,[wt,ut,N+.072],[0,0,0],{r:.005,k:1.2});T.add(new Pe(.3,.56),mt,[wt,1.7,N+.071]);for(let ut of[-1,0,1])T.box(.012,.56,.014,jt,[wt+ut*.1,1.7,N+.074]);T.box(.3,.016,.014,jt,[wt,1.7,N+.074]),T.torus(.026,.005,p,[Jt+z*.05,1.1,N+.082],[0,0,0],20)}T.add(new Pe(te-U,.42),mt,[Jt,2.37,N+.03]);for(let z=1;z<8;z++)T.cyl(.007,.007,.42,v,[U+z*(te-U)/8,2.37,N+.06],[0,0,0],6);let pe=Ae({map:an(512,384,(z,wt,ut)=>{z.fillStyle="#6d4d2e",z.fillRect(0,0,wt,ut);for(let qt=0;qt<5e3;qt++)z.fillStyle=`rgba(${Rt()>.5?"30,18,8":"170,130,84"},.25)`,z.fillRect(Rt()*wt,Rt()*ut,2,2);let Xt=(qt,Ft,we,Ze,zi,C,G,J="#e6d9b4")=>{z.save(),z.translate(qt,Ft),z.rotate(zi),z.shadowColor="rgba(0,0,0,.5)",z.shadowBlur=6,z.shadowOffsetY=3,z.fillStyle=J,z.fillRect(0,0,we,Ze),z.shadowColor="transparent",z.fillStyle="#3b2c1e",z.textAlign="center",z.font='24px "Tiro Devanagari Hindi"',z.fillText(C,we/2,34),z.fillStyle="rgba(59,44,30,.55)";for(let Z=0;Z<G;Z++)z.fillRect(14,52+Z*14,(we-28)*(.6+Rt()*.4),3);z.fillStyle="#8f2a20",z.beginPath(),z.arc(we/2,7,5,0,7),z.fill(),z.restore()};Xt(28,30,180,150,-.03,"सूचना",6),Xt(236,24,240,120,.02,"डाक का समय",4,"#efe6cd"),Xt(48,210,150,140,.04,"तार",5,"#d9c48e"),Xt(226,176,120,170,-.02,"धैर्य रखें",7,"#d5e0d8"),Xt(364,170,120,176,.03,"बचत",7)}),roughness:.95});T.box(.74,.56,.025,a,[1.74,1.98,N+.02],[0,0,0],{r:.006}),T.add(new Pe(.68,.5),pe,[1.74,1.98,N+.035]);let Tt=Ae({map:an(256,400,(z,wt,ut)=>{z.fillStyle="#efe4c6",z.fillRect(0,0,wt,ut);let Xt=z.createLinearGradient(0,0,0,200);Xt.addColorStop(0,"#d98a4a"),Xt.addColorStop(1,"#eccb86"),z.fillStyle=Xt,z.fillRect(10,10,wt-20,190),z.fillStyle="#c4452c",z.beginPath(),z.arc(wt/2,120,36,0,7),z.fill(),z.fillStyle="#46603f",z.beginPath(),z.moveTo(10,200);for(let qt=0;qt<=12;qt++)z.lineTo(10+qt*(wt-20)/12,160-Math.sin(qt*1.1)*14);z.lineTo(wt-10,200),z.fill(),z.fillStyle="#7a251c",z.textAlign="center",z.font='700 34px "Courier Prime"',z.fillText("1986",wt/2,236),z.font='700 15px "Courier Prime"',z.fillStyle="#3a2c20";for(let qt=0;qt<31;qt++)z.fillText(qt+1,30+qt%7*33,268+(qt/7|0)*27)}),roughness:.9});T.add(new Pe(.34,.53),Tt,[D-.02,1.75,-1.6],[0,-Math.PI/2,0]),T.add(new Pe(.34,.53),Tt,[-1.9,2.72,N+.012]),T.box(.42,.05,1.5,o,[3.02,.46,-.2],[0,0,0],{r:.01});for(let z of[-.85,.45])T.box(.36,.44,.05,o,[3.02,.22,z]);T.box(.04,.36,1.5,o,[3.24,.78,-.2],[0,0,0],{r:.01}),T.box(.5,.9,.9,a,[-2.22,.45,1],[0,0,0],{r:.01,k:.8});for(let z=0;z<3;z++)T.box(.012,.24,.82,a,[-1.965,.18+z*.28,1],[0,0,0],{r:.005});for(let z=0;z<3;z++)nh(T,E,-2.2,.902,.72+z*.28,1.4+Rt()*.3,14+z*5,.26,.16,_);await t();let me={w:1.66,z0:-.46,z1:.5},Yt=(me.z0+me.z1)/2;T.box(me.w,.038,me.z1-me.z0,o,[0,ae-.019,Yt],[0,0,0],{r:.007,k:.95,swap:!1}),T.box(me.w-.08,.1,.02,o,[0,ae-.09,me.z1-.05]),T.box(me.w-.08,.55,.02,o,[0,ae-.3,me.z0+.04],[0,0,0],{k:.9});for(let z of[-1,1]){T.box(.4,ae-.1,.82,o,[z*.58,(ae-.1)/2+.05,Yt],[0,0,0],{k:.9});for(let wt=0;wt<3;wt++)T.box(.35,.185,.016,o,[z*.58,.16+wt*.205,me.z1-.068],[0,0,0],{r:.006,k:1.1}),T.cyl(.012,.008,.022,p,[z*.58,.16+wt*.205,me.z1-.05],[Math.PI/2,0,0],14)}let oe=Ae({color:3690815,roughness:1});T.box(.36,.003,.37,oe,[0,ae+.0015,-.13],[0,0,0],{r:.001}),await t(),nh(T,E,-.4,ae,-.34,-.12,11,.2,.125,_),T.cyl(.0042,.0042,.14,y,[.42,ae+.0045,.2],[Math.PI/2,0,1.1],6),T.add(new Na(.0042,.012,6),S,[.42-.0676,ae+.0045,.2345],[Math.PI/2,0,2.05+Math.PI]);let L=Se(.225,ae,.135),R=bl([48,62,88],[120,104,84],.5),$=Ae({map:R.map,roughnessMap:R.rough,roughness:.7,metalness:.4});T.box(.122,.013,.084,$,[L.x,ae+.0065,L.z],[0,-.06,0],{r:.004,k:5});let ft=Ae({color:1709350,roughness:.55});T.box(.106,.006,.068,ft,[L.x,ae+.0125,L.z],[0,-.06,0],{r:.0025});let at=Ae({map:an(256,180,(z,wt,ut)=>{z.fillStyle="#31425f",z.fillRect(0,0,wt,ut),z.strokeStyle="#d8bb72",z.lineWidth=4,z.strokeRect(12,12,wt-24,ut-24),z.fillStyle="#e4cd90",z.textAlign="center",z.font='54px "Tiro Devanagari Hindi"',z.fillText("स्याही",wt/2,96),z.font='700 20px "Courier Prime"',z.fillText("STAMP PAD",wt/2,132)}),roughness:.5,metalness:.3});T.box(.122,.084,.01,$,[L.x+.003,ae+.046,L.z-.062],[-.42,-.06,0],{r:.004,k:5}),T.add(new Pe(.114,.076),at,[L.x+.003-4e-4,ae+.0484,L.z-.0565],[-.42,-.06,0]);let bt=Se(.42,ae,-.03);T.lathe([[0,.0015],[.054,.002],[.062,.01],[.063,.0105],[.056,.0025],[0,.003]],g,[bt.x,ae,bt.z],[0,0,0],40),T.lathe([[0,.003],[.0255,.003],[.027,.006],[.0345,.086],[.0362,.088],[.0372,.0865],[.0335,.083],[.0262,.01],[0,.009]],g,[bt.x,ae,bt.z],[0,0,0],40),T.add(new sr(.0325,28),Ae({color:10116916,roughness:.18,envMapIntensity:1}),[bt.x,ae+.073,bt.z],[-Math.PI/2,0,0]),await t();let Dt=Nv(n,T,{std:Ae,brass:p,steel:g,iron:v,mDark:a,mDesk:o,twine:_,papers:E,redB:y,greenB:P,white:b,black:A,cream:S,bundle:nh,DESK:ae,X1:D,Z0:N,counter:{y:de+.0225,z:Ct,gz:Vt,x1:Q,bays:St.slice(1).map((z,wt)=>(z+St[wt])/2)}});await t();let st=Uv({std:Ae,mDark:a,mDesk:o,brass:p,DESK:ae});n.add(st.group);let ot=T.build(n);await t();let Pt=Dv({wood:a,brass:p,black:A,std:Ae});Pt.group.position.set(2.24,0,-1.22),Pt.group.rotation.y=-.5,n.add(Pt.group),bn(n,2.24,-1.22,.004,1,.74,.75,-.5),bn(n,0,.02,.004,2.5,1.7,.75),bn(n,0,-.13,ae+.0036,.46,.48,.85),bn(n,-.352,.03,ae+6e-4,.4,.36,.75,.2),bn(n,.43,-.29,ae+6e-4,.3,.28,.65),bn(n,.63,.215,ae+6e-4,.36,.27,.55),bn(n,-.655,-.3,ae+6e-4,.22,.22,.6),bn(n,L.x,L.z,ae+6e-4,.19,.14,.6),bn(n,bt.x,bt.z,ae+6e-4,.18,.18,.6),bn(n,2.92,-2.6,.004,.75,.75,.6),bn(n,-.4,-.34,ae+6e-4,.32,.22,.5),bn(n,(gt+Q)/2,Ct+.25,.004,Ot+.4,.8,.7),await t();let Wt=Lv();Wt.group.position.set(0,ae+.003,-.13),n.add(Wt.group),await t();let F=new Ue;{let z=new Qe,wt=Ae({color:8077087,roughness:.38,envMapIntensity:1}),ut=Ae({color:4858928,roughness:.8});z.lathe([[0,.092],[.01,.09],[.0145,.08],[.0135,.068],[.0085,.056],[.0085,.04],[.013,.03],[.0195,.022],[.0205,.01],[.0205,.008]],wt,[0,0,0],[0,0,0],36),z.torus(.0125,.0012,p,[0,.0305,0],[Math.PI/2,0,0],28),z.cyl(.0195,.0195,.008,ut,[0,.004,0],[0,0,0],32),z.box(.004,.012,.004,p,[0,.018,.0195]),z.build(F)}let it=Se(.215,ae,.275);F.position.copy(it),n.add(F);let vt=bn(n,it.x,it.z,ae+7e-4,.085,.085,.6);await t();let Et=new Ue;Et.position.set(.66,2.6,N+.03),n.add(Et);let Nt=[];{let z=new Qe;z.lathe([[.185,0],[.205,.01],[.212,.03],[.2,.048],[.182,.05],[.176,.034]],a,[0,0,0],[Math.PI/2,0,0],48);let wt=Ae({map:an(512,512,(ut,Xt)=>{let qt=Xt/2;ut.fillStyle="#efe5cb",ut.fillRect(0,0,Xt,Xt);let Ft=ut.createRadialGradient(qt,qt,60,qt,qt,qt);Ft.addColorStop(0,"rgba(160,120,60,0)"),Ft.addColorStop(1,"rgba(140,96,44,.38)"),ut.fillStyle=Ft,ut.fillRect(0,0,Xt,Xt),ut.fillStyle=ut.strokeStyle="#231a12",ut.textAlign="center",ut.textBaseline="middle",ut.font='700 50px "Courier Prime"';for(let we=1;we<=12;we++){let Ze=we/6*Math.PI;ut.fillText(we,qt+Math.sin(Ze)*180,qt-Math.cos(Ze)*180+5)}for(let we=0;we<60;we++){let Ze=we/30*Math.PI;ut.lineWidth=we%5?2:6,ut.beginPath(),ut.moveTo(qt+Math.sin(Ze)*222,qt-Math.cos(Ze)*222),ut.lineTo(qt+Math.sin(Ze)*236,qt-Math.cos(Ze)*236),ut.stroke()}ut.font='26px "Tiro Devanagari Hindi"',ut.fillText("समय",qt,qt+84)}),roughness:.35,envMapIntensity:.6});z.add(new sr(.186,48),wt,[0,0,.022]),z.build(Et);for(let[ut,Xt,qt,Ft]of[[.012,.098,.03,1511949],[.008,.142,.034,1511949],[.0032,.152,.038,9185820]]){let we=new en(ut,Xt,.002);we.translate(0,Xt*.4,0);let Ze=new Te(we,Ae({color:Ft}));Ze.position.z=qt,Et.add(Ze),Nt.push(Ze)}}await t();let Ut=new Ue;Ut.position.set(-.35,2.78,-.95),n.add(Ut);{let z=new Qe,wt=Ae({color:7166524,roughness:.5,metalness:.3});z.cyl(.012,.012,.62,v,[0,.33,0],[0,0,0],10),z.lathe([[0,-.07],[.05,-.068],[.105,-.04],[.115,0],[.09,.035],[.03,.055],[.02,.09]],wt,[0,0,0],[0,0,0],28);let ut=new Ue;z.build(Ut);let Xt=new Qe;for(let qt=0;qt<3;qt++){let Ft=qt/3*6.283;Xt.box(.5,.006,.135,wt,[Math.cos(Ft)*.42,-.01,-Math.sin(Ft)*.42],[.14,Ft,0],{r:.002}),Xt.box(.14,.008,.03,v,[Math.cos(Ft)*.15,-.008,-Math.sin(Ft)*.15],[0,Ft,0])}Xt.build(ut),Ut.add(ut),Ut.userData.spin=ut}await t();let ee=new Ue;ee.position.set(1.72,0,-2.36),ee.rotation.y=-.36,n.add(ee);let ct={y:1.135,h:.062,a:.455,R:.238},ve;{let z=new Qe,wt=bl([176,27,22],[88,54,42],.75,[146,22,19]),ut=Ae({map:wt.map,roughnessMap:wt.rough,roughness:.78,metalness:.1,envMapIntensity:.95,side:qe}),Xt=Ae({color:1775637,roughness:.8}),qt=Ae({map:l.map,color:10194556,roughness:.95}),Ft=ct.R,we=ct.y-ct.h/2,Ze=ct.y+ct.h/2;ut.userData.metre=!0,z.box(.84,.09,.84,qt,[0,.045,0],[0,0,0],{r:.02,k:1}),z.lathe([[.29,.09],[.29,.2],[.272,.225],[.262,.235],[.262,.262],[.24,.272]],Xt,[0,0,0],[0,0,0],48),z.cyl(Ft,Ft,we-.262,ut,[0,(we+.262)/2,0],[0,0,0],56,!0),z.cyl(Ft,Ft,1.325-Ze,ut,[0,(1.325+Ze)/2,0],[0,0,0],56,!0),z.add(new Xn(Ft,Ft,ct.h,48,1,!0,ct.a,Math.PI*2-ct.a*2),ut,[0,ct.y,0]),z.cyl(Ft-.05,Ft-.05,.5,Xt,[0,ct.y,-.03],[0,0,0],32,!0),z.cyl(Ft-.05,Ft-.05,.002,Xt,[0,1.3,0],[0,0,0],32);for(let k of[.4,1.045,1.285])z.torus(Ft+.001,.009,ut,[0,k,0],[Math.PI/2,0,0],56);z.lathe([[Ft,1.3],[.262,1.315],[.27,1.335],[.27,1.352],[.302,1.366],[.316,1.378],[.318,1.398],[.306,1.41],[.26,1.435],[.16,1.468],[.05,1.486],[0,1.488]],ut,[0,0,0],[0,0,0],56);for(let k=0;k<40;k++){let ht=k/40*6.283;z.box(.022,.022,.024,ut,[Math.sin(ht)*.286,1.35,Math.cos(ht)*.286],[0,ht,0],{r:.003,k:2})}let zi=(k,ht,It)=>{let dt=[];for(let Lt=0;Lt<=16;Lt++){let ne=-ct.a+Lt/16*ct.a*2;dt.push([Math.sin(ne)*k,ht,Math.cos(ne)*k])}z.tube(dt,It,ut,24,8)};zi(Ft+.004,Ze+.004,.008),zi(Ft+.004,we-.003,.008);for(let k of[-1,1])z.cyl(.008,.008,ct.h+.012,ut,[Math.sin(k*ct.a)*(Ft+.004),ct.y,Math.cos(ct.a)*(Ft+.004)],[0,0,0],8);let C=new Xn(Ft+.052,Ft+.052,.009,24,1,!1,-.5,1);z.add(C,ut,[0,Ze+.022,0],[0,0,0]),z.add(new Xn(Ft+.006,Ft+.052,.026,24,1,!0,-.5,1),ut,[0,Ze+.036,0]),z.add(new Xn(Ft+.008,Ft+.008,.5,24,1,!0,-.52,1.04),ut,[0,.7,0]);for(let k of[.45,.95])z.add(new Xn(Ft+.012,Ft+.012,.014,24,1,!1,-.52,1.04),ut,[0,k,0]);for(let k of[-1,1])z.box(.012,.5,.014,ut,[Math.sin(k*.52)*(Ft+.006),.7,Math.cos(.52)*(Ft+.006)],[0,k*.52,0],{r:.003});for(let k of[.53,.87])z.cyl(.009,.009,.055,ut,[Math.sin(.53)*(Ft+.014),k,Math.cos(.53)*(Ft+.014)],[0,0,0],10);z.box(.028,.034,.012,p,[Math.sin(-.42)*(Ft+.018),.7,Math.cos(.42)*(Ft+.018)],[0,-.42,0],{r:.003}),z.torus(.01,.0022,g,[Math.sin(-.42)*(Ft+.018),.722,Math.cos(.42)*(Ft+.018)],[0,-.42,0],14),z.build(ee),bn(ee,0,0,.092,.86,.86,.65),bn(ee,0,0,.003,1.3,1.3,.7);let G=(k,ht,It,dt,Lt,ne={})=>{let ce=new Te(new Xn(k,k,It,24,1,!0,-dt,dt*2),Ae({map:Lt,transparent:!0,roughness:.6,...ne}));ce.position.y=ht,ce.receiveShadow=!0,ee.add(ce)},J=(k,ht,It,dt,Lt)=>{k.font=It,k.textAlign="center",k.textBaseline="middle",k.fillStyle="rgba(60,4,2,.85)",k.fillText(ht,dt+2,Lt+3),k.fillStyle="rgba(255,150,130,.55)",k.fillText(ht,dt-1,Lt-2),k.fillStyle="rgba(196,38,30,.95)",k.fillText(ht,dt,Lt)};G(Ft+.0022,.998,.072,.66,an(1024,224,(k,ht,It)=>{k.textAlign="center",k.textBaseline="middle",k.fillStyle="rgba(243,222,176,.93)",k.font='118px "Tiro Devanagari Hindi"',k.fillText("चिट्ठियाँ",ht*.27,It*.54),k.font='700 112px "Courier Prime"',k.fillText("LETTERS",ht*.7,It*.54),k.globalCompositeOperation="destination-out";for(let dt=0;dt<500;dt++)k.globalAlpha=Rt()*.8,k.fillRect(Rt()*ht,Rt()*It,1+Rt()*5,1+Rt()*4)})),G(Ft+.0105,.84,.15,.2,an(300,440,(k,ht,It)=>{k.fillStyle="#3a2a1c",k.fillRect(0,0,ht,It),k.fillStyle="#eee3c4",k.fillRect(14,14,ht-28,It-28),k.fillStyle="#33271b",k.textAlign="center",k.font='44px "Tiro Devanagari Hindi"',k.fillText("अगली",ht/2,84),k.fillText("निकासी",ht/2,134),k.font='700 76px "Courier Prime"',k.fillStyle="#8c2419",k.fillText("4:30",ht/2,226),k.fillStyle="rgba(51,39,27,.6)";for(let dt=0;dt<7;dt++)k.fillRect(44,270+dt*20,ht-88-Rt()*60,4)}),{transparent:!1}),G(Ft+.0095,.62,.13,.28,an(320,280,(k,ht,It)=>{k.lineWidth=9;for(let[dt,Lt]of[[4,"rgba(60,4,2,.8)"],[-2,"rgba(255,150,130,.45)"],[0,"rgba(200,44,34,.95)"]])k.strokeStyle=Lt,k.beginPath(),k.arc(ht*.3,It*.62+dt,46,0,7),k.stroke(),k.beginPath(),k.arc(ht*.7,It*.62+dt,46,0,7),k.stroke(),k.beginPath(),k.moveTo(ht*.3,It*.62+dt),k.lineTo(ht*.44,It*.34+dt),k.lineTo(ht*.62,It*.34+dt),k.lineTo(ht*.48,It*.62+dt),k.closePath(),k.moveTo(ht*.7,It*.62+dt),k.lineTo(ht*.6,It*.22+dt),k.lineTo(ht*.7,It*.2+dt),k.moveTo(ht*.36,It*.27+dt),k.lineTo(ht*.48,It*.27+dt),k.stroke()})),ve=new Ue,ve.position.set(0,Ze-.002,Ft-.03),ee.add(ve);let Z=new Te(new en(.204,ct.h-.002,.004),Ae({color:6033420,roughness:.6,metalness:.3}));Z.position.y=-ct.h/2,Z.castShadow=!0,ve.add(Z)}await t();let Ht=new za(16762500,7.6),Bt=Se(-.3,.9,-.4);Ht.position.copy(Bt).addScaledVector(po,-6),Ht.target.position.copy(Bt),n.add(Ht,Ht.target),Ht.castShadow=!0,Object.assign(Ht.shadow.camera,{left:-4.2,right:4.2,top:2.6,bottom:-2.6,near:.5,far:14}),Ht.shadow.mapSize.setScalar(i?1024:2048),Ht.shadow.bias=-6e-4,Ht.shadow.normalBias=.012,Ht.shadow.radius=3.5,n.add(new ka(16642268,8018496,1.15));let be=new Xr(16772303,3,7,1.6);be.position.set(.7,2.3,1.7),n.add(be);let _n=new Xr(16758118,2.6,5,1.7);_n.position.set(-1.2,.55,-.6),n.add(_n);let Ai=new Xr(16765594,2.4,4,1.7);Ai.position.set(2.2,1.75,-1.35),n.add(Ai),await t();let Mo=[];{let z=[],wt=[],ut=[];for(let Ze=0;Ze<10;Ze++){let zi=tt-K/2+(Ze+.5)*K/10,C=z.length/3;for(let[G,J]of[[Y.y0,0],[Y.y1+.1,0],[Y.y0,1],[Y.y1+.1,1]])z.push(I+po.x*5.2*J,G+po.y*5.2*J,zi+po.z*5.2*J),wt.push(J,(G-Y.y0)/(Y.y1+.1-Y.y0));ut.push(C,C+1,C+2,C+1,C+3,C+2)}let qt=new $e;qt.setAttribute("position",new Me(z,3)),qt.setAttribute("uv",new Me(wt,2)),qt.setIndex(ut);let Ft=new qn({transparent:!0,depthWrite:!1,side:qe,blending:wr,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; varying vec3 p; void main(){ v=uv; p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; varying vec3 p; uniform float t; float n(vec3 q){ return sin(q.x*2.1+t*.13)*sin(q.y*3.3-t*.09+q.z)*.5+.5; } void main(){ float a=smoothstep(0.,.08,v.y)*smoothstep(1.,.86,v.y)*smoothstep(1.,.15,v.x)*smoothstep(0.,.03,v.x); float s=.72+.28*sin(v.y*38.+p.z*3.); gl_FragColor=vec4(vec3(1.,.76,.42)*a*(.55+.45*n(p))*s*.075,1.); }"}),we=new Te(qt,Ft);we.frustumCulled=!1,we.renderOrder=5,n.add(we),Mo.push(we)}let Sa=i?160:420,So=new Float32Array(Sa*3),Ll=new Float32Array(Sa);for(let z=0;z<Sa;z++)So[z*3]=-2.3+Rt()*4.1,So[z*3+1]=.4+Rt()*2,So[z*3+2]=-1.5+Rt()*2.8,Ll[z]=Rt();let bo=new $e;bo.setAttribute("position",new ze(So,3)),bo.setAttribute("s",new ze(Ll,1));let Ur=new qn({transparent:!0,depthWrite:!1,blending:wr,uniforms:{t:{value:0},px:{value:800}},vertexShader:`attribute float s; uniform float t,px; varying float a; void main(){ vec3 p=position; float k=s*6.28; p+=vec3(sin(t*.11+k)*.16+sin(t*.31+k*3.)*.03, mod(s*7.-t*.008*(.4+s),1.)*.5-.25+sin(t*.23+k*2.)*.05, cos(t*.09+k)*.16);
    float r=(p.x+2.5)/${po.x.toFixed(4)}; vec2 w=vec2(p.y-(${po.y.toFixed(4)})*r, p.z-(${po.z.toFixed(4)})*r); float b=smoothstep(.95,1.1,w.x)*smoothstep(2.5,2.3,w.x)*smoothstep(-1.66,-1.5,w.y)*smoothstep(-.28,-.42,w.y);
    a=(.05+.95*b)*(.35+.65*fract(s*13.))*(.7+.3*sin(t*(.6+s)+k)); vec4 m=modelViewMatrix*vec4(p,1.); a*=smoothstep(.25,.8,-m.z); gl_Position=projectionMatrix*m; gl_PointSize=min(9., px*(.0035+.005*fract(s*29.))/-m.z); }`,fragmentShader:"varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.86,.62)*smoothstep(.5,.05,d)*a*.75,1.); }"}),zs=new La(bo,Ur);zs.frustumCulled=!1,zs.renderOrder=6,n.add(zs);let Dl=new qn({transparent:!0,depthWrite:!1,side:qe,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v=uv; vec3 p=position; p.x+=sin(uv.y*6.+t*.9)*.012*uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; void main(){ float x=abs(v.x-.5+sin(v.y*7.-t*1.1)*.12*v.y)*2.; float a=smoothstep(.75,.0,x)*smoothstep(0.,.15,v.y)*smoothstep(1.,.25,v.y)*(.6+.4*sin(v.y*11.-t*1.6)); gl_FragColor=vec4(1.,.95,.85,a*.13); }"}),To=new Te(new Pe(.06,.17,1,12),Dl);To.position.set(bt.x,ae+.165,bt.z),n.add(To);let fs=null;try{fs=await kv(n,"people.bin"+e,{std:Ae,mDesk:o,blob:bn,step:t})}catch{}return{scene:n,tw:Wt,tv:Pt,rack:st,folk:fs,things:Dt,pad:L,stamp:F,stampHome:it,stampBlob:vt,pb:ee,slot:ct,slotFlap:ve,sun:Ht,shafts:Mo,dust:zs,fan:Ut,steam:To,tick(z,wt,ut){ut||(Ut.userData.spin.rotation.y-=wt*2.1,Mo[0].material.uniforms.t.value=Ur.uniforms.t.value=Dl.uniforms.t.value=z);let Xt=new Date,qt=Xt.getSeconds()+0,Ft=Xt.getMinutes()+qt/60,we=Xt.getHours()%12+Ft/60;Nt[0].rotation.z=-we/6*Math.PI,Nt[1].rotation.z=-Ft/30*Math.PI,Nt[2].rotation.z=-qt/30*Math.PI,Dt.tick(z,wt,ut),fs&&!ut&&fs.tick(z),Wt.tick(wt),Pt.tick(z)}}}var Vn=i=>new un({roughness:.8,metalness:0,envMapIntensity:.7,...i});function Hv(i){rs(777);let t=new vs;t.background=new le(4867128),t.fog=new Pa(13483420,5,16);let e=lo([226,219,196],[198,184,150],[160,152,130]),n=lo([132,163,160],[108,136,132],[214,204,178]),r=Vn({map:e.map,bumpMap:e.bump,bumpScale:1.5,roughness:.95}),s=Vn({map:n.map,bumpMap:n.bump,bumpScale:1.3,roughness:.8}),a=512,o=Zn(a,3,5),l=Zn(a,30,3),c=new Uint8Array(a*a),h=Oi(a,mt=>{let U=.84+o[mt]*.25+(l[mt]-.5)*.1,te=_i(.58,.8,o[mt])*.28;return c[mt]=70+l[mt]*60+o[mt]*60,[ti(134,168,te)*U,ti(58,104,te)*U,ti(42,80,te)*U]}),u=Vn({map:An(h),roughnessMap:An(Oi(a,mt=>[c[mt],c[mt],c[mt]]),{srgb:!1}),roughness:1,envMapIntensity:.9}),f=Vn({color:3090982,roughness:.55}),d=Sl([44,82,86],[84,126,124],[150,124,88],.34),m=Vn({map:d.map,bumpMap:d.bump,bumpScale:1.6,roughness:.72}),x=Vn({color:923156,roughness:1}),p=Sl([72,42,24],[128,82,48],[164,122,80],.2),g=Vn({map:p.map,bumpMap:p.bump,roughness:.62}),v=Vn({color:2828324,roughness:.55,metalness:.7}),S=Vn({color:12028478,roughness:.32,metalness:.9,envMapIntensity:1.2}),M=Vn({color:10255436,roughness:1}),w=Vn({color:7225120,roughness:.6}),b=Vn({color:3809556,roughness:.7}),_=new Nn({color:new le(1.15,.98,.7),fog:!1});_.userData.noCast=!0;let y=new Qe,P=-2.4,A=2.4,E=4,T=3,I=.52,D=2.08,N=er([[P,0],[A,0],[A,T],[P,T]]),O=new Ci;O.moveTo(-I-.02,0),O.lineTo(I+.02,0),O.lineTo(I+.02,D+.46),O.lineTo(-I-.02,D+.46),O.closePath(),N.holes.push(O),y.extrude(N,.22,r,[0,0,-.24],[0,0,0],{k:.42});let H=(mt,U,te,Jt,pe,Tt)=>y.add(uo(new Pe(mt,U),Tt),te,Jt,pe);H(E+.3,T,r,[P,T/2,E/2],[0,Math.PI/2,0],.42),H(E+.3,T,r,[A,T/2,E/2],[0,-Math.PI/2,0],.42),H(A-P,E+.3,r,[0,T,E/2],[Math.PI/2,0,0],.3),H(A-P,E+1.2,u,[0,0,E/2-.55],[-Math.PI/2,0,0],.55);let Y=1;for(let mt of[-1,1])H(A-I-.14,Y,s,[mt*(A+I+.14)/2,Y/2,-.016],[0,0,0],.5),y.box(A-I-.14,.018,.012,g,[mt*(A+I+.14)/2,Y,-.012]),H(E,Y,s,[mt*(A-.004),Y/2,E/2],[0,-mt*Math.PI/2,0],.5),y.box(A-I-.14,.1,.014,f,[mt*(A+I+.14)/2,.05,-.012]);for(let mt of[.72,.78])y.box(A-P,6e-4,mt===.72?.012:.035,f,[0,6e-4,mt+.62]);for(let mt of[-1,1])y.box(.11,D+.52,.16,g,[mt*(I+.055),(D+.52)/2,-.03],[0,0,0],{r:.012,k:1});y.box(I*2+.32,.12,.18,g,[0,D+.52,-.03],[0,0,0],{r:.014}),y.box(I*2,.07,.12,g,[0,D+.035,-.03]);let B=.018;for(let mt of[-1,1]){y.box(I-.002,D-B,.006,x,[mt*I/2,(D+B)/2,-.074]);for(let U=0;U<4;U++)y.box(I/4-.004,D-B,.034,m,[mt*(I/8+U*I/4),(D+B)/2,-.05],[0,0,0],{r:.004,k:1.1});for(let U of[.22,1.02,1.86]){y.box(I-.03,.11,.022,m,[mt*I/2,U,-.026],[0,0,0],{r:.006,k:1.1});for(let te=0;te<4;te++)y.sphere(.009,v,[mt*(.07+te*.125),U,-.013],[1,1,.6],8)}y.torus(.036,.006,v,[mt*.075,1.09,0],[.12,0,0],24),y.sphere(.014,v,[mt*.075,1.127,-.01],1,10)}y.box(.03,D-B,.012,m,[0,(D+B)/2,-.024],[0,0,0],{r:.003}),y.cyl(.008,.008,.3,v,[.03,1.42,-.008],[0,0,Math.PI/2],10);for(let mt of[-.09,.02,.14])y.torus(.012,.003,v,[mt,1.42,-.008],[0,Math.PI/2,0],12);for(let mt=1;mt<10;mt++)y.cyl(.007,.007,.4,v,[-I+mt*I/5,D+.27,-.05],[0,0,0],6);let W=new Te(new Pe(2.4,3),_);W.position.set(0,1.4,-.9),t.add(W);let tt=new Te(new Pe(1.1,.55),new Nn({map:an(128,64,(mt,U,te)=>{let Jt=mt.createLinearGradient(0,0,0,te);Jt.addColorStop(0,"rgba(255,226,170,.95)"),Jt.addColorStop(.18,"rgba(255,214,150,.42)"),Jt.addColorStop(1,"rgba(255,210,140,0)"),mt.fillStyle=Jt,mt.fillRect(0,0,U,te),mt.globalCompositeOperation="destination-in";let pe=mt.createLinearGradient(0,0,U,0);pe.addColorStop(0,"rgba(0,0,0,0)"),pe.addColorStop(.12,"#000"),pe.addColorStop(.88,"#000"),pe.addColorStop(1,"rgba(0,0,0,0)"),mt.fillStyle=pe,mt.fillRect(0,0,U,te)}),transparent:!0,depthWrite:!1,blending:wr,opacity:.55}));tt.rotation.x=-Math.PI/2,tt.position.set(0,.0012,.235),t.add(tt);let K=er([[-.036,-.115],[-.046,-.02,-.04,.03],[-.052,.11,-.012,.128],[.04,.125,.04,.06],[.036,-.01,.034,-.115],[0,-.15,-.036,-.115]]);for(let[mt,U,te,Jt]of[[.8,.34,.16,1],[.915,.37,.06,-1]]){let pe=new Fa(K,{depth:.012,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2});if(Jt<0){pe.scale(-1,1,1);let oe=pe.attributes.position;for(let L=0;L<oe.count;L+=3)for(let R of["position","normal","uv"]){let $=pe.attributes[R],ft=$.itemSize;for(let at=0;at<ft;at++){let bt=$.array[(L+1)*ft+at];$.array[(L+1)*ft+at]=$.array[(L+2)*ft+at],$.array[(L+2)*ft+at]=bt}}}y.add(pe,w,[mt,.004,U],[-Math.PI/2,0,te]);let Tt=Math.cos(te),me=Math.sin(te),Yt=(oe,L,R)=>[mt+oe*Tt-R*me,L,U-oe*me-R*Tt];y.tube([Yt(-.04,.016,.02),Yt(-.028,.042,.048),Yt(.002,.05,.062),Yt(.028,.04,.046),Yt(.036,.016,.02)],.009,b,20,8),y.tube([Yt(0,.048,.062),Yt(-.006,.036,.088),Yt(-.012,.016,.1)],.004,b,10,6)}let _t=Vn({color:10769711,roughness:.95}),X=Vn({color:3810842,roughness:1}),et=Vn({color:5995836,roughness:.8,side:qe}),lt=Vn({color:6115632,roughness:1}),gt=-.92,Q=.3;y.lathe([[0,0],[.095,0],[.13,.17],[.128,.178],[.15,.18],[.152,.218],[.136,.22],[.126,.19],[0,.19]],_t,[gt,0,Q],[0,0,0],32),y.cyl(.125,.125,.004,X,[gt,.195,Q]);let Ct=er([[0,0],[.013,.012,0,.04],[-.013,.012,0,0]]),de=new $s(Ct,4);for(let mt=0;mt<20;mt++){let U=mt*2.4,te=.02+Rt()*.055,Jt=.2+Rt()*.22,pe=gt+Math.cos(U)*te*1.6,Tt=Q+Math.sin(U)*te*1.6;y.tube([[gt+Math.cos(U)*te*.4,.19,Q+Math.sin(U)*te*.4],[gt+Math.cos(U)*te,.19+Jt*.5,Q+Math.sin(U)*te],[pe,.19+Jt,Tt]],.0022,lt,6,4);for(let me=0;me<9;me++){let Yt=.35+me/9*.68;y.add(de,et,[gt+Math.cos(U)*te*(.4+Yt*1.2),.19+Jt*Yt,Q+Math.sin(U)*te*(.4+Yt*1.2)],[Rt()*1.1-.9,me*2.4+mt,Rt()*.8-.4],1.35+Rt()*.8)}}y.lathe([[0,0],[.028,0],[.03,.006],[.022,.012],[.05,.04],[.058,.068],[.046,.098],[.03,.108],[.032,.116],[.046,.126],[.044,.128],[.028,.118],[0,.112]],S,[-.66,0,.22],[0,0,0],36),y.box(.46,.05,.02,g,[1.12,1.62,-.008],[0,0,0],{r:.006});for(let mt=0;mt<3;mt++)y.tube([[.96+mt*.16,1.62,0],[.96+mt*.16,1.605,.03],[.96+mt*.16,1.63,.045]],.004,v,10,6);let Ot=Vn({color:12158282,roughness:1});y.lathe([[0,0],[.1,.01],[.13,.08],[.12,.22],[.06,.34],[.02,.4]],Ot,[.98,1.17,.045],[0,0,0],14),y.tube([[.95,1.55,.035],[.96,1.61,.035],[1,1.55,.035]],.005,Ot,10,6),y.lathe([[0,0],[.005,.03],[.022,.12],[.026,.4],[.012,.56],[.005,.6]],Vn({color:2369067,roughness:.8}),[1.28,1.03,.045],[0,0,0],10),y.build(t),bn(t,.86,.36,.0018,.36,.42,.5),bn(t,gt,Q,.002,.52,.52,.65),bn(t,-.66,.22,.002,.2,.2,.55),bn(t,0,-.02,9e-4,1.7,.22,.35);let re=Se(-.55,-.62,-.42).normalize(),Vt=new za(16769200,5.2),nt=Se(0,.3,.3);Vt.position.copy(nt).addScaledVector(re,-5),Vt.target.position.copy(nt),t.add(Vt,Vt.target),Vt.castShadow=!0,Object.assign(Vt.shadow.camera,{left:-2.2,right:2.2,top:2.2,bottom:-2.2,near:1.3,far:9}),Vt.shadow.mapSize.setScalar(i?1024:2048),Vt.shadow.bias=-5e-4,Vt.shadow.normalBias=.01,Vt.shadow.radius=4;{let mt=new Qe,U=Vn({color:0});U.side=qe;let te=er([[-4,-4],[4,-4],[4,4],[-4,4]]),Jt=new Ci;Jt.moveTo(-.62,-.72),Jt.lineTo(.62,-.72),Jt.lineTo(.62,.72),Jt.lineTo(-.62,.72),Jt.closePath(),te.holes.push(Jt);let pe=new Ue;mt.add(new $s(te),U);for(let me=1;me<5;me++)mt.box(.022,1.5,.01,U,[-.62+me*.248,0,0]);mt.box(1.3,.03,.01,U,[0,.1,0]);let Tt=mt.build(pe);for(let me of Tt)me.material.colorWrite=!1,me.material.depthWrite=!1;pe.position.copy(nt).addScaledVector(re,-3.6),pe.lookAt(Vt.position),t.add(pe)}t.add(new ka(15397098,9067068,1.5));let yt=new Xr(16773336,3.2,7,1.6);yt.position.set(.2,2.2,2.4),t.add(yt);let St=new Xr(16768160,.5,2.4,1.2);St.position.set(0,.55,.75),t.add(St);let j=i?60:150,q=new Float32Array(j*3),pt=new Float32Array(j);for(let mt=0;mt<j;mt++)q[mt*3]=Rt()*2.6-1,q[mt*3+1]=.1+Rt()*1.9,q[mt*3+2]=.1+Rt()*1.4,pt[mt]=Rt();let xt=new $e;xt.setAttribute("position",new ze(q,3)),xt.setAttribute("s",new ze(pt,1));let ie=new qn({transparent:!0,depthWrite:!1,blending:wr,uniforms:{t:{value:0},px:{value:800}},vertexShader:"attribute float s; uniform float t,px; varying float a; void main(){ vec3 p=position; float k=s*6.28; p+=vec3(sin(t*.1+k)*.14, sin(t*.13+k*2.)*.1, cos(t*.08+k)*.12); a=(.35+.65*fract(s*13.))*(.6+.4*sin(t*(.5+s)+k)); vec4 m=modelViewMatrix*vec4(p,1.); a*=smoothstep(.4,1.,-m.z); gl_Position=projectionMatrix*m; gl_PointSize=min(8.,px*(.003+.004*fract(s*29.))/-m.z); }",fragmentShader:"varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.93,.78)*smoothstep(.5,.05,d)*a*.38,1.); }"}),jt=new La(xt,ie);return jt.frustumCulled=!1,t.add(jt),{scene:t,sun:Vt,dust:jt,shafts:[],tick(mt,U,te){te||(ie.uniforms.t.value=mt)}}}var d3=i=>{let t=e=>Math.round(255*(e<=.0031308?e*12.92:1.055*e**.4166666666666667-.055));return`rgb(${i.map(t).join()})`};function Um(i){let t=xi(1080,1920),e=t.getContext("2d"),n=e.createLinearGradient(0,0,1080,1920);n.addColorStop(0,"#f4e9d2"),n.addColorStop(1,"#e2cfa8"),$t.paper&&(n.addColorStop(0,"#d9c19a"),n.addColorStop(1,"#b8966a")),e.fillStyle=n,e.fillRect(0,0,1080,1920);for(let g=0;g<9e3;g++)e.fillStyle=`rgba(110,78,40,${Math.random()*.05})`,e.fillRect(Math.random()*1080,Math.random()*1920,1+Math.random()*2,1+Math.random()*2);let r=$t.flaps?4250:5150,s=$t.fold?se+Cn:se,a=$t.flaps?-Rn:0,o=g=>540+g*r,l=$t.flaps?250+Rn*r:960-s*r/2,c=g=>l+g*r,h=new Path2D;$t.flaps?(h.moveTo(o(-Zt/2),c(se+Cn)),h.lineTo(o(Zt/2),c(se+Cn)),h.lineTo(o(Zt/2),c(se-.005)),h.lineTo(o(Zt/2+tr),c(se-.018)),h.lineTo(o(Zt/2+tr),c(.018)),h.lineTo(o(Zt/2),c(.005)),h.lineTo(o(Zt/2),c(0)),h.lineTo(o(.0105),c(-Rn*.955)),h.quadraticCurveTo(o(0),c(-Rn*1.02),o(-.0105),c(-Rn*.955)),h.lineTo(o(-Zt/2),c(0)),h.lineTo(o(-Zt/2),c(.005)),h.lineTo(o(-Zt/2-tr),c(.018)),h.lineTo(o(-Zt/2-tr),c(se-.018)),h.lineTo(o(-Zt/2),c(se-.005)),h.closePath()):h.rect(o(-Zt/2),c(0),Zt*r,s*r);let u=$t.paper?d3($t.paper):"#accfd9";e.save(),e.shadowColor="rgba(70,44,18,.45)",e.shadowBlur=46,e.shadowOffsetY=22,e.fillStyle=u,e.fill(h),e.restore(),e.save(),e.clip(h),e.imageSmoothingQuality="high",$t.paper&&(e.globalCompositeOperation="soft-light",e.globalAlpha=.55),e.drawImage(wv(),o(-Zt/2-tr),c(-Rn),(Zt+2*tr)*r,(se+Cn+Rn)*r),e.globalCompositeOperation="source-over",e.globalAlpha=1,$t.paper||(e.fillStyle="rgba(216,216,200,.27)",e.fillRect(0,0,1080,1920));let f=(g,v)=>{let S=e.createLinearGradient(0,c(g)-26,0,c(g)+26);S.addColorStop(0,"rgba(40,70,84,0)"),S.addColorStop(.48,`rgba(40,70,84,${v})`),S.addColorStop(.52,`rgba(255,255,255,${v*1.3})`),S.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=S,e.fillRect(o(-Zt/2),c(g)-26,Zt*r,52)};$t.flaps&&f(0,.16),$t.fold&&f(se,.12),e.restore();let d=xi(Zt*r,(se+Cn)*r),m=d.getContext("2d");Im(m,Zt*r,i.day),td(m,is(i.text),{ox:Lr*r,oy:Ds*r,cw:ga*r,lh:Us*r}),e.drawImage(d,o(-Zt/2),c(0)),e.textAlign="center",e.fillStyle=$t.paper?"#3f2614":"#5b3b22",e.font='58px "Tiro Devanagari Hindi"';let x=(i.to||"Dost")+" ke naam";e.fillText(x,540,$t.flaps?150:c(a)-80,960);let p=c(s)+110;return i.from&&(e.font='40px "Tiro Devanagari Hindi"',e.fillText(`— ${i.from}${i.fromPlace?", "+i.fromPlace:""}`,540,p,960)),e.globalAlpha=.8,e.font='30px "Tiro Devanagari Hindi"',e.fillText("चिट्ठी  ·  nishtek.in/chitthi",540,1838),t}var At=i=>document.querySelector(i),_e=(...i)=>new V(...i),Qv=new URLSearchParams(location.search),hs=matchMedia("(prefers-reduced-motion: reduce)"),yd=matchMedia("(pointer: coarse)").matches,uh=yd||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,jv="?v=5",Jn=window.__gate||null;Ir.size=uh?.6:1;Ir.aniso=uh?4:8;var xe="load",_r=null,He,kt,ri,rt,Gt=null,Fm=null,Bi=null,go=null,Ln=is(""),Ye=null,Pn=4,Om={},lh="",Ie=Object.assign({to:"",place:"",pin:"",from:"",fromPlace:"",text:"",kind:0,texts:{}},vl("draft",{})||{});Ie.kind=fa(Ie.kind);Ie.texts=Object.assign({},Ie.texts);wi.ticker.lagSmoothing(100,34);var Re=At("#ta"),ki=At("#c"),Gv,ks=(i,t=2600)=>{let e=At("#toast");e.textContent=i,e.classList.add("on"),clearTimeout(Gv),Gv=setTimeout(()=>e.classList.remove("on"),t)};function pn(i){document.querySelectorAll(".p").forEach(t=>t.classList.toggle("on",t.dataset.p===i)),ya()}function on(i){xe=i,document.body.dataset.s=i,At("#brand").style.opacity=["sealed","read","write"].includes(i)?0:1,At("#bSent").hidden=!(i==="home"&&vl("sent",[]).length),At("#bTv").hidden=i!=="home"}var El=i=>{At("#bar").style.width=i+"%"},_o=()=>new Promise(i=>{let t=0,e=()=>{t||(t=1,i())};requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,120)}),dn={t:0,b:0,l:0,r:0};function ya(){let i=document.querySelector(".p.on"),t=Md(),n=(t?0:30)+10;i&&(n=i.offsetHeight+(innerWidth>=900?40:30)*(t?.3:1)+14),dn.t=t?8:56,dn.b=n,i&&i.dataset.p==="tv"&&innerHeight<481&&(dn.t=6,dn.b=8)}var Ma=innerWidth,vi=innerHeight,ch=1,gr=0,Dr=()=>Ma<vi||Ma<600;function Md(){let i=window.visualViewport;if(!i||i.scale>1.05)return 0;let t=innerHeight-i.height-i.offsetTop;return t>90?t:0}function Jm(){let i=Md();document.documentElement.style.setProperty("--kb",i+"px"),document.body.classList.toggle("kb",i>0),At("#ui").style.transform=i?`translateY(${-(i-24)}px)`:"",At("#ta").style.bottom=i+"px";let t=innerWidth,e=innerHeight-i;Ma=t,vi=e,He&&(He.setPixelRatio(ch),He.setSize(t,e),kt.size(t,e)),ya(),Pn=2}var Hm=()=>Math.min(devicePixelRatio||1,2),Vv=!1;function yi(i){return new Promise(t=>{let e=wi.timeline({onComplete:()=>{_r===e&&(_r=null),kt.fast&&(kt.fast=!1,kt.vel.set(0,0,0),kt.wv.set(0,0,0)),nm(!1),At("#skip").classList.remove("on"),t()}});_r=e,i(e),hs.matches&&e.timeScale(2.2),e.duration()>3.2&&!Vv&&setTimeout(()=>{_r===e&&(Vv=!0,At("#skip").classList.add("on"),setTimeout(()=>At("#skip").classList.remove("on"),3200))},1100)})}var Km=()=>{_r&&_r.time()>.15&&(_r.timeScale(14),kt.fast=!0,nm(!0),At("#skip").classList.remove("on"))},xr=(i,t,e,n)=>{let r=t.clone().normalize().multiplyScalar(n==="in"?1:-1),s=e.clone().addScaledVector(r,-e.dot(r)).normalize(),a=new V().crossVectors(s,r);return{p:i.clone(),q:new Ve().setFromRotationMatrix(new ge().makeBasis(a,s,r))}},Sd=i=>{rt.group.position.copy(i.p),rt.group.quaternion.copy(i.q)};function Ei(i,t,{arc:e=0,curl:n=0,ease:r="sine.inOut",via:s=null}={}){let a={k:0},o=_e(),l,c,h;return h=wi.to(a,{k:1,duration:t,ease:r,onStart:()=>{o.copy(Gm).clampLength(0,kt.fast?0:1.2),l={p:rt.group.position.clone(),q:rt.group.quaternion.clone()},c=typeof i=="function"?i():i,l.q.dot(c.q)<0&&c.q.set(-c.q.x,-c.q.y,-c.q.z,-c.q.w)},onUpdate:()=>{if(!l)return;let u=a.k,f=Math.sin(Math.PI*u);rt.group.position.lerpVectors(l.p,c.p,u),rt.group.position.y+=f*e;let d=h.time();rt.group.position.addScaledVector(o,d*Math.exp(-d/.2)*(1-u)),s&&rt.group.position.addScaledVector(s,f),rt.group.quaternion.slerpQuaternions(l.q,c.q,u),n&&(rt.st.curl=n*f),Pn=2}})}var Gm=_e(),Wv=_e(),Xv=null,p3=i=>{let t=rt.group;t.parent!==Xv||i<.001?(Xv=t.parent,Gm.set(0,0,0)):Gm.lerp(_e().copy(t.position).sub(Wv).divideScalar(i),Math.min(1,i*40)),Wv.copy(t.position)},nr=_e(0,1,0),ni=i=>_e(0,Math.sin(i),Math.cos(i)),Cl=.62,pd=_e(0,ae+.36,.3),md=(i=0)=>{let t=Gt.rack,e=t.up();return xr(t.top(Gn).addScaledVector(e,i-se/2),t.normal(),e,"out")},m3=()=>xr(pd,ni(Cl),nr,"in"),Bm=()=>xr(pd,ni(Cl),nr,"out"),ty=()=>xr(_e(0,ae+.0045,.305),nr,_e(.035,0,-1),"out"),Vm=(i=0,t=0,e=0)=>Gt.pb.localToWorld(_e(i,Gt.slot.y+t,Gt.slot.R+e)),Wm=()=>_e(0,0,1).applyQuaternion(Gt.pb.quaternion);function ey(i){let t=Wm(),e=Math.max(0,1-i*3.2),n=.62*e,r=nr.clone().multiplyScalar(Math.cos(n)).addScaledVector(t,Math.sin(n));return xr(Vm(0,-.002-.035*e,.165-i*.3),r,t.clone().negate(),"out")}var je={home:()=>Dr()?kt.look(_e(.02,1.72,2.35),_e(.02,1.14,-.5)):kt.look(_e(.16,1.56,2.72),_e(-.1,1.06,-.5)),machine:()=>kt.frame({c:_e(-.02,ae+.16,-.08),n:ni(.6),w:.52,h:.5}),write:()=>{let i=kt.scale(Zt*1.05,Yv()),t=Ma/i,e=Math.max(.25,Math.min(.92,1-(t-Zt)/(Zt*1))),n=Md()>0,r=n?.74:Dr()?.6:.68,s=(vi-dn.t-dn.b)/i,a=ni(Dr()?.4:.42),o=_e(0,Math.cos(.41),-Math.sin(.41)),l=Gt.tw.group.localToWorld(ei.clone());return l.x+=Xm*e,l.addScaledVector(o,(r-.5)*s),kt.frame({c:l,n:a,w:Zt*1.05,h:Yv()})},holdOpen:()=>kt.frame({c:pd.clone().addScaledVector(_e(0,Math.cos(Cl),-Math.sin(Cl)),qv()),n:ni(Cl),w:$t.flaps?.27:.22,h:Dr()||$t.fold?hh()-ny()+.014:.17}),hold:()=>kt.frame({c:pd,n:ni(Cl),w:Zt*1.1,h:se*1.16}),stamp:()=>kt.frame({c:_e(.092,ae+.012,.235),n:ni(1.08),w:.445,h:.3}),slot:()=>{let i=Wm().multiplyScalar(Math.cos(.42));return i.y=Math.sin(.42),kt.frame({c:Vm(0,-.045,.07),n:i,w:.36,h:.42})},receipt:()=>{let i=Wm().multiplyScalar(Math.cos(.16));return i.y=Math.sin(.16),kt.frame({c:Vm(0,-.066,.045),n:i,w:.165,h:.2})},door:()=>Dr()?kt.look(_e(.05,1.22,2.55),_e(0,.66,0)):kt.look(_e(.1,1.12,2.5),_e(0,.72,0)),floor:()=>kt.frame({c:_e(.02,.02,.52),n:ni(.98),w:.46,h:.5}),sealed:()=>kt.frame({c:xa,n:ni(.5),w:Zt*1.12,h:Dr()?.24:.19}),read:()=>{let i=iy();if(i)return kt.frame({c:xa.clone().addScaledVector(_e(0,Math.cos(.5),-Math.sin(.5)),se/2+.004-i/2-qm),n:ni(.5),w:Zt*1.05,h:i});let t=Dr(),e=qv();return $t.flaps?kt.frame({c:xa.clone().addScaledVector(_e(0,Math.cos(.5),-Math.sin(.5)),t?g3():e),n:ni(.5),w:Zt*(t?1.055:1.5),h:t?se+Cn+.008:.325}):kt.frame({c:xa.clone().addScaledVector(_e(0,Math.cos(.5),-Math.sin(.5)),e),n:ni(.5),w:Zt*(t?1.055:1.25),h:hh()+.012})},mote:()=>{let i=_e(0,0,1).applyQuaternion(rt.group.quaternion),t=_e(0,1,0).applyQuaternion(rt.group.quaternion),[e,n]=$t.mote;return kt.frame({c:rt.group.localToWorld(_e(0,se/2-e,0)),n:i,up:t,w:n,h:n})},tv:()=>{let i=Gt.tv.group;return kt.frame({c:i.localToWorld(_e(0,.815,Gt.tv.front)),n:_e(0,0,1).applyQuaternion(i.quaternion),w:Dr()?.615:.8,h:vi<481?.545:.56})},pileMote:()=>{let i=md(),t=Gt.rack.normal(),e=Gt.rack.up();return kt.frame({c:i.p.clone().addScaledVector(e,.022),n:t,up:e,w:.016,h:.016})},pick:()=>{let i=Gt.rack,t=i.normal().applyAxisAngle(nr,.1);return t.y+=.1,kt.frame({c:i.centre(),n:t,w:.335,h:vi<481?.335:Dr()?.4:.38})},walk:()=>{let i=je.home(),t=rh,e=Math.max(0,Math.min(1,(5.15-t)/(5.15-i.p.z))),n=e*e*(3-2*e);return{p:_e(i.p.x*n,Jn.eye+(i.p.y-Jn.eye)*n,t),q:new Ve().slerp(i.q,n)}}},xa=_e(-.12,1.24,.95),Xm=0,rh=9,ny=()=>$t.flaps?-Rn:0,hh=()=>$t.fold?se+Cn:se,qv=()=>se/2-(ny()+hh())/2,Yv=()=>Dr()?.1:Math.min(.255,(vi-dn.t-dn.b)/1950),qm=0,gd=1850,iy=()=>{let i=kt.scale(Zt*($t.flaps?1.5:1.25),$t.flaps?.325:hh()+.012);return Dr()||i>=gd?0:(vi-dn.t-dn.b)/gd},ry=i=>{let t=iy();qm=t?Math.max(0,Math.min(hh()+.008-t,qm+i)):0},g3=()=>{let i=kt.scale(Zt*1.055,se+Cn+.008),t=(vi-dn.t-dn.b)/i;return-Cn/2+Math.min(Rn,Math.max(0,t-se-Cn))/2},cs=null;function _3(){let n=new Pe(.088,.172,1,26),r=xi(528,1032),s=new un({map:An(r,{repeat:!1}),roughness:.95,side:qe,envMapIntensity:.5}),a=new Te(n,s);a.castShadow=!0,a.visible=!1,Gt.pb.add(a);let o=l=>{let c=n.attributes.position,h=.021;for(let u=0;u<=26;u++){let f=u/26*.172,d=l-(.172-f),m,x;if(d<=.012)m=0,x=d;else{let p=Math.min((d-.012)/h,1.5),g=d-.012-p*h;x=.012+h*Math.sin(p)+Math.cos(p)*g,m=-h*(1-Math.cos(p))-Math.sin(p)*g}for(let p=0;p<2;p++)c.setXYZ(u*2+p,(p-.5)*.088,Gt.slot.y-Gt.slot.h/2+.012+m,Gt.slot.R-.004+x)}c.needsUpdate=!0,n.computeVertexNormals(),Pn=2};return n.boundingSphere=new Ri(_e(0,1.1,.2),.5),{mesh:a,set:o,len:.172,draw(l){let c=r.getContext("2d"),h=528;c.fillStyle="#f1e6c8",c.fillRect(0,0,h,1032),rs(5);for(let d=0;d<2600;d++)c.fillStyle=`rgba(120,90,50,${Rt()*.1})`,c.fillRect(Rt()*h,Rt()*1032,3,2);c.fillStyle="#2b2119",c.textAlign="center",c.font='74px "Tiro Devanagari Hindi"',c.fillText("रसीद",h/2,262),c.font='700 27px "Courier Prime"',c.fillText("CHITTHI GHAR",h/2,306);let u=d=>{c.save(),c.setLineDash([9,8]),c.lineWidth=2,c.strokeStyle="rgba(43,33,25,.6)",c.beginPath(),c.moveTo(40,d),c.lineTo(h-40,d),c.stroke(),c.restore()};u(332);let f=(d,m,x)=>{c.font='30px "Tiro Devanagari Hindi"',c.textAlign="left",c.fillStyle="#5d4630",c.fillText(d,44,x),c.fillStyle="#1f1711",c.textAlign="right";let p=38;do c.font=`${p}px "Tiro Devanagari Hindi"`,p-=2;while(c.measureText(m).width>300&&p>16);c.fillText(m,h-44,x)};f("Kiske naam",l.to||"Dost",394),f("Kahan",l.place||"·",456),f("Kisne bheji",l.from||"·",518),f("Taareekh",Ml(l.day).join("-"),580),f("Daak kharch","Dosti",642),u(678),c.textAlign="center",c.fillStyle="#7f231b",c.font='44px "Tiro Devanagari Hindi"',c.fillText("Chitthi daal di gayi",h/2,750),c.fillStyle="#5d4630",c.font='29px "Tiro Devanagari Hindi"',c.fillText("Ab link bhejna baaki hai",h/2,798);for(let d=0;d<46;d++)c.fillStyle="#2b2119",c.fillRect(64+d*8.8,846,2+Rt()*5,70);s.map.needsUpdate=!0,He.initTexture(s.map)}}}function sy(i){if(Om[i])return Om[i];let t=new vs,e=i==="door",n=(o,l,c,h,u,f)=>{let d=new Te(new en(o,l,c),new Nn({color:new le(h).multiplyScalar(u),side:Bn}));return d.position.set(...f),t.add(d),d};n(10,6,10,e?9275254:8019002,.62,[0,1,0]);let r=(o,l,c,h,u)=>{let f=n(o,l,.1,c,h,u);return f.material.side=qe,f.lookAt(0,0,0),f};r(2.2,3,16767392,9,[-4.6,1.6,-1]),r(3,1.4,16771528,2.4,[2.6,2.6,4]),r(8,1,3810324,.5,[0,-1.6,4.5]),r(1.4,2.4,16769200,2.6,[4.6,1,-2]);let s=new sl(He),a=s.fromScene(t,.035).texture;return s.dispose(),Om[i]=a}function Ym(i,t){Bi=i,go=i.sun,i.scene.environment=sy(t),i.scene.environmentIntensity=t==="door"?.55:.62,He.shadowMap.needsUpdate=!0,Pn=6,wy()}var x3=null,Qm=()=>x3||=(async()=>{Gt=await zv(uh,_o,jv),cs=_3(),cs.set(0),Gt.scene.environment=sy("office"),Gt.scene.environmentIntensity=.62,us&&Gt.tw.anchor.add(us)})();async function ay(i,t){let e=null;rt.group.parent!==i.scene&&(e=rt.group.clone(),i.scene.add(e));try{await He.compileAsync(i.scene,ri)}catch{}let n=new Set;i.scene.traverse(r=>{for(let s of[].concat(r.material||[]))for(let a of["map","bumpMap","roughnessMap"])s[a]&&n.add(s[a])});for(let r of n)He.initTexture(r),t&&await _o();await v3(i,t?3:1e4),e&&i.scene.remove(e)}var _d=null;function v3(i,t){let e=[];i.scene.traverse(r=>{(r.isMesh||r.isPoints||r.isLine)&&![].concat(r.material).some(s=>s.visible===!1)&&e.push(r)});let n=(r,s)=>{let a=[];i.scene.traverse(c=>{if(c.isLight)return;a.push([c,c.visible,c.frustumCulled]);let h=c.isMesh||c.isPoints||c.isLine;c.visible=h&&!r.includes(c)?!!c.children.length&&c.children.some(u=>!u.isLight)&&r.some(u=>{for(let f=u.parent;f;f=f.parent)if(f===c)return!0;return!1}):!0,c.frustumCulled=!1});let o=He.getPixelRatio(),l=He.shadowMap.needsUpdate;He.shadowMap.needsUpdate=s,He.setViewport(0,0,8/o,8/o);try{He.render(i.scene,ri)}finally{He.setViewport(0,0,Ma,vi);for(let[c,h,u]of a)c.visible=h,c.frustumCulled=u;He.shadowMap.needsUpdate=l||s,Pn=Math.max(Pn,2)}};return t>999?(n(e,!0),Promise.resolve()):new Promise(r=>{let s=0;_d=()=>{if(xe!=="read"||s>=e.length){_d=null,xe==="read"&&n(e,!0),r();return}let a=e.slice(s,s+=t);n(a,!1)}})}var yo=new Set,mr=[],km=0,sh=-1,_a=0,Zm="",fn="",Os=0,us,xd=0;var fh=i=>i.i+"|"+i.s+"|"+i.line+"|"+i.x.toFixed(2),jm=()=>[Math.min(Re.selectionStart,Re.selectionEnd),Math.max(Re.selectionStart,Re.selectionEnd)],Pl=()=>Re.selectionDirection==="backward"?Re.selectionStart:Re.selectionEnd;function vd(){let i=jm(),t=Ln.glyphs.filter(e=>yo.has(fh(e)));rt.drawInside({glyphs:t},i[0]!==i[1]?i:null)}function oy(){let i=da(Re.value),t=Pl();if(i!==Re.value&&(t=da(Re.value.slice(0,t)).length),i!==fn){let r=0,s=Math.min(i.length,fn.length);for(;r<s&&i[r]===fn[r];)r++;let a=0;for(;a<s-r&&i[i.length-1-a]===fn[fn.length-1-a];)a++;let o=i.slice(0,r),l=i.slice(r,i.length-a),c=i.slice(i.length-a),h=vm(o,l,c);h!==l&&(i=o+h+c,t=r+h.length,fe("bell",{gain:.7})),At("#toast").classList.remove("on"),h!==l&&ks("Bas, kaagaz bhar gaya"),i!==Re.value&&(Re.value=i,Re.setSelectionRange(t,t));let u=is(i),f=yo,d=r+h.length,m=new Set,x=[],p=0;for(let M of u.glyphs){let w=fh(M);f.has(w)?m.add(w):M.i+M.s.length>r-12&&M.i<Math.max(d,t)?x.push(M):(m.add(w),p++)}let g=[...f].every(M=>m.has(M))&&!p;i.length<fn.length&&!x.length&&fe("space",{gain:.6}),Ln=u,yo=m,mr=x,fn=i,Ie.text=i,ly(),g||vd(),Os=0,xd=0;let v=u.pos[i.length],S=u.lines-(i?0:1);At("#left").textContent=Pr-S<=0?"aakhri line":`${Pr-S} line baaki`,At("#plain").textContent=i,At("#left").hidden=!(At("#bSample").hidden=!$t.sample||!!i)}let e=jm(),n=e[0]!==e[1]?e.join():"";n!==Zm&&(Zm=n,vd(),At("#selbar").hidden=!n,xd=0,ya())}var Zv,ly=()=>{clearTimeout(Zv),Zv=setTimeout(()=>es("draft",Ie),300)};function y3(i){km-=i;let t=Gt.tw,e=mr.length,n;if(e&&km<=0){let x=Math.max(1,Math.ceil(e/70)),p=0;for(let g=0;g<x&&mr.length;g++){let v=mr.shift();v.line!==_a&&(v.line>_a&&!p&&fe("carriage",{gain:e>30?.5:1,pan:.25}),_a=v.line),yo.add(fh(v)),rt.strike(v),t.hit(v.s,e>6),p||fe(v.s===" "?"space":"key",{gain:e>20?.6:1,pan:(v.x/Fi-.5)*.3,rate:(v.s===" ",1)}),p=1,v.x+v.w>=Fi-6&&sh!==v.line&&(sh=v.line,fe("bell",{gain:e>20?.4:1})),v.x<Fi-12&&sh===v.line&&(sh=-1),n={line:v.line,x:v.x+v.w}}km=Math.max(.014,.058-e*.004)}let r=mr.length?mr[0].line===_a||!n?{line:mr[0].line,x:mr[0].x}:n:Ln.pos[Pl()]||{line:0,x:0};!mr.length&&r.line!==_a&&(r.line>_a&&fn[Pl()-1]===`
`?fe("carriage",{pan:.25}):fe("ratchet"),_a=r.line);let s=-(sd(Math.min(r.x,Fi-.2))+ga*.5),a=Math.max(0,Math.min(Pr-1,r.line+Os)),o=Cm(a)-.0016,l=t.car.position,c=s-l.x,h=1.15*i;l.x+=Math.max(-h,Math.min(h,c*Math.min(1,i*26)));let u=o-rt.st.sl,f=.55*i,d=rt.st.sl;rt.st.sl+=Math.max(-f,Math.min(f,u*Math.min(1,i*17))),t.roller.rotation.x-=(rt.st.sl-d)/as,(Math.abs(c)>1e-4||Math.abs(u)>1e-5)&&(Pn=Math.max(Pn,1)),xd+=i,us.visible=!Os&&xd%1.1<.62&&document.activeElement===Re,us.position.set(-l.x*0+sd(r.x),Us*.22,.0011+1.5*0)}function cy(i){let t=ki.getBoundingClientRect(),e=new Mt((i.clientX-t.left)/t.width*2-1,-(i.clientY-t.top)/t.height*2+1),n=new Ha;n.setFromCamera(e,ri);let r=n.intersectObject(rt.group,!0)[0];if(!r||!r.uv)return null;let s=r.uv.x*(Zt+2*tr)-Zt/2-tr,a=(1-r.uv.y)*(se+Cn+Rn)-Rn;return{col:(s+Zt/2-Lr)/ga,line:Math.floor((a-Ds)/Us),x:s,s:a}}function bd(){rt.st={path:!1,sl:ho,B:0,C:0,D:0,curl:0,curlB:0,k:2.2},rt.key="",rt.data=Object.assign({},Ie,{day:0,mark:[128,128,128]}),rt.group.visible=!0,Bi.scene.add(rt.group),yo.clear(),mr=[],Ln=is(""),fn="",rt.drawInside(Ln),rt.drawBlank=!0,rt.outX.clearRect(0,0,rt.outC.width,rt.outC.height),rt.data={...rt.data,to:"",place:"",pin:"",from:"",fromPlace:""},rt.drawOutside(!1),rt.glow(0),rt.update()}var tg=()=>{At("#bFold").textContent=$t.close,At("[data-p=sealed] .hint").textContent=$t.open};function hy(i){i=fa(i),i!==Ie.kind&&(Ie.texts[Ie.kind]=Ie.text,Ie.kind=i,Ie.text=Ie.texts[i]||"",es("draft",Ie)),Kf(i),rt.kind(),tg(),At("#draftNote").hidden=!Ie.text.trim(),Pn=3}var xo=-1,Al=[0,0,0,0];async function uy(){xe==="home"&&(ao(),setTimeout(()=>oo("office"),200),on("busy"),pn(""),dn.t=vi<481?8:60,dn.b=vi<481?62:112,await yi(i=>{i.add(kt.go(je.pick,1.9,{lift:.04}),0)}),on("pick"),xo=-1,pn("pick"),dy(),At("#pickB").hidden=!1,At('#pickB [data-k="0"]').focus({preventScroll:!0}),xo=-1)}async function fy(){xe==="pick"&&(At("#pickB").hidden=!0,on("busy"),pn(""),await yi(i=>{i.add(kt.go(je.home,1.9,{lift:.04,lim:[.55,.2]}),0)}),Il())}function M3(i){xe==="pick"&&(At("#pickB").hidden=!0,xo=-1,hy(i),eg(!0))}function dy(){document.querySelectorAll("#pickB button").forEach(i=>{let t=Gt.rack.corners(+i.dataset.k).map(a=>(a.project(ri),[(a.x+1)/2*Ma,(1-a.y)/2*vi])),e=t.map(a=>a[0]),n=t.map(a=>a[1]),r=Math.min(...e),s=Math.min(...n);Object.assign(i.style,{left:r+"px",top:s+"px",width:Math.max(...e)-r+"px",height:Math.max(...n)-s+"px"})})}var py=()=>{rt.drawCard(),rt.st.B=+$t.fold,rt.st.C=rt.st.D=+$t.flaps,rt.key="",rt.update()},zm=0;function S3(i){for(let t=0;t<4;t++){let e=t===xo&&xe==="pick"?.011:0;if(Math.abs(e-Al[t])>1e-5){Al[t]+=(e-Al[t])*(1-Math.exp(-i*12));let n=Gt.rack.localUp;Gt.rack.tiers[t].hold.position.set(n.x*Al[t],n.y*Al[t],n.z*Al[t])}}hs.matches||!Gt.folk||!["home","gate","pick"].includes(xe)||gr>2||(zm+=i,zm>(uh||gr?.3:.08)&&(zm=0,Pn=Math.max(Pn,1)))}function Il(){rt.group.visible=!1,on("home"),tg(),pn("home"),At("#draftNote").hidden=!Ie.text.trim()}async function eg(i){ao(),setTimeout(()=>oo("office"),200),pn(""),on("busy"),At("#skip").classList.remove("on");let t=Gt.tw,e=t.anchor;if(rt.group.parent!==Gt.scene&&Gt.scene.add(rt.group),bd(),py(),Sd(md()),_a=0,sh=-1,t.car.position.x=0,await yi(n=>{n.add(kt.go(je.machine,i?2.7:3,{lim:[.1,.06]}),.35).call(()=>fe("paper"),null,.12);let r=()=>{rt.setPath(!0),rt.st.sl=ho;let l=rt.pathPose();rt.setPath(!1),e.updateWorldMatrix(!0,!1);let c=e.getWorldQuaternion(new Ve);return{p:e.localToWorld(l.p.clone()),q:c.multiply(l.q)}};n.add(Ei(()=>md(.115),.62,{ease:"power2.inOut"}),.05),n.add(Ei(()=>xr(_e(-.17,ae+.36,.16),ni(.5),nr,"out"),.75,{curl:.8,ease:"sine.inOut"}),.62),$t.flaps&&(n.to(rt.st,{C:0,duration:.8,ease:"sine.inOut"},.95),n.to(rt.st,{D:0,duration:.8,ease:"sine.inOut"},1.15)),$t.fold&&(n.to(rt.st,{B:0,duration:.9,ease:"sine.inOut"},1.25),n.call(()=>fe("crease",{gain:.45}),null,1.35)),n.add(Ei(r,1.75,{arc:.17,curl:-1.6,via:_e(.02,0,.08)}),1.35),n.call(()=>fe("whoosh"),null,1.6),n.call(()=>{e.add(rt.group),rt.group.position.set(0,0,0),rt.group.quaternion.identity(),rt.st.B=rt.st.C=rt.st.D=0,rt.setPath(!0),rt.st.sl=ho,rt.glow(.1),rt.drawOutside(!1)},null,3.12);let s={v:ho},a=ho;n.to(s,{v:Cm(0)-.0016,duration:2.1,ease:"sine.inOut",onUpdate:()=>{rt.st.sl=s.v,t.roller.rotation.x-=(s.v-a)/as,Math.floor(s.v/.0225)!==Math.floor(a/.0225)&&fe("ratchet"),a=s.v,Pn=2}},3.18);let o={x:0};n.to(o,{x:-(sd(0)+ga*.5),duration:.55,ease:"power2.inOut",onStart:()=>fe("carriage"),onUpdate:()=>{t.car.position.x=o.x}},4.9),n.add(kt.go(je.write,2),3.7)}),on("write"),pn("write"),rt.glow(.16),Re.value="",fn="",Re.tabIndex=0,At("#left").textContent=`${Pr} line baaki`,At("#left").hidden=!(At("#bSample").hidden=!$t.sample||!!Ie.text),Ie.text){Re.value=Ie.text;let n=Yc(da(Ie.text));Re.value=n,Ln=is(n),yo=new Set(Ln.glyphs.map(fh)),fn=n,vd(),Re.setSelectionRange(n.length,n.length),fn=n+"\0",fn=n,At("#left").textContent=`${Math.max(0,Pr-Ln.lines)} line baaki`,At("#plain").textContent=n}yd?ks("Likhne ke liye kaagaz par tap karo",4200):Re.focus({preventScroll:!0})}async function b3(){if(oy(),!fn.trim()){ks("Pehle do shabd toh likho"),Re.focus({preventScroll:!0});return}for(;mr.length;){let e=mr.shift();yo.add(fh(e)),rt.strike(e)}Re.setSelectionRange(0,0),Re.blur(),Zm="",At("#selbar").hidden=!0,vd(),Os=0,us.visible=!1,Ie.text=fn,es("draft",Ie),pn(""),on("busy");let i=Gt.tw,t=i.anchor;await yi(e=>{let n={v:rt.st.sl,k:2.2,x:i.car.position.x},r=n.v;e.to(n,{x:0,duration:.5,ease:"power2.inOut",onStart:()=>fe("carriage",{gain:.7}),onUpdate:()=>{i.car.position.x=n.x}},0),e.add(kt.go(je.machine,1.5),.15),e.to(n,{v:yv(),duration:1.5,ease:"sine.in",onUpdate:()=>{rt.st.sl=n.v,i.roller.rotation.x-=(n.v-r)/as,Math.floor(n.v/.0225)!==Math.floor(r/.0225)&&fe("ratchet"),r=n.v,Pn=2}},.35),e.to(n,{k:0,duration:1.2,ease:"sine.inOut",onUpdate:()=>{rt.st.k=n.k}},.65),e.call(()=>{let l=rt.pathPose();rt.group.position.copy(l.p),rt.group.quaternion.copy(l.q),rt.setPath(!1),rt.st.k=2.2,rt.update(),Gt.scene.attach(rt.group)},null,1.88),e.add(kt.go(je.holdOpen,1.7),1.9),e.add(Ei(m3,1.5,{arc:.05,curl:1.4}),1.9),e.call(()=>fe("paper"),null,1.95);let s=rt.st,a=(l,c,h,u,f={})=>e.to(s,{[l]:c,duration:h,ease:"sine.inOut",...f},u),o=4;if(!$t.fold){e.add(kt.go(je.hold,1.7),o-.5),e.add(Ei(Bm,1.6,{arc:.02,curl:.25}),o-.5),e.call(()=>fe("whoosh"),null,o-.4);return}if(a("curlB",2.6,.5,o,{ease:"sine.out"}),a("B",1,1.25,o),a("curlB",0,.55,o+.85),e.call(()=>fe("paper"),null,o),e.call(()=>fe("crease"),null,o+1),!$t.flaps){e.add(kt.go(je.hold,1.7),o+1.1),e.add(Ei(Bm,1.5,{arc:.01,curl:.2}),o+1.45),e.call(()=>fe("whoosh"),null,o+1.5);return}a("D",1,.8,o+1.35),e.call(()=>fe("crease",{gain:.8}),null,o+1.85),a("curlB",-3,.4,o+2.1),a("C",1,1,o+2.1),a("curlB",0,.45,o+2.8),e.call(()=>fe("paper"),null,o+2.15),e.call(()=>{fe("crease"),fe("pad",{gain:.5})},null,o+2.95),e.add(kt.go(je.hold,1.6),o+2),e.add(Ei(Bm,1.5,{arc:.01,curl:.3}),o+3.5),e.call(()=>fe("whoosh"),null,o+3.5)});for(let[e,n]of oh)At(n).value=Ie[e]||"";on("address"),pn("address"),ng(),yd||At("#fTo").focus()}var oh=[["to","#fTo"],["place","#fPlace"],["pin","#fPin"],["from","#fFrom"],["fromPlace","#fFP"]];function ng(){for(let[i,t]of oh)Ie[i]=At(t).value;Object.assign(rt.data,$c({...Ie,text:""})),rt.drawOutside(!1),ly()}async function T3(){if(ng(),!rt.data.to){ks("Kiske naam hai, yeh toh likho"),At("#fTo").focus();return}if(!rt.data.from){ks("Apna naam bhi likho"),At("#fFrom").focus();return}document.activeElement.blur(),es("draft",Ie),on("busy"),pn("stamp"),At("[data-p=stamp]").classList.remove("on"),Nr.inked=!1,await yi(i=>{i.add(kt.go(je.stamp,1.7),.1),i.add(Ei(ty,1.3,{curl:.5}),.1),i.call(()=>fe("crease",{gain:.6}),null,1.3)}),on("stamp"),pn("stamp")}var Nr={inked:!1,drag:!1,moved:0},ig=(i,t,e)=>{Gt.stamp.position.set(i,t,e),Gt.stampBlob.position.x=i,Gt.stampBlob.position.z=e,Gt.stampBlob.material.opacity=Math.max(.05,.6-(t-ae)*7),Pn=2},w3=i=>{let t=Pm(i);return rt.group.localToWorld(_e(Zt/2-t.x,se/2-t.y,0))};function ah(i){if(on("busy"),pn(""),i){let a=rt.group.worldToLocal(i.clone()),o=(Zt/2-a.x-.052)/.046,l=(se/2-a.y-.022)/.02;rt.data.mark=[o,l].map(c=>Math.round(Math.max(0,Math.min(1,c))*255))}else rt.data.mark=[150+Math.random()*75|0,70+Math.random()*110|0];rt.data.mark.push(Math.random()*255|0),rt.data.day=nd(),rt.data.text=fn,rt.data.kind=Gn;let t=Gt.stamp,e=w3(rt.data.mark),n=Gt.pad,r={x:t.position.x,y:t.position.y,z:t.position.z},s=()=>{ig(r.x,r.y,r.z)};return yi(a=>{let o=(c,h,u="sine.inOut")=>a.to(r,{...c,duration:h,ease:u,onUpdate:s});Nr.inked?o({y:ae+.08},.2):(o({y:ae+.075},.35,"sine.out"),o({x:n.x,z:n.z},.5),o({y:ae+.016},.18,"power2.in"),a.call(()=>fe("pad")),o({y:ae+.0125},.16),o({y:ae+.016},.12),a.call(()=>fe("pad",{gain:.5,rate:1.2})),o({y:ae+.08},.3,"sine.out")),o({x:e.x,z:e.z,y:ae+.105},.6),a.to(t.rotation,{x:-.12,duration:.22},"<.3"),o({y:ae+.112},.16,"sine.out"),a.to(t.rotation,{x:0,duration:.09}),o({y:ae+.0065},.085,"power3.in"),a.call(()=>{if(fe("thud"),kt.shake=hs.matches?0:.006,rt.drawOutside(!0),navigator.vibrate)try{navigator.vibrate(28)}catch{}}),o({y:ae+.0052},.2),o({y:ae+.07},.42,"power2.out");let l=Gt.stampHome;o({x:l.x,z:l.z},.55),o({y:ae},.28,"sine.in"),a.call(()=>fe("pad",{gain:.25,rate:1.3})),a.to({},{duration:.25})}).then(()=>(Nr.inked=!1,E3()))}var Bs={u:0};async function E3(){lh=location.origin+location.pathname.replace(/index\.html$/,"")+"#"+Mm(rt.data),location.origin==="null"&&(lh=location.href.split("#")[0]+"#"+Mm(rt.data)),Bs.u=0,Gt.slotFlap.rotation.x=0,await yi(i=>{i.call(()=>fe("paper",{gain:.7}),null,.05),i.add(Ei(()=>{let t=ty();return t.p.y+=.22,t.p.z+=.02,t},.8,{curl:1.2,ease:"sine.in"}),0),i.add(Ei(()=>ey(0),2.9,{arc:.2,curl:-1.5,via:_e(-.12,0,.3),ease:"sine.inOut"}),.8),i.add(kt.go(je.slot,3.3,{track:()=>rt.group.position,trackW:.75,lift:.1,ease:"sine.inOut"}),.55),i.call(()=>fe("whoosh"),null,1.3)}),on("post"),pn("post")}var rg=i=>{let t=i>Bs.u&&Bs.u<.22&&i>=.22;Bs.u=i,Sd(ey(i)),Gt.slotFlap.rotation.x=i<.2?0:Math.min(1.25,(i-.2)*9),rt.st.curl=Math.sin(Math.min(1,i)*Math.PI)*-.7,Pn=2,t&&fe("clank",{gain:.22,rate:1.25})};async function my(){on("busy"),pn("");let i=$c(rt.data);B1({to:i.to,place:i.place,day:i.day,url:lh,kind:Gn}),cs.draw(i),cs.set(0),Ie={to:"",place:"",pin:"",from:i.from,fromPlace:i.fromPlace,text:"",kind:Gn,texts:{...Ie.texts,[Gn]:""}},es("draft",Ie),await yi(t=>{let e={u:Bs.u,f:0,r:0};t.to(e,{u:1,duration:.75*(1-Bs.u)+.2,ease:"power1.in",onUpdate:()=>rg(e.u)}),t.call(()=>{rt.group.visible=!1,fe("clank")}),t.to(Gt.slotFlap.rotation,{x:0,duration:.5,ease:"bounce.out",onUpdate:()=>{Pn=2}}),t.call(()=>fe("drop"),null,"<.28"),t.to({},{duration:.55}),t.call(()=>{cs.mesh.visible=!0,fe("receipt")}),t.add(kt.go(je.receipt,1.8),"<"),t.to(e,{r:cs.len-.012,duration:1.5,ease:"sine.out",onUpdate:()=>cs.set(e.r)},"<.1")}),At("#bWa").href="https://wa.me/?text="+encodeURIComponent(`${i.to}, aapke naam ${$t.wa}
${lh}`),on("receipt"),pn("receipt"),At("#plain").textContent=""}async function sg(i,t="Link copy ho gaya"){try{await navigator.clipboard.writeText(i)}catch{let e=document.createElement("textarea");e.value=i,e.style.cssText="position:fixed;opacity:0",document.body.append(e),e.select();let n=!1;try{n=document.execCommand("copy")}catch{}if(e.remove(),!n){prompt("Yeh link copy kar lo:",i);return}}ks(t)}async function A3(){on("busy"),pn(""),await yi(i=>{i.add(kt.go(je.home,3,{lift:.1,lim:[.55,.2]}),0);let t={r:cs.len};i.to(t,{r:0,duration:.8,onUpdate:()=>cs.set(t.r)},0),i.call(()=>{cs.mesh.visible=!1,bd(),rt.group.visible=!1},null,1.2)}),Il()}var $v=()=>xr(_e(.03,.0045,.52),nr,_e(-.16,0,-1),"out");function R3(){Ye.bad?(rt.data={to:"",place:"",pin:"",from:"",fromPlace:"",text:"",day:0,mark:[128,128,128]},C3()):(rt.data={...Ye},rt.drawInside(is(Ye.text)),rt.drawOutside(!0))}async function gy(){await ao(),oo("door"),pn(""),on("busy"),rt.kind(),rt.st={path:!1,sl:0,B:+$t.fold,C:+$t.flaps,D:+$t.flaps,curl:0,curlB:0,k:2.2},rt.key="",rt.update(),rt.group.visible=!0;let i=$v();if(i.p.z=-.22,i.p.x=-.02,i.q=xr(i.p,nr,_e(.05,0,-1),"out").q,Sd(i),rt.glow(0),await yi(t=>{t.call(()=>fe("tring",{pan:-.35,gain:.9}),null,.5),t.call(()=>fe("slide"),null,3),t.add(Ei($v,1.25,{ease:"power3.out"}),3),t.add(kt.go(je.floor,2.8),3.2),t.to({},{duration:1.1}),!Ye.bad&&(t.call(()=>fe("paper",{gain:.6})),t.add(kt.go(je.sealed,2.6),"<"),t.add(Ei(()=>xr(xa,ni(.5),nr,"out"),2.4,{arc:.02,curl:.5}),"<.05"))}),Ye.bad){on("bad"),pn("bad");return}rt.glow(.14),on("sealed"),pn("sealed"),At("#plain").textContent=`${rt.data.to} ke naam chitthi. Bhejne wale: ${rt.data.from}`}function C3(){rt.drawOutside(!1);let i=rt.outX,t=rt.outC;rs(12);for(let e=0;e<7;e++){let n=t.width*(.25+Rt()*.6),r=t.height*(.2+Rt()*.7),s=t.width*(.06+Rt()*.12),a=i.createRadialGradient(n,r,s*.5,n,r,s);a.addColorStop(0,"rgba(92,128,142,.16)"),a.addColorStop(.86,"rgba(70,96,112,.20)"),a.addColorStop(1,"rgba(70,96,112,0)"),i.fillStyle=a,i.beginPath(),i.arc(n,r,s,0,7),i.fill()}rt.outT.needsUpdate=!0}async function _y(){on("busy"),pn(""),on("opening"),await yi(i=>{let t=(n,r,s,a,o="sine.inOut")=>i.to(rt.st,{[n]:r,duration:s,ease:o},a);i.add(Ei(()=>xr(xa,ni(.5),nr,"in"),1.7,{curl:.3}),.1),i.call(()=>fe("whoosh",{gain:.8}),null,.3);let e=n=>i.call(()=>{xe="read",ya(),xe="busy",dn.b=96,i.add(kt.go(je.read,2.4),i.time())},null,n);if(!$t.fold){e(.7),i.call(()=>fe("paper",{gain:.7}),null,1.2),i.to({},{duration:.1},3.2);return}if(!$t.flaps){e(1.7),t("curlB",3,.7,1.9),t("B",0,1.9,1.9),t("curlB",0,1.2,2.7),i.call(()=>fe("paper"),null,2),i.call(()=>fe("crease",{gain:.5}),null,3.2),i.to({},{duration:.4},3.9);return}i.call(()=>fe("tear"),null,2),t("curlB",-5,.5,2,"power2.out"),t("C",0,1.5,2.15),t("curlB",0,1.1,2.7),t("D",.12,1.1,3.45),i.call(()=>fe("crease",{gain:.8}),null,3.5),i.call(()=>{xe="read",ya(),xe="busy",dn.b=96,i.add(kt.go(je.read,2.6),i.time())},null,3.7),t("curlB",3,.7,4.3),t("B",0,1.8,4.3),t("curlB",0,1.2,5),i.call(()=>fe("paper"),null,4.4),i.call(()=>fe("crease",{gain:.5}),null,5.6),i.to({},{duration:1.2},6.1)}),on("read"),rt.glow(.2),At("#plain").textContent=Ye.text,dn.b=96,dn.t=56,setTimeout(()=>{xe==="read"&&pn("read")},hs.matches?300:Math.min(6e3,1800+Ye.text.length*14)),setTimeout(()=>{Qm().then(()=>{xe==="read"&&ay(Gt,!0)})},900)}async function xy(i){on("busy"),pn(""),await Qm(),history.replaceState(null,"",location.pathname+location.search),Ye.bad&&await yi(l=>{l.add(Ei(()=>xr(xa,ni(.5),nr,"out"),1.3),0),l.to(rt.st,{C:0,D:0,B:0,duration:1.2},.9),l.add(Ei(()=>xr(xa,ni(.5),nr,"in"),1.2),.9),l.add(kt.go(je.sealed,1.2),0)}),ri.near=.006,ri.updateProjectionMatrix(),await yi(l=>{l.add(kt.go(je.mote,2,{ease:"power2.in"}),0),l.call(()=>fe("whoosh"),null,.9)});let t=()=>{kt.update(0,.016),He.shadowMap.needsUpdate=!0,He.render(Bi.scene,ri);let l=He.getContext(),c=new Uint8Array(4),h=u=>((u+4)/259)**2.2;return l.readPixels(l.drawingBufferWidth>>1,l.drawingBufferHeight>>1,1,1,l.RGBA,l.UNSIGNED_BYTE,c),_e(h(c[0]),h(c[1]),h(c[2]))};kt.sway=0;let e=t();hy(0),Ym(Gt,"office"),oo("office"),bd(),py(),Sd(md()),kt.set(je.pileMote);let n=t();setTimeout(()=>{ri.near=.02,ri.updateProjectionMatrix()},1500);let r=_e(e.x/n.x,e.y/n.y,e.z/n.z);rt.tint(r);let s={k:0},a=_e(1,1,1),o=_e();wi.to(s,{k:1,duration:2.6,ease:"sine.inOut",onUpdate:()=>rt.tint(o.lerpVectors(r,a,s.k))}),i()}async function P3(){let i=Ye;Ie={to:i.from,place:i.fromPlace,pin:"",from:i.to,fromPlace:i.place.slice(0,22),text:"",kind:0,texts:{...Ie.texts,...Ie.text&&Ie.kind?{[Ie.kind]:Ie.text}:{}}},es("draft",Ie),await xy(()=>{Ye=null}),eg(!1)}async function I3(){await xy(()=>{Ye=null}),eg(!1)}var ih;function L3(){Um(Ye).toBlob(t=>{if(!t)return ks("Tasveer nahi ban paayi");ih&&URL.revokeObjectURL(ih),ih=URL.createObjectURL(t),At("#imgP").src=ih,At("#imgD").href=ih,At("#dImg").showModal()},"image/png")}var vy=(i,t)=>{let e=ki.getBoundingClientRect(),n=new Ha;return n.setFromCamera(new Mt((i.clientX-e.left)/e.width*2-1,-(i.clientY-e.top)/e.height*2+1),ri),n.ray.intersectPlane(new Vi(nr,-t),new V)},ii={on:!1,f:null,seen:!1},va=(i,t)=>{if(!Gt||Bi!==Gt)return!1;let e=ki.getBoundingClientRect(),n=new Ha;return n.setFromCamera(new Mt((i.clientX-e.left)/e.width*2-1,-(i.clientY-e.top)/e.height*2+1),ri),n.intersectObject(t,!0).length>0};async function yy(){xe==="home"&&(ao(),on("busy"),pn(""),vi<481&&(dn.t=6,dn.b=8),await yi(i=>{i.add(kt.go(je.tv,2.3,{lift:.06}),0)}),on("tv"),My(),pn("tv"))}var My=()=>{At("#tvHint").hidden=ii.on,At("#bKnob").textContent=ii.on?"TV band karo":"TV chalao"};function Sy(){let i=Gt.tv.glass,t=(l,c)=>{let h=i.localToWorld(_e(l*wl.w/2,c*wl.h/2,0)).project(ri);return[(h.x+1)/2*Ma,(1-h.y)/2*vi]},[e,n]=t(-1,1),[r,s]=t(1,-1),a=At("#tv").style,o=r-e;a.left=e+"px",a.top=n+"px",a.width=o+"px",a.height=s-n+"px",a.borderRadius=wl.r/wl.w*o+"px"}var D3=i=>{try{ii.f.contentWindow.postMessage(JSON.stringify({event:"command",func:i,args:[]}),"https://www.youtube-nocookie.com")}catch{}};function ag(i){if(i===ii.on)return;ii.on=i,ii.seen=!0;let t=Gt.tv,e=t.mat.uniforms;if(fe("knob"),wi.killTweensOf([t.knob.rotation,e.on,e.col]),wi.to(t.knob.rotation,{z:i?-2.1:0,duration:.35,ease:"back.out(1.6)",onUpdate:()=>{Pn=1}}),F1(i),My(),!i){ii.f&&(ii.f.remove(),ii.f=null),e.on.value=1,wi.to(e.col,{value:0,duration:.28,ease:"power2.in",onComplete:()=>{e.on.value=0}});return}e.on.value=1,e.col.value=0,wi.to(e.col,{value:1,duration:.45,ease:"power2.out",delay:.12}),fe("hiss",{delay:.12});let n=ii.f=document.createElement("iframe");n.title="YouTube: Post Offices in India in olden Days",n.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",n.referrerPolicy="strict-origin-when-cross-origin",n.allowFullscreen=!0,n.src="https://www.youtube-nocookie.com/embed/954nnc4YRC4?start=55&autoplay=1&playsinline=1&rel=0&enablejsapi=1"+(Td?"&mute=1":""),n.onload=()=>setTimeout(()=>{ii.f===n&&(n.classList.add("on"),setTimeout(()=>{ii.f===n&&(e.on.value=2)},500))},900),Sy(),At("#tv").append(n)}async function by(){xe==="tv"&&(ag(!1),on("busy"),pn(""),await yi(i=>{i.add(kt.go(je.home,2.2,{lift:.06,lim:[.55,.2]}),.15)}),Il())}var Be=null;ki.addEventListener("mousedown",i=>i.preventDefault());ki.addEventListener("pointerdown",i=>{if(!Be){Be={id:i.pointerId,x:i.clientX,y:i.clientY,lx:i.clientX,ly:i.clientY,t:performance.now(),mv:0,st:xe};try{ki.setPointerCapture(i.pointerId)}catch{}if(xe==="busy"||xe==="opening"){Km();return}if(xe==="write"){let t=cy(i);if(t)if(Be.paper=t,i.pointerType==="mouse"){let e=pa(Ln,fn,t.line,t.col);if(i.shiftKey){let n=Re.selectionDirection==="backward"?Re.selectionEnd:Re.selectionStart;vo(n,e),Be.an=n}else vo(e,e),Be.an=e}else Be.lp=setTimeout(()=>{if(!Be||Be.mv>9)return;Be.sel=1;let e=N3(pa(Ln,fn,t.line,t.col));Be.an=e[0],vo(...e),At("#selbar").hidden=!1,ya(),navigator.vibrate&&navigator.vibrate(12)},430)}if(xe==="stamp"){let t=vy(i,ae+.03),e=Gt.stamp.position;t&&Math.hypot(t.x-e.x,t.z-e.z)<.055&&(Nr.drag=!0)}}});var vo=(i,t)=>Re.setSelectionRange(Math.min(i,t),Math.max(i,t),t<i?"backward":"forward"),N3=i=>{let t=i,e=i,n=fn;for(;t>0&&!/\s/.test(n[t-1]);)t--;for(;e<n.length&&!/\s/.test(n[e]);)e++;return[t,e]},Jv=0;ki.addEventListener("pointermove",i=>{if(!Be&&i.pointerType==="mouse"&&performance.now()-Jv>60&&(Jv=performance.now(),ki.style.cursor=xe==="home"&&(va(i,Gt.tv.group)||va(i,Gt.rack.group)||va(i,Gt.tw.group))||xe==="tv"&&va(i,Gt.tv.pick)?"pointer":""),!Be||Be.id!==i.pointerId)return;let t=i.clientX-Be.lx,e=i.clientY-Be.ly;if(Be.lx=i.clientX,Be.ly=i.clientY,Be.mv=Math.max(Be.mv,Math.hypot(i.clientX-Be.x,i.clientY-Be.y)),xe==="write"&&Be.paper){if(Be.an!==void 0&&(i.pointerType==="mouse"||Be.sel)){let n=cy(i);n&&vo(Be.an,pa(Ln,fn,n.line,n.col))}else if(Be.mv>9){let n=kt.scale(Zt*1.05,.1);Os-=e/n/Us;let r=(Ln.pos[Pl()]||{line:0}).line;Os=Math.max(-r,Math.min(Ln.lines-1-r,Os))}return}if(xe==="stamp"&&Nr.drag){let n=vy(i,ae+.05);if(!n)return;n.x=Math.max(-.12,Math.min(.27,n.x)),n.z=Math.max(.08,Math.min(.42,n.z));let r=Gt.pad,s=Math.abs(n.x-r.x)<.05&&Math.abs(n.z-r.z)<.034;ig(n.x,s?ae+.0155:ae+.05,n.z),s&&!Nr.inked&&(Nr.inked=!0,fe("pad"),ks("Syahi lag gayi. Ab chitthi par.",1600));return}if(xe==="post"){let n=kt.scale(.36,.42);rg(Math.max(0,Math.min(.9,Bs.u-e/n/.22)));return}if(xe==="read"){ry(-e/gd);return}kt.lim[0]&&kt.drag(t,e)});var U3=i=>{if(!Be||Be.id!==i.pointerId)return;let t=Be;Be=null,clearTimeout(t.lp);let e=t.mv<9;if(xe==="write"&&t.st==="write"&&t.paper&&i.pointerType!=="mouse"&&e&&!t.sel){let n=pa(Ln,fn,t.paper.line,t.paper.col);vo(n,n),At("#selbar").hidden=!0,ya()}if(xe==="stamp")if(Nr.drag){Nr.drag=!1;let n=Gt.stamp.position,r=rt.group.worldToLocal(n.clone()),s=Math.abs(r.x)<Zt/2&&Math.abs(r.y)<se/2;if(e)ah();else if(Nr.inked&&s)ah(n.clone());else if(s)ah(n.clone());else{let a={x:n.x,y:n.y,z:n.z},o=Gt.stampHome;wi.to(a,{x:o.x,y:o.y,z:o.z,duration:.5,onUpdate:()=>ig(a.x,a.y,a.z)})}}else e&&ah();else if(xe==="post"&&t.st==="post")if(e||Bs.u>.22)my();else{let n={u:Bs.u};wi.to(n,{u:0,duration:.4,onUpdate:()=>rg(n.u)})}else xe==="home"&&t.st==="home"&&e?va(i,Gt.tv.group)?yy():(va(i,Gt.rack.group)||va(i,Gt.tw.group))&&uy():xe==="tv"&&t.st==="tv"&&e?va(i,Gt.tv.pick)&&ag(!ii.on):xe==="sealed"&&t.st==="sealed"&&e?_y():xe==="knock"&&e&&gy()};ki.addEventListener("pointerup",U3);ki.addEventListener("pointercancel",i=>{Be&&Be.id===i.pointerId&&(clearTimeout(Be.lp),xe==="stamp"&&(Nr.drag=!1),Be=null)});ki.addEventListener("click",()=>{xe==="write"&&Re.focus({preventScroll:!0})});ki.addEventListener("contextmenu",i=>i.preventDefault());ki.addEventListener("wheel",i=>{if(xe==="write"){let t=(Ln.pos[Pl()]||{line:0}).line;Os=Math.max(-t,Math.min(Ln.lines-1-t,Os+Math.sign(i.deltaY)))}else xe==="read"&&ry(i.deltaY/gd*.6)},{passive:!0});document.addEventListener("pointerdown",()=>ao(),{capture:!0,passive:!0});document.addEventListener("keydown",()=>ao(),{capture:!0});var ud=null;Re.addEventListener("keydown",i=>{if(xe!=="write"){_r&&i.preventDefault();return}if(i.key==="Tab")return;let t=i.key;if(!["ArrowUp","ArrowDown","Home","End"].includes(t)){ud=null;return}if(i.ctrlKey||i.metaKey)return;i.preventDefault();let e=Pl(),n=Ln.pos[e]||{line:0,x:0},r;if(t==="Home")r=pa(Ln,fn,n.line,0);else if(t==="End")r=pa(Ln,fn,n.line,Fi+9);else{ud===null&&(ud=n.x);let a=n.line+(t==="ArrowUp"?-1:1);r=a<0?0:a>=Ln.lines?fn.length:pa(Ln,fn,a,ud)}let s=Re.selectionDirection==="backward"?Re.selectionEnd:Re.selectionStart;i.shiftKey?vo(s,r):vo(r,r)});document.addEventListener("keydown",i=>{i.isComposing||(i.key==="Escape"||i.key===" "||i.key==="Enter")&&_r&&!i.repeat&&!/INPUT|BUTTON/.test(document.activeElement.tagName)&&Km()});At("#selbar").addEventListener("mousedown",i=>i.preventDefault());At("#selbar").addEventListener("click",async i=>{let t=i.target.dataset.e;if(!t)return;let e=jm(),n=Re.value,r=s=>{Re.value=n.slice(0,e[0])+s+n.slice(e[1]);let a=e[0]+s.length;Re.setSelectionRange(a,a)};if(t==="all"){Re.setSelectionRange(0,n.length);return}if(t==="paste")try{r(da(await navigator.clipboard.readText()))}catch{ks("Browser ne paste roka. Keyboard ke paste se karo.",3400)}else{if(e[0]===e[1])return;await sg(n.slice(...e),"Copy ho gaya"),t==="cut"&&r("")}At("#selbar").hidden=!0,Re.focus({preventScroll:!0}),ya()});At("#bNew").onclick=uy;At("#bPickX").onclick=fy;document.querySelectorAll("#pickB button").forEach(i=>{let t=+i.dataset.k;i.onclick=()=>M3(t);for(let e of["pointerenter","focus"])i.addEventListener(e,()=>{xo=t});for(let e of["pointerleave","blur"])i.addEventListener(e,()=>{xo===t&&(xo=-1)})});At("#bTv").onclick=yy;At("#bKnob").onclick=()=>ag(!ii.on);At("#bTvX").onclick=by;At("#bSample").onclick=()=>{Re.value=$t.sample,Re.setSelectionRange($t.sample.length,$t.sample.length),Re.focus({preventScroll:!0})};document.addEventListener("keydown",i=>{i.key==="Escape"&&xe==="tv"?by():i.key==="Escape"&&xe==="pick"&&fy()});At("#bFold").onclick=b3;At("#form").addEventListener("submit",i=>{i.preventDefault(),T3()});At("#form").addEventListener("input",i=>{i.target.id==="fPin"&&(i.target.value=i.target.value.replace(/[०-९]/g,t=>t.charCodeAt(0)-2406).replace(/\D/g,"")),ng()});At("#form").addEventListener("keydown",i=>{if(i.key!=="Enter"||i.isComposing||i.target.tagName!=="INPUT")return;let t=oh.findIndex(e=>e[1]==="#"+i.target.id);t<oh.length-1&&(i.preventDefault(),At(oh[t+1][1]).focus())});At("#bStamp").onclick=()=>ah();At("#bPost").onclick=my;At("#bCopy").onclick=()=>sg(lh);At("#bAgain").onclick=A3;At("#bKnock").onclick=gy;At("#bOpen").onclick=()=>_y();At("#bReply").onclick=P3;At("#bSave").onclick=L3;At("#bBad").onclick=I3;var Td=!!vl("mute",!1),Ty=i=>{Td=i,N1(i),ii.f&&D3(i?"mute":"unMute"),es("mute",i);let t=At("#bMute");t.setAttribute("aria-pressed",i),t.setAttribute("aria-label",i?"Awaaz chalu karo":"Awaaz band karo")};At("#bMute").onclick=()=>Ty(!Td);Ty(Td);At("#bSent").onclick=()=>{let i=At("#sentL");i.textContent="";for(let t of vl("sent",[])){if(!t||typeof t.url!="string")continue;let e=document.createElement("li"),n=document.createElement("span"),r=document.createElement("small"),s=document.createElement("button");n.textContent=t.to||"Dost",r.textContent=[ur[fa(t.kind)].name,t.place,Ml(t.day|0).join("-")].filter(Boolean).join(" · "),n.append(r),s.textContent="Copy link",s.onclick=()=>{At("#dSent").close(),sg(t.url)},e.append(n,s),i.append(e)}At("#dSent").showModal()};document.querySelectorAll("[data-x]").forEach(i=>{i.onclick=()=>i.closest("dialog").close()});addEventListener("resize",Jm);window.visualViewport&&(visualViewport.addEventListener("resize",Jm),visualViewport.addEventListener("scroll",()=>{Md()&&scrollTo(0,0)}));addEventListener("hashchange",()=>{location.hash.length>1&&location.reload()});addEventListener("pagehide",()=>{["write","address"].includes(xe)&&es("draft",Ie)});function wy(){ch=Math.max(Math.min(Hm(),1.25),Hm()*[1,.84,.72,.62,.5][gr]),Bi&&(Bi.dust.visible=gr<3,Bi.shafts.forEach(i=>{i.visible=gr<4}),Gt&&(Gt.steam.visible=gr<2)),He&&(gr>=2&&go&&go.shadow.mapSize.x>1024&&(go.shadow.mapSize.setScalar(1024),go.shadow.map&&(go.shadow.map.dispose(),go.shadow.map=null),Pn=3),He.setPixelRatio(ch),He.setSize(Ma,vi))}var mo=0,fd=0,Ey=Qv.has("tier");function F3(i){Ey||i>2500||document.hidden||(fd+=i,!(fd<700)&&(mo=mo?mo*.94+Math.min(i,120)*.06:Math.min(i,40),fd>2e3&&mo>29&&gr<4&&(!_r||mo>48)&&(gr=Math.min(4,gr+(mo>70?2:1)),fd=0,mo=0,wy())))}var $m=0,Kv=0;function Ay(i){if(requestAnimationFrame(Ay),!Bi||document.hidden)return;let t=i-$m;$m=i;let e=Math.min(.05,t/1e3),n=i/1e3;F3(t),xe==="write"?(oy(),y3(e)):us&&(us.visible=!1),Gt&&(Xm+=(Gt.tw.car.position.x-Xm)*(1-Math.exp(-e*7))),p3(e),Bi.tick(n,e,hs.matches),rt.update()&&(Pn=Math.max(Pn,2));let r=1-Math.exp(-e*6),s=kt.inset;for(let o of"tblr")s[o]+=(dn[o]-s[o])*r,Math.abs(dn[o]-s[o])<.3&&(s[o]=dn[o]);let a=["home","knock"].includes(xe)?1:["write","read","address","stamp","sealed","tv","gate","pick"].includes(xe)?0:.2;if(kt.sway+=(a-kt.sway)*(1-Math.exp(-e*2.5)),a===0&&kt.sway<.01&&(kt.sway=0),kt.update(n,e),rt.flush(He),xe==="tv"){if(!ii.seen&&!hs.matches){let o=n%2.8;Gt.tv.knob.rotation.z=o<.7?-Math.sin(o/.7*Math.PI)*.5:0}if(ii.f&&(ri.updateMatrixWorld(),Sy(),Gt.tv.mat.uniforms.on.value===2&&(Kv=(Kv+1)%4)))return}Bi===Gt&&S3(e),!(xe==="gate"&&!dd)&&(xe==="pick"&&dy(),Bi.dust.material.uniforms.px.value=vi*ch/Math.tan(ri.fov*Math.PI/360)/2,Pn>0?(He.shadowMap.needsUpdate=!0,Pn--):Gt&&Gt.tw.busy()&&Bi===Gt&&gr<1&&(He.shadowMap.needsUpdate=!0),_d&&_d(),He.render(Bi.scene,ri))}function Ry(i){if(Jn&&Jn.gone(),document.documentElement.className="in",At("#loadT").textContent=i,At(".bar").hidden=!0,Ye&&!Ye.bad){let t=Um(Ye);t.style.cssText="height:70vh;max-width:92vw;object-fit:contain",At(".env").replaceWith(t),At("#plain").textContent=Ye.text}}var O3=[],Rl=i=>{O3.push(i+" "+(performance.now()|0))};async function B3(){if(location.hash.length<2&&Kf(Ie.kind),El(6),location.hash.length>1){let n=location.hash.slice(1);try{n=decodeURIComponent(n)}catch{}try{Ye=cv(n.trim()),Kf(Ye.kind)}catch{Ye={bad:!0,text:""}}At("#loadT").textContent="Ek chitthi aapke ghar aa rahi hai…"}let i=pv(jv),t="नमस्ते Dear 12",e=['400 20px "Courier Prime"','700 20px "Courier Prime"','20px "Tiro Devanagari Hindi"','20px "Kalam"','20px "Damion"'];await Promise.race([Promise.all(e.map(n=>document.fonts.load(n,t).catch(()=>{}))),new Promise(n=>setTimeout(n,9e3))]),ev(),await i,El(26),await _o(),Rl("fonts"),Ye&&!Ye.bad&&(Ye={...Ye,text:Yc(Ye.text)});try{He=new vf({canvas:ki,antialias:!0,powerPreference:"high-performance"})}catch{return Ry(Ye?"Is phone par daakghar nahi khul paaya, par aapki chitthi yeh rahi.":"Is browser mein 3D nahi chal raha. Chrome mein kholkar dekhiye.")}He.outputColorSpace=On,He.toneMapping=_c,He.toneMappingExposure=1,He.shadowMap.enabled=!0,He.shadowMap.type=Ga,He.shadowMap.autoUpdate=!1,Ey&&(gr=+Qv.get("tier")),ri=new ci(40,1,.02,30),kt=new od(ri),kt.reduced=hs.matches,hs.addEventListener("change",()=>{kt.reduced=hs.matches}),kt.onCut=()=>{let n=At("#dissolve");n.style.transition="none",n.style.opacity=.85,n.offsetWidth,n.style.transition="opacity .35s",n.style.opacity=0},ch=Hm(),Jm(),await _o(),rt=new rd,rt.geo.boundingSphere=new Ri(_e(),5),El(42),await _o(),Rl("letter"),Ye?(Fm=Hv(uh),Fm.scene.add(rt.group),Ym(Fm,"door"),rt.kind(),R3(),rt.group.visible=!1,kt.set(je.door,[.22,.1]),on("knock")):(await Qm(),Ym(Gt,"office"),bd(),rt.group.visible=!1,kt.set(je.home,[.55,.2]),on(Jn?"gate":"home")),us=new Te(new Pe(9e-4,Us*.82),new Nn({color:9183e3,toneMapped:!1})),us.visible=!1,Gt&&Gt.tw.anchor.add(us),Rl("scene"),El(74),await _o(),rt.group.visible=!0,await ay(Bi),rt.group.visible=!1,Rl("warm"),El(94),Object.assign(kt.inset,dn),$m=performance.now(),requestAnimationFrame(Ay);for(let n=0;n<3;n++)await _o();Rl("first"),El(100),setTimeout(()=>qf(),300),tg(),Ye?(At("#load").classList.add("go"),setTimeout(()=>At("#load").remove(),1500),Ye.bad||(At("[data-p=knock] .hint").textContent=`${Ye.to||"Aap"} ke darwaze par koi hai…`),pn("knock")):(At("#load").remove(),Jn?await k3():Il()),Object.assign(kt.inset,dn)}var dd=!1;async function k3(){if(await Jn.arrived,Rl("porch"),Jn.clear(),oo("office"),setTimeout(()=>qf(),0),hs.matches){Jn.gone(),kt.onCut(),dd=!0,Il();return}let i=Jn.metres(),t=4.2;rh=t+i,kt.set(je.walk),kt.sway=0,dd=!0,Jn.onSkip=Km;let e=!1,n=setTimeout(()=>{dd&&_r&&_r.progress(1)},9e3);await yi(r=>{let s={l:0,d:0,w:0};r.to(s,{l:1,duration:.95,ease:"none",onStart:()=>Jn.latch(),onUpdate:()=>Jn.lock(s.l)},.1),r.call(()=>Jn.unlock(),null,.95),r.to(s,{d:1,duration:1.7,ease:"power2.inOut",onUpdate:()=>Jn.doors(s.d)},.95);let a=je.home().p.z;r.to(s,{w:1,duration:4,ease:"sine.inOut",onUpdate:()=>{rh=t+i+(a-t-i)*s.w,e||(rh-t<.95?(e=!0,Jn.gone()):Jn.cam(rh-t))}},1.55)}),clearTimeout(n),e||Jn.gone(),kt.set(je.home,[.55,.2]),Il()}B3().catch(i=>{console.error(i),Ry("Kuch gadbad ho gayi. Page dobara kholkar dekhiye.")});})();

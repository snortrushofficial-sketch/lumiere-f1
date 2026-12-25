(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ld="172",Fp=0,yh=1,Np=2,gu=1,xu=2,Ra=3,Ua=0,kn=1,Ut=2,Fa=0,ss=1,Si=2,Mh=3,Sh=4,Up=5,bi=100,Op=101,Bp=102,zp=103,Hp=104,jp=200,Gp=201,Vp=202,Wp=203,Il=204,Pl=205,qp=206,Xp=207,Kp=208,Yp=209,Jp=210,Zp=211,Qp=212,$p=213,em=214,kl=0,Ll=1,Dl=2,hs=3,Fl=4,Nl=5,Ul=6,Ol=7,sc=0,tm=1,nm=2,ti=0,vu=1,_u=2,yu=3,Dd=4,am=5,Mu=6,Su=7,wh="attached",im="detached",wu=300,fs=301,us=302,zo=303,Bl=304,rc=306,Qn=1e3,Hn=1001,Ho=1002,Ln=1003,Eu=1004,nr=1005,pn=1006,Po=1007,oa=1008,Oa=1009,Tu=1010,Au=1011,Mr=1012,Fd=1013,wi=1014,Un=1015,jn=1016,Nd=1017,Ud=1018,ps=1020,Ru=35902,Cu=1021,Iu=1022,Zn=1023,Pu=1024,ku=1025,rs=1026,ms=1027,Od=1028,Bd=1029,Lu=1030,zd=1031,Hd=1033,ko=33776,Lo=33777,Do=33778,Fo=33779,zl=35840,Hl=35841,jl=35842,Gl=35843,Vl=36196,Wl=37492,ql=37496,Xl=37808,Kl=37809,Yl=37810,Jl=37811,Zl=37812,Ql=37813,$l=37814,ed=37815,td=37816,nd=37817,ad=37818,id=37819,sd=37820,rd=37821,No=36492,od=36494,cd=36495,Du=36283,ld=36284,dd=36285,hd=36286,Sr=2300,wr=2301,Sc=2302,Eh=2400,Th=2401,Ah=2402,sm=2500,rm=0,Fu=1,fd=2,om=3200,cm=3201,oc=0,lm=1,Qa="",qt="srgb",wn="srgb-linear",jo="linear",Ft="srgb",Li=7680,Rh=519,dm=512,hm=513,fm=514,Nu=515,um=516,pm=517,mm=518,bm=519,ud=35044,Ch="300 es",ka=2e3,Go=2001;class As{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ih=1234567;const or=Math.PI/180,bs=180/Math.PI;function la(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[a&255]+_n[a>>8&255]+_n[a>>16&255]+_n[a>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ft(a,e,t){return Math.max(e,Math.min(t,a))}function jd(a,e){return(a%e+e)%e}function gm(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function xm(a,e,t){return a!==e?(t-a)/(e-a):0}function cr(a,e,t){return(1-t)*a+t*e}function vm(a,e,t,n){return cr(a,e,1-Math.exp(-t*n))}function _m(a,e=1){return e-Math.abs(jd(a,e*2)-e)}function ym(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function Mm(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function Sm(a,e){return a+Math.floor(Math.random()*(e-a+1))}function wm(a,e){return a+Math.random()*(e-a)}function Em(a){return a*(.5-Math.random())}function Tm(a){a!==void 0&&(Ih=a);let e=Ih+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(a){return a*or}function Rm(a){return a*bs}function Cm(a){return(a&a-1)===0&&a!==0}function Im(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function Pm(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function km(a,e,t,n,i){const s=Math.cos,r=Math.sin,o=s(t/2),c=r(t/2),l=s((e+n)/2),d=r((e+n)/2),h=s((e-n)/2),p=r((e-n)/2),b=s((n-e)/2),u=r((n-e)/2);switch(i){case"XYX":a.set(o*d,c*h,c*p,o*l);break;case"YZY":a.set(c*p,o*d,c*h,o*l);break;case"ZXZ":a.set(c*h,c*p,o*d,o*l);break;case"XZX":a.set(o*d,c*u,c*b,o*l);break;case"YXY":a.set(c*b,o*d,c*u,o*l);break;case"ZYZ":a.set(c*u,c*b,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ra(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Nt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const Dn={DEG2RAD:or,RAD2DEG:bs,generateUUID:la,clamp:ft,euclideanModulo:jd,mapLinear:gm,inverseLerp:xm,lerp:cr,damp:vm,pingpong:_m,smoothstep:ym,smootherstep:Mm,randInt:Sm,randFloat:wm,randFloatSpread:Em,seededRandom:Tm,degToRad:Am,radToDeg:Rm,isPowerOfTwo:Cm,ceilPowerOfTwo:Im,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:km,normalize:Nt,denormalize:ra};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ct{constructor(e,t,n,i,s,r,o,c,l){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l)}set(e,t,n,i,s,r,o,c,l){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],p=n[2],b=n[5],u=n[8],g=i[0],m=i[3],f=i[6],_=i[1],x=i[4],v=i[7],w=i[2],E=i[5],T=i[8];return s[0]=r*g+o*_+c*w,s[3]=r*m+o*x+c*E,s[6]=r*f+o*v+c*T,s[1]=l*g+d*_+h*w,s[4]=l*m+d*x+h*E,s[7]=l*f+d*v+h*T,s[2]=p*g+b*_+u*w,s[5]=p*m+b*x+u*E,s[8]=p*f+b*v+u*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*r*d-t*o*l-n*s*d+n*o*c+i*s*l-i*r*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*r-o*l,p=o*c-d*s,b=l*s-r*c,u=t*h+n*p+i*b;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/u;return e[0]=h*g,e[1]=(i*l-d*n)*g,e[2]=(o*n-i*r)*g,e[3]=p*g,e[4]=(d*t-i*c)*g,e[5]=(i*s-o*t)*g,e[6]=b*g,e[7]=(n*c-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-i*l,i*c,-i*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wc.makeScale(e,t)),this}rotate(e){return this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wc=new ct;function Uu(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Er(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Lm(){const a=Er("canvas");return a.style.display="block",a}const Ph={};function Qi(a){a in Ph||(Ph[a]=!0,console.warn(a))}function Dm(a,e,t){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Fm(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nm(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const kh=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){const a={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ft&&(i.r=Na(i.r),i.g=Na(i.g),i.b=Na(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ft&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qa?jo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[wn]:{primaries:e,whitePoint:n,transfer:jo,toXYZ:kh,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:kh,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),a}const wt=Um();function Na(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function os(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Di;class Om{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Di===void 0&&(Di=Er("canvas")),Di.width=e.width,Di.height=e.height;const n=Di.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Di}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Na(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Na(t[n]/255)*255):t[n]=Na(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bm=0;class Ou{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=la(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ec(i[r].image)):s.push(Ec(i[r]))}else s=Ec(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ec(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Om.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zm=0;class on extends As{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,n=Hn,i=Hn,s=pn,r=oa,o=Zn,c=Oa,l=on.DEFAULT_ANISOTROPY,d=Qa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=la(),this.name="",this.source=new Ou(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=wu;on.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,n=0,i=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],d=c[4],h=c[8],p=c[1],b=c[5],u=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(d-p)<.01&&Math.abs(h-g)<.01&&Math.abs(u-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+g)<.1&&Math.abs(u+m)<.1&&Math.abs(l+b+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(b+1)/2,w=(f+1)/2,E=(d+p)/4,T=(h+g)/4,R=(u+m)/4;return x>v&&x>w?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=E/n,s=T/n):v>w?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=R/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=T/s,i=R/s),this.set(n,i,s,t),this}let _=Math.sqrt((m-u)*(m-u)+(h-g)*(h-g)+(p-d)*(p-d));return Math.abs(_)<.001&&(_=1),this.x=(m-u)/_,this.y=(h-g)/_,this.z=(p-d)/_,this.w=Math.acos((l+b+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hm extends As{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new on(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Ou(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class da extends Hm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bu extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jm extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ha{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let c=n[i+0],l=n[i+1],d=n[i+2],h=n[i+3];const p=s[r+0],b=s[r+1],u=s[r+2],g=s[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=b,e[t+2]=u,e[t+3]=g;return}if(h!==g||c!==p||l!==b||d!==u){let m=1-o;const f=c*p+l*b+d*u+h*g,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const w=Math.sqrt(x),E=Math.atan2(w,f*_);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}const v=o*_;if(c=c*m+p*v,l=l*m+b*v,d=d*m+u*v,h=h*m+g*v,m===1-o){const w=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=w,l*=w,d*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){const o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],h=s[r],p=s[r+1],b=s[r+2],u=s[r+3];return e[t]=o*u+d*h+c*b-l*p,e[t+1]=c*u+d*p+l*h-o*b,e[t+2]=l*u+d*b+o*p-c*h,e[t+3]=d*u-o*h-c*p-l*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),h=o(s/2),p=c(n/2),b=c(i/2),u=c(s/2);switch(r){case"XYZ":this._x=p*d*h+l*b*u,this._y=l*b*h-p*d*u,this._z=l*d*u+p*b*h,this._w=l*d*h-p*b*u;break;case"YXZ":this._x=p*d*h+l*b*u,this._y=l*b*h-p*d*u,this._z=l*d*u-p*b*h,this._w=l*d*h+p*b*u;break;case"ZXY":this._x=p*d*h-l*b*u,this._y=l*b*h+p*d*u,this._z=l*d*u+p*b*h,this._w=l*d*h-p*b*u;break;case"ZYX":this._x=p*d*h-l*b*u,this._y=l*b*h+p*d*u,this._z=l*d*u-p*b*h,this._w=l*d*h+p*b*u;break;case"YZX":this._x=p*d*h+l*b*u,this._y=l*b*h+p*d*u,this._z=l*d*u-p*b*h,this._w=l*d*h-p*b*u;break;case"XZY":this._x=p*d*h-l*b*u,this._y=l*b*h-p*d*u,this._z=l*d*u+p*b*h,this._w=l*d*h+p*b*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],p=n+o+h;if(p>0){const b=.5/Math.sqrt(p+1);this._w=.25/b,this._x=(d-c)*b,this._y=(s-l)*b,this._z=(r-i)*b}else if(n>o&&n>h){const b=2*Math.sqrt(1+n-o-h);this._w=(d-c)/b,this._x=.25*b,this._y=(i+r)/b,this._z=(s+l)/b}else if(o>h){const b=2*Math.sqrt(1+o-n-h);this._w=(s-l)/b,this._x=(i+r)/b,this._y=.25*b,this._z=(c+d)/b}else{const b=2*Math.sqrt(1+h-n-o);this._w=(r-i)/b,this._x=(s+l)/b,this._y=(c+d)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+r*o+i*l-s*c,this._y=i*d+r*c+s*o-n*l,this._z=s*d+r*l+n*c-i*o,this._w=r*d-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const b=1-t;return this._w=b*r+t*this._w,this._x=b*n+t*this._x,this._y=b*i+t*this._y,this._z=b*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,p=Math.sin(t*d)/l;return this._w=r*h+this._w*p,this._x=n*h+this._x*p,this._y=i*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*i-o*n),d=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+c*l+r*h-o*d,this.y=n+c*d+o*l-s*h,this.z=i+c*h+s*d-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*r-n*c,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Tc=new C,Dh=new ha;class ma{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ta.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ta.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ta.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ta):ta.fromBufferAttribute(s,r),ta.applyMatrix4(e.matrixWorld),this.expandByPoint(ta);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ta),ta.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),qr.subVectors(this.max,js),Fi.subVectors(e.a,js),Ni.subVectors(e.b,js),Ui.subVectors(e.c,js),Ga.subVectors(Ni,Fi),Va.subVectors(Ui,Ni),oi.subVectors(Fi,Ui);let t=[0,-Ga.z,Ga.y,0,-Va.z,Va.y,0,-oi.z,oi.y,Ga.z,0,-Ga.x,Va.z,0,-Va.x,oi.z,0,-oi.x,-Ga.y,Ga.x,0,-Va.y,Va.x,0,-oi.y,oi.x,0];return!Ac(t,Fi,Ni,Ui,qr)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,Fi,Ni,Ui,qr))?!1:(Xr.crossVectors(Ga,Va),t=[Xr.x,Xr.y,Xr.z],Ac(t,Fi,Ni,Ui,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ta).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ta).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ma=[new C,new C,new C,new C,new C,new C,new C,new C],ta=new C,Wr=new ma,Fi=new C,Ni=new C,Ui=new C,Ga=new C,Va=new C,oi=new C,js=new C,qr=new C,Xr=new C,ci=new C;function Ac(a,e,t,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){ci.fromArray(a,s);const o=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),c=e.dot(ci),l=t.dot(ci),d=n.dot(ci);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Gm=new ma,Gs=new C,Rc=new C;class ba{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Gs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Rc)),this.expandByPoint(Gs.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sa=new C,Cc=new C,Kr=new C,Wa=new C,Ic=new C,Yr=new C,Pc=new C;class cc{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,t),Sa.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cc.copy(e).add(t).multiplyScalar(.5),Kr.copy(t).sub(e).normalize(),Wa.copy(this.origin).sub(Cc);const s=e.distanceTo(t)*.5,r=-this.direction.dot(Kr),o=Wa.dot(this.direction),c=-Wa.dot(Kr),l=Wa.lengthSq(),d=Math.abs(1-r*r);let h,p,b,u;if(d>0)if(h=r*c-o,p=r*o-c,u=s*d,h>=0)if(p>=-u)if(p<=u){const g=1/d;h*=g,p*=g,b=h*(h+r*p+2*o)+p*(r*h+p+2*c)+l}else p=s,h=Math.max(0,-(r*p+o)),b=-h*h+p*(p+2*c)+l;else p=-s,h=Math.max(0,-(r*p+o)),b=-h*h+p*(p+2*c)+l;else p<=-u?(h=Math.max(0,-(-r*s+o)),p=h>0?-s:Math.min(Math.max(-s,-c),s),b=-h*h+p*(p+2*c)+l):p<=u?(h=0,p=Math.min(Math.max(-s,-c),s),b=p*(p+2*c)+l):(h=Math.max(0,-(r*s+o)),p=h>0?s:Math.min(Math.max(-s,-c),s),b=-h*h+p*(p+2*c)+l);else p=r>0?-s:s,h=Math.max(0,-(r*p+o)),b=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Cc).addScaledVector(Kr,p),b}intersectSphere(e,t){Sa.subVectors(e.center,this.origin);const n=Sa.dot(this.direction),i=Sa.dot(Sa)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),d>=0?(s=(e.min.y-p.y)*d,r=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,r=(e.min.y-p.y)*d),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,t,n,i,s){Ic.subVectors(t,e),Yr.subVectors(n,e),Pc.crossVectors(Ic,Yr);let r=this.direction.dot(Pc),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Wa.subVectors(this.origin,e);const c=o*this.direction.dot(Yr.crossVectors(Wa,Yr));if(c<0)return null;const l=o*this.direction.dot(Ic.cross(Wa));if(l<0||c+l>r)return null;const d=-o*Wa.dot(Pc);return d<0?null:this.at(d/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve{constructor(e,t,n,i,s,r,o,c,l,d,h,p,b,u,g,m){Ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,o,c,l,d,h,p,b,u,g,m)}set(e,t,n,i,s,r,o,c,l,d,h,p,b,u,g,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=o,f[13]=c,f[2]=l,f[6]=d,f[10]=h,f[14]=p,f[3]=b,f[7]=u,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Oi.setFromMatrixColumn(e,0).length(),s=1/Oi.setFromMatrixColumn(e,1).length(),r=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=r*d,b=r*h,u=o*d,g=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=b+u*l,t[5]=p-g*l,t[9]=-o*c,t[2]=g-p*l,t[6]=u+b*l,t[10]=r*c}else if(e.order==="YXZ"){const p=c*d,b=c*h,u=l*d,g=l*h;t[0]=p+g*o,t[4]=u*o-b,t[8]=r*l,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=b*o-u,t[6]=g+p*o,t[10]=r*c}else if(e.order==="ZXY"){const p=c*d,b=c*h,u=l*d,g=l*h;t[0]=p-g*o,t[4]=-r*h,t[8]=u+b*o,t[1]=b+u*o,t[5]=r*d,t[9]=g-p*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){const p=r*d,b=r*h,u=o*d,g=o*h;t[0]=c*d,t[4]=u*l-b,t[8]=p*l+g,t[1]=c*h,t[5]=g*l+p,t[9]=b*l-u,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){const p=r*c,b=r*l,u=o*c,g=o*l;t[0]=c*d,t[4]=g-p*h,t[8]=u*h+b,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-l*d,t[6]=b*h+u,t[10]=p-g*h}else if(e.order==="XZY"){const p=r*c,b=r*l,u=o*c,g=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=p*h+g,t[5]=r*d,t[9]=b*h-u,t[2]=u*h-b,t[6]=o*d,t[10]=g*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Wm)}lookAt(e,t,n){const i=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),qa.crossVectors(n,Bn),qa.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),qa.crossVectors(n,Bn)),qa.normalize(),Jr.crossVectors(Bn,qa),i[0]=qa.x,i[4]=Jr.x,i[8]=Bn.x,i[1]=qa.y,i[5]=Jr.y,i[9]=Bn.y,i[2]=qa.z,i[6]=Jr.z,i[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],p=n[9],b=n[13],u=n[2],g=n[6],m=n[10],f=n[14],_=n[3],x=n[7],v=n[11],w=n[15],E=i[0],T=i[4],R=i[8],M=i[12],y=i[1],P=i[5],L=i[9],F=i[13],G=i[2],W=i[6],U=i[10],H=i[14],D=i[3],J=i[7],Y=i[11],ae=i[15];return s[0]=r*E+o*y+c*G+l*D,s[4]=r*T+o*P+c*W+l*J,s[8]=r*R+o*L+c*U+l*Y,s[12]=r*M+o*F+c*H+l*ae,s[1]=d*E+h*y+p*G+b*D,s[5]=d*T+h*P+p*W+b*J,s[9]=d*R+h*L+p*U+b*Y,s[13]=d*M+h*F+p*H+b*ae,s[2]=u*E+g*y+m*G+f*D,s[6]=u*T+g*P+m*W+f*J,s[10]=u*R+g*L+m*U+f*Y,s[14]=u*M+g*F+m*H+f*ae,s[3]=_*E+x*y+v*G+w*D,s[7]=_*T+x*P+v*W+w*J,s[11]=_*R+x*L+v*U+w*Y,s[15]=_*M+x*F+v*H+w*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],p=e[10],b=e[14],u=e[3],g=e[7],m=e[11],f=e[15];return u*(+s*c*h-i*l*h-s*o*p+n*l*p+i*o*b-n*c*b)+g*(+t*c*b-t*l*p+s*r*p-i*r*b+i*l*d-s*c*d)+m*(+t*l*h-t*o*b-s*r*h+n*r*b+s*o*d-n*l*d)+f*(-i*o*d-t*c*h+t*o*p+i*r*h-n*r*p+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],p=e[10],b=e[11],u=e[12],g=e[13],m=e[14],f=e[15],_=h*m*l-g*p*l+g*c*b-o*m*b-h*c*f+o*p*f,x=u*p*l-d*m*l-u*c*b+r*m*b+d*c*f-r*p*f,v=d*g*l-u*h*l+u*o*b-r*g*b-d*o*f+r*h*f,w=u*h*c-d*g*c-u*o*p+r*g*p+d*o*m-r*h*m,E=t*_+n*x+i*v+s*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=_*T,e[1]=(g*p*s-h*m*s-g*i*b+n*m*b+h*i*f-n*p*f)*T,e[2]=(o*m*s-g*c*s+g*i*l-n*m*l-o*i*f+n*c*f)*T,e[3]=(h*c*s-o*p*s-h*i*l+n*p*l+o*i*b-n*c*b)*T,e[4]=x*T,e[5]=(d*m*s-u*p*s+u*i*b-t*m*b-d*i*f+t*p*f)*T,e[6]=(u*c*s-r*m*s-u*i*l+t*m*l+r*i*f-t*c*f)*T,e[7]=(r*p*s-d*c*s+d*i*l-t*p*l-r*i*b+t*c*b)*T,e[8]=v*T,e[9]=(u*h*s-d*g*s-u*n*b+t*g*b+d*n*f-t*h*f)*T,e[10]=(r*g*s-u*o*s+u*n*l-t*g*l-r*n*f+t*o*f)*T,e[11]=(d*o*s-r*h*s-d*n*l+t*h*l+r*n*b-t*o*b)*T,e[12]=w*T,e[13]=(d*g*i-u*h*i+u*n*p-t*g*p-d*n*m+t*h*m)*T,e[14]=(u*o*i-r*g*i-u*n*c+t*g*c+r*n*m-t*o*m)*T,e[15]=(r*h*i-d*o*i+d*n*c-t*h*c-r*n*p+t*o*p)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,c=e.z,l=s*r,d=s*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*r,0,l*c-i*o,d*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,o=t._z,c=t._w,l=s+s,d=r+r,h=o+o,p=s*l,b=s*d,u=s*h,g=r*d,m=r*h,f=o*h,_=c*l,x=c*d,v=c*h,w=n.x,E=n.y,T=n.z;return i[0]=(1-(g+f))*w,i[1]=(b+v)*w,i[2]=(u-x)*w,i[3]=0,i[4]=(b-v)*E,i[5]=(1-(p+f))*E,i[6]=(m+_)*E,i[7]=0,i[8]=(u+x)*T,i[9]=(m-_)*T,i[10]=(1-(p+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Oi.set(i[0],i[1],i[2]).length();const r=Oi.set(i[4],i[5],i[6]).length(),o=Oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],na.copy(this);const l=1/s,d=1/r,h=1/o;return na.elements[0]*=l,na.elements[1]*=l,na.elements[2]*=l,na.elements[4]*=d,na.elements[5]*=d,na.elements[6]*=d,na.elements[8]*=h,na.elements[9]*=h,na.elements[10]*=h,t.setFromRotationMatrix(na),n.x=s,n.y=r,n.z=o,this}makePerspective(e,t,n,i,s,r,o=ka){const c=this.elements,l=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i);let b,u;if(o===ka)b=-(r+s)/(r-s),u=-2*r*s/(r-s);else if(o===Go)b=-r/(r-s),u=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=u,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=ka){const c=this.elements,l=1/(t-e),d=1/(n-i),h=1/(r-s),p=(t+e)*l,b=(n+i)*d;let u,g;if(o===ka)u=(r+s)*h,g=-2*h;else if(o===Go)u=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-b,c[2]=0,c[6]=0,c[10]=g,c[14]=-u,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Oi=new C,na=new Ve,Vm=new C(0,0,0),Wm=new C(1,1,1),qa=new C,Jr=new C,Bn=new C,Fh=new Ve,Nh=new ha;class Wn{constructor(e=0,t=0,n=0,i=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],o=i[8],c=i[1],l=i[5],d=i[9],h=i[2],p=i[6],b=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,b),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,b),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,b),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,b),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,b));break;case"XZY":this._z=Math.asin(-ft(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qm=0;const Uh=new C,Bi=new ha,wa=new Ve,Zr=new C,Vs=new C,Xm=new C,Km=new ha,Oh=new C(1,0,0),Bh=new C(0,1,0),zh=new C(0,0,1),Hh={type:"added"},Ym={type:"removed"},zi={type:"childadded",child:null},kc={type:"childremoved",child:null};class At extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new C,t=new Wn,n=new ha,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ct}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(Bh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(Bh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wa.lookAt(Vs,Zr,this.up):wa.lookAt(Zr,Vs,this.up),this.quaternion.setFromRotationMatrix(wa),i&&(wa.extractRotation(i.matrixWorld),Bi.setFromRotationMatrix(wa),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hh),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wa.multiply(e.parent.matrixWorld)),e.applyMatrix4(wa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hh),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){const o=r(e.geometries),c=r(e.materials),l=r(e.textures),d=r(e.images),h=r(e.shapes),p=r(e.skeletons),b=r(e.animations),u=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),b.length>0&&(n.animations=b),u.length>0&&(n.nodes=u)}return n.object=i,n;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}At.DEFAULT_UP=new C(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const aa=new C,Ea=new C,Lc=new C,Ta=new C,Hi=new C,ji=new C,jh=new C,Dc=new C,Fc=new C,Nc=new C,Uc=new Lt,Oc=new Lt,Bc=new Lt;class Jn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),aa.subVectors(e,t),i.cross(aa);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){aa.subVectors(i,t),Ea.subVectors(n,t),Lc.subVectors(e,t);const r=aa.dot(aa),o=aa.dot(Ea),c=aa.dot(Lc),l=Ea.dot(Ea),d=Ea.dot(Lc),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,b=(l*c-o*d)*p,u=(r*d-o*c)*p;return s.set(1-b-u,u,b)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ta)===null?!1:Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,t,n,i,s,r,o,c){return this.getBarycoord(e,t,n,i,Ta)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ta.x),c.addScaledVector(r,Ta.y),c.addScaledVector(o,Ta.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return Uc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Uc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Uc,s.x),r.addScaledVector(Oc,s.y),r.addScaledVector(Bc,s.z),r}static isFrontFacing(e,t,n,i){return aa.subVectors(n,t),Ea.subVectors(e,t),aa.cross(Ea).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return aa.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),aa.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Jn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,o;Hi.subVectors(i,n),ji.subVectors(s,n),Dc.subVectors(e,n);const c=Hi.dot(Dc),l=ji.dot(Dc);if(c<=0&&l<=0)return t.copy(n);Fc.subVectors(e,i);const d=Hi.dot(Fc),h=ji.dot(Fc);if(d>=0&&h<=d)return t.copy(i);const p=c*h-d*l;if(p<=0&&c>=0&&d<=0)return r=c/(c-d),t.copy(n).addScaledVector(Hi,r);Nc.subVectors(e,s);const b=Hi.dot(Nc),u=ji.dot(Nc);if(u>=0&&b<=u)return t.copy(s);const g=b*l-c*u;if(g<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ji,o);const m=d*u-b*h;if(m<=0&&h-d>=0&&b-u>=0)return jh.subVectors(s,i),o=(h-d)/(h-d+(b-u)),t.copy(i).addScaledVector(jh,o);const f=1/(m+g+p);return r=g*f,o=p*f,t.copy(n).addScaledVector(Hi,r).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xa={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function zc(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=wt.workingColorSpace){if(e=jd(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=zc(r,s,e+1/3),this.g=zc(r,s,e),this.b=zc(r,s,e-1/3)}return wt.toWorkingColorSpace(this,i),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return wt.fromWorkingColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(yn.copy(this),t);const n=yn.r,i=yn.g,s=yn.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=d<=.5?h/(r+o):h/(2-r-o),r){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=qt){wt.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,n=yn.g,i=yn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Xa),this.setHSL(Xa.h+e,Xa.s+t,Xa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xa),e.getHSL(Qr);const n=cr(Xa.h,Qr.h,t),i=cr(Xa.s,Qr.s,t),s=cr(Xa.l,Qr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ke;ke.NAMES=Hu;let Jm=0;class Vn extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=la(),this.name="",this.type="Material",this.blending=ss,this.side=Ua,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Pl,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==Ua&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Pl&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const c=s[o];delete c.metadata,r.push(c)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $e extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ia=Zm();function Zm(){const a=new ArrayBuffer(4),e=new Float32Array(a),t=new Uint32Array(a),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,s[c]=l|d}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:r,offsetTable:o}}function Qm(a){Math.abs(a)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),a=ft(a,-65504,65504),Ia.floatView[0]=a;const e=Ia.uint32View[0],t=e>>23&511;return Ia.baseTable[t]+((e&8388607)>>Ia.shiftTable[t])}function $m(a){const e=a>>10;return Ia.uint32View[0]=Ia.mantissaTable[Ia.offsetTable[e]+(a&1023)]+Ia.exponentTable[e],Ia.floatView[0]}const $r={toHalfFloat:Qm,fromHalfFloat:$m},an=new C,eo=new Me;class vt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ra(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ra(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ra(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ra(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ra(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ud&&(e.usage=this.usage),e}}class ju extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gu extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qe extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let eb=0;const qn=new Ve,Hc=new At,Gi=new C,zn=new ma,Ws=new ma,hn=new C;class Rt extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?Gu:ju)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ma);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const o=t[s];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(zn.min,Ws.min),zn.expandByPoint(hn),hn.addVectors(zn.max,Ws.max),zn.expandByPoint(hn)):(zn.expandByPoint(Ws.min),zn.expandByPoint(Ws.max))}zn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let s=0,r=t.length;s<r;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)hn.fromBufferAttribute(o,l),c&&(Gi.fromBufferAttribute(e,l),hn.add(Gi)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new C,c[R]=new C;const l=new C,d=new C,h=new C,p=new Me,b=new Me,u=new Me,g=new C,m=new C;function f(R,M,y){l.fromBufferAttribute(n,R),d.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),p.fromBufferAttribute(s,R),b.fromBufferAttribute(s,M),u.fromBufferAttribute(s,y),d.sub(l),h.sub(l),b.sub(p),u.sub(p);const P=1/(b.x*u.y-u.x*b.y);isFinite(P)&&(g.copy(d).multiplyScalar(u.y).addScaledVector(h,-b.y).multiplyScalar(P),m.copy(h).multiplyScalar(b.x).addScaledVector(d,-u.x).multiplyScalar(P),o[R].add(g),o[M].add(g),o[y].add(g),c[R].add(m),c[M].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,M=_.length;R<M;++R){const y=_[R],P=y.start,L=y.count;for(let F=P,G=P+L;F<G;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new C,v=new C,w=new C,E=new C;function T(R){w.fromBufferAttribute(i,R),E.copy(w);const M=o[R];x.copy(M),x.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(E,M);const P=v.dot(c[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,P)}for(let R=0,M=_.length;R<M;++R){const y=_[R],P=y.start,L=y.count;for(let F=P,G=P+L;F<G;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,b=n.count;p<b;p++)n.setXYZ(p,0,0,0);const i=new C,s=new C,r=new C,o=new C,c=new C,l=new C,d=new C,h=new C;if(e)for(let p=0,b=e.count;p<b;p+=3){const u=e.getX(p+0),g=e.getX(p+1),m=e.getX(p+2);i.fromBufferAttribute(t,u),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),d.subVectors(r,s),h.subVectors(i,s),d.cross(h),o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,b=t.count;p<b;p+=3)i.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),d.subVectors(r,s),h.subVectors(i,s),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,p=new l.constructor(c.length*d);let b=0,u=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?b=c[g]*o.data.stride+o.offset:b=c[g]*d;for(let f=0;f<d;f++)p[u++]=l[b++]}return new vt(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,h=l.length;d<h;d++){const p=l[d],b=e(p,n);c.push(b)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,p=l.length;h<p;h++){const b=l[h];d.push(b.toJSON(e.data))}d.length>0&&(i[c]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const d=i[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],h=s[l];for(let p=0,b=h.length;p<b;p++)d.push(h[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gh=new Ve,li=new cc,to=new ba,Vh=new C,no=new C,ao=new C,io=new C,jc=new C,so=new C,Wh=new C,ro=new C;class _e extends At{constructor(e=new Rt,t=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){so.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],h=s[c];d!==0&&(jc.fromBufferAttribute(h,e),r?so.addScaledVector(jc,d):so.addScaledVector(jc.sub(t),d))}t.add(so)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(to.containsPoint(li.origin)===!1&&(li.intersectSphere(to,Vh)===null||li.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Gh.copy(s).invert(),li.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,p=s.groups,b=s.drawRange;if(o!==null)if(Array.isArray(r))for(let u=0,g=p.length;u<g;u++){const m=p[u],f=r[m.materialIndex],_=Math.max(m.start,b.start),x=Math.min(o.count,Math.min(m.start+m.count,b.start+b.count));for(let v=_,w=x;v<w;v+=3){const E=o.getX(v),T=o.getX(v+1),R=o.getX(v+2);i=oo(this,f,e,n,l,d,h,E,T,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const u=Math.max(0,b.start),g=Math.min(o.count,b.start+b.count);for(let m=u,f=g;m<f;m+=3){const _=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);i=oo(this,r,e,n,l,d,h,_,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let u=0,g=p.length;u<g;u++){const m=p[u],f=r[m.materialIndex],_=Math.max(m.start,b.start),x=Math.min(c.count,Math.min(m.start+m.count,b.start+b.count));for(let v=_,w=x;v<w;v+=3){const E=v,T=v+1,R=v+2;i=oo(this,f,e,n,l,d,h,E,T,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const u=Math.max(0,b.start),g=Math.min(c.count,b.start+b.count);for(let m=u,f=g;m<f;m+=3){const _=m,x=m+1,v=m+2;i=oo(this,r,e,n,l,d,h,_,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function tb(a,e,t,n,i,s,r,o){let c;if(e.side===kn?c=n.intersectTriangle(r,s,i,!0,o):c=n.intersectTriangle(i,s,r,e.side===Ua,o),c===null)return null;ro.copy(o),ro.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(ro);return l<t.near||l>t.far?null:{distance:l,point:ro.clone(),object:a}}function oo(a,e,t,n,i,s,r,o,c,l){a.getVertexPosition(o,no),a.getVertexPosition(c,ao),a.getVertexPosition(l,io);const d=tb(a,e,t,n,no,ao,io,Wh);if(d){const h=new C;Jn.getBarycoord(Wh,no,ao,io,h),i&&(d.uv=Jn.getInterpolatedAttribute(i,o,c,l,h,new Me)),s&&(d.uv1=Jn.getInterpolatedAttribute(s,o,c,l,h,new Me)),r&&(d.normal=Jn.getInterpolatedAttribute(r,o,c,l,h,new C),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new C,materialIndex:0};Jn.getNormal(no,ao,io,p.normal),d.face=p,d.barycoord=h}return d}class nt extends Rt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],d=[],h=[];let p=0,b=0;u("z","y","x",-1,-1,n,t,e,r,s,0),u("z","y","x",1,-1,n,t,-e,r,s,1),u("x","z","y",1,1,e,n,t,i,r,2),u("x","z","y",1,-1,e,n,-t,i,r,3),u("x","y","z",1,-1,e,t,n,i,s,4),u("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(h,2));function u(g,m,f,_,x,v,w,E,T,R,M){const y=v/T,P=w/R,L=v/2,F=w/2,G=E/2,W=T+1,U=R+1;let H=0,D=0;const J=new C;for(let Y=0;Y<U;Y++){const ae=Y*P-F;for(let be=0;be<W;be++){const le=be*y-L;J[g]=le*_,J[m]=ae*x,J[f]=G,l.push(J.x,J.y,J.z),J[g]=0,J[m]=0,J[f]=E>0?1:-1,d.push(J.x,J.y,J.z),h.push(be/T),h.push(1-Y/R),H+=1}}for(let Y=0;Y<R;Y++)for(let ae=0;ae<T;ae++){const be=p+ae+W*Y,le=p+ae+W*(Y+1),N=p+(ae+1)+W*(Y+1),X=p+(ae+1)+W*Y;c.push(be,le,X),c.push(le,N,X),D+=6}o.addGroup(b,D,M),b+=D,p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function An(a){const e={};for(let t=0;t<a.length;t++){const n=gs(a[t]);for(const i in n)e[i]=n[i]}return e}function nb(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Vu(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const Tr={clone:gs,merge:An};var ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ib=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ab,this.fragmentShader=ib,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=nb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Wu extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ka}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ka=new C,qh=new Me,Xh=new Me;class Rn extends Wu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z),Ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ka.x,Ka.y).multiplyScalar(-e/Ka.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Xh),t.subVectors(Xh,qh)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vi=-90,Wi=1;class sb extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Rn(Vi,Wi,e,t);i.layers=this.layers,this.add(i);const s=new Rn(Vi,Wi,e,t);s.layers=this.layers,this.add(s);const r=new Rn(Vi,Wi,e,t);r.layers=this.layers,this.add(r);const o=new Rn(Vi,Wi,e,t);o.layers=this.layers,this.add(o);const c=new Rn(Vi,Wi,e,t);c.layers=this.layers,this.add(c);const l=new Rn(Vi,Wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,c]=t;for(const l of t)this.remove(l);if(e===ka)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,c,l,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,p,b),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class qu extends on{constructor(e,t,n,i,s,r,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:fs,super(e,t,n,i,s,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rb extends da{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nt(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:Fa});s.uniforms.tEquirect.value=t;const r=new _e(i,s),o=t.minFilter;return t.minFilter===oa&&(t.minFilter=pn),new sb(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Gd{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new Gd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ob extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ud,this.updateRanges=[],this.version=0,this.uuid=la()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=la()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=la()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new C;class Ar{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ra(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ra(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ra(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ra(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ra(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ar(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rr extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qi;const qs=new C,Xi=new C,Ki=new C,Yi=new Me,Xs=new Me,Ku=new Ve,co=new C,Ks=new C,lo=new C,Kh=new Me,Gc=new Me,Yh=new Me;class Vo extends At{constructor(e=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",qi===void 0){qi=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xu(t,5);qi.setIndex([0,1,2,0,2,3]),qi.setAttribute("position",new Ar(n,3,0,!1)),qi.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=qi,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),Ku.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ki.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-Ki.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;ho(co.set(-.5,-.5,0),Ki,r,Xi,i,s),ho(Ks.set(.5,-.5,0),Ki,r,Xi,i,s),ho(lo.set(.5,.5,0),Ki,r,Xi,i,s),Kh.set(0,0),Gc.set(1,0),Yh.set(1,1);let o=e.ray.intersectTriangle(co,Ks,lo,!1,qs);if(o===null&&(ho(Ks.set(-.5,.5,0),Ki,r,Xi,i,s),Gc.set(0,1),o=e.ray.intersectTriangle(co,lo,Ks,!1,qs),o===null))return;const c=e.ray.origin.distanceTo(qs);c<e.near||c>e.far||t.push({distance:c,point:qs.clone(),uv:Jn.getInterpolation(qs,co,Ks,lo,Kh,Gc,Yh,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ho(a,e,t,n,i,s){Yi.subVectors(a,t).addScalar(.5).multiply(n),i!==void 0?(Xs.x=s*Yi.x-i*Yi.y,Xs.y=i*Yi.x+s*Yi.y):Xs.copy(Yi),a.copy(e),a.x+=Xs.x,a.y+=Xs.y,a.applyMatrix4(Ku)}const Jh=new C,Zh=new Lt,Qh=new Lt,cb=new C,$h=new Ve,fo=new C,Vc=new ba,ef=new Ve,Wc=new cc;class lb extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ma),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ba),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vc.copy(this.boundingSphere),Vc.applyMatrix4(i),e.ray.intersectsSphere(Vc)!==!1&&(ef.copy(i).invert(),Wc.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===im?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Zh.fromBufferAttribute(i.attributes.skinIndex,e),Qh.fromBufferAttribute(i.attributes.skinWeight,e),Jh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=Qh.getComponent(s);if(r!==0){const o=Zh.getComponent(s);$h.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(cb.copy(Jh).applyMatrix4($h),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Yu extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Vd extends on{constructor(e=null,t=1,n=1,i,s,r,o,c,l=Ln,d=Ln,h,p){super(null,r,o,c,l,d,i,s,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tf=new Ve,db=new Ve;class Wd{constructor(e=[],t=[]){this.uuid=la(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const o=e[s]?e[s].matrixWorld:db;tf.multiplyMatrices(o,t[s]),tf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Wd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Vd(t,e,e,Zn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Yu),this.bones.push(r),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const r=t[i];e.bones.push(r.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class pd extends vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ji=new Ve,nf=new Ve,uo=[],af=new ma,hb=new Ve,Ys=new _e,Js=new ba;class Pt extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ma),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),af.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(af)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ba),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),Js.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ji),nf.multiplyMatrices(n,Ji),Ys.matrixWorld=nf,Ys.raycast(e,uo);for(let r=0,o=uo.length;r<o;r++){const c=uo[r];c.instanceId=s,c.object=this,t.push(c)}uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vd(new Float32Array(i*this.count),i,this.count,Od,Un));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const qc=new C,fb=new C,ub=new ct;class pi{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=qc.subVectors(n,t).cross(fb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ub.getNormalMatrix(e),i=this.coplanarPoint(qc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new ba,po=new C;class qd{constructor(e=new pi,t=new pi,n=new pi,i=new pi,s=new pi,r=new pi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ka){const n=this.planes,i=e.elements,s=i[0],r=i[1],o=i[2],c=i[3],l=i[4],d=i[5],h=i[6],p=i[7],b=i[8],u=i[9],g=i[10],m=i[11],f=i[12],_=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-s,p-l,m-b,v-f).normalize(),n[1].setComponents(c+s,p+l,m+b,v+f).normalize(),n[2].setComponents(c+r,p+d,m+u,v+_).normalize(),n[3].setComponents(c-r,p-d,m-u,v-_).normalize(),n[4].setComponents(c-o,p-h,m-g,v-x).normalize(),t===ka)n[5].setComponents(c+o,p+h,m+g,v+x).normalize();else if(t===Go)n[5].setComponents(o,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(po.x=i.normal.x>0?e.max.x:e.min.x,po.y=i.normal.y>0?e.max.y:e.min.y,po.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ju extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wo=new C,qo=new C,sf=new Ve,Zs=new cc,mo=new ba,Xc=new C,rf=new C;class Xd extends At{constructor(e=new Rt,t=new Ju){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Wo.fromBufferAttribute(t,i-1),qo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wo.distanceTo(qo);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=s,e.ray.intersectsSphere(mo)===!1)return;sf.copy(i).invert(),Zs.copy(e.ray).applyMatrix4(sf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){const b=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let g=b,m=u-1;g<m;g+=l){const f=d.getX(g),_=d.getX(g+1),x=bo(this,e,Zs,c,f,_);x&&t.push(x)}if(this.isLineLoop){const g=d.getX(u-1),m=d.getX(b),f=bo(this,e,Zs,c,g,m);f&&t.push(f)}}else{const b=Math.max(0,r.start),u=Math.min(p.count,r.start+r.count);for(let g=b,m=u-1;g<m;g+=l){const f=bo(this,e,Zs,c,g,g+1);f&&t.push(f)}if(this.isLineLoop){const g=bo(this,e,Zs,c,u-1,b);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function bo(a,e,t,n,i,s){const r=a.geometry.attributes.position;if(Wo.fromBufferAttribute(r,i),qo.fromBufferAttribute(r,s),t.distanceSqToSegment(Wo,qo,Xc,rf)>n)return;Xc.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Xc);if(!(c<e.near||c>e.far))return{distance:c,point:rf.clone().applyMatrix4(a.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:a}}const of=new C,cf=new C;class pb extends Xd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)of.fromBufferAttribute(t,i),cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+of.distanceTo(cf);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mb extends Xd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Xo extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lf=new Ve,md=new cc,go=new ba,xo=new C;class bd extends At{constructor(e=new Rt,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=s,e.ray.intersectsSphere(go)===!1)return;lf.copy(i).invert(),md.copy(e.ray).applyMatrix4(lf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const p=Math.max(0,r.start),b=Math.min(l.count,r.start+r.count);for(let u=p,g=b;u<g;u++){const m=l.getX(u);xo.fromBufferAttribute(h,m),df(xo,m,c,i,e,t,this)}}else{const p=Math.max(0,r.start),b=Math.min(h.count,r.start+r.count);for(let u=p,g=b;u<g;u++)xo.fromBufferAttribute(h,u),df(xo,u,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function df(a,e,t,n,i,s,r){const o=md.distanceSqToPoint(a);if(o<t){const c=new C;md.closestPointToPoint(a,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class kt extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}class sn extends on{constructor(e,t,n,i,s,r,o,c,l){super(e,t,n,i,s,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zu extends on{constructor(e,t,n,i,s,r,o,c,l,d=rs){if(d!==rs&&d!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===rs&&(n=wi),n===void 0&&d===ms&&(n=ps),super(null,i,s,r,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ln,this.minFilter=c!==void 0?c:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class za{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);const d=n[i],p=n[i+1]-d,b=(r-d)/p;return(i+b)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),o=this.getPoint(s),c=t||(r.isVector2?new Me:new C);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,i=[],s=[],r=[],o=new C,c=new Ve;for(let b=0;b<=e;b++){const u=b/e;i[b]=this.getTangentAt(u,new C)}s[0]=new C,r[0]=new C;let l=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let b=1;b<=e;b++){if(s[b]=s[b-1].clone(),r[b]=r[b-1].clone(),o.crossVectors(i[b-1],i[b]),o.length()>Number.EPSILON){o.normalize();const u=Math.acos(ft(i[b-1].dot(i[b]),-1,1));s[b].applyMatrix4(c.makeRotationAxis(o,u))}r[b].crossVectors(i[b],s[b])}if(t===!0){let b=Math.acos(ft(s[0].dot(s[e]),-1,1));b/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(b=-b);for(let u=1;u<=e;u++)s[u].applyMatrix4(c.makeRotationAxis(i[u],b*u)),r[u].crossVectors(i[u],s[u])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Qu extends za{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,b=l-this.aY;c=p*d-b*h+this.aX,l=p*h+b*d+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bb extends Qu{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Kd(){let a=0,e=0,t=0,n=0;function i(s,r,o,c){a=s,e=o,t=-3*s+3*r-2*o-c,n=2*s-2*r+o+c}return{initCatmullRom:function(s,r,o,c,l){i(r,o,l*(o-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,o,c,l,d,h){let p=(r-s)/l-(o-s)/(l+d)+(o-r)/d,b=(o-r)/d-(c-r)/(d+h)+(c-o)/h;p*=d,b*=d,i(r,o,p,b)},calc:function(s){const r=s*s,o=r*s;return a+e*s+t*r+n*o}}}const vo=new C,Kc=new Kd,Yc=new Kd,Jc=new Kd;class cs extends za{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){const n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,d;this.closed||o>0?l=i[(o-1)%s]:(vo.subVectors(i[0],i[1]).add(i[0]),l=vo);const h=i[o%s],p=i[(o+1)%s];if(this.closed||o+2<s?d=i[(o+2)%s]:(vo.subVectors(i[s-1],i[s-2]).add(i[s-1]),d=vo),this.curveType==="centripetal"||this.curveType==="chordal"){const b=this.curveType==="chordal"?.5:.25;let u=Math.pow(l.distanceToSquared(h),b),g=Math.pow(h.distanceToSquared(p),b),m=Math.pow(p.distanceToSquared(d),b);g<1e-4&&(g=1),u<1e-4&&(u=g),m<1e-4&&(m=g),Kc.initNonuniformCatmullRom(l.x,h.x,p.x,d.x,u,g,m),Yc.initNonuniformCatmullRom(l.y,h.y,p.y,d.y,u,g,m),Jc.initNonuniformCatmullRom(l.z,h.z,p.z,d.z,u,g,m)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(l.x,h.x,p.x,d.x,this.tension),Yc.initCatmullRom(l.y,h.y,p.y,d.y,this.tension),Jc.initCatmullRom(l.z,h.z,p.z,d.z,this.tension));return n.set(Kc.calc(c),Yc.calc(c),Jc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hf(a,e,t,n,i){const s=(n-e)*.5,r=(i-t)*.5,o=a*a,c=a*o;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*o+s*a+t}function gb(a,e){const t=1-a;return t*t*e}function xb(a,e){return 2*(1-a)*a*e}function vb(a,e){return a*a*e}function lr(a,e,t,n){return gb(a,e)+xb(a,t)+vb(a,n)}function _b(a,e){const t=1-a;return t*t*t*e}function yb(a,e){const t=1-a;return 3*t*t*a*e}function Mb(a,e){return 3*(1-a)*a*a*e}function Sb(a,e){return a*a*a*e}function dr(a,e,t,n,i){return _b(a,e)+yb(a,t)+Mb(a,n)+Sb(a,i)}class wb extends za{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){const n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(dr(e,i.x,s.x,r.x,o.x),dr(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Eb extends za{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){const n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(dr(e,i.x,s.x,r.x,o.x),dr(e,i.y,s.y,r.y,o.y),dr(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tb extends za{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ab extends za{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rb extends za{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(lr(e,i.x,s.x,r.x),lr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $u extends za{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(lr(e,i.x,s.x,r.x),lr(e,i.y,s.y,r.y),lr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cb extends za{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,c=i[r===0?r:r-1],l=i[r],d=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(hf(o,c.x,l.x,d.x,h.x),hf(o,c.y,l.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Me().fromArray(i))}return this}}var Ib=Object.freeze({__proto__:null,ArcCurve:bb,CatmullRomCurve3:cs,CubicBezierCurve:wb,CubicBezierCurve3:Eb,EllipseCurve:Qu,LineCurve:Tb,LineCurve3:Ab,QuadraticBezierCurve:Rb,QuadraticBezierCurve3:$u,SplineCurve:Cb});class lc extends Rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],r=[],o=[],c=[],l=new C,d=new Me;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const b=n+h/t*i;l.x=e*Math.cos(b),l.y=e*Math.sin(b),r.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(r[p]/e+1)/2,d.y=(r[p+1]/e+1)/2,c.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pa extends Rt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const d=[],h=[],p=[],b=[];let u=0;const g=[],m=n/2;let f=0;_(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(b,2));function _(){const v=new C,w=new C;let E=0;const T=(t-e)/n;for(let R=0;R<=s;R++){const M=[],y=R/s,P=y*(t-e)+e;for(let L=0;L<=i;L++){const F=L/i,G=F*c+o,W=Math.sin(G),U=Math.cos(G);w.x=P*W,w.y=-y*n+m,w.z=P*U,h.push(w.x,w.y,w.z),v.set(W,T,U).normalize(),p.push(v.x,v.y,v.z),b.push(F,1-y),M.push(u++)}g.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){const y=g[M][R],P=g[M+1][R],L=g[M+1][R+1],F=g[M][R+1];(e>0||M!==0)&&(d.push(y,P,F),E+=3),(t>0||M!==s-1)&&(d.push(P,L,F),E+=3)}l.addGroup(f,E,0),f+=E}function x(v){const w=u,E=new Me,T=new C;let R=0;const M=v===!0?e:t,y=v===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,m*y,0),p.push(0,y,0),b.push(.5,.5),u++;const P=u;for(let L=0;L<=i;L++){const G=L/i*c+o,W=Math.cos(G),U=Math.sin(G);T.x=M*U,T.y=m*y,T.z=M*W,h.push(T.x,T.y,T.z),p.push(0,y,0),E.x=W*.5+.5,E.y=U*.5*y+.5,b.push(E.x,E.y),u++}for(let L=0;L<i;L++){const F=w+L,G=P+L;v===!0?d.push(G,G+1,F):d.push(G+1,G,F),R+=3}l.addGroup(f,R,v===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yd extends Rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];o(i),l(n),d(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const x=new C,v=new C,w=new C;for(let E=0;E<t.length;E+=3)b(t[E+0],x),b(t[E+1],v),b(t[E+2],w),c(x,v,w,_)}function c(_,x,v,w){const E=w+1,T=[];for(let R=0;R<=E;R++){T[R]=[];const M=_.clone().lerp(v,R/E),y=x.clone().lerp(v,R/E),P=E-R;for(let L=0;L<=P;L++)L===0&&R===E?T[R][L]=M:T[R][L]=M.clone().lerp(y,L/P)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){const y=Math.floor(M/2);M%2===0?(p(T[R][y+1]),p(T[R+1][y]),p(T[R][y])):(p(T[R][y+1]),p(T[R+1][y+1]),p(T[R+1][y]))}}function l(_){const x=new C;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(_),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function d(){const _=new C;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];const v=m(_)/2/Math.PI+.5,w=f(_)/Math.PI+.5;r.push(v,1-w)}u(),h()}function h(){for(let _=0;_<r.length;_+=6){const x=r[_+0],v=r[_+2],w=r[_+4],E=Math.max(x,v,w),T=Math.min(x,v,w);E>.9&&T<.1&&(x<.2&&(r[_+0]+=1),v<.2&&(r[_+2]+=1),w<.2&&(r[_+4]+=1))}}function p(_){s.push(_.x,_.y,_.z)}function b(_,x){const v=_*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function u(){const _=new C,x=new C,v=new C,w=new C,E=new Me,T=new Me,R=new Me;for(let M=0,y=0;M<s.length;M+=9,y+=6){_.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),E.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),R.set(r[y+4],r[y+5]),w.copy(_).add(x).add(v).divideScalar(3);const P=m(w);g(E,y+0,_,P),g(T,y+2,x,P),g(R,y+4,v,P)}}function g(_,x,v,w){w<0&&_.x===1&&(r[x]=_.x-1),v.x===0&&v.z===0&&(r[x]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yd(e.vertices,e.indices,e.radius,e.details)}}class Jd extends Yd{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jd(e.radius,e.detail)}}class Zt extends Rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,h=e/o,p=t/c,b=[],u=[],g=[],m=[];for(let f=0;f<d;f++){const _=f*p-r;for(let x=0;x<l;x++){const v=x*h-s;u.push(v,-_,0),g.push(0,0,1),m.push(x/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){const x=_+l*f,v=_+l*(f+1),w=_+1+l*(f+1),E=_+1+l*f;b.push(x,v,E),b.push(v,w,E)}this.setIndex(b),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ei extends Rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const d=[],h=new C,p=new C,b=[],u=[],g=[],m=[];for(let f=0;f<=n;f++){const _=[],x=f/n;let v=0;f===0&&r===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const E=w/t;h.x=-e*Math.cos(i+E*s)*Math.sin(r+x*o),h.y=e*Math.cos(r+x*o),h.z=e*Math.sin(i+E*s)*Math.sin(r+x*o),u.push(h.x,h.y,h.z),p.copy(h).normalize(),g.push(p.x,p.y,p.z),m.push(E+v,1-x),_.push(l++)}d.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){const x=d[f][_+1],v=d[f][_],w=d[f+1][_],E=d[f+1][_+1];(f!==0||r>0)&&b.push(x,v,E),(f!==n-1||c<Math.PI)&&b.push(v,w,E)}this.setIndex(b),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hr extends Rt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],c=[],l=[],d=new C,h=new C,p=new C;for(let b=0;b<=n;b++)for(let u=0;u<=i;u++){const g=u/i*s,m=b/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),p.subVectors(h,d).normalize(),c.push(p.x,p.y,p.z),l.push(u/i),l.push(b/n)}for(let b=1;b<=n;b++)for(let u=1;u<=i;u++){const g=(i+1)*b+u-1,m=(i+1)*(b-1)+u-1,f=(i+1)*(b-1)+u,_=(i+1)*b+u;r.push(g,m,_),r.push(m,f,_)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ko extends Rt{constructor(e=new $u(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new C,c=new C,l=new Me;let d=new C;const h=[],p=[],b=[],u=[];g(),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(b,2));function g(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),_(),f()}function m(x){d=e.getPointAt(x/t,d);const v=r.normals[x],w=r.binormals[x];for(let E=0;E<=i;E++){const T=E/i*Math.PI*2,R=Math.sin(T),M=-Math.cos(T);c.x=M*v.x+R*w.x,c.y=M*v.y+R*w.y,c.z=M*v.z+R*w.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=d.x+n*c.x,o.y=d.y+n*c.y,o.z=d.z+n*c.z,h.push(o.x,o.y,o.z)}}function f(){for(let x=1;x<=t;x++)for(let v=1;v<=i;v++){const w=(i+1)*(x-1)+(v-1),E=(i+1)*x+(v-1),T=(i+1)*x+v,R=(i+1)*(x-1)+v;u.push(w,E,R),u.push(E,T,R)}}function _(){for(let x=0;x<=t;x++)for(let v=0;v<=i;v++)l.x=x/t,l.y=v/i,b.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ko(new Ib[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Pb extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pn extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class kb extends Vn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ht extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lb extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Db extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function _o(a,e,t){return!a||!t&&a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Fb(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Nb(a){function e(i,s){return a[i]-a[s]}const t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ff(a,e,t){const n=a.length,i=new a.constructor(n);for(let s=0,r=0;r!==n;++s){const o=t[s]*e;for(let c=0;c!==e;++c)i[r++]=a[o+c]}return i}function ep(a,e,t,n){let i=1,s=a[0];for(;s!==void 0&&s[n]===void 0;)s=a[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push.apply(t,r)),s=a[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=a[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=a[i++];while(s!==void 0)}class kr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{a:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break a;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){const o=n+r>>>1;e<t[o]?r=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ub extends kr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,r=e+1,o=i[s],c=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Th:s=e,o=2*t-n;break;case Ah:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Th:r=e,c=2*n-t;break;case Ah:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*d,this._offsetNext=r*d}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,b=this._weightNext,u=(n-t)/(i-t),g=u*u,m=g*u,f=-p*m+2*p*g-p*u,_=(1+p)*m+(-1.5-2*p)*g+(-.5+p)*u+1,x=(-1-b)*m+(1.5+b)*g+.5*u,v=b*m-b*g;for(let w=0;w!==o;++w)s[w]=f*r[d+w]+_*r[l+w]+x*r[c+w]+v*r[h+w];return s}}class Ob extends kr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(i-t),h=1-d;for(let p=0;p!==o;++p)s[p]=r[l+p]*h+r[c+p]*d;return s}}class Bb extends kr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ga{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ob(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ub(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case wr:t=this.InterpolantFactoryMethodLinear;break;case Sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(i!==void 0&&Fb(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sc,s=e.length-1;let r=1;for(let o=1;o<s;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(i)c=!0;else{const h=o*n,p=h-n,b=h+n;for(let u=0;u!==n;++u){const g=t[h+u];if(g!==t[p+u]||g!==t[b+u]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];const h=o*n,p=r*n;for(let b=0;b!==n;++b)t[p+b]=t[h+b]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ga.prototype.TimeBufferType=Float32Array;ga.prototype.ValueBufferType=Float32Array;ga.prototype.DefaultInterpolation=wr;class Rs extends ga{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Sr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class tp extends ga{}tp.prototype.ValueTypeName="color";class xs extends ga{}xs.prototype.ValueTypeName="number";class zb extends kr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let d=l+o;l!==d;l+=4)ha.slerpFlat(s,0,r,l-o,r,l,c);return s}}class vs extends ga{InterpolantFactoryMethodLinear(e){return new zb(this.times,this.values,this.getValueSize(),e)}}vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends ga{constructor(e,t,n){super(e,t,n)}}Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Sr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class _s extends ga{}_s.prototype.ValueTypeName="vector";class Hb{constructor(e="",t=-1,n=[],i=sm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=la(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Gb(n[r]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(ga.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,r=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);const d=Nb(c);c=ff(c,1,d),l=ff(l,1,d),!i&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new xs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(s);if(d&&d.length>1){const h=d[1];let p=i[h];p||(i[h]=p=[]),p.push(l)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,p,b,u,g){if(b.length!==0){const m=[],f=[];ep(b,m,f,u),m.length!==0&&g.push(new h(p,m,f))}},i=[],s=e.name||"default",r=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const p=l[h].keys;if(!(!p||p.length===0))if(p[0].morphTargets){const b={};let u;for(u=0;u<p.length;u++)if(p[u].morphTargets)for(let g=0;g<p[u].morphTargets.length;g++)b[p[u].morphTargets[g]]=-1;for(const g in b){const m=[],f=[];for(let _=0;_!==p[u].morphTargets.length;++_){const x=p[u];m.push(x.time),f.push(x.morphTarget===g?1:0)}i.push(new xs(".morphTargetInfluence["+g+"]",m,f))}c=b.length*r}else{const b=".bones["+t[h].name+"]";n(_s,b+".position",p,"pos",i),n(vs,b+".quaternion",p,"rot",i),n(_s,b+".scale",p,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function jb(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xs;case"vector":case"vector2":case"vector3":case"vector4":return _s;case"color":return tp;case"quaternion":return vs;case"bool":case"boolean":return Rs;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function Gb(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jb(a.type);if(a.times===void 0){const t=[],n=[];ep(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}const $a={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class Vb{constructor(e,t,n){const i=this;let s=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,s===!1&&i.onStart!==void 0&&i.onStart(d,r,o),s=!0},this.itemEnd=function(d){r++,i.onProgress!==void 0&&i.onProgress(d,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=l.length;h<p;h+=2){const b=l[h],u=l[h+1];if(b.global&&(b.lastIndex=0),b.test(d))return u}return null}}}const Wb=new Vb;class Ai{constructor(e){this.manager=e!==void 0?e:Wb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";const Aa={};class qb extends Error{constructor(e,t){super(e),this.response=t}}class Zd extends Ai{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=$a.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Aa[e]!==void 0){Aa[e].push({onLoad:t,onProgress:n,onError:i});return}Aa[e]=[],Aa[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Aa[e],h=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),b=p?parseInt(p):0,u=b!==0;let g=0;const m=new ReadableStream({start(f){_();function _(){h.read().then(({done:x,value:v})=>{if(x)f.close();else{g+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:u,loaded:g,total:b});for(let E=0,T=d.length;E<T;E++){const R=d[E];R.onProgress&&R.onProgress(w)}f.enqueue(v),_()}},x=>{f.error(x)})}}});return new Response(m)}else throw new qb(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),p=h&&h[1]?h[1].toLowerCase():void 0,b=new TextDecoder(p);return l.arrayBuffer().then(u=>b.decode(u))}}}).then(l=>{$a.add(e,l);const d=Aa[e];delete Aa[e];for(let h=0,p=d.length;h<p;h++){const b=d[h];b.onLoad&&b.onLoad(l)}}).catch(l=>{const d=Aa[e];if(d===void 0)throw this.manager.itemError(e),l;delete Aa[e];for(let h=0,p=d.length;h<p;h++){const b=d[h];b.onError&&b.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Xb extends Ai{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=$a.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const o=Er("img");function c(){d(),$a.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){d(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Kb extends Ai{constructor(e){super(e)}load(e,t,n,i){const s=this,r=new Vd,o=new Zd(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(d){if(i!==void 0)i(d);else{console.error(d);return}}l.image!==void 0?r.image=l.image:l.data!==void 0&&(r.image.width=l.width,r.image.height=l.height,r.image.data=l.data),r.wrapS=l.wrapS!==void 0?l.wrapS:Hn,r.wrapT=l.wrapT!==void 0?l.wrapT:Hn,r.magFilter=l.magFilter!==void 0?l.magFilter:pn,r.minFilter=l.minFilter!==void 0?l.minFilter:pn,r.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(r.colorSpace=l.colorSpace),l.flipY!==void 0&&(r.flipY=l.flipY),l.format!==void 0&&(r.format=l.format),l.type!==void 0&&(r.type=l.type),l.mipmaps!==void 0&&(r.mipmaps=l.mipmaps,r.minFilter=oa),l.mipmapCount===1&&(r.minFilter=pn),l.generateMipmaps!==void 0&&(r.generateMipmaps=l.generateMipmaps),r.needsUpdate=!0,t&&t(r,l)},n,i),r}}class Qd extends Ai{constructor(e){super(e)}load(e,t,n,i){const s=new on,r=new Xb(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class dc extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Yb extends dc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Zc=new Ve,uf=new C,pf=new C;class $d{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qd,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Jb extends $d{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Zb extends dc{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Jb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const mf=new Ve,Qs=new C,Qc=new C;class Qb extends $d{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Qs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qs),Qc.copy(n.position),Qc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qc),n.updateMatrixWorld(),i.makeTranslation(-Qs.x,-Qs.y,-Qs.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf)}}class $b extends dc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class hc extends Wu{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class eg extends $d{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class np extends dc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new eg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class tg extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=$a.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return $a.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),$a.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});$a.add(e,c),s.manager.itemStart(e)}}class ng extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ag{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=bf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function bf(){return performance.now()}const eh="\\[\\]\\.:\\/",ig=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",sg="[^"+eh.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",th),og=/(WCOD+)?/.source.replace("WCOD",sg),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),dg=new RegExp("^"+rg+og+cg+lg+"$"),hg=["material","materials","bones","map"];class fg{constructor(e,t,n){const i=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ot.Composite(e,t,n):new Ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(e){const t=dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);hg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const o=s[r];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=Ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[i];if(r===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=fg;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function gf(a,e,t,n){const i=ug(n);switch(t){case Cu:return a*e;case Pu:return a*e;case ku:return a*e*2;case Od:return a*e/i.components*i.byteLength;case Bd:return a*e/i.components*i.byteLength;case Lu:return a*e*2/i.components*i.byteLength;case zd:return a*e*2/i.components*i.byteLength;case Iu:return a*e*3/i.components*i.byteLength;case Zn:return a*e*4/i.components*i.byteLength;case Hd:return a*e*4/i.components*i.byteLength;case ko:case Lo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Do:case Fo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Gl:return Math.max(a,16)*Math.max(e,8)/4;case zl:case jl:return Math.max(a,8)*Math.max(e,8)/2;case Vl:case Wl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ql:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case ed:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case td:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case nd:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case ad:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case rd:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case No:case od:case cd:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Du:case ld:return Math.ceil(a/4)*Math.ceil(e/4)*8;case dd:case hd:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(a){switch(a){case Oa:case Tu:return{byteLength:1,components:1};case Mr:case Au:case jn:return{byteLength:2,components:1};case Nd:case Ud:return{byteLength:2,components:4};case wi:case Fd:case Un:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ld}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ld);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ap(){let a=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){a=s}}}function pg(a){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,p=a.createBuffer();a.bindBuffer(c,p),a.bufferData(c,l,d),o.onUploadCallback();let b;if(l instanceof Float32Array)b=a.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?b=a.HALF_FLOAT:b=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)b=a.SHORT;else if(l instanceof Uint32Array)b=a.UNSIGNED_INT;else if(l instanceof Int32Array)b=a.INT;else if(l instanceof Int8Array)b=a.BYTE;else if(l instanceof Uint8Array)b=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)b=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:b,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(a.bindBuffer(l,o),h.length===0)a.bufferSubData(l,0,d);else{h.sort((b,u)=>b.start-u.start);let p=0;for(let b=1;b<h.length;b++){const u=h[p],g=h[b];g.start<=u.start+u.count+1?u.count=Math.max(u.count,g.start+g.count-u.start):(++p,h[p]=g)}h.length=p+1;for(let b=0,u=h.length;b<u;b++){const g=h[b];a.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(a.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:r}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Cg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Fx=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,qx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:mg,alphahash_pars_fragment:bg,alphamap_fragment:gg,alphamap_pars_fragment:xg,alphatest_fragment:vg,alphatest_pars_fragment:_g,aomap_fragment:yg,aomap_pars_fragment:Mg,batching_pars_vertex:Sg,batching_vertex:wg,begin_vertex:Eg,beginnormal_vertex:Tg,bsdfs:Ag,iridescence_fragment:Rg,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Pg,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Fg,color_pars_vertex:Ng,color_vertex:Ug,common:Og,cube_uv_reflection_fragment:Bg,defaultnormal_vertex:zg,displacementmap_pars_vertex:Hg,displacementmap_vertex:jg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:qg,envmap_fragment:Xg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:Yg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:o0,envmap_vertex:Zg,fog_vertex:Qg,fog_pars_vertex:$g,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:a0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:c0,lights_toon_pars_fragment:l0,lights_phong_fragment:d0,lights_phong_pars_fragment:h0,lights_physical_fragment:f0,lights_physical_pars_fragment:u0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:b0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:_0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:k0,normal_fragment_maps:L0,normal_pars_fragment:D0,normal_pars_vertex:F0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:H0,opaque_fragment:j0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:q0,dithering_pars_fragment:X0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:Z0,shadowmap_vertex:Q0,shadowmask_pars_fragment:$0,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:nx,skinnormal_vertex:ax,specularmap_fragment:ix,specularmap_pars_fragment:sx,tonemapping_fragment:rx,tonemapping_pars_fragment:ox,transmission_fragment:cx,transmission_pars_fragment:lx,uv_pars_fragment:dx,uv_pars_vertex:hx,uv_vertex:fx,worldpos_vertex:ux,background_vert:px,background_frag:mx,backgroundCube_vert:bx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:vx,depth_vert:_x,depth_frag:yx,distanceRGBA_vert:Mx,distanceRGBA_frag:Sx,equirect_vert:wx,equirect_frag:Ex,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Ix,meshlambert_frag:Px,meshmatcap_vert:kx,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Fx,meshphong_vert:Nx,meshphong_frag:Ux,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:Hx,points_vert:jx,points_frag:Gx,shadow_vert:Vx,shadow_frag:Wx,sprite_vert:qx,sprite_frag:Xx},Ae={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ua={basic:{uniforms:An([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:An([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:An([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:An([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:An([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:An([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:An([Ae.points,Ae.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:An([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:An([Ae.common,Ae.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:An([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:An([Ae.sprite,Ae.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:An([Ae.common,Ae.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:An([Ae.lights,Ae.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ua.physical={uniforms:An([ua.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const yo={r:0,b:0,g:0},hi=new Wn,Kx=new Ve;function Yx(a,e,t,n,i,s,r){const o=new ke(0);let c=s===!0?0:1,l,d,h=null,p=0,b=null;function u(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function g(x){let v=!1;const w=u(x);w===null?f(o,c):w&&w.isColor&&(f(w,1),v=!0);const E=a.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(x,v){const w=u(v);w&&(w.isCubeTexture||w.mapping===rc)?(d===void 0&&(d=new _e(new nt(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:gs(ua.backgroundCube.uniforms),vertexShader:ua.backgroundCube.vertexShader,fragmentShader:ua.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),hi.copy(v.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(hi)),d.material.toneMapped=wt.getTransfer(w.colorSpace)!==Ft,(h!==w||p!==w.version||b!==a.toneMapping)&&(d.material.needsUpdate=!0,h=w,p=w.version,b=a.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new _e(new Zt(2,2),new In({name:"BackgroundMaterial",uniforms:gs(ua.background.uniforms),vertexShader:ua.background.vertexShader,fragmentShader:ua.background.fragmentShader,side:Ua,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=wt.getTransfer(w.colorSpace)!==Ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||p!==w.version||b!==a.toneMapping)&&(l.material.needsUpdate=!0,h=w,p=w.version,b=a.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,v){x.getRGB(yo,Vu(a)),n.buffers.color.setClear(yo.r,yo.g,yo.b,v,r)}function _(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(o,c)},render:g,addToRenderList:m,dispose:_}}function Jx(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=p(null);let s=i,r=!1;function o(y,P,L,F,G){let W=!1;const U=h(F,L,P);s!==U&&(s=U,l(s.object)),W=b(y,F,L,G),W&&u(y,F,L,G),G!==null&&e.update(G,a.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,v(y,P,L,F),G!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return a.createVertexArray()}function l(y){return a.bindVertexArray(y)}function d(y){return a.deleteVertexArray(y)}function h(y,P,L){const F=L.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let W=G[P.id];W===void 0&&(W={},G[P.id]=W);let U=W[F];return U===void 0&&(U=p(c()),W[F]=U),U}function p(y){const P=[],L=[],F=[];for(let G=0;G<t;G++)P[G]=0,L[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:F,object:y,attributes:{},index:null}}function b(y,P,L,F){const G=s.attributes,W=P.attributes;let U=0;const H=L.getAttributes();for(const D in H)if(H[D].location>=0){const Y=G[D];let ae=W[D];if(ae===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),Y===void 0||Y.attribute!==ae||ae&&Y.data!==ae.data)return!0;U++}return s.attributesNum!==U||s.index!==F}function u(y,P,L,F){const G={},W=P.attributes;let U=0;const H=L.getAttributes();for(const D in H)if(H[D].location>=0){let Y=W[D];Y===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));const ae={};ae.attribute=Y,Y&&Y.data&&(ae.data=Y.data),G[D]=ae,U++}s.attributes=G,s.attributesNum=U,s.index=F}function g(){const y=s.newAttributes;for(let P=0,L=y.length;P<L;P++)y[P]=0}function m(y){f(y,0)}function f(y,P){const L=s.newAttributes,F=s.enabledAttributes,G=s.attributeDivisors;L[y]=1,F[y]===0&&(a.enableVertexAttribArray(y),F[y]=1),G[y]!==P&&(a.vertexAttribDivisor(y,P),G[y]=P)}function _(){const y=s.newAttributes,P=s.enabledAttributes;for(let L=0,F=P.length;L<F;L++)P[L]!==y[L]&&(a.disableVertexAttribArray(L),P[L]=0)}function x(y,P,L,F,G,W,U){U===!0?a.vertexAttribIPointer(y,P,L,G,W):a.vertexAttribPointer(y,P,L,F,G,W)}function v(y,P,L,F){g();const G=F.attributes,W=L.getAttributes(),U=P.defaultAttributeValues;for(const H in W){const D=W[H];if(D.location>=0){let J=G[H];if(J===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const Y=J.normalized,ae=J.itemSize,be=e.get(J);if(be===void 0)continue;const le=be.buffer,N=be.type,X=be.bytesPerElement,fe=N===a.INT||N===a.UNSIGNED_INT||J.gpuType===Fd;if(J.isInterleavedBufferAttribute){const oe=J.data,de=oe.stride,ve=J.offset;if(oe.isInstancedInterleavedBuffer){for(let ze=0;ze<D.locationSize;ze++)f(D.location+ze,oe.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ze=0;ze<D.locationSize;ze++)m(D.location+ze);a.bindBuffer(a.ARRAY_BUFFER,le);for(let ze=0;ze<D.locationSize;ze++)x(D.location+ze,ae/D.locationSize,N,Y,de*X,(ve+ae/D.locationSize*ze)*X,fe)}else{if(J.isInstancedBufferAttribute){for(let oe=0;oe<D.locationSize;oe++)f(D.location+oe,J.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let oe=0;oe<D.locationSize;oe++)m(D.location+oe);a.bindBuffer(a.ARRAY_BUFFER,le);for(let oe=0;oe<D.locationSize;oe++)x(D.location+oe,ae/D.locationSize,N,Y,ae*X,ae/D.locationSize*oe*X,fe)}}else if(U!==void 0){const Y=U[H];if(Y!==void 0)switch(Y.length){case 2:a.vertexAttrib2fv(D.location,Y);break;case 3:a.vertexAttrib3fv(D.location,Y);break;case 4:a.vertexAttrib4fv(D.location,Y);break;default:a.vertexAttrib1fv(D.location,Y)}}}}_()}function w(){R();for(const y in n){const P=n[y];for(const L in P){const F=P[L];for(const G in F)d(F[G].object),delete F[G];delete P[L]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const L in P){const F=P[L];for(const G in F)d(F[G].object),delete F[G];delete P[L]}delete n[y.id]}function T(y){for(const P in n){const L=n[P];if(L[y.id]===void 0)continue;const F=L[y.id];for(const G in F)d(F[G].object),delete F[G];delete L[y.id]}}function R(){M(),r=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Zx(a,e,t){let n;function i(l){n=l}function s(l,d){a.drawArrays(n,l,d),t.update(d,n,1)}function r(l,d,h){h!==0&&(a.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let b=0;for(let u=0;u<h;u++)b+=d[u];t.update(b,n,1)}function c(l,d,h,p){if(h===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let u=0;u<l.length;u++)r(l[u],d[u],p[u]);else{b.multiDrawArraysInstancedWEBGL(n,l,0,d,0,p,0,h);let u=0;for(let g=0;g<h;g++)u+=d[g]*p[g];t.update(u,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Qx(a,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Zn&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Oa&&n.convert(T)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!R)}function c(T){if(T==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),u=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),_=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),x=a.getParameter(a.MAX_VARYING_VECTORS),v=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),w=u>0,E=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:b,maxVertexTextures:u,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function $x(a){const e=this;let t=null,n=0,i=!1,s=!1;const r=new pi,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const b=h.length!==0||p||n!==0||i;return i=p,n=h.length,b},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,b){const u=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,f=a.get(h);if(!i||u===null||u.length===0||s&&!m)s?d(null):l();else{const _=s?0:n,x=_*4;let v=f.clippingState||null;c.value=v,v=d(u,p,x,b);for(let w=0;w!==x;++w)v[w]=t[w];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,b,u){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=c.value,u!==!0||m===null){const f=b+g*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=b;x!==g;++x,v+=4)r.copy(h[x]).applyMatrix4(_,o),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function ev(a){let e=new WeakMap;function t(r,o){return o===zo?r.mapping=fs:o===Bl&&(r.mapping=us),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===zo||o===Bl)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new rb(c.height);return l.fromEquirectangularTexture(a,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const es=4,xf=[.125,.215,.35,.446,.526,.582],gi=20,$c=new hc,vf=new ke;let el=null,tl=0,nl=0,al=!1;const mi=(1+Math.sqrt(5))/2,Zi=1/mi,_f=[new C(-mi,Zi,0),new C(mi,Zi,0),new C(-Zi,0,mi),new C(Zi,0,mi),new C(0,mi,-Zi),new C(0,mi,Zi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(el,tl,nl),this._renderer.xr.enabled=al,e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:jn,format:Zn,colorSpace:wn,depthBuffer:!1},i=yf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(s)),this._blurMaterial=nv(s,e,t)}return i}_compileMaterial(e){const t=new _e(this._lodPlanes[0],e);this._renderer.compile(t,$c)}_sceneToCubeUV(e,t,n,i){const o=new Rn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(vf),d.toneMapping=ti,d.autoClear=!1;const b=new $e({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),u=new _e(new nt,b);let g=!1;const m=e.background;m?m.isColor&&(b.color.copy(m),e.background=null,g=!0):(b.color.copy(vf),g=!0);for(let f=0;f<6;f++){const _=f%3;_===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):_===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));const x=this._cubeSize;Mo(i,_*x,f>2?x:0,x,x),d.setRenderTarget(i),g&&d.render(u,o),d.render(e,o)}u.geometry.dispose(),u.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===fs||e.mapping===us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mf());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new _e(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Mo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,$c)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=_f[(i-s-1)%_f.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new _e(this._lodPlanes[i],l),p=l.uniforms,b=this._sizeLods[n]-1,u=isFinite(s)?Math.PI/(2*b):2*Math.PI/(2*gi-1),g=s/u,m=isFinite(s)?1+Math.floor(d*g):gi;m>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const f=[];let _=0;for(let T=0;T<gi;++T){const R=T/g,M=Math.exp(-R*R/2);f.push(M),T===0?_+=M:T<m&&(_+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/_;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=u,p.mipInt.value=x-n;const v=this._sizeLods[i],w=3*v*(i>x-es?i-x+es:0),E=4*(this._cubeSize-v);Mo(t,w,E,3*v,2*v),c.setRenderTarget(t),c.render(h,$c)}}function tv(a){const e=[],t=[],n=[];let i=a;const s=a-es+1+xf.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);t.push(o);let c=1/o;r>a-es?c=xf[r-a+es-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,h=1+l,p=[d,d,h,d,h,h,d,d,h,h,d,h],b=6,u=6,g=3,m=2,f=1,_=new Float32Array(g*u*b),x=new Float32Array(m*u*b),v=new Float32Array(f*u*b);for(let E=0;E<b;E++){const T=E%3*2/3-1,R=E>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(M,g*u*E),x.set(p,m*u*E);const y=[E,E,E,E,E,E];v.set(y,f*u*E)}const w=new Rt;w.setAttribute("position",new vt(_,g)),w.setAttribute("uv",new vt(x,m)),w.setAttribute("faceIndex",new vt(v,f)),e.push(w),i>es&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yf(a,e,t){const n=new da(a,e,t);return n.texture.mapping=rc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function nv(a,e,t){const n=new Float32Array(gi),i=new C(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Mf(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Sf(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function av(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===zo||c===Bl,d=c===fs||c===us;if(l||d){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new gd(a)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const b=o.image;return l&&b&&b.height>0||d&&b&&i(b)?(t===null&&(t=new gd(a)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function iv(a){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Qi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function sv(a,e,t,n){const i={},s=new WeakMap;function r(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const u in p.attributes)e.remove(p.attributes[u]);p.removeEventListener("dispose",r),delete i[p.id];const b=s.get(p);b&&(e.remove(b),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return i[p.id]===!0||(p.addEventListener("dispose",r),i[p.id]=!0,t.memory.geometries++),p}function c(h){const p=h.attributes;for(const b in p)e.update(p[b],a.ARRAY_BUFFER)}function l(h){const p=[],b=h.index,u=h.attributes.position;let g=0;if(b!==null){const _=b.array;g=b.version;for(let x=0,v=_.length;x<v;x+=3){const w=_[x+0],E=_[x+1],T=_[x+2];p.push(w,E,E,T,T,w)}}else if(u!==void 0){const _=u.array;g=u.version;for(let x=0,v=_.length/3-1;x<v;x+=3){const w=x+0,E=x+1,T=x+2;p.push(w,E,E,T,T,w)}}else return;const m=new(Uu(p)?Gu:ju)(p,1);m.version=g;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function d(h){const p=s.get(h);if(p){const b=h.index;b!==null&&p.version<b.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function rv(a,e,t){let n;function i(p){n=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function c(p,b){a.drawElements(n,b,s,p*r),t.update(b,n,1)}function l(p,b,u){u!==0&&(a.drawElementsInstanced(n,b,s,p*r,u),t.update(b,n,u))}function d(p,b,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,b,0,s,p,0,u);let m=0;for(let f=0;f<u;f++)m+=b[f];t.update(m,n,1)}function h(p,b,u,g){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/r,b[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,b,0,s,p,0,g,0,u);let f=0;for(let _=0;_<u;_++)f+=b[_]*g[_];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function ov(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(t.calls++,r){case a.TRIANGLES:t.triangles+=o*(s/3);break;case a.LINES:t.lines+=o*(s/2);break;case a.LINE_STRIP:t.lines+=o*(s-1);break;case a.LINE_LOOP:t.lines+=o*s;break;case a.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function cv(a,e,t){const n=new WeakMap,i=new Lt;function s(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let y=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var b=y;p!==void 0&&p.texture.dispose();const u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;u===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let w=o.attributes.position.count*v,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const T=new Float32Array(w*E*4*h),R=new Bu(T,w,E,h);R.type=Un,R.needsUpdate=!0;const M=v*4;for(let P=0;P<h;P++){const L=f[P],F=_[P],G=x[P],W=w*E*4*P;for(let U=0;U<L.count;U++){const H=U*M;u===!0&&(i.fromBufferAttribute(L,U),T[W+H+0]=i.x,T[W+H+1]=i.y,T[W+H+2]=i.z,T[W+H+3]=0),g===!0&&(i.fromBufferAttribute(F,U),T[W+H+4]=i.x,T[W+H+5]=i.y,T[W+H+6]=i.z,T[W+H+7]=0),m===!0&&(i.fromBufferAttribute(G,U),T[W+H+8]=i.x,T[W+H+9]=i.y,T[W+H+10]=i.z,T[W+H+11]=G.itemSize===4?i.w:1)}}p={count:h,texture:R,size:new Me(w,E)},n.set(o,p),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];const g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(a,"morphTargetBaseInfluence",g),c.getUniforms().setValue(a,"morphTargetInfluences",l)}c.getUniforms().setValue(a,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(a,"morphTargetsTextureSize",p.size)}return{update:s}}function lv(a,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,d=c.geometry,h=e.get(c,d);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,a.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return h}function r(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:r}}const ip=new on,wf=new Zu(1,1),sp=new Bu,rp=new jm,op=new qu,Ef=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function Is(a,e,t){const n=a[0];if(n<=0||n>0)return a;const i=e*t;let s=Ef[i];if(s===void 0&&(s=new Float32Array(i),Ef[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=t,a[r].toArray(s,o)}return s}function cn(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function ln(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function fc(a,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function dv(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function hv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;a.uniform2fv(this.addr,e),ln(t,e)}}function fv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;a.uniform3fv(this.addr,e),ln(t,e)}}function uv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;a.uniform4fv(this.addr,e),ln(t,e)}}function pv(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Cf.set(n),a.uniformMatrix2fv(this.addr,!1,Cf),ln(t,n)}}function mv(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Rf.set(n),a.uniformMatrix3fv(this.addr,!1,Rf),ln(t,n)}}function bv(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Af.set(n),a.uniformMatrix4fv(this.addr,!1,Af),ln(t,n)}}function gv(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function xv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;a.uniform2iv(this.addr,e),ln(t,e)}}function vv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;a.uniform3iv(this.addr,e),ln(t,e)}}function _v(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;a.uniform4iv(this.addr,e),ln(t,e)}}function yv(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function Mv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;a.uniform2uiv(this.addr,e),ln(t,e)}}function Sv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;a.uniform3uiv(this.addr,e),ln(t,e)}}function wv(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;a.uniform4uiv(this.addr,e),ln(t,e)}}function Ev(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(wf.compareFunction=Nu,s=wf):s=ip,t.setTexture2D(e||s,i)}function Tv(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rp,i)}function Av(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||op,i)}function Rv(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sp,i)}function Cv(a){switch(a){case 5126:return dv;case 35664:return hv;case 35665:return fv;case 35666:return uv;case 35674:return pv;case 35675:return mv;case 35676:return bv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return Mv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Iv(a,e){a.uniform1fv(this.addr,e)}function Pv(a,e){const t=Is(e,this.size,2);a.uniform2fv(this.addr,t)}function kv(a,e){const t=Is(e,this.size,3);a.uniform3fv(this.addr,t)}function Lv(a,e){const t=Is(e,this.size,4);a.uniform4fv(this.addr,t)}function Dv(a,e){const t=Is(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Fv(a,e){const t=Is(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Nv(a,e){const t=Is(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Uv(a,e){a.uniform1iv(this.addr,e)}function Ov(a,e){a.uniform2iv(this.addr,e)}function Bv(a,e){a.uniform3iv(this.addr,e)}function zv(a,e){a.uniform4iv(this.addr,e)}function Hv(a,e){a.uniform1uiv(this.addr,e)}function jv(a,e){a.uniform2uiv(this.addr,e)}function Gv(a,e){a.uniform3uiv(this.addr,e)}function Vv(a,e){a.uniform4uiv(this.addr,e)}function Wv(a,e,t){const n=this.cache,i=e.length,s=fc(t,i);cn(n,s)||(a.uniform1iv(this.addr,s),ln(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||ip,s[r])}function qv(a,e,t){const n=this.cache,i=e.length,s=fc(t,i);cn(n,s)||(a.uniform1iv(this.addr,s),ln(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||rp,s[r])}function Xv(a,e,t){const n=this.cache,i=e.length,s=fc(t,i);cn(n,s)||(a.uniform1iv(this.addr,s),ln(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||op,s[r])}function Kv(a,e,t){const n=this.cache,i=e.length,s=fc(t,i);cn(n,s)||(a.uniform1iv(this.addr,s),ln(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||sp,s[r])}function Yv(a){switch(a){case 5126:return Iv;case 35664:return Pv;case 35665:return kv;case 35666:return Lv;case 35674:return Dv;case 35675:return Fv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return jv;case 36295:return Gv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return Kv}}class Jv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}}class Zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}}class Qv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const il=/(\w+)(\])?(\[|\.)?/g;function If(a,e){a.seq.push(e),a.map[e.id]=e}function $v(a,e,t){const n=a.name,i=n.length;for(il.lastIndex=0;;){const s=il.exec(n),r=il.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){If(t,l===void 0?new Jv(o,a,e):new Zv(o,a,e));break}else{let h=t.map[o];h===void 0&&(h=new Qv(o),If(t,h)),t=h}}}class Uo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);$v(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Pf(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}const e_=37297;let t_=0;function n_(a,e){const t=a.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const kf=new ct;function a_(a){wt._getMatrix(kf,wt.workingColorSpace,a);const e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(a)){case jo:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function Lf(a,e,t){const n=a.getShaderParameter(e,a.COMPILE_STATUS),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+n_(a.getShaderSource(e),r)}else return i}function i_(a,e){const t=a_(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s_(a,e){let t;switch(e){case vu:t="Linear";break;case _u:t="Reinhard";break;case yu:t="Cineon";break;case Dd:t="ACESFilmic";break;case Mu:t="AgX";break;case Su:t="Neutral";break;case am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const So=new C;function r_(){wt.getLuminanceCoefficients(So);const a=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function c_(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l_(a,e){const t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(e,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),t[r]={type:s.type,location:a.getAttribLocation(e,r),locationSize:o}}return t}function ar(a){return a!==""}function Df(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ff(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(a){return a.replace(d_,f_)}const h_=new Map;function f_(a,e){let t=dt[e];if(t===void 0){const n=h_.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xd(t)}const u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(a){return a.replace(u_,p_)}function p_(a,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Uf(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m_(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===gu?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Ra&&(e="SHADOWMAP_TYPE_VSM"),e}function b_(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case fs:case us:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g_(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case us:e="ENVMAP_MODE_REFRACTION";break}return e}function x_(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case tm:e="ENVMAP_BLENDING_MIX";break;case nm:e="ENVMAP_BLENDING_ADD";break}return e}function v_(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function __(a,e,t,n){const i=a.getContext(),s=t.defines;let r=t.vertexShader,o=t.fragmentShader;const c=m_(t),l=b_(t),d=g_(t),h=x_(t),p=v_(t),b=o_(t),u=c_(s),g=i.createProgram();let m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ar).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ar).join(`
`),f.length>0&&(f+=`
`)):(m=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),f=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?dt.tonemapping_pars_fragment:"",t.toneMapping!==ti?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,i_("linearToOutputTexel",t.outputColorSpace),r_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),r=xd(r),r=Df(r,t),r=Ff(r,t),o=xd(o),o=Df(o,t),o=Ff(o,t),r=Nf(r),o=Nf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=_+m+r,v=_+f+o,w=Pf(i,i.VERTEX_SHADER,x),E=Pf(i,i.FRAGMENT_SHADER,v);i.attachShader(g,w),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(P){if(a.debug.checkShaderErrors){const L=i.getProgramInfoLog(g).trim(),F=i.getShaderInfoLog(w).trim(),G=i.getShaderInfoLog(E).trim();let W=!0,U=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,g,w,E);else{const H=Lf(i,w,"vertex"),D=Lf(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+H+`
`+D)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||G==="")&&(U=!1);U&&(P.diagnostics={runnable:W,programLog:L,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:f}})}i.deleteShader(w),i.deleteShader(E),R=new Uo(i,g),M=l_(i,g)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,e_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=E,this}let y_=0;class M_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new S_(e),t.set(e,n)),n}}class S_{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}}function w_(a,e,t,n,i,s,r){const o=new zu,c=new M_,l=new Set,d=[],h=i.logarithmicDepthBuffer,p=i.vertexTextures;let b=i.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,P,L,F){const G=L.fog,W=F.geometry,U=M.isMeshStandardMaterial?L.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),D=H&&H.mapping===rc?H.image.height:null,J=u[M.type];M.precision!==null&&(b=i.getMaxPrecision(M.precision),b!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",b,"instead."));const Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=Y!==void 0?Y.length:0;let be=0;W.morphAttributes.position!==void 0&&(be=1),W.morphAttributes.normal!==void 0&&(be=2),W.morphAttributes.color!==void 0&&(be=3);let le,N,X,fe;if(J){const mt=ua[J];le=mt.vertexShader,N=mt.fragmentShader}else le=M.vertexShader,N=M.fragmentShader,c.update(M),X=c.getVertexShaderID(M),fe=c.getFragmentShaderID(M);const oe=a.getRenderTarget(),de=a.state.buffers.depth.getReversed(),ve=F.isInstancedMesh===!0,ze=F.isBatchedMesh===!0,Ne=!!M.map,Ie=!!M.matcap,st=!!H,k=!!M.aoMap,Kt=!!M.lightMap,ie=!!M.bumpMap,me=!!M.normalMap,ce=!!M.displacementMap,ge=!!M.emissiveMap,re=!!M.metalnessMap,I=!!M.roughnessMap,S=M.anisotropy>0,q=M.clearcoat>0,ee=M.dispersion>0,he=M.iridescence>0,ne=M.sheen>0,Le=M.transmission>0,we=S&&!!M.anisotropyMap,Ue=q&&!!M.clearcoatMap,_t=q&&!!M.clearcoatNormalMap,ye=q&&!!M.clearcoatRoughnessMap,Oe=he&&!!M.iridescenceMap,We=he&&!!M.iridescenceThicknessMap,Ye=ne&&!!M.sheenColorMap,Ce=ne&&!!M.sheenRoughnessMap,lt=!!M.specularMap,tt=!!M.specularColorMap,zt=!!M.specularIntensityMap,O=Le&&!!M.transmissionMap,Ee=Le&&!!M.thicknessMap,$=!!M.gradientMap,se=!!M.alphaMap,Se=M.alphaTest>0,Te=!!M.alphaHash,at=!!M.extensions;let jt=ti;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(jt=a.toneMapping);const tn={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:le,fragmentShader:N,defines:M.defines,customVertexShaderID:X,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:b,batching:ze,batchingColor:ze&&F._colorsTexture!==null,instancing:ve,instancingColor:ve&&F.instanceColor!==null,instancingMorph:ve&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:oe===null?a.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:wn,alphaToCoverage:!!M.alphaToCoverage,map:Ne,matcap:Ie,envMap:st,envMapMode:st&&H.mapping,envMapCubeUVHeight:D,aoMap:k,lightMap:Kt,bumpMap:ie,normalMap:me,displacementMap:p&&ce,emissiveMap:ge,normalMapObjectSpace:me&&M.normalMapType===lm,normalMapTangentSpace:me&&M.normalMapType===oc,metalnessMap:re,roughnessMap:I,anisotropy:S,anisotropyMap:we,clearcoat:q,clearcoatMap:Ue,clearcoatNormalMap:_t,clearcoatRoughnessMap:ye,dispersion:ee,iridescence:he,iridescenceMap:Oe,iridescenceThicknessMap:We,sheen:ne,sheenColorMap:Ye,sheenRoughnessMap:Ce,specularMap:lt,specularColorMap:tt,specularIntensityMap:zt,transmission:Le,transmissionMap:O,thicknessMap:Ee,gradientMap:$,opaque:M.transparent===!1&&M.blending===ss&&M.alphaToCoverage===!1,alphaMap:se,alphaTest:Se,alphaHash:Te,combine:M.combine,mapUv:Ne&&g(M.map.channel),aoMapUv:k&&g(M.aoMap.channel),lightMapUv:Kt&&g(M.lightMap.channel),bumpMapUv:ie&&g(M.bumpMap.channel),normalMapUv:me&&g(M.normalMap.channel),displacementMapUv:ce&&g(M.displacementMap.channel),emissiveMapUv:ge&&g(M.emissiveMap.channel),metalnessMapUv:re&&g(M.metalnessMap.channel),roughnessMapUv:I&&g(M.roughnessMap.channel),anisotropyMapUv:we&&g(M.anisotropyMap.channel),clearcoatMapUv:Ue&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:_t&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:We&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(M.sheenRoughnessMap.channel),specularMapUv:lt&&g(M.specularMap.channel),specularColorMapUv:tt&&g(M.specularColorMap.channel),specularIntensityMapUv:zt&&g(M.specularIntensityMap.channel),transmissionMapUv:O&&g(M.transmissionMap.channel),thicknessMapUv:Ee&&g(M.thicknessMap.channel),alphaMapUv:se&&g(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(me||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Ne||se),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:de,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:a.shadowMap.enabled&&P.length>0,shadowMapType:a.shadowMap.type,toneMapping:jt,decodeVideoTexture:Ne&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===Ft,decodeVideoTextureEmissive:ge&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===Ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ut,flipSided:M.side===kn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:at&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&M.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tn.vertexUv1s=l.has(1),tn.vertexUv2s=l.has(2),tn.vertexUv3s=l.has(3),l.clear(),tn}function f(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(y,M),x(y,M),y.push(a.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const y=u[M.type];let P;if(y){const L=ua[y];P=Tr.clone(L.uniforms)}else P=M.uniforms;return P}function w(M,y){let P;for(let L=0,F=d.length;L<F;L++){const G=d[L];if(G.cacheKey===y){P=G,++P.usedTimes;break}}return P===void 0&&(P=new __(a,y,M,s),d.push(P)),P}function E(M){if(--M.usedTimes===0){const y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function T(M){c.remove(M)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:d,dispose:R}}function E_(){let a=new WeakMap;function e(r){return a.has(r)}function t(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,c){a.get(r)[o]=c}function s(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function T_(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Of(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Bf(){const a=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(h,p,b,u,g,m){let f=a[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:b,groupOrder:u,renderOrder:h.renderOrder,z:g,group:m},a[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=b,f.groupOrder=u,f.renderOrder=h.renderOrder,f.z=g,f.group=m),e++,f}function o(h,p,b,u,g,m){const f=r(h,p,b,u,g,m);b.transmission>0?n.push(f):b.transparent===!0?i.push(f):t.push(f)}function c(h,p,b,u,g,m){const f=r(h,p,b,u,g,m);b.transmission>0?n.unshift(f):b.transparent===!0?i.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||T_),n.length>1&&n.sort(p||Of),i.length>1&&i.sort(p||Of)}function d(){for(let h=e,p=a.length;h<p;h++){const b=a[h];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:d,sort:l}}function A_(){let a=new WeakMap;function e(n,i){const s=a.get(n);let r;return s===void 0?(r=new Bf,a.set(n,[r])):i>=s.length?(r=new Bf,s.push(r)):r=s[i],r}function t(){a=new WeakMap}return{get:e,dispose:t}}function R_(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ke};break;case"SpotLight":t={position:new C,direction:new C,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new C,halfWidth:new C,halfHeight:new C};break}return a[e.id]=t,t}}}function C_(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let I_=0;function P_(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function k_(a){const e=new R_,t=C_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const i=new C,s=new Ve,r=new Ve;function o(l){let d=0,h=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let b=0,u=0,g=0,m=0,f=0,_=0,x=0,v=0,w=0,E=0,T=0;l.sort(P_);for(let M=0,y=l.length;M<y;M++){const P=l[M],L=P.color,F=P.intensity,G=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=L.r*F,h+=L.g*F,p+=L.b*F;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],F);T++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const H=P.shadow,D=t.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,n.directionalShadow[b]=D,n.directionalShadowMap[b]=W,n.directionalShadowMatrix[b]=P.shadow.matrix,_++}n.directional[b]=U,b++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(L).multiplyScalar(F),U.distance=G,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[g]=U;const H=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,H.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[g]=H.matrix,P.castShadow){const D=t.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,n.spotShadow[g]=D,n.spotShadowMap[g]=W,v++}g++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(L).multiplyScalar(F),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=U,m++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const H=P.shadow,D=t.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,D.shadowCameraNear=H.camera.near,D.shadowCameraFar=H.camera.far,n.pointShadow[u]=D,n.pointShadowMap[u]=W,n.pointShadowMatrix[u]=P.shadow.matrix,x++}n.point[u]=U,u++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(F),U.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[f]=U,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;const R=n.hash;(R.directionalLength!==b||R.pointLength!==u||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==_||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==w||R.numLightProbes!==T)&&(n.directional.length=b,n.spot.length=g,n.rectArea.length=m,n.point.length=u,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=b,R.pointLength=u,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=_,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=w,R.numLightProbes=T,n.version=I_++)}function c(l,d){let h=0,p=0,b=0,u=0,g=0;const m=d.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){const x=l[f];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(x.isSpotLight){const v=n.spot[b];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),b++}else if(x.isRectAreaLight){const v=n.rectArea[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),r.identity(),s.copy(x.matrixWorld),s.premultiply(m),r.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),u++}else if(x.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function zf(a){const e=new k_(a),t=[],n=[];function i(d){l.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function r(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:r}}function L_(a){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let o;return r===void 0?(o=new zf(a),e.set(i,[o])):s>=r.length?(o=new zf(a),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`;function N_(a,e,t){let n=new qd;const i=new Me,s=new Me,r=new Lt,o=new Lb({depthPacking:cm}),c=new Db,l={},d=t.maxTextureSize,h={[Ua]:kn,[kn]:Ua,[Ut]:Ut},p=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:D_,fragmentShader:F_}),b=p.clone();b.defines.HORIZONTAL_PASS=1;const u=new Rt;u.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new _e(u,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let f=this.type;this.render=function(E,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=a.getRenderTarget(),y=a.getActiveCubeFace(),P=a.getActiveMipmapLevel(),L=a.state;L.setBlending(Fa),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=f!==Ra&&this.type===Ra,G=f===Ra&&this.type!==Ra;for(let W=0,U=E.length;W<U;W++){const H=E[W],D=H.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);const J=D.getFrameExtents();if(i.multiply(J),s.copy(D.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/J.x),i.x=s.x*J.x,D.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/J.y),i.y=s.y*J.y,D.mapSize.y=s.y)),D.map===null||F===!0||G===!0){const ae=this.type!==Ra?{minFilter:Ln,magFilter:Ln}:{};D.map!==null&&D.map.dispose(),D.map=new da(i.x,i.y,ae),D.map.texture.name=H.name+".shadowMap",D.camera.updateProjectionMatrix()}a.setRenderTarget(D.map),a.clear();const Y=D.getViewportCount();for(let ae=0;ae<Y;ae++){const be=D.getViewport(ae);r.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),L.viewport(r),D.updateMatrices(H,ae),n=D.getFrustum(),v(T,R,D.camera,H,this.type)}D.isPointLightShadow!==!0&&this.type===Ra&&_(D,R),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(M,y,P)};function _(E,T){const R=e.update(g);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,b.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,b.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new da(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,a.setRenderTarget(E.mapPass),a.clear(),a.renderBufferDirect(T,null,R,p,g,null),b.uniforms.shadow_pass.value=E.mapPass.texture,b.uniforms.resolution.value=E.mapSize,b.uniforms.radius.value=E.radius,a.setRenderTarget(E.map),a.clear(),a.renderBufferDirect(T,null,R,b,g,null)}function x(E,T,R,M){let y=null;const P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=R.isPointLight===!0?c:o,a.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=y.uuid,F=T.uuid;let G=l[L];G===void 0&&(G={},l[L]=G);let W=G[F];W===void 0&&(W=y.clone(),G[F]=W,T.addEventListener("dispose",w)),y=W}if(y.visible=T.visible,y.wireframe=T.wireframe,M===Ra?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=a.properties.get(y);L.light=R}return y}function v(E,T,R,M,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Ra)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const F=e.update(E),G=E.material;if(Array.isArray(G)){const W=F.groups;for(let U=0,H=W.length;U<H;U++){const D=W[U],J=G[D.materialIndex];if(J&&J.visible){const Y=x(E,J,M,y);E.onBeforeShadow(a,E,T,R,F,Y,D),a.renderBufferDirect(R,null,F,Y,E,D),E.onAfterShadow(a,E,T,R,F,Y,D)}}}else if(G.visible){const W=x(E,G,M,y);E.onBeforeShadow(a,E,T,R,F,W,null),a.renderBufferDirect(R,null,F,W,E,null),E.onAfterShadow(a,E,T,R,F,W,null)}}const L=E.children;for(let F=0,G=L.length;F<G;F++)v(L[F],T,R,M,y)}function w(E){E.target.removeEventListener("dispose",w);for(const R in l){const M=l[R],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const U_={[kl]:Ll,[Dl]:Ul,[Fl]:Ol,[hs]:Nl,[Ll]:kl,[Ul]:Dl,[Ol]:Fl,[Nl]:hs};function O_(a,e){function t(){let O=!1;const Ee=new Lt;let $=null;const se=new Lt(0,0,0,0);return{setMask:function(Se){$!==Se&&!O&&(a.colorMask(Se,Se,Se,Se),$=Se)},setLocked:function(Se){O=Se},setClear:function(Se,Te,at,jt,tn){tn===!0&&(Se*=jt,Te*=jt,at*=jt),Ee.set(Se,Te,at,jt),se.equals(Ee)===!1&&(a.clearColor(Se,Te,at,jt),se.copy(Ee))},reset:function(){O=!1,$=null,se.set(-1,0,0,0)}}}function n(){let O=!1,Ee=!1,$=null,se=null,Se=null;return{setReversed:function(Te){if(Ee!==Te){const at=e.get("EXT_clip_control");Ee?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);const jt=Se;Se=null,this.setClear(jt)}Ee=Te},getReversed:function(){return Ee},setTest:function(Te){Te?oe(a.DEPTH_TEST):de(a.DEPTH_TEST)},setMask:function(Te){$!==Te&&!O&&(a.depthMask(Te),$=Te)},setFunc:function(Te){if(Ee&&(Te=U_[Te]),se!==Te){switch(Te){case kl:a.depthFunc(a.NEVER);break;case Ll:a.depthFunc(a.ALWAYS);break;case Dl:a.depthFunc(a.LESS);break;case hs:a.depthFunc(a.LEQUAL);break;case Fl:a.depthFunc(a.EQUAL);break;case Nl:a.depthFunc(a.GEQUAL);break;case Ul:a.depthFunc(a.GREATER);break;case Ol:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}se=Te}},setLocked:function(Te){O=Te},setClear:function(Te){Se!==Te&&(Ee&&(Te=1-Te),a.clearDepth(Te),Se=Te)},reset:function(){O=!1,$=null,se=null,Se=null,Ee=!1}}}function i(){let O=!1,Ee=null,$=null,se=null,Se=null,Te=null,at=null,jt=null,tn=null;return{setTest:function(mt){O||(mt?oe(a.STENCIL_TEST):de(a.STENCIL_TEST))},setMask:function(mt){Ee!==mt&&!O&&(a.stencilMask(mt),Ee=mt)},setFunc:function(mt,On,$n){($!==mt||se!==On||Se!==$n)&&(a.stencilFunc(mt,On,$n),$=mt,se=On,Se=$n)},setOp:function(mt,On,$n){(Te!==mt||at!==On||jt!==$n)&&(a.stencilOp(mt,On,$n),Te=mt,at=On,jt=$n)},setLocked:function(mt){O=mt},setClear:function(mt){tn!==mt&&(a.clearStencil(mt),tn=mt)},reset:function(){O=!1,Ee=null,$=null,se=null,Se=null,Te=null,at=null,jt=null,tn=null}}}const s=new t,r=new n,o=new i,c=new WeakMap,l=new WeakMap;let d={},h={},p=new WeakMap,b=[],u=null,g=!1,m=null,f=null,_=null,x=null,v=null,w=null,E=null,T=new ke(0,0,0),R=0,M=!1,y=null,P=null,L=null,F=null,G=null;const W=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const D=a.getParameter(a.VERSION);D.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=H>=1):D.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=H>=2);let J=null,Y={};const ae=a.getParameter(a.SCISSOR_BOX),be=a.getParameter(a.VIEWPORT),le=new Lt().fromArray(ae),N=new Lt().fromArray(be);function X(O,Ee,$,se){const Se=new Uint8Array(4),Te=a.createTexture();a.bindTexture(O,Te),a.texParameteri(O,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(O,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let at=0;at<$;at++)O===a.TEXTURE_3D||O===a.TEXTURE_2D_ARRAY?a.texImage3D(Ee,0,a.RGBA,1,1,se,0,a.RGBA,a.UNSIGNED_BYTE,Se):a.texImage2D(Ee+at,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Se);return Te}const fe={};fe[a.TEXTURE_2D]=X(a.TEXTURE_2D,a.TEXTURE_2D,1),fe[a.TEXTURE_CUBE_MAP]=X(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[a.TEXTURE_2D_ARRAY]=X(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),fe[a.TEXTURE_3D]=X(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),oe(a.DEPTH_TEST),r.setFunc(hs),ie(!1),me(yh),oe(a.CULL_FACE),k(Fa);function oe(O){d[O]!==!0&&(a.enable(O),d[O]=!0)}function de(O){d[O]!==!1&&(a.disable(O),d[O]=!1)}function ve(O,Ee){return h[O]!==Ee?(a.bindFramebuffer(O,Ee),h[O]=Ee,O===a.DRAW_FRAMEBUFFER&&(h[a.FRAMEBUFFER]=Ee),O===a.FRAMEBUFFER&&(h[a.DRAW_FRAMEBUFFER]=Ee),!0):!1}function ze(O,Ee){let $=b,se=!1;if(O){$=p.get(Ee),$===void 0&&($=[],p.set(Ee,$));const Se=O.textures;if($.length!==Se.length||$[0]!==a.COLOR_ATTACHMENT0){for(let Te=0,at=Se.length;Te<at;Te++)$[Te]=a.COLOR_ATTACHMENT0+Te;$.length=Se.length,se=!0}}else $[0]!==a.BACK&&($[0]=a.BACK,se=!0);se&&a.drawBuffers($)}function Ne(O){return u!==O?(a.useProgram(O),u=O,!0):!1}const Ie={[bi]:a.FUNC_ADD,[Op]:a.FUNC_SUBTRACT,[Bp]:a.FUNC_REVERSE_SUBTRACT};Ie[zp]=a.MIN,Ie[Hp]=a.MAX;const st={[jp]:a.ZERO,[Gp]:a.ONE,[Vp]:a.SRC_COLOR,[Il]:a.SRC_ALPHA,[Jp]:a.SRC_ALPHA_SATURATE,[Kp]:a.DST_COLOR,[qp]:a.DST_ALPHA,[Wp]:a.ONE_MINUS_SRC_COLOR,[Pl]:a.ONE_MINUS_SRC_ALPHA,[Yp]:a.ONE_MINUS_DST_COLOR,[Xp]:a.ONE_MINUS_DST_ALPHA,[Zp]:a.CONSTANT_COLOR,[Qp]:a.ONE_MINUS_CONSTANT_COLOR,[$p]:a.CONSTANT_ALPHA,[em]:a.ONE_MINUS_CONSTANT_ALPHA};function k(O,Ee,$,se,Se,Te,at,jt,tn,mt){if(O===Fa){g===!0&&(de(a.BLEND),g=!1);return}if(g===!1&&(oe(a.BLEND),g=!0),O!==Up){if(O!==m||mt!==M){if((f!==bi||v!==bi)&&(a.blendEquation(a.FUNC_ADD),f=bi,v=bi),mt)switch(O){case ss:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Si:a.blendFunc(a.ONE,a.ONE);break;case Mh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Sh:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ss:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Si:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Mh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Sh:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,x=null,w=null,E=null,T.set(0,0,0),R=0,m=O,M=mt}return}Se=Se||Ee,Te=Te||$,at=at||se,(Ee!==f||Se!==v)&&(a.blendEquationSeparate(Ie[Ee],Ie[Se]),f=Ee,v=Se),($!==_||se!==x||Te!==w||at!==E)&&(a.blendFuncSeparate(st[$],st[se],st[Te],st[at]),_=$,x=se,w=Te,E=at),(jt.equals(T)===!1||tn!==R)&&(a.blendColor(jt.r,jt.g,jt.b,tn),T.copy(jt),R=tn),m=O,M=!1}function Kt(O,Ee){O.side===Ut?de(a.CULL_FACE):oe(a.CULL_FACE);let $=O.side===kn;Ee&&($=!$),ie($),O.blending===ss&&O.transparent===!1?k(Fa):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);const se=O.stencilWrite;o.setTest(se),se&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ge(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(a.SAMPLE_ALPHA_TO_COVERAGE):de(a.SAMPLE_ALPHA_TO_COVERAGE)}function ie(O){y!==O&&(O?a.frontFace(a.CW):a.frontFace(a.CCW),y=O)}function me(O){O!==Fp?(oe(a.CULL_FACE),O!==P&&(O===yh?a.cullFace(a.BACK):O===Np?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):de(a.CULL_FACE),P=O}function ce(O){O!==L&&(U&&a.lineWidth(O),L=O)}function ge(O,Ee,$){O?(oe(a.POLYGON_OFFSET_FILL),(F!==Ee||G!==$)&&(a.polygonOffset(Ee,$),F=Ee,G=$)):de(a.POLYGON_OFFSET_FILL)}function re(O){O?oe(a.SCISSOR_TEST):de(a.SCISSOR_TEST)}function I(O){O===void 0&&(O=a.TEXTURE0+W-1),J!==O&&(a.activeTexture(O),J=O)}function S(O,Ee,$){$===void 0&&(J===null?$=a.TEXTURE0+W-1:$=J);let se=Y[$];se===void 0&&(se={type:void 0,texture:void 0},Y[$]=se),(se.type!==O||se.texture!==Ee)&&(J!==$&&(a.activeTexture($),J=$),a.bindTexture(O,Ee||fe[O]),se.type=O,se.texture=Ee)}function q(){const O=Y[J];O!==void 0&&O.type!==void 0&&(a.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ee(){try{a.compressedTexImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{a.compressedTexImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{a.texSubImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{a.texSubImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{a.texStorage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{a.texStorage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{a.texImage2D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{a.texImage3D.apply(a,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ye(O){le.equals(O)===!1&&(a.scissor(O.x,O.y,O.z,O.w),le.copy(O))}function Ce(O){N.equals(O)===!1&&(a.viewport(O.x,O.y,O.z,O.w),N.copy(O))}function lt(O,Ee){let $=l.get(Ee);$===void 0&&($=new WeakMap,l.set(Ee,$));let se=$.get(O);se===void 0&&(se=a.getUniformBlockIndex(Ee,O.name),$.set(O,se))}function tt(O,Ee){const se=l.get(Ee).get(O);c.get(Ee)!==se&&(a.uniformBlockBinding(Ee,se,O.__bindingPointIndex),c.set(Ee,se))}function zt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),d={},J=null,Y={},h={},p=new WeakMap,b=[],u=null,g=!1,m=null,f=null,_=null,x=null,v=null,w=null,E=null,T=new ke(0,0,0),R=0,M=!1,y=null,P=null,L=null,F=null,G=null,le.set(0,0,a.canvas.width,a.canvas.height),N.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:oe,disable:de,bindFramebuffer:ve,drawBuffers:ze,useProgram:Ne,setBlending:k,setMaterial:Kt,setFlipSided:ie,setCullFace:me,setLineWidth:ce,setPolygonOffset:ge,setScissorTest:re,activeTexture:I,bindTexture:S,unbindTexture:q,compressedTexImage2D:ee,compressedTexImage3D:he,texImage2D:Oe,texImage3D:We,updateUBOMapping:lt,uniformBlockBinding:tt,texStorage2D:_t,texStorage3D:ye,texSubImage2D:ne,texSubImage3D:Le,compressedTexSubImage2D:we,compressedTexSubImage3D:Ue,scissor:Ye,viewport:Ce,reset:zt}}function B_(a,e,t,n,i,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,d=new WeakMap;let h;const p=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,S){return b?new OffscreenCanvas(I,S):Er("canvas")}function g(I,S,q){let ee=1;const he=re(I);if((he.width>q||he.height>q)&&(ee=q/Math.max(he.width,he.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ne=Math.floor(ee*he.width),Le=Math.floor(ee*he.height);h===void 0&&(h=u(ne,Le));const we=S?u(ne,Le):h;return we.width=ne,we.height=Le,we.getContext("2d").drawImage(I,0,0,ne,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ne+"x"+Le+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){a.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?a.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function x(I,S,q,ee,he=!1){if(I!==null){if(a[I]!==void 0)return a[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=S;if(S===a.RED&&(q===a.FLOAT&&(ne=a.R32F),q===a.HALF_FLOAT&&(ne=a.R16F),q===a.UNSIGNED_BYTE&&(ne=a.R8)),S===a.RED_INTEGER&&(q===a.UNSIGNED_BYTE&&(ne=a.R8UI),q===a.UNSIGNED_SHORT&&(ne=a.R16UI),q===a.UNSIGNED_INT&&(ne=a.R32UI),q===a.BYTE&&(ne=a.R8I),q===a.SHORT&&(ne=a.R16I),q===a.INT&&(ne=a.R32I)),S===a.RG&&(q===a.FLOAT&&(ne=a.RG32F),q===a.HALF_FLOAT&&(ne=a.RG16F),q===a.UNSIGNED_BYTE&&(ne=a.RG8)),S===a.RG_INTEGER&&(q===a.UNSIGNED_BYTE&&(ne=a.RG8UI),q===a.UNSIGNED_SHORT&&(ne=a.RG16UI),q===a.UNSIGNED_INT&&(ne=a.RG32UI),q===a.BYTE&&(ne=a.RG8I),q===a.SHORT&&(ne=a.RG16I),q===a.INT&&(ne=a.RG32I)),S===a.RGB_INTEGER&&(q===a.UNSIGNED_BYTE&&(ne=a.RGB8UI),q===a.UNSIGNED_SHORT&&(ne=a.RGB16UI),q===a.UNSIGNED_INT&&(ne=a.RGB32UI),q===a.BYTE&&(ne=a.RGB8I),q===a.SHORT&&(ne=a.RGB16I),q===a.INT&&(ne=a.RGB32I)),S===a.RGBA_INTEGER&&(q===a.UNSIGNED_BYTE&&(ne=a.RGBA8UI),q===a.UNSIGNED_SHORT&&(ne=a.RGBA16UI),q===a.UNSIGNED_INT&&(ne=a.RGBA32UI),q===a.BYTE&&(ne=a.RGBA8I),q===a.SHORT&&(ne=a.RGBA16I),q===a.INT&&(ne=a.RGBA32I)),S===a.RGB&&q===a.UNSIGNED_INT_5_9_9_9_REV&&(ne=a.RGB9_E5),S===a.RGBA){const Le=he?jo:wt.getTransfer(ee);q===a.FLOAT&&(ne=a.RGBA32F),q===a.HALF_FLOAT&&(ne=a.RGBA16F),q===a.UNSIGNED_BYTE&&(ne=Le===Ft?a.SRGB8_ALPHA8:a.RGBA8),q===a.UNSIGNED_SHORT_4_4_4_4&&(ne=a.RGBA4),q===a.UNSIGNED_SHORT_5_5_5_1&&(ne=a.RGB5_A1)}return(ne===a.R16F||ne===a.R32F||ne===a.RG16F||ne===a.RG32F||ne===a.RGBA16F||ne===a.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(I,S){let q;return I?S===null||S===wi||S===ps?q=a.DEPTH24_STENCIL8:S===Un?q=a.DEPTH32F_STENCIL8:S===Mr&&(q=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===wi||S===ps?q=a.DEPTH_COMPONENT24:S===Un?q=a.DEPTH_COMPONENT32F:S===Mr&&(q=a.DEPTH_COMPONENT16),q}function w(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ln&&I.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){const S=I.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&d.delete(S)}function T(I){const S=I.target;S.removeEventListener("dispose",T),y(S)}function R(I){const S=n.get(I);if(S.__webglInit===void 0)return;const q=I.source,ee=p.get(q);if(ee){const he=ee[S.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(I),Object.keys(ee).length===0&&p.delete(q)}n.remove(I)}function M(I){const S=n.get(I);a.deleteTexture(S.__webglTexture);const q=I.source,ee=p.get(q);delete ee[S.__cacheKey],r.memory.textures--}function y(I){const S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let he=0;he<S.__webglFramebuffer[ee].length;he++)a.deleteFramebuffer(S.__webglFramebuffer[ee][he]);else a.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)a.deleteFramebuffer(S.__webglFramebuffer[ee]);else a.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&a.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&a.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&a.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&a.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const q=I.textures;for(let ee=0,he=q.length;ee<he;ee++){const ne=n.get(q[ee]);ne.__webglTexture&&(a.deleteTexture(ne.__webglTexture),r.memory.textures--),n.remove(q[ee])}n.remove(I)}let P=0;function L(){P=0}function F(){const I=P;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),P+=1,I}function G(I){const S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function W(I,S){const q=n.get(I);if(I.isVideoTexture&&ce(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){const ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(q,I,S);return}}t.bindTexture(a.TEXTURE_2D,q.__webglTexture,a.TEXTURE0+S)}function U(I,S){const q=n.get(I);if(I.version>0&&q.__version!==I.version){N(q,I,S);return}t.bindTexture(a.TEXTURE_2D_ARRAY,q.__webglTexture,a.TEXTURE0+S)}function H(I,S){const q=n.get(I);if(I.version>0&&q.__version!==I.version){N(q,I,S);return}t.bindTexture(a.TEXTURE_3D,q.__webglTexture,a.TEXTURE0+S)}function D(I,S){const q=n.get(I);if(I.version>0&&q.__version!==I.version){X(q,I,S);return}t.bindTexture(a.TEXTURE_CUBE_MAP,q.__webglTexture,a.TEXTURE0+S)}const J={[Qn]:a.REPEAT,[Hn]:a.CLAMP_TO_EDGE,[Ho]:a.MIRRORED_REPEAT},Y={[Ln]:a.NEAREST,[Eu]:a.NEAREST_MIPMAP_NEAREST,[nr]:a.NEAREST_MIPMAP_LINEAR,[pn]:a.LINEAR,[Po]:a.LINEAR_MIPMAP_NEAREST,[oa]:a.LINEAR_MIPMAP_LINEAR},ae={[dm]:a.NEVER,[bm]:a.ALWAYS,[hm]:a.LESS,[Nu]:a.LEQUAL,[fm]:a.EQUAL,[mm]:a.GEQUAL,[um]:a.GREATER,[pm]:a.NOTEQUAL};function be(I,S){if(S.type===Un&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Po||S.magFilter===nr||S.magFilter===oa||S.minFilter===pn||S.minFilter===Po||S.minFilter===nr||S.minFilter===oa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(I,a.TEXTURE_WRAP_S,J[S.wrapS]),a.texParameteri(I,a.TEXTURE_WRAP_T,J[S.wrapT]),(I===a.TEXTURE_3D||I===a.TEXTURE_2D_ARRAY)&&a.texParameteri(I,a.TEXTURE_WRAP_R,J[S.wrapR]),a.texParameteri(I,a.TEXTURE_MAG_FILTER,Y[S.magFilter]),a.texParameteri(I,a.TEXTURE_MIN_FILTER,Y[S.minFilter]),S.compareFunction&&(a.texParameteri(I,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(I,a.TEXTURE_COMPARE_FUNC,ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ln||S.minFilter!==nr&&S.minFilter!==oa||S.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");a.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function le(I,S){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));const ee=S.source;let he=p.get(ee);he===void 0&&(he={},p.set(ee,he));const ne=G(S);if(ne!==I.__cacheKey){he[ne]===void 0&&(he[ne]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,q=!0),he[ne].usedTimes++;const Le=he[I.__cacheKey];Le!==void 0&&(he[I.__cacheKey].usedTimes--,Le.usedTimes===0&&M(S)),I.__cacheKey=ne,I.__webglTexture=he[ne].texture}return q}function N(I,S,q){let ee=a.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=a.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=a.TEXTURE_3D);const he=le(I,S),ne=S.source;t.bindTexture(ee,I.__webglTexture,a.TEXTURE0+q);const Le=n.get(ne);if(ne.version!==Le.__version||he===!0){t.activeTexture(a.TEXTURE0+q);const we=wt.getPrimaries(wt.workingColorSpace),Ue=S.colorSpace===Qa?null:wt.getPrimaries(S.colorSpace),_t=S.colorSpace===Qa||we===Ue?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ye=g(S.image,!1,i.maxTextureSize);ye=ge(S,ye);const Oe=s.convert(S.format,S.colorSpace),We=s.convert(S.type);let Ye=x(S.internalFormat,Oe,We,S.colorSpace,S.isVideoTexture);be(ee,S);let Ce;const lt=S.mipmaps,tt=S.isVideoTexture!==!0,zt=Le.__version===void 0||he===!0,O=ne.dataReady,Ee=w(S,ye);if(S.isDepthTexture)Ye=v(S.format===ms,S.type),zt&&(tt?t.texStorage2D(a.TEXTURE_2D,1,Ye,ye.width,ye.height):t.texImage2D(a.TEXTURE_2D,0,Ye,ye.width,ye.height,0,Oe,We,null));else if(S.isDataTexture)if(lt.length>0){tt&&zt&&t.texStorage2D(a.TEXTURE_2D,Ee,Ye,lt[0].width,lt[0].height);for(let $=0,se=lt.length;$<se;$++)Ce=lt[$],tt?O&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,Ce.width,Ce.height,Oe,We,Ce.data):t.texImage2D(a.TEXTURE_2D,$,Ye,Ce.width,Ce.height,0,Oe,We,Ce.data);S.generateMipmaps=!1}else tt?(zt&&t.texStorage2D(a.TEXTURE_2D,Ee,Ye,ye.width,ye.height),O&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ye.width,ye.height,Oe,We,ye.data)):t.texImage2D(a.TEXTURE_2D,0,Ye,ye.width,ye.height,0,Oe,We,ye.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&zt&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Ee,Ye,lt[0].width,lt[0].height,ye.depth);for(let $=0,se=lt.length;$<se;$++)if(Ce=lt[$],S.format!==Zn)if(Oe!==null)if(tt){if(O)if(S.layerUpdates.size>0){const Se=gf(Ce.width,Ce.height,S.format,S.type);for(const Te of S.layerUpdates){const at=Ce.data.subarray(Te*Se/Ce.data.BYTES_PER_ELEMENT,(Te+1)*Se/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,Te,Ce.width,Ce.height,1,Oe,at)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,Ce.width,Ce.height,ye.depth,Oe,Ce.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,$,Ye,Ce.width,Ce.height,ye.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?O&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,$,0,0,0,Ce.width,Ce.height,ye.depth,Oe,We,Ce.data):t.texImage3D(a.TEXTURE_2D_ARRAY,$,Ye,Ce.width,Ce.height,ye.depth,0,Oe,We,Ce.data)}else{tt&&zt&&t.texStorage2D(a.TEXTURE_2D,Ee,Ye,lt[0].width,lt[0].height);for(let $=0,se=lt.length;$<se;$++)Ce=lt[$],S.format!==Zn?Oe!==null?tt?O&&t.compressedTexSubImage2D(a.TEXTURE_2D,$,0,0,Ce.width,Ce.height,Oe,Ce.data):t.compressedTexImage2D(a.TEXTURE_2D,$,Ye,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?O&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,Ce.width,Ce.height,Oe,We,Ce.data):t.texImage2D(a.TEXTURE_2D,$,Ye,Ce.width,Ce.height,0,Oe,We,Ce.data)}else if(S.isDataArrayTexture)if(tt){if(zt&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Ee,Ye,ye.width,ye.height,ye.depth),O)if(S.layerUpdates.size>0){const $=gf(ye.width,ye.height,S.format,S.type);for(const se of S.layerUpdates){const Se=ye.data.subarray(se*$/ye.data.BYTES_PER_ELEMENT,(se+1)*$/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,se,ye.width,ye.height,1,Oe,We,Se)}S.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Oe,We,ye.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Ye,ye.width,ye.height,ye.depth,0,Oe,We,ye.data);else if(S.isData3DTexture)tt?(zt&&t.texStorage3D(a.TEXTURE_3D,Ee,Ye,ye.width,ye.height,ye.depth),O&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Oe,We,ye.data)):t.texImage3D(a.TEXTURE_3D,0,Ye,ye.width,ye.height,ye.depth,0,Oe,We,ye.data);else if(S.isFramebufferTexture){if(zt)if(tt)t.texStorage2D(a.TEXTURE_2D,Ee,Ye,ye.width,ye.height);else{let $=ye.width,se=ye.height;for(let Se=0;Se<Ee;Se++)t.texImage2D(a.TEXTURE_2D,Se,Ye,$,se,0,Oe,We,null),$>>=1,se>>=1}}else if(lt.length>0){if(tt&&zt){const $=re(lt[0]);t.texStorage2D(a.TEXTURE_2D,Ee,Ye,$.width,$.height)}for(let $=0,se=lt.length;$<se;$++)Ce=lt[$],tt?O&&t.texSubImage2D(a.TEXTURE_2D,$,0,0,Oe,We,Ce):t.texImage2D(a.TEXTURE_2D,$,Ye,Oe,We,Ce);S.generateMipmaps=!1}else if(tt){if(zt){const $=re(ye);t.texStorage2D(a.TEXTURE_2D,Ee,Ye,$.width,$.height)}O&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,Oe,We,ye)}else t.texImage2D(a.TEXTURE_2D,0,Ye,Oe,We,ye);m(S)&&f(ee),Le.__version=ne.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function X(I,S,q){if(S.image.length!==6)return;const ee=le(I,S),he=S.source;t.bindTexture(a.TEXTURE_CUBE_MAP,I.__webglTexture,a.TEXTURE0+q);const ne=n.get(he);if(he.version!==ne.__version||ee===!0){t.activeTexture(a.TEXTURE0+q);const Le=wt.getPrimaries(wt.workingColorSpace),we=S.colorSpace===Qa?null:wt.getPrimaries(S.colorSpace),Ue=S.colorSpace===Qa||Le===we?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,S.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,S.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const _t=S.isCompressedTexture||S.image[0].isCompressedTexture,ye=S.image[0]&&S.image[0].isDataTexture,Oe=[];for(let se=0;se<6;se++)!_t&&!ye?Oe[se]=g(S.image[se],!0,i.maxCubemapSize):Oe[se]=ye?S.image[se].image:S.image[se],Oe[se]=ge(S,Oe[se]);const We=Oe[0],Ye=s.convert(S.format,S.colorSpace),Ce=s.convert(S.type),lt=x(S.internalFormat,Ye,Ce,S.colorSpace),tt=S.isVideoTexture!==!0,zt=ne.__version===void 0||ee===!0,O=he.dataReady;let Ee=w(S,We);be(a.TEXTURE_CUBE_MAP,S);let $;if(_t){tt&&zt&&t.texStorage2D(a.TEXTURE_CUBE_MAP,Ee,lt,We.width,We.height);for(let se=0;se<6;se++){$=Oe[se].mipmaps;for(let Se=0;Se<$.length;Se++){const Te=$[Se];S.format!==Zn?Ye!==null?tt?O&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,0,0,Te.width,Te.height,Ye,Te.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,lt,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?O&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,0,0,Te.width,Te.height,Ye,Ce,Te.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,lt,Te.width,Te.height,0,Ye,Ce,Te.data)}}}else{if($=S.mipmaps,tt&&zt){$.length>0&&Ee++;const se=re(Oe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,Ee,lt,se.width,se.height)}for(let se=0;se<6;se++)if(ye){tt?O&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Oe[se].width,Oe[se].height,Ye,Ce,Oe[se].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,lt,Oe[se].width,Oe[se].height,0,Ye,Ce,Oe[se].data);for(let Se=0;Se<$.length;Se++){const at=$[Se].image[se].image;tt?O&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,0,0,at.width,at.height,Ye,Ce,at.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,lt,at.width,at.height,0,Ye,Ce,at.data)}}else{tt?O&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ye,Ce,Oe[se]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,lt,Ye,Ce,Oe[se]);for(let Se=0;Se<$.length;Se++){const Te=$[Se];tt?O&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,0,0,Ye,Ce,Te.image[se]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,lt,Ye,Ce,Te.image[se])}}}m(S)&&f(a.TEXTURE_CUBE_MAP),ne.__version=he.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function fe(I,S,q,ee,he,ne){const Le=s.convert(q.format,q.colorSpace),we=s.convert(q.type),Ue=x(q.internalFormat,Le,we,q.colorSpace),_t=n.get(S),ye=n.get(q);if(ye.__renderTarget=S,!_t.__hasExternalTextures){const Oe=Math.max(1,S.width>>ne),We=Math.max(1,S.height>>ne);he===a.TEXTURE_3D||he===a.TEXTURE_2D_ARRAY?t.texImage3D(he,ne,Ue,Oe,We,S.depth,0,Le,we,null):t.texImage2D(he,ne,Ue,Oe,We,0,Le,we,null)}t.bindFramebuffer(a.FRAMEBUFFER,I),me(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ee,he,ye.__webglTexture,0,ie(S)):(he===a.TEXTURE_2D||he>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,ee,he,ye.__webglTexture,ne),t.bindFramebuffer(a.FRAMEBUFFER,null)}function oe(I,S,q){if(a.bindRenderbuffer(a.RENDERBUFFER,I),S.depthBuffer){const ee=S.depthTexture,he=ee&&ee.isDepthTexture?ee.type:null,ne=v(S.stencilBuffer,he),Le=S.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,we=ie(S);me(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,we,ne,S.width,S.height):q?a.renderbufferStorageMultisample(a.RENDERBUFFER,we,ne,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,ne,S.width,S.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Le,a.RENDERBUFFER,I)}else{const ee=S.textures;for(let he=0;he<ee.length;he++){const ne=ee[he],Le=s.convert(ne.format,ne.colorSpace),we=s.convert(ne.type),Ue=x(ne.internalFormat,Le,we,ne.colorSpace),_t=ie(S);q&&me(S)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,_t,Ue,S.width,S.height):me(S)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,_t,Ue,S.width,S.height):a.renderbufferStorage(a.RENDERBUFFER,Ue,S.width,S.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function de(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const he=ee.__webglTexture,ne=ie(S);if(S.depthTexture.format===rs)me(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,he,0,ne):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,he,0);else if(S.depthTexture.format===ms)me(S)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,he,0,ne):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function ve(I){const S=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){const ee=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const he=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",he)};ee.addEventListener("dispose",he),S.__depthDisposeCallback=he}S.__boundDepthTexture=ee}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");de(S.__webglFramebuffer,I)}else if(q){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=a.createRenderbuffer(),oe(S.__webglDepthbuffer[ee],I,!1);else{const he=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[ee];a.bindRenderbuffer(a.RENDERBUFFER,ne),a.framebufferRenderbuffer(a.FRAMEBUFFER,he,a.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=a.createRenderbuffer(),oe(S.__webglDepthbuffer,I,!1);else{const ee=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,he),a.framebufferRenderbuffer(a.FRAMEBUFFER,ee,a.RENDERBUFFER,he)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function ze(I,S,q){const ee=n.get(I);S!==void 0&&fe(ee.__webglFramebuffer,I,I.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),q!==void 0&&ve(I)}function Ne(I){const S=I.texture,q=n.get(I),ee=n.get(S);I.addEventListener("dispose",T);const he=I.textures,ne=I.isWebGLCubeRenderTarget===!0,Le=he.length>1;if(Le||(ee.__webglTexture===void 0&&(ee.__webglTexture=a.createTexture()),ee.__version=S.version,r.memory.textures++),ne){q.__webglFramebuffer=[];for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[we]=[];for(let Ue=0;Ue<S.mipmaps.length;Ue++)q.__webglFramebuffer[we][Ue]=a.createFramebuffer()}else q.__webglFramebuffer[we]=a.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let we=0;we<S.mipmaps.length;we++)q.__webglFramebuffer[we]=a.createFramebuffer()}else q.__webglFramebuffer=a.createFramebuffer();if(Le)for(let we=0,Ue=he.length;we<Ue;we++){const _t=n.get(he[we]);_t.__webglTexture===void 0&&(_t.__webglTexture=a.createTexture(),r.memory.textures++)}if(I.samples>0&&me(I)===!1){q.__webglMultisampledFramebuffer=a.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let we=0;we<he.length;we++){const Ue=he[we];q.__webglColorRenderbuffer[we]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,q.__webglColorRenderbuffer[we]);const _t=s.convert(Ue.format,Ue.colorSpace),ye=s.convert(Ue.type),Oe=x(Ue.internalFormat,_t,ye,Ue.colorSpace,I.isXRRenderTarget===!0),We=ie(I);a.renderbufferStorageMultisample(a.RENDERBUFFER,We,Oe,I.width,I.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,q.__webglColorRenderbuffer[we])}a.bindRenderbuffer(a.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=a.createRenderbuffer(),oe(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(ne){t.bindTexture(a.TEXTURE_CUBE_MAP,ee.__webglTexture),be(a.TEXTURE_CUBE_MAP,S);for(let we=0;we<6;we++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)fe(q.__webglFramebuffer[we][Ue],I,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ue);else fe(q.__webglFramebuffer[we],I,S,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(S)&&f(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let we=0,Ue=he.length;we<Ue;we++){const _t=he[we],ye=n.get(_t);t.bindTexture(a.TEXTURE_2D,ye.__webglTexture),be(a.TEXTURE_2D,_t),fe(q.__webglFramebuffer,I,_t,a.COLOR_ATTACHMENT0+we,a.TEXTURE_2D,0),m(_t)&&f(a.TEXTURE_2D)}t.unbindTexture()}else{let we=a.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(we,ee.__webglTexture),be(we,S),S.mipmaps&&S.mipmaps.length>0)for(let Ue=0;Ue<S.mipmaps.length;Ue++)fe(q.__webglFramebuffer[Ue],I,S,a.COLOR_ATTACHMENT0,we,Ue);else fe(q.__webglFramebuffer,I,S,a.COLOR_ATTACHMENT0,we,0);m(S)&&f(we),t.unbindTexture()}I.depthBuffer&&ve(I)}function Ie(I){const S=I.textures;for(let q=0,ee=S.length;q<ee;q++){const he=S[q];if(m(he)){const ne=_(I),Le=n.get(he).__webglTexture;t.bindTexture(ne,Le),f(ne),t.unbindTexture()}}}const st=[],k=[];function Kt(I){if(I.samples>0){if(me(I)===!1){const S=I.textures,q=I.width,ee=I.height;let he=a.COLOR_BUFFER_BIT;const ne=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Le=n.get(I),we=S.length>1;if(we)for(let Ue=0;Ue<S.length;Ue++)t.bindFramebuffer(a.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ue,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Le.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ue,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ue=0;Ue<S.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=a.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=a.STENCIL_BUFFER_BIT)),we){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Le.__webglColorRenderbuffer[Ue]);const _t=n.get(S[Ue]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,_t,0)}a.blitFramebuffer(0,0,q,ee,0,0,q,ee,he,a.NEAREST),c===!0&&(st.length=0,k.length=0,st.push(a.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push(ne),k.push(ne),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,k)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),we)for(let Ue=0;Ue<S.length;Ue++){t.bindFramebuffer(a.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ue,a.RENDERBUFFER,Le.__webglColorRenderbuffer[Ue]);const _t=n.get(S[Ue]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Le.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ue,a.TEXTURE_2D,_t,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const S=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[S])}}}function ie(I){return Math.min(i.maxSamples,I.samples)}function me(I){const S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ce(I){const S=r.render.frame;d.get(I)!==S&&(d.set(I,S),I.update())}function ge(I,S){const q=I.colorSpace,ee=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==wn&&q!==Qa&&(wt.getTransfer(q)===Ft?(ee!==Zn||he!==Oa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=D,this.rebindTextures=ze,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=me}function z_(a,e){function t(n,i=Qa){let s;const r=wt.getTransfer(i);if(n===Oa)return a.UNSIGNED_BYTE;if(n===Nd)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Ud)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return a.BYTE;if(n===Au)return a.SHORT;if(n===Mr)return a.UNSIGNED_SHORT;if(n===Fd)return a.INT;if(n===wi)return a.UNSIGNED_INT;if(n===Un)return a.FLOAT;if(n===jn)return a.HALF_FLOAT;if(n===Cu)return a.ALPHA;if(n===Iu)return a.RGB;if(n===Zn)return a.RGBA;if(n===Pu)return a.LUMINANCE;if(n===ku)return a.LUMINANCE_ALPHA;if(n===rs)return a.DEPTH_COMPONENT;if(n===ms)return a.DEPTH_STENCIL;if(n===Od)return a.RED;if(n===Bd)return a.RED_INTEGER;if(n===Lu)return a.RG;if(n===zd)return a.RG_INTEGER;if(n===Hd)return a.RGBA_INTEGER;if(n===ko||n===Lo||n===Do||n===Fo)if(r===Ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ko)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ko)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Hl||n===jl||n===Gl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===zl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Wl||n===ql)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vl||n===Wl)return r===Ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ql)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===Kl||n===Yl||n===Jl||n===Zl||n===Ql||n===$l||n===ed||n===td||n===nd||n===ad||n===id||n===sd||n===rd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xl)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ed)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===td)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nd)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ad)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===id)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sd)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rd)return r===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===od||n===cd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===No)return r===Ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===od)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Du||n===ld||n===dd||n===hd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===No)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ld)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}const H_={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=d.position.distanceTo(h.position),b=.02,u=.005;l.inputState.pinching&&p>b+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=b-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H_)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G_=`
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

}`;class V_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new on,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new In({vertexShader:j_,fragmentShader:G_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W_ extends As{constructor(e,t){super();const n=this;let i=null,s=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,p=null,b=null,u=null;const g=new V_,m=t.getContextAttributes();let f=null,_=null;const x=[],v=[],w=new Me;let E=null;const T=new Rn;T.viewport=new Lt;const R=new Rn;R.viewport=new Lt;const M=[T,R],y=new ng;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let X=x[N];return X===void 0&&(X=new sl,x[N]=X),X.getTargetRaySpace()},this.getControllerGrip=function(N){let X=x[N];return X===void 0&&(X=new sl,x[N]=X),X.getGripSpace()},this.getHand=function(N){let X=x[N];return X===void 0&&(X=new sl,x[N]=X),X.getHandSpace()};function F(N){const X=v.indexOf(N.inputSource);if(X===-1)return;const fe=x[X];fe!==void 0&&(fe.update(N.inputSource,N.frame,l||r),fe.dispatchEvent({type:N.type,data:N.inputSource}))}function G(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",W);for(let N=0;N<x.length;N++){const X=v[N];X!==null&&(v[N]=null,x[N].disconnect(X))}P=null,L=null,g.reset(),e.setRenderTarget(f),b=null,p=null,h=null,i=null,_=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return p!==null?p:b},this.getBinding=function(){return h},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",G),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let fe=null,oe=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?ms:rs,oe=m.stencil?ps:wi);const ve={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};h=new XRWebGLBinding(i,t),p=h.createProjectionLayer(ve),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new da(p.textureWidth,p.textureHeight,{format:Zn,type:Oa,depthTexture:new Zu(p.textureWidth,p.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};b=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),_=new da(b.framebufferWidth,b.framebufferHeight,{format:Zn,type:Oa,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(N){for(let X=0;X<N.removed.length;X++){const fe=N.removed[X],oe=v.indexOf(fe);oe>=0&&(v[oe]=null,x[oe].disconnect(fe))}for(let X=0;X<N.added.length;X++){const fe=N.added[X];let oe=v.indexOf(fe);if(oe===-1){for(let ve=0;ve<x.length;ve++)if(ve>=v.length){v.push(fe),oe=ve;break}else if(v[ve]===null){v[ve]=fe,oe=ve;break}if(oe===-1)break}const de=x[oe];de&&de.connect(fe)}}const U=new C,H=new C;function D(N,X,fe){U.setFromMatrixPosition(X.matrixWorld),H.setFromMatrixPosition(fe.matrixWorld);const oe=U.distanceTo(H),de=X.projectionMatrix.elements,ve=fe.projectionMatrix.elements,ze=de[14]/(de[10]-1),Ne=de[14]/(de[10]+1),Ie=(de[9]+1)/de[5],st=(de[9]-1)/de[5],k=(de[8]-1)/de[0],Kt=(ve[8]+1)/ve[0],ie=ze*k,me=ze*Kt,ce=oe/(-k+Kt),ge=ce*-k;if(X.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ge),N.translateZ(ce),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),de[10]===-1)N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const re=ze+ce,I=Ne+ce,S=ie-ge,q=me+(oe-ge),ee=Ie*Ne/I*re,he=st*Ne/I*re;N.projectionMatrix.makePerspective(S,q,ee,he,re,I),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function J(N,X){X===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(X.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let X=N.near,fe=N.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),y.near=R.near=T.near=X,y.far=R.far=T.far=fe,(P!==y.near||L!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,L=y.far),T.layers.mask=N.layers.mask|2,R.layers.mask=N.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;const oe=N.parent,de=y.cameras;J(y,oe);for(let ve=0;ve<de.length;ve++)J(de[ve],oe);de.length===2?D(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),Y(N,y,oe)};function Y(N,X,fe){fe===null?N.matrix.copy(X.matrixWorld):(N.matrix.copy(fe.matrixWorld),N.matrix.invert(),N.matrix.multiply(X.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(X.projectionMatrix),N.projectionMatrixInverse.copy(X.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=bs*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&b===null))return c},this.setFoveation=function(N){c=N,p!==null&&(p.fixedFoveation=N),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let ae=null;function be(N,X){if(d=X.getViewerPose(l||r),u=X,d!==null){const fe=d.views;b!==null&&(e.setRenderTargetFramebuffer(_,b.framebuffer),e.setRenderTarget(_));let oe=!1;fe.length!==y.cameras.length&&(y.cameras.length=0,oe=!0);for(let ve=0;ve<fe.length;ve++){const ze=fe[ve];let Ne=null;if(b!==null)Ne=b.getViewport(ze);else{const st=h.getViewSubImage(p,ze);Ne=st.viewport,ve===0&&(e.setRenderTargetTextures(_,st.colorTexture,p.ignoreDepthValues?void 0:st.depthStencilTexture),e.setRenderTarget(_))}let Ie=M[ve];Ie===void 0&&(Ie=new Rn,Ie.layers.enable(ve),Ie.viewport=new Lt,M[ve]=Ie),Ie.matrix.fromArray(ze.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ze.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ve===0&&(y.matrix.copy(Ie.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),oe===!0&&y.cameras.push(Ie)}const de=i.enabledFeatures;if(de&&de.includes("depth-sensing")){const ve=h.getDepthInformation(fe[0]);ve&&ve.isValid&&ve.texture&&g.init(e,ve,i.renderState)}}for(let fe=0;fe<x.length;fe++){const oe=v[fe],de=x[fe];oe!==null&&de!==void 0&&de.update(oe,X,l||r)}ae&&ae(N,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),u=null}const le=new ap;le.setAnimationLoop(be),this.setAnimationLoop=function(N){ae=N},this.dispose=function(){}}}const fi=new Wn,q_=new Ve;function X_(a,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Vu(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,_,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&b(m,f,v)):f.isMeshMatcapMaterial?(s(m,f),u(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),g(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,_,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===kn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===kn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=e.get(f),x=_.envMap,v=_.envMapRotation;x&&(m.envMap.value=x,fi.copy(v),fi.x*=-1,fi.y*=-1,fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(fi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function b(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K_(a,e,t,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const v=x.program;n.uniformBlockBinding(_,v)}function l(_,x){let v=i[_.id];v===void 0&&(u(_),v=d(_),i[_.id]=v,_.addEventListener("dispose",m));const w=x.program;n.updateUBOMapping(_,w);const E=e.render.frame;s[_.id]!==E&&(p(_),s[_.id]=E)}function d(_){const x=h();_.__bindingPointIndex=x;const v=a.createBuffer(),w=_.__size,E=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,v),a.bufferData(a.UNIFORM_BUFFER,w,E),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,x,v),v}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const x=i[_.id],v=_.uniforms,w=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,x);for(let E=0,T=v.length;E<T;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,y=R.length;M<y;M++){const P=R[M];if(b(P,E,M,w)===!0){const L=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let G=0;for(let W=0;W<F.length;W++){const U=F[W],H=g(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,a.bufferSubData(a.UNIFORM_BUFFER,L+G,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,G),G+=H.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,L,P.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function b(_,x,v,w){const E=_.value,T=x+"_"+v;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{const R=w[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return w[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function u(_){const x=_.uniforms;let v=0;const w=16;for(let T=0,R=x.length;T<R;T++){const M=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,P=M.length;y<P;y++){const L=M[y],F=Array.isArray(L.value)?L.value:[L.value];for(let G=0,W=F.length;G<W;G++){const U=F[G],H=g(U),D=v%w,J=D%H.boundary,Y=D+J;v+=J,Y!==0&&w-Y<H.storage&&(v+=w-Y),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=H.storage}}}const E=v%w;return E>0&&(v+=w-E),_.__size=v,_.__cache={},this}function g(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const v=r.indexOf(x.__bindingPointIndex);r.splice(v,1),a.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function f(){for(const _ in i)a.deleteBuffer(i[_]);r=[],i={},s={}}return{bind:c,update:l,dispose:f}}class Y_{constructor(e={}){const{canvas:t=Lm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=r;const u=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=ti,this.toneMappingExposure=1;const v=this;let w=!1,E=0,T=0,R=null,M=-1,y=null;const P=new Lt,L=new Lt;let F=null;const G=new ke(0);let W=0,U=t.width,H=t.height,D=1,J=null,Y=null;const ae=new Lt(0,0,U,H),be=new Lt(0,0,U,H);let le=!1;const N=new qd;let X=!1,fe=!1;this.transmissionResolutionScale=1;const oe=new Ve,de=new Ve,ve=new C,ze=new Lt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function st(){return R===null?D:1}let k=n;function Kt(A,j){return t.getContext(A,j)}try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ld}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Te,!1),k===null){const j="webgl2";if(k=Kt(j,A),k===null)throw Kt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ie,me,ce,ge,re,I,S,q,ee,he,ne,Le,we,Ue,_t,ye,Oe,We,Ye,Ce,lt,tt,zt,O;function Ee(){ie=new iv(k),ie.init(),tt=new z_(k,ie),me=new Qx(k,ie,e,tt),ce=new O_(k,ie),me.reverseDepthBuffer&&p&&ce.buffers.depth.setReversed(!0),ge=new ov(k),re=new E_,I=new B_(k,ie,ce,re,me,tt,ge),S=new ev(v),q=new av(v),ee=new pg(k),zt=new Jx(k,ee),he=new sv(k,ee,ge,zt),ne=new lv(k,he,ee,ge),Ye=new cv(k,me,I),ye=new $x(re),Le=new w_(v,S,q,ie,me,zt,ye),we=new X_(v,re),Ue=new A_,_t=new L_(ie),We=new Yx(v,S,q,ce,ne,b,c),Oe=new N_(v,ne,me),O=new K_(k,ge,me,ce),Ce=new Zx(k,ie,ge),lt=new rv(k,ie,ge),ge.programs=Le.programs,v.capabilities=me,v.extensions=ie,v.properties=re,v.renderLists=Ue,v.shadowMap=Oe,v.state=ce,v.info=ge}Ee();const $=new W_(v,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(A){A!==void 0&&(D=A,this.setSize(U,H,!1))},this.getSize=function(A){return A.set(U,H)},this.setSize=function(A,j,K=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,H=j,t.width=Math.floor(A*D),t.height=Math.floor(j*D),K===!0&&(t.style.width=A+"px",t.style.height=j+"px"),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(U*D,H*D).floor()},this.setDrawingBufferSize=function(A,j,K){U=A,H=j,D=K,t.width=Math.floor(A*K),t.height=Math.floor(j*K),this.setViewport(0,0,A,j)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,j,K,Z){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,j,K,Z),ce.viewport(P.copy(ae).multiplyScalar(D).round())},this.getScissor=function(A){return A.copy(be)},this.setScissor=function(A,j,K,Z){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,j,K,Z),ce.scissor(L.copy(be).multiplyScalar(D).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(A){ce.setScissorTest(le=A)},this.setOpaqueSort=function(A){J=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(A=!0,j=!0,K=!0){let Z=0;if(A){let z=!1;if(R!==null){const ue=R.texture.format;z=ue===Hd||ue===zd||ue===Bd}if(z){const ue=R.texture.type,Re=ue===Oa||ue===wi||ue===Mr||ue===ps||ue===Nd||ue===Ud,De=We.getClearColor(),Fe=We.getClearAlpha(),Je=De.r,Ze=De.g,Ge=De.b;Re?(u[0]=Je,u[1]=Ze,u[2]=Ge,u[3]=Fe,k.clearBufferuiv(k.COLOR,0,u)):(g[0]=Je,g[1]=Ze,g[2]=Ge,g[3]=Fe,k.clearBufferiv(k.COLOR,0,g))}else Z|=k.COLOR_BUFFER_BIT}j&&(Z|=k.DEPTH_BUFFER_BIT),K&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),We.dispose(),Ue.dispose(),_t.dispose(),re.dispose(),S.dispose(),q.dispose(),ne.dispose(),zt.dispose(),O.dispose(),Le.dispose(),$.dispose(),$.removeEventListener("sessionstart",Fr),$.removeEventListener("sessionend",Nr),xa.stop()};function se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=ge.autoReset,j=Oe.enabled,K=Oe.autoUpdate,Z=Oe.needsUpdate,z=Oe.type;Ee(),ge.autoReset=A,Oe.enabled=j,Oe.autoUpdate=K,Oe.needsUpdate=Z,Oe.type=z}function Te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){const j=A.target;j.removeEventListener("dispose",at),jt(j)}function jt(A){tn(A),re.remove(A)}function tn(A){const j=re.get(A).programs;j!==void 0&&(j.forEach(function(K){Le.releaseProgram(K)}),A.isShaderMaterial&&Le.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,K,Z,z,ue){j===null&&(j=Ne);const Re=z.isMesh&&z.matrixWorld.determinant()<0,De=xc(A,j,K,Z,z);ce.setMaterial(Z,Re);let Fe=K.index,Je=1;if(Z.wireframe===!0){if(Fe=he.getWireframeAttribute(K),Fe===void 0)return;Je=2}const Ze=K.drawRange,Ge=K.attributes.position;let ut=Ze.start*Je,pt=(Ze.start+Ze.count)*Je;ue!==null&&(ut=Math.max(ut,ue.start*Je),pt=Math.min(pt,(ue.start+ue.count)*Je)),Fe!==null?(ut=Math.max(ut,0),pt=Math.min(pt,Fe.count)):Ge!=null&&(ut=Math.max(ut,0),pt=Math.min(pt,Ge.count));const Yt=pt-ut;if(Yt<0||Yt===1/0)return;zt.setup(z,Z,De,K,Fe);let Gt,bt=Ce;if(Fe!==null&&(Gt=ee.get(Fe),bt=lt,bt.setIndex(Gt)),z.isMesh)Z.wireframe===!0?(ce.setLineWidth(Z.wireframeLinewidth*st()),bt.setMode(k.LINES)):bt.setMode(k.TRIANGLES);else if(z.isLine){let Be=Z.linewidth;Be===void 0&&(Be=1),ce.setLineWidth(Be*st()),z.isLineSegments?bt.setMode(k.LINES):z.isLineLoop?bt.setMode(k.LINE_LOOP):bt.setMode(k.LINE_STRIP)}else z.isPoints?bt.setMode(k.POINTS):z.isSprite&&bt.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)bt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))bt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Be=z._multiDrawStarts,nn=z._multiDrawCounts,Et=z._multiDrawCount,$t=Fe?ee.get(Fe).bytesPerElement:1,va=re.get(Z).currentProgram.getUniforms();for(let xn=0;xn<Et;xn++)va.setValue(k,"_gl_DrawID",xn),bt.render(Be[xn]/$t,nn[xn])}else if(z.isInstancedMesh)bt.renderInstances(ut,Yt,z.count);else if(K.isInstancedBufferGeometry){const Be=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,nn=Math.min(K.instanceCount,Be);bt.renderInstances(ut,Yt,nn)}else bt.render(ut,Yt)};function mt(A,j,K){A.transparent===!0&&A.side===Ut&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,si(A,j,K),A.side=Ua,A.needsUpdate=!0,si(A,j,K),A.side=Ut):si(A,j,K)}this.compile=function(A,j,K=null){K===null&&(K=A),f=_t.get(K),f.init(j),x.push(f),K.traverseVisible(function(z){z.isLight&&z.layers.test(j.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),A!==K&&A.traverseVisible(function(z){z.isLight&&z.layers.test(j.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const Z=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ue=z.material;if(ue)if(Array.isArray(ue))for(let Re=0;Re<ue.length;Re++){const De=ue[Re];mt(De,K,z),Z.add(De)}else mt(ue,K,z),Z.add(ue)}),x.pop(),f=null,Z},this.compileAsync=function(A,j,K=null){const Z=this.compile(A,j,K);return new Promise(z=>{function ue(){if(Z.forEach(function(Re){re.get(Re).currentProgram.isReady()&&Z.delete(Re)}),Z.size===0){z(A);return}setTimeout(ue,10)}ie.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let On=null;function $n(A){On&&On(A)}function Fr(){xa.stop()}function Nr(){xa.start()}const xa=new ap;xa.setAnimationLoop($n),typeof self<"u"&&xa.setContext(self),this.setAnimationLoop=function(A){On=A,$.setAnimationLoop(A),A===null?xa.stop():xa.start()},$.addEventListener("sessionstart",Fr),$.addEventListener("sessionend",Nr),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(j),j=$.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,j,R),f=_t.get(A,x.length),f.init(j),x.push(f),de.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),N.setFromProjectionMatrix(de),fe=this.localClippingEnabled,X=ye.init(this.clippingPlanes,fe),m=Ue.get(A,_.length),m.init(),_.push(m),$.enabled===!0&&$.isPresenting===!0){const ue=v.xr.getDepthSensingMesh();ue!==null&&ea(ue,j,-1/0,v.sortObjects)}ea(A,j,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,Y),Ie=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ie&&We.addToRenderList(m,A),this.info.render.frame++,X===!0&&ye.beginShadows();const K=f.state.shadowsArray;Oe.render(K,A,j),X===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,z=m.transmissive;if(f.setupLights(),j.isArrayCamera){const ue=j.cameras;if(z.length>0)for(let Re=0,De=ue.length;Re<De;Re++){const Fe=ue[Re];Ns(Z,z,A,Fe)}Ie&&We.render(A);for(let Re=0,De=ue.length;Re<De;Re++){const Fe=ue[Re];Fs(m,A,Fe,Fe.viewport)}}else z.length>0&&Ns(Z,z,A,j),Ie&&We.render(A),Fs(m,A,j);R!==null&&T===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,j),zt.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(f=x[x.length-1],X===!0&&ye.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ea(A,j,K,Z){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||N.intersectsSprite(A)){Z&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);const Re=ne.update(A),De=A.material;De.visible&&m.push(A,Re,De,K,ze.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||N.intersectsObject(A))){const Re=ne.update(A),De=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ze.copy(Re.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(De)){const Fe=Re.groups;for(let Je=0,Ze=Fe.length;Je<Ze;Je++){const Ge=Fe[Je],ut=De[Ge.materialIndex];ut&&ut.visible&&m.push(A,Re,ut,K,ze.z,Ge)}}else De.visible&&m.push(A,Re,De,K,ze.z,null)}}const ue=A.children;for(let Re=0,De=ue.length;Re<De;Re++)ea(ue[Re],j,K,Z)}function Fs(A,j,K,Z){const z=A.opaque,ue=A.transmissive,Re=A.transparent;f.setupLightsView(K),X===!0&&ye.setGlobalState(v.clippingPlanes,K),Z&&ce.viewport(P.copy(Z)),z.length>0&&Ri(z,j,K),ue.length>0&&Ri(ue,j,K),Re.length>0&&Ri(Re,j,K),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ns(A,j,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new da(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?jn:Oa,minFilter:oa,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const ue=f.state.transmissionRenderTarget[Z.id],Re=Z.viewport||P;ue.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);const De=v.getRenderTarget();v.setRenderTarget(ue),v.getClearColor(G),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&We.render(K);const Fe=v.toneMapping;v.toneMapping=ti;const Je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),X===!0&&ye.setGlobalState(v.clippingPlanes,Z),Ri(A,K,Z),I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ge=0,ut=j.length;Ge<ut;Ge++){const pt=j[Ge],Yt=pt.object,Gt=pt.geometry,bt=pt.material,Be=pt.group;if(bt.side===Ut&&Yt.layers.test(Z.layers)){const nn=bt.side;bt.side=kn,bt.needsUpdate=!0,Ur(Yt,K,Z,Gt,bt,Be),bt.side=nn,bt.needsUpdate=!0,Ze=!0}}Ze===!0&&(I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue))}v.setRenderTarget(De),v.setClearColor(G,W),Je!==void 0&&(Z.viewport=Je),v.toneMapping=Fe}function Ri(A,j,K){const Z=j.isScene===!0?j.overrideMaterial:null;for(let z=0,ue=A.length;z<ue;z++){const Re=A[z],De=Re.object,Fe=Re.geometry,Je=Z===null?Re.material:Z,Ze=Re.group;De.layers.test(K.layers)&&Ur(De,j,K,Fe,Je,Ze)}}function Ur(A,j,K,Z,z,ue){A.onBeforeRender(v,j,K,Z,z,ue),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,j,K,Z,A,ue),z.transparent===!0&&z.side===Ut&&z.forceSinglePass===!1?(z.side=kn,z.needsUpdate=!0,v.renderBufferDirect(K,j,Z,z,A,ue),z.side=Ua,z.needsUpdate=!0,v.renderBufferDirect(K,j,Z,z,A,ue),z.side=Ut):v.renderBufferDirect(K,j,Z,z,A,ue),A.onAfterRender(v,j,K,Z,z,ue)}function si(A,j,K){j.isScene!==!0&&(j=Ne);const Z=re.get(A),z=f.state.lights,ue=f.state.shadowsArray,Re=z.state.version,De=Le.getParameters(A,z.state,ue,j,K),Fe=Le.getProgramCacheKey(De);let Je=Z.programs;Z.environment=A.isMeshStandardMaterial?j.environment:null,Z.fog=j.fog,Z.envMap=(A.isMeshStandardMaterial?q:S).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",at),Je=new Map,Z.programs=Je);let Ze=Je.get(Fe);if(Ze!==void 0){if(Z.currentProgram===Ze&&Z.lightsStateVersion===Re)return Us(A,De),Ze}else De.uniforms=Le.getUniforms(A),A.onBeforeCompile(De,v),Ze=Le.acquireProgram(De,Fe),Je.set(Fe,Ze),Z.uniforms=De.uniforms;const Ge=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=ye.uniform),Us(A,De),Z.needsLights=Br(A),Z.lightsStateVersion=Re,Z.needsLights&&(Ge.ambientLightColor.value=z.state.ambient,Ge.lightProbe.value=z.state.probe,Ge.directionalLights.value=z.state.directional,Ge.directionalLightShadows.value=z.state.directionalShadow,Ge.spotLights.value=z.state.spot,Ge.spotLightShadows.value=z.state.spotShadow,Ge.rectAreaLights.value=z.state.rectArea,Ge.ltc_1.value=z.state.rectAreaLTC1,Ge.ltc_2.value=z.state.rectAreaLTC2,Ge.pointLights.value=z.state.point,Ge.pointLightShadows.value=z.state.pointShadow,Ge.hemisphereLights.value=z.state.hemi,Ge.directionalShadowMap.value=z.state.directionalShadowMap,Ge.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ge.spotShadowMap.value=z.state.spotShadowMap,Ge.spotLightMatrix.value=z.state.spotLightMatrix,Ge.spotLightMap.value=z.state.spotLightMap,Ge.pointShadowMap.value=z.state.pointShadowMap,Ge.pointShadowMatrix.value=z.state.pointShadowMatrix),Z.currentProgram=Ze,Z.uniformsList=null,Ze}function Or(A){if(A.uniformsList===null){const j=A.currentProgram.getUniforms();A.uniformsList=Uo.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Us(A,j){const K=re.get(A);K.outputColorSpace=j.outputColorSpace,K.batching=j.batching,K.batchingColor=j.batchingColor,K.instancing=j.instancing,K.instancingColor=j.instancingColor,K.instancingMorph=j.instancingMorph,K.skinning=j.skinning,K.morphTargets=j.morphTargets,K.morphNormals=j.morphNormals,K.morphColors=j.morphColors,K.morphTargetsCount=j.morphTargetsCount,K.numClippingPlanes=j.numClippingPlanes,K.numIntersection=j.numClipIntersection,K.vertexAlphas=j.vertexAlphas,K.vertexTangents=j.vertexTangents,K.toneMapping=j.toneMapping}function xc(A,j,K,Z,z){j.isScene!==!0&&(j=Ne),I.resetTextureUnits();const ue=j.fog,Re=Z.isMeshStandardMaterial?j.environment:null,De=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wn,Fe=(Z.isMeshStandardMaterial?q:S).get(Z.envMap||Re),Je=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ze=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!K.morphAttributes.position,ut=!!K.morphAttributes.normal,pt=!!K.morphAttributes.color;let Yt=ti;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Yt=v.toneMapping);const Gt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=Gt!==void 0?Gt.length:0,Be=re.get(Z),nn=f.state.lights;if(X===!0&&(fe===!0||A!==y)){const rn=A===y&&Z.id===M;ye.setState(Z,A,rn)}let Et=!1;Z.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==nn.state.version||Be.outputColorSpace!==De||z.isBatchedMesh&&Be.batching===!1||!z.isBatchedMesh&&Be.batching===!0||z.isBatchedMesh&&Be.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Be.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Be.instancing===!1||!z.isInstancedMesh&&Be.instancing===!0||z.isSkinnedMesh&&Be.skinning===!1||!z.isSkinnedMesh&&Be.skinning===!0||z.isInstancedMesh&&Be.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Be.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Be.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Be.instancingMorph===!1&&z.morphTexture!==null||Be.envMap!==Fe||Z.fog===!0&&Be.fog!==ue||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ye.numPlanes||Be.numIntersection!==ye.numIntersection)||Be.vertexAlphas!==Je||Be.vertexTangents!==Ze||Be.morphTargets!==Ge||Be.morphNormals!==ut||Be.morphColors!==pt||Be.toneMapping!==Yt||Be.morphTargetsCount!==bt)&&(Et=!0):(Et=!0,Be.__version=Z.version);let $t=Be.currentProgram;Et===!0&&($t=si(Z,j,z));let va=!1,xn=!1,Ha=!1;const Tt=$t.getUniforms(),En=Be.uniforms;if(ce.useProgram($t.program)&&(va=!0,xn=!0,Ha=!0),Z.id!==M&&(M=Z.id,xn=!0),va||y!==A){ce.buffers.depth.getReversed()?(oe.copy(A.projectionMatrix),Fm(oe),Nm(oe),Tt.setValue(k,"projectionMatrix",oe)):Tt.setValue(k,"projectionMatrix",A.projectionMatrix),Tt.setValue(k,"viewMatrix",A.matrixWorldInverse);const bn=Tt.map.cameraPosition;bn!==void 0&&bn.setValue(k,ve.setFromMatrixPosition(A.matrixWorld)),me.logarithmicDepthBuffer&&Tt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Tt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,xn=!0,Ha=!0)}if(z.isSkinnedMesh){Tt.setOptional(k,z,"bindMatrix"),Tt.setOptional(k,z,"bindMatrixInverse");const rn=z.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Tt.setValue(k,"boneTexture",rn.boneTexture,I))}z.isBatchedMesh&&(Tt.setOptional(k,z,"batchingTexture"),Tt.setValue(k,"batchingTexture",z._matricesTexture,I),Tt.setOptional(k,z,"batchingIdTexture"),Tt.setValue(k,"batchingIdTexture",z._indirectTexture,I),Tt.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&Tt.setValue(k,"batchingColorTexture",z._colorsTexture,I));const vn=K.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Ye.update(z,K,$t),(xn||Be.receiveShadow!==z.receiveShadow)&&(Be.receiveShadow=z.receiveShadow,Tt.setValue(k,"receiveShadow",z.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(En.envMap.value=Fe,En.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&j.environment!==null&&(En.envMapIntensity.value=j.environmentIntensity),xn&&(Tt.setValue(k,"toneMappingExposure",v.toneMappingExposure),Be.needsLights&&Ci(En,Ha),ue&&Z.fog===!0&&we.refreshFogUniforms(En,ue),we.refreshMaterialUniforms(En,Z,D,H,f.state.transmissionRenderTarget[A.id]),Uo.upload(k,Or(Be),En,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Uo.upload(k,Or(Be),En,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Tt.setValue(k,"center",z.center),Tt.setValue(k,"modelViewMatrix",z.modelViewMatrix),Tt.setValue(k,"normalMatrix",z.normalMatrix),Tt.setValue(k,"modelMatrix",z.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const rn=Z.uniformsGroups;for(let bn=0,ri=rn.length;bn<ri;bn++){const _a=rn[bn];O.update(_a,$t),O.bind(_a,$t)}}return $t}function Ci(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function Br(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,j,K){re.get(A.texture).__webglTexture=j,re.get(A.depthTexture).__webglTexture=K;const Z=re.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,j){const K=re.get(A);K.__webglFramebuffer=j,K.__useDefaultFramebuffer=j===void 0};const Os=k.createFramebuffer();this.setRenderTarget=function(A,j=0,K=0){R=A,E=j,T=K;let Z=!0,z=null,ue=!1,Re=!1;if(A){const Fe=re.get(A);if(Fe.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(k.FRAMEBUFFER,null),Z=!1;else if(Fe.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Fe.__hasExternalTextures)I.rebindTextures(A,re.get(A.texture).__webglTexture,re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ge=A.depthTexture;if(Fe.__boundDepthTexture!==Ge){if(Ge!==null&&re.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}const Je=A.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Re=!0);const Ze=re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[j])?z=Ze[j][K]:z=Ze[j],ue=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?z=re.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?z=Ze[K]:z=Ze,P.copy(A.viewport),L.copy(A.scissor),F=A.scissorTest}else P.copy(ae).multiplyScalar(D).floor(),L.copy(be).multiplyScalar(D).floor(),F=le;if(K!==0&&(z=Os),ce.bindFramebuffer(k.FRAMEBUFFER,z)&&Z&&ce.drawBuffers(A,z),ce.viewport(P),ce.scissor(L),ce.setScissorTest(F),ue){const Fe=re.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe.__webglTexture,K)}else if(Re){const Fe=re.get(A.texture),Je=j;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.__webglTexture,K,Je)}else if(A!==null&&K!==0){const Fe=re.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Fe.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(A,j,K,Z,z,ue,Re){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){ce.bindFramebuffer(k.FRAMEBUFFER,De);try{const Fe=A.texture,Je=Fe.format,Ze=Fe.type;if(!me.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-Z&&K>=0&&K<=A.height-z&&k.readPixels(j,K,Z,z,tt.convert(Je),tt.convert(Ze),ue)}finally{const Fe=R!==null?re.get(R).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,j,K,Z,z,ue,Re){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){const Fe=A.texture,Je=Fe.format,Ze=Fe.type;if(!me.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=A.width-Z&&K>=0&&K<=A.height-z){ce.bindFramebuffer(k.FRAMEBUFFER,De);const Ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.bufferData(k.PIXEL_PACK_BUFFER,ue.byteLength,k.STREAM_READ),k.readPixels(j,K,Z,z,tt.convert(Je),tt.convert(Ze),0);const ut=R!==null?re.get(R).__webglFramebuffer:null;ce.bindFramebuffer(k.FRAMEBUFFER,ut);const pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Dm(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ue),k.deleteBuffer(Ge),k.deleteSync(pt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,j=null,K=0){A.isTexture!==!0&&(Qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1]);const Z=Math.pow(2,-K),z=Math.floor(A.image.width*Z),ue=Math.floor(A.image.height*Z),Re=j!==null?j.x:0,De=j!==null?j.y:0;I.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Re,De,z,ue),ce.unbindTexture()};const zr=k.createFramebuffer(),Hr=k.createFramebuffer();this.copyTextureToTexture=function(A,j,K=null,Z=null,z=0,ue=null){A.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],j=arguments[2],ue=arguments[3]||0,K=null),ue===null&&(z!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=z,z=0):ue=0);let Re,De,Fe,Je,Ze,Ge,ut,pt,Yt;const Gt=A.isCompressedTexture?A.mipmaps[ue]:A.image;if(K!==null)Re=K.max.x-K.min.x,De=K.max.y-K.min.y,Fe=K.isBox3?K.max.z-K.min.z:1,Je=K.min.x,Ze=K.min.y,Ge=K.isBox3?K.min.z:0;else{const vn=Math.pow(2,-z);Re=Math.floor(Gt.width*vn),De=Math.floor(Gt.height*vn),A.isDataArrayTexture?Fe=Gt.depth:A.isData3DTexture?Fe=Math.floor(Gt.depth*vn):Fe=1,Je=0,Ze=0,Ge=0}Z!==null?(ut=Z.x,pt=Z.y,Yt=Z.z):(ut=0,pt=0,Yt=0);const bt=tt.convert(j.format),Be=tt.convert(j.type);let nn;j.isData3DTexture?(I.setTexture3D(j,0),nn=k.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(I.setTexture2DArray(j,0),nn=k.TEXTURE_2D_ARRAY):(I.setTexture2D(j,0),nn=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment);const Et=k.getParameter(k.UNPACK_ROW_LENGTH),$t=k.getParameter(k.UNPACK_IMAGE_HEIGHT),va=k.getParameter(k.UNPACK_SKIP_PIXELS),xn=k.getParameter(k.UNPACK_SKIP_ROWS),Ha=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Gt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ze),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ge);const Tt=A.isDataArrayTexture||A.isData3DTexture,En=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){const vn=re.get(A),rn=re.get(j),bn=re.get(vn.__renderTarget),ri=re.get(rn.__renderTarget);ce.bindFramebuffer(k.READ_FRAMEBUFFER,bn.__webglFramebuffer),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let _a=0;_a<Fe;_a++)Tt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,re.get(A).__webglTexture,z,Ge+_a),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,re.get(j).__webglTexture,ue,Yt+_a)),k.blitFramebuffer(Je,Ze,Re,De,ut,pt,Re,De,k.DEPTH_BUFFER_BIT,k.NEAREST);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||re.has(A)){const vn=re.get(A),rn=re.get(j);ce.bindFramebuffer(k.READ_FRAMEBUFFER,zr),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,Hr);for(let bn=0;bn<Fe;bn++)Tt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vn.__webglTexture,z,Ge+bn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vn.__webglTexture,z),En?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,rn.__webglTexture,ue,Yt+bn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,rn.__webglTexture,ue),z!==0?k.blitFramebuffer(Je,Ze,Re,De,ut,pt,Re,De,k.COLOR_BUFFER_BIT,k.NEAREST):En?k.copyTexSubImage3D(nn,ue,ut,pt,Yt+bn,Je,Ze,Re,De):k.copyTexSubImage2D(nn,ue,ut,pt,Je,Ze,Re,De);ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else En?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(nn,ue,ut,pt,Yt,Re,De,Fe,bt,Be,Gt.data):j.isCompressedArrayTexture?k.compressedTexSubImage3D(nn,ue,ut,pt,Yt,Re,De,Fe,bt,Gt.data):k.texSubImage3D(nn,ue,ut,pt,Yt,Re,De,Fe,bt,Be,Gt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ue,ut,pt,Re,De,bt,Be,Gt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ue,ut,pt,Gt.width,Gt.height,bt,Gt.data):k.texSubImage2D(k.TEXTURE_2D,ue,ut,pt,Re,De,bt,Be,Gt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Et),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,$t),k.pixelStorei(k.UNPACK_SKIP_PIXELS,va),k.pixelStorei(k.UNPACK_SKIP_ROWS,xn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ha),ue===0&&j.generateMipmaps&&k.generateMipmap(nn),ce.unbindTexture()},this.copyTextureToTexture3D=function(A,j,K=null,Z=null,z=0){return A.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],j=arguments[3],z=arguments[4]||0),Qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,j,K,Z,z)},this.initRenderTarget=function(A){re.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,ce.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ka}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}class J_ extends Kb{constructor(e){super(e),this.type=jn}parse(e){const r=function(R,M){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},h=function(R,M,y){M=M||1024;let L=R.pos,F=-1,G=0,W="",U=String.fromCharCode.apply(null,new Uint16Array(R.subarray(L,L+128)));for(;0>(F=U.indexOf(`
`))&&G<M&&L<R.byteLength;)W+=U,G+=U.length,L+=128,U+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(L,L+128)));return-1<F?(R.pos+=G+F+1,W+U.slice(0,F)):!1},p=function(R){const M=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,G={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let W,U;for((R.pos>=R.byteLength||!(W=h(R)))&&r(1,"no header found"),(U=W.match(M))||r(3,"bad initial token"),G.valid|=1,G.programtype=U[1],G.string+=W+`
`;W=h(R),W!==!1;){if(G.string+=W+`
`,W.charAt(0)==="#"){G.comments+=W+`
`;continue}if((U=W.match(y))&&(G.gamma=parseFloat(U[1])),(U=W.match(P))&&(G.exposure=parseFloat(U[1])),(U=W.match(L))&&(G.valid|=2,G.format=U[1]),(U=W.match(F))&&(G.valid|=4,G.height=parseInt(U[1],10),G.width=parseInt(U[2],10)),G.valid&2&&G.valid&4)break}return G.valid&2||r(3,"missing format specifier"),G.valid&4||r(3,"missing image size specifier"),G},b=function(R,M,y){const P=M;if(P<8||P>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);P!==(R[2]<<8|R[3])&&r(3,"wrong scanline width");const L=new Uint8Array(4*M*y);L.length||r(4,"unable to allocate buffer space");let F=0,G=0;const W=4*P,U=new Uint8Array(4),H=new Uint8Array(W);let D=y;for(;D>0&&G<R.byteLength;){G+4>R.byteLength&&r(1),U[0]=R[G++],U[1]=R[G++],U[2]=R[G++],U[3]=R[G++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=P)&&r(3,"bad rgbe scanline format");let J=0,Y;for(;J<W&&G<R.byteLength;){Y=R[G++];const be=Y>128;if(be&&(Y-=128),(Y===0||J+Y>W)&&r(3,"bad scanline data"),be){const le=R[G++];for(let N=0;N<Y;N++)H[J++]=le}else H.set(R.subarray(G,G+Y),J),J+=Y,G+=Y}const ae=P;for(let be=0;be<ae;be++){let le=0;L[F]=H[be+le],le+=P,L[F+1]=H[be+le],le+=P,L[F+2]=H[be+le],le+=P,L[F+3]=H[be+le],F+=4}D--}return L},u=function(R,M,y,P){const L=R[M+3],F=Math.pow(2,L-128)/255;y[P+0]=R[M+0]*F,y[P+1]=R[M+1]*F,y[P+2]=R[M+2]*F,y[P+3]=1},g=function(R,M,y,P){const L=R[M+3],F=Math.pow(2,L-128)/255;y[P+0]=$r.toHalfFloat(Math.min(R[M+0]*F,65504)),y[P+1]=$r.toHalfFloat(Math.min(R[M+1]*F,65504)),y[P+2]=$r.toHalfFloat(Math.min(R[M+2]*F,65504)),y[P+3]=$r.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const f=p(m),_=f.width,x=f.height,v=b(m.subarray(m.pos),_,x);let w,E,T;switch(this.type){case Un:T=v.length/4;const R=new Float32Array(T*4);for(let y=0;y<T;y++)u(v,y*4,R,y*4);w=R,E=Un;break;case jn:T=v.length/4;const M=new Uint16Array(T*4);for(let y=0;y<T;y++)g(v,y*4,M,y*4);w=M,E=jn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:x,data:w,header:f.string,gamma:f.gamma,exposure:f.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(r,o){switch(r.type){case Un:case jn:r.colorSpace=wn,r.minFilter=pn,r.magFilter=pn,r.generateMipmaps=!1,r.flipY=!0;break}t&&t(r,o)}return super.load(e,s,n,i)}}const cp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z_=new hc(-1,1,1,-1,0,1);class Q_ extends Rt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}}const $_=new Q_;class ah{constructor(e){this._mesh=new _e($_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ih extends Ps{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof In?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tr.clone(e.uniforms),this.material=new In({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ah(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Hf extends Ps{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class ey extends Ps{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ty{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new da(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ih(cp),this.copyPass.material.blending=Fa,this.clock=new ag}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Hf!==void 0&&(r instanceof Hf?n=!0:r instanceof ey&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ny extends Ps{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ke}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const ay={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ys extends Ps{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new da(s,r,{type:jn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const p=new da(s,r,{type:jn});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const b=new da(s,r,{type:jn});b.texture.name="UnrealBloomPass.v"+h,b.texture.generateMipmaps=!1,this.renderTargetsVertical.push(b),s=Math.round(s/2),r=Math.round(r/2)}const o=ay;this.highPassUniforms=Tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new In({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Me(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=cp;this.copyUniforms=Tr.clone(d.uniforms),this.blendMaterial=new In({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ke,this.oldClearAlpha=1,this.basic=new $e,this.fsQuad=new ah(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Me(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ys.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ys.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new In({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new In({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ys.BlurDirectionX=new Me(1,0);ys.BlurDirectionY=new Me(0,1);const iy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class sy extends Ps{constructor(){super();const e=iy;this.uniforms=Tr.clone(e.uniforms),this.material=new Pb({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ah(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},wt.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_u?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dd?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Su&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ry={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Me(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			
		}`},Ba=[{id:"bahrain",name:"Bahrain Grand Prix",shortName:"Bahrain",city:"Sakhir",country:"Bahrain",flag:{type:"h",colors:["#ce1126","#ffffff"],style:"bahrain"},biome:"desert",defaultWeather:"night",kerbStyle:"red_white",lengthLabel:"5.41 km",elevLabel:"18 m",cornersLabel:"15",grassTex:"/textures/sand_desert.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:1.05,hillPalette:{lush:13215861,meadow:14269322,moss:10913111,rock:9399107},bannerColor:"#7f1d1d",bannerAccent:"#f8fafc",controlPoints:[[0,0,0],[0,0,155],[-48,2,192],[-108,3,130],[-145,6,65],[-215,9,25],[-232,10,-48],[-175,6,-68],[-132,3,-15],[-92,4,-92],[-158,7,-145],[-245,8,-198],[-230,4,-268],[-152,2,-248],[-90,1,-185],[-25,0,-168],[0,0,-125]]},{id:"jeddah",name:"Saudi Arabian GP",shortName:"Saudi Arabia",city:"Jeddah",country:"Saudi Arabia",flag:{type:"solid",colors:["#006c35","#ffffff"]},biome:"street_night",defaultWeather:"night",kerbStyle:"red_white",lengthLabel:"6.17 km",elevLabel:"6 m",cornersLabel:"27",grassTex:"/textures/sand_desert.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:.95,hillPalette:{lush:3885400,meadow:5003880,moss:2766404,rock:6056052},bannerColor:"#065f46",bannerAccent:"#f8fafc",controlPoints:[[0,0,0],[0,0,165],[-28,0,225],[-62,0,265],[-52,0,340],[-88,0,388],[-125,0,335],[-132,0,248],[-168,0,175],[-158,0,85],[-188,0,-20],[-152,0,-115],[-125,0,-205],[-78,0,-255],[-38,0,-220],[-12,0,-158],[0,0,-120]]},{id:"melbourne",name:"Australian Grand Prix",shortName:"Australia",city:"Melbourne",country:"Australia",flag:{type:"canton",colors:["#012169","#e4002b","#ffffff"]},biome:"park_lake",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"5.28 km",elevLabel:"5 m",cornersLabel:"14",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/tree_oak.png",treeScale:1,hillPalette:{lush:5143620,meadow:7379288,moss:3825972,rock:9147030},bannerColor:"#0f2c59",bannerAccent:"#e4002b",controlPoints:[[0,0,0],[0,0,145],[-48,0,188],[-118,0,175],[-175,1,132],[-240,1,148],[-288,1,90],[-258,0,12],[-212,0,-52],[-250,0,-140],[-210,0,-225],[-135,0,-208],[-78,0,-232],[-22,0,-195],[0,0,-130]]},{id:"suzuka",name:"Japanese Grand Prix",shortName:"Japan",city:"Suzuka",country:"Japan",flag:{type:"circle",colors:["#ffffff","#bc002d"]},biome:"forest",defaultWeather:"cloudy",kerbStyle:"red_white",lengthLabel:"5.81 km",elevLabel:"22 m",cornersLabel:"18",grassTex:"/textures/pbr/grass_diff.jpg",treeTex:"/textures/pbr/tree_pine.png",treeScale:1.05,hillPalette:{lush:4877886,meadow:6983254,moss:3559982,rock:8225916},bannerColor:"#7f1d1d",bannerAccent:"#f8fafc",hasBridge:!0,controlPoints:[[0,0,0],[0,0,145],[-42,1,200],[-105,3,172],[-88,5,112],[-148,7,92],[-138,8,22],[-198,8,0],[-252,5,-55],[-215,1,-128],[-148,0,-100],[-118,7,-35],[-132,9,40],[-232,12,88],[-295,6,-10],[-262,1,-148],[-165,0,-212],[-62,0,-182],[-8,0,-132],[0,0,-118]]},{id:"shanghai",name:"Chinese Grand Prix",shortName:"China",city:"Shanghai",country:"China",flag:{type:"solid",colors:["#de2910","#ffde00"]},biome:"modern",defaultWeather:"cloudy",kerbStyle:"red_white",lengthLabel:"5.45 km",elevLabel:"8 m",cornersLabel:"16",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/tree_oak.png",treeScale:.95,hillPalette:{lush:6061128,meadow:8361570,moss:4677944,rock:9343631},bannerColor:"#991b1b",bannerAccent:"#facc15",controlPoints:[[0,0,0],[0,0,140],[-44,1,192],[-108,2,165],[-78,2,102],[-142,3,68],[-210,3,98],[-260,2,42],[-222,1,-22],[-148,0,-10],[-175,0,-102],[-235,0,-205],[-165,0,-268],[-78,0,-232],[-28,0,-172],[0,0,-126]]},{id:"miami",name:"Miami Grand Prix",shortName:"Miami",city:"Miami Gardens",country:"USA",flag:{type:"stripes",colors:["#b22234","#ffffff","#3c3b6e"]},biome:"street_night",defaultWeather:"sunset",kerbStyle:"red_white",lengthLabel:"5.41 km",elevLabel:"4 m",cornersLabel:"19",grassTex:"/textures/grass_coastal.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:1.05,hillPalette:{lush:4947310,meadow:6791309,moss:3892054,rock:12761251},bannerColor:"#0e7490",bannerAccent:"#f472b6",controlPoints:[[0,0,0],[0,0,148],[-48,0,192],[-122,0,170],[-185,0,198],[-242,0,140],[-208,0,68],[-248,0,-8],[-212,0,-115],[-148,0,-168],[-88,0,-138],[-68,0,-208],[-22,0,-182],[0,0,-126]]},{id:"montreal",name:"Canadian Grand Prix",shortName:"Canada",city:"Montréal",country:"Canada",flag:{type:"v",colors:["#ff0000","#ffffff","#ff0000"]},biome:"park_lake",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"4.36 km",elevLabel:"4 m",cornersLabel:"14",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/tree_oak.png",treeScale:1.02,hillPalette:{lush:4945987,meadow:7312984,moss:3628338,rock:8883602},bannerColor:"#b91c1c",bannerAccent:"#f8fafc",controlPoints:[[0,0,0],[0,0,130],[-42,0,176],[-92,0,135],[-132,0,152],[-198,0,115],[-245,0,42],[-295,0,-12],[-275,0,-88],[-202,0,-128],[-122,0,-170],[-45,0,-208],[-10,0,-172],[0,0,-122]]},{id:"monaco",name:"Monaco Grand Prix",shortName:"Monaco",city:"Monte Carlo",country:"Monaco",flag:{type:"h",colors:["#ce1126","#ffffff"]},biome:"monaco",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"3.34 km",elevLabel:"38 m",cornersLabel:"19",grassTex:"/textures/grass_coastal.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:.92,hillPalette:{lush:6061138,meadow:9081462,moss:4743744,rock:12037016},bannerColor:"#991b1b",bannerAccent:"#f8fafc",hasTunnel:!0,controlPoints:[[0,0,0],[0,0,122],[-36,5,172],[-82,11,150],[-130,15,120],[-175,16,66],[-212,12,8],[-182,6,-26],[-228,3,-72],[-195,2,-136],[-128,1,-162],[-82,1,-118],[-46,0,-168],[-14,0,-138],[0,0,-116]]},{id:"portimao",name:"Portuguese Grand Prix",shortName:"Portugal",city:"Portimão",country:"Portugal",flag:{type:"v",colors:["#006600","#ff0000"]},biome:"rolling_hills",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"4.65 km",elevLabel:"28 m",cornersLabel:"15",grassTex:"/textures/grass_tuscan.jpg",treeTex:"/textures/tree_cypress.png",treeScale:1,hillPalette:{lush:8161864,meadow:11181154,moss:6121526,rock:11704438},bannerColor:"#166534",bannerAccent:"#dc2626",controlPoints:[[0,0,0],[0,0,150],[-48,6,204],[-118,14,175],[-145,22,102],[-202,26,35],[-262,18,-18],[-220,8,-88],[-152,15,-118],[-128,20,-185],[-198,10,-242],[-115,4,-268],[-42,1,-215],[-8,0,-136],[0,0,-122]]},{id:"silverstone",name:"British Grand Prix",shortName:"Great Britain",city:"Silverstone",country:"United Kingdom",flag:{type:"union",colors:["#012169","#c8102e","#ffffff"]},biome:"forest",defaultWeather:"cloudy",kerbStyle:"red_white",lengthLabel:"5.89 km",elevLabel:"10 m",cornersLabel:"18",grassTex:"/textures/grass_coastal.jpg",treeTex:"/textures/tree_oak.png",treeScale:.96,hillPalette:{lush:4748862,meadow:7050324,moss:3431215,rock:9279129},bannerColor:"#0f2338",bannerAccent:"#c8102e",hasLake:!0,controlPoints:[[0,0,0],[0,0,145],[-46,1,196],[-102,2,162],[-165,3,190],[-232,4,132],[-255,3,48],[-228,1,-38],[-268,0,-132],[-212,0,-218],[-138,1,-185],[-108,2,-248],[-42,1,-228],[-8,0,-142],[0,0,-122]]},{id:"spielberg",name:"Austrian Grand Prix",shortName:"Austria",city:"Spielberg",country:"Austria",flag:{type:"h",colors:["#ed2939","#ffffff","#ed2939"]},biome:"rolling_hills",defaultWeather:"sunny",kerbStyle:"red_yellow",lengthLabel:"4.32 km",elevLabel:"32 m",cornersLabel:"10",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/pbr/tree_pine.png",treeScale:1.08,hillPalette:{lush:4550202,meadow:6721104,moss:3297833,rock:9145995},bannerColor:"#991b1b",bannerAccent:"#f8fafc",controlPoints:[[0,0,0],[0,0,152],[-48,14,225],[-125,26,248],[-198,28,175],[-245,20,82],[-228,12,-12],[-148,10,-48],[-138,14,-138],[-202,9,-202],[-135,3,-248],[-55,0,-198],[-8,0,-136],[0,0,-122]]},{id:"spa",name:"Belgian Grand Prix",shortName:"Belgium",city:"Spa-Francorchamps",country:"Belgium",flag:{type:"v",colors:["#000000","#fdda24","#ef3340"]},biome:"forest",defaultWeather:"cloudy",kerbStyle:"red_yellow",lengthLabel:"7.00 km",elevLabel:"44 m",cornersLabel:"19",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/pbr/tree_pine.png",treeScale:1.15,hillPalette:{lush:3890997,meadow:5535814,moss:2836262,rock:7831160},bannerColor:"#18181b",bannerAccent:"#facc15",controlPoints:[[0,0,0],[0,0,145],[-52,3,188],[-88,18,128],[-122,36,68],[-195,42,-15],[-262,34,-98],[-235,24,-182],[-165,26,-162],[-198,18,-258],[-125,12,-298],[-45,8,-242],[-15,3,-165],[0,0,-124]]},{id:"budapest",name:"Hungarian Grand Prix",shortName:"Hungary",city:"Budapest",country:"Hungary",flag:{type:"h",colors:["#ce2939","#ffffff","#477050"]},biome:"modern",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"4.38 km",elevLabel:"14 m",cornersLabel:"14",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/tree_oak.png",treeScale:.96,hillPalette:{lush:6061124,meadow:8558939,moss:4546610,rock:10065288},bannerColor:"#15803d",bannerAccent:"#dc2626",controlPoints:[[0,0,0],[0,0,142],[-52,2,188],[-115,6,158],[-165,11,112],[-212,13,38],[-172,9,-18],[-225,6,-78],[-242,4,-152],[-172,2,-182],[-112,3,-128],[-82,2,-208],[-28,0,-182],[0,0,-126]]},{id:"monza",name:"Italian Grand Prix",shortName:"Italy",city:"Monza",country:"Italy",flag:{type:"v",colors:["#009246","#ffffff","#ce2b37"]},biome:"old_park",defaultWeather:"sunny",kerbStyle:"red_yellow",lengthLabel:"5.79 km",elevLabel:"7 m",cornersLabel:"11",grassTex:"/textures/grass_tuscan.jpg",treeTex:"/textures/tree_oak.png",treeScale:1.15,hillPalette:{lush:5075774,meadow:7443026,moss:3692333,rock:10000011},bannerColor:"#15803d",bannerAccent:"#ce2b37",controlPoints:[[0,0,0],[0,0,185],[-18,0,255],[-68,1,305],[-148,2,322],[-218,3,268],[-238,4,175],[-215,3,68],[-228,1,-52],[-198,0,-158],[-128,0,-212],[-48,0,-202],[-10,0,-145],[0,0,-126]]},{id:"madrid",name:"Spanish Grand Prix",shortName:"Spain",city:"Madrid",country:"Spain",flag:{type:"h",colors:["#aa151b","#f1bf00","#aa151b"]},biome:"modern",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"5.47 km",elevLabel:"12 m",cornersLabel:"20",grassTex:"/textures/grass_tuscan.jpg",treeTex:"/textures/tree_cypress.png",treeScale:.96,hillPalette:{lush:9275474,meadow:11641198,moss:7039038,rock:12100488},bannerColor:"#991b1b",bannerAccent:"#facc15",controlPoints:[[0,0,0],[0,0,145],[-54,2,190],[-124,5,172],[-175,8,205],[-238,10,162],[-262,8,72],[-212,5,10],[-242,4,-68],[-210,2,-158],[-145,1,-192],[-78,1,-152],[-45,0,-212],[-10,0,-148],[0,0,-124]]},{id:"baku",name:"Azerbaijan Grand Prix",shortName:"Azerbaijan",city:"Baku",country:"Azerbaijan",flag:{type:"h",colors:["#00b5e2","#ef3340","#509e2f"]},biome:"street_night",defaultWeather:"sunset",kerbStyle:"red_white",lengthLabel:"6.00 km",elevLabel:"14 m",cornersLabel:"20",grassTex:"/textures/grass_tuscan.jpg",treeTex:"/textures/tree_cypress.png",treeScale:.88,hillPalette:{lush:6055021,meadow:8094346,moss:4409938,rock:10064519},bannerColor:"#0369a1",bannerAccent:"#ef3340",controlPoints:[[0,0,0],[0,0,192],[-72,0,192],[-72,1,98],[-152,2,98],[-152,8,22],[-228,12,22],[-255,10,-48],[-225,5,-118],[-155,2,-118],[-135,0,-182],[-55,0,-182],[0,0,-142]]},{id:"istanbul",name:"Turkish Grand Prix",shortName:"Türkiye",city:"Istanbul",country:"Türkiye",flag:{type:"circle",colors:["#e30a17","#ffffff"]},biome:"modern",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"5.34 km",elevLabel:"22 m",cornersLabel:"14",grassTex:"/textures/grass_tuscan.jpg",treeTex:"/textures/tree_cypress.png",treeScale:.96,hillPalette:{lush:7570759,meadow:10198883,moss:5661749,rock:10787206},bannerColor:"#b91c1c",bannerAccent:"#f8fafc",controlPoints:[[0,0,0],[0,0,145],[-54,6,192],[-124,14,158],[-178,20,175],[-245,18,120],[-262,12,35],[-225,8,-38],[-158,4,-72],[-198,2,-158],[-145,1,-225],[-68,0,-202],[-14,0,-148],[0,0,-124]]},{id:"singapore",name:"Singapore Grand Prix",shortName:"Singapore",city:"Marina Bay",country:"Singapore",flag:{type:"h",colors:["#ef3340","#ffffff"]},biome:"street_night",defaultWeather:"night",kerbStyle:"red_white",lengthLabel:"4.94 km",elevLabel:"4 m",cornersLabel:"19",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:.95,hillPalette:{lush:2503746,meadow:3491414,moss:1713456,rock:4741224},bannerColor:"#0f172a",bannerAccent:"#a855f7",hasFerrisWheel:!0,controlPoints:[[0,0,0],[0,0,148],[-68,0,148],[-76,0,222],[-158,0,222],[-172,0,128],[-232,0,115],[-240,0,22],[-190,0,-25],[-218,0,-112],[-148,0,-148],[-105,0,-102],[-68,0,-172],[-14,0,-152],[0,0,-124]]},{id:"austin",name:"United States GP",shortName:"USA (Austin)",city:"Austin",country:"USA",flag:{type:"stripes",colors:["#b22234","#ffffff","#3c3b6e"]},biome:"hills_festival",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"5.51 km",elevLabel:"26 m",cornersLabel:"20",grassTex:"/textures/grass_tuscan.jpg",treeTex:"/textures/tree_oak.png",treeScale:.92,hillPalette:{lush:8554059,meadow:11049826,moss:6448696,rock:11046770},bannerColor:"#1e3a8a",bannerAccent:"#dc2626",controlPoints:[[0,0,0],[0,0,152],[-48,18,205],[-102,12,145],[-158,10,162],[-212,8,102],[-245,6,32],[-275,2,-48],[-242,0,-145],[-165,2,-182],[-108,6,-132],[-72,8,-208],[-22,2,-185],[0,0,-126]]},{id:"mexico",name:"Mexico City GP",shortName:"Mexico City",city:"Mexico City",country:"Mexico",flag:{type:"v",colors:["#006847","#ffffff","#ce1126"]},biome:"hills_festival",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"4.30 km",elevLabel:"5 m",cornersLabel:"17",grassTex:"/textures/grass_tuscan.jpg",treeTex:"/textures/tree_oak.png",treeScale:.95,hillPalette:{lush:6061128,meadow:8886628,moss:4546614,rock:10063484},bannerColor:"#166534",bannerAccent:"#dc2626",controlPoints:[[0,0,0],[0,0,185],[-62,0,222],[-132,0,192],[-172,1,122],[-222,2,88],[-258,2,10],[-215,1,-52],[-152,0,-48],[-138,0,-132],[-88,0,-168],[-45,0,-138],[-18,0,-185],[0,0,-130]]},{id:"saopaulo",name:"São Paulo Grand Prix",shortName:"São Paulo",city:"Interlagos",country:"Brazil",flag:{type:"diamond",colors:["#009c3b","#ffdf00","#002776"]},biome:"hills_festival",defaultWeather:"sunny",kerbStyle:"red_white",lengthLabel:"4.31 km",elevLabel:"24 m",cornersLabel:"15",grassTex:"/textures/grass_rich.jpg",treeTex:"/textures/tree_oak.png",treeScale:1,hillPalette:{lush:5077053,meadow:7641426,moss:3759149,rock:9341308},bannerColor:"#15803d",bannerAccent:"#facc15",controlPoints:[[0,0,0],[0,0,148],[-48,4,195],[-108,10,165],[-165,16,188],[-228,20,122],[-248,14,32],[-212,10,-48],[-148,12,-28],[-102,16,-92],[-162,10,-158],[-108,4,-218],[-38,0,-195],[0,0,-124]]},{id:"lasvegas",name:"Las Vegas Grand Prix",shortName:"Las Vegas",city:"Las Vegas Strip",country:"USA",flag:{type:"stripes",colors:["#b22234","#ffffff","#3c3b6e"]},biome:"street_night",defaultWeather:"night",kerbStyle:"red_white",lengthLabel:"6.20 km",elevLabel:"4 m",cornersLabel:"17",grassTex:"/textures/sand_desert.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:.96,hillPalette:{lush:2830916,meadow:3884122,moss:1909296,rock:5397102},bannerColor:"#7e22ce",bannerAccent:"#facc15",controlPoints:[[0,0,0],[0,0,152],[-58,0,192],[-138,0,192],[-148,0,115],[-228,0,98],[-248,0,-20],[-248,0,-165],[-198,0,-212],[-98,0,-212],[-28,0,-182],[0,0,-128]]},{id:"qatar",name:"Qatar Grand Prix",shortName:"Qatar",city:"Lusail",country:"Qatar",flag:{type:"h",colors:["#8a1538","#ffffff"]},biome:"desert",defaultWeather:"night",kerbStyle:"red_white",lengthLabel:"5.42 km",elevLabel:"6 m",cornersLabel:"16",grassTex:"/textures/sand_desert.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:1,hillPalette:{lush:12754541,meadow:14203016,moss:10255184,rock:9070918},bannerColor:"#881337",bannerAccent:"#f8fafc",controlPoints:[[0,0,0],[0,0,168],[-52,2,218],[-122,3,195],[-165,4,132],[-125,3,68],[-188,4,12],[-252,3,-38],[-222,2,-112],[-148,1,-95],[-115,1,-162],[-175,1,-225],[-95,0,-248],[-28,0,-195],[0,0,-130]]},{id:"abudhabi",name:"Abu Dhabi Grand Prix",shortName:"Abu Dhabi",city:"Yas Marina",country:"UAE",flag:{type:"uae",colors:["#ff0000","#00732f","#ffffff","#000000"]},biome:"desert",defaultWeather:"sunset",kerbStyle:"red_white",lengthLabel:"5.28 km",elevLabel:"8 m",cornersLabel:"16",grassTex:"/textures/sand_desert.jpg",treeTex:"/textures/pbr/tree_palm.png",treeScale:1.05,hillPalette:{lush:12952176,meadow:14335888,moss:10386770,rock:9268812},bannerColor:"#065f46",bannerAccent:"#dc2626",hasFerrisWheel:!0,controlPoints:[[0,0,0],[0,0,152],[-55,3,205],[-128,6,182],[-175,4,115],[-235,2,52],[-262,1,-32],[-212,0,-118],[-135,0,-142],[-108,0,-198],[-42,0,-202],[-8,0,-148],[0,0,-124]]}],it={maxSpeed:87.5,maxSpeedKmh:315,reverseMaxSpeed:18,engineAccel:19.5,aeroDrag:.00215,rollingDrag:.55,brakeDecel:34,baseLateralGrip:48,aeroLateralGrip:36,maxSteerRad:.72,steerInitialBite:.28,steerRampFast:22,steerRampIn:14.5,steerRampReturn:22,steerCrossRate:30,wheelbase:3.402,wheelRadius:.354,carRadius:1.15,steeringWheelVisualMaxRad:1.25,drsMaxSpeed:93.61,drsDuration:4.5,drsCooldown:6,drsMinSpeedMs:25,drsDragMult:.72},lp=3,jf=[1,3,5,10],wo=14.5,Ya=1.6,$s=7,Ms=[{id:"sunny",label:"Sunny",hdriUrl:"/hdris/sunny.hdr",skyTex:"/textures/sky_dome_sunny.jpg",bgHex:7252192,fogHex:11455462,fogDensity:88e-5,hemiSky:14479615,hemiGround:10193258,hemiInt:1.42,sunColor:16774102,sunInt:2.85,sunPos:[145,130,135],exposure:1.06,envInt:1.25,gripMult:1,isWet:!1,hasRain:!1,isNight:!1},{id:"cloudy",label:"Cloudy",hdriUrl:"/hdris/cloudy.hdr",skyTex:"/textures/sky_dome_cloudy.jpg",bgHex:10135219,fogHex:11713735,fogDensity:.00138,hemiSky:14016488,hemiGround:8160381,hemiInt:1.55,sunColor:15133938,sunInt:1.08,sunPos:[55,200,95],exposure:1.12,envInt:1.05,gripMult:.98,isWet:!1,hasRain:!1,isNight:!1},{id:"sunset",label:"Sunset",hdriUrl:"/hdris/sunset.hdr",skyTex:"/textures/sky_dome_sunset.jpg",bgHex:14189138,fogHex:14063214,fogDensity:.00112,hemiSky:16760972,hemiGround:8019012,hemiInt:1.25,sunColor:16750660,sunInt:3.15,sunPos:[-95,42,240],exposure:1.1,envInt:1.25,gripMult:1,isWet:!1,hasRain:!1,isNight:!1},{id:"night",label:"Night",hdriUrl:"/hdris/rain.hdr",skyTex:"/textures/sky_dome_night.jpg",bgHex:725536,fogHex:1055019,fogDensity:.00155,hemiSky:9349844,hemiGround:2501944,hemiInt:1.05,sunColor:15397887,sunInt:2.35,sunPos:[70,150,95],exposure:1.02,envInt:.72,gripMult:1,isWet:!1,hasRain:!1,isNight:!0},{id:"rain",label:"Rain",hdriUrl:"/hdris/rain.hdr",skyTex:"/textures/sky_dome_rain.jpg",bgHex:5398637,fogHex:6780290,fogDensity:.00205,hemiSky:11188679,hemiGround:5134686,hemiInt:1.38,sunColor:13359334,sunInt:1.15,sunPos:[80,165,110],exposure:1.14,envInt:1.15,gripMult:.84,isWet:!0,hasRain:!0,isNight:!1}];function ia(a,e,t,n,i,s,r=10.5){return{lineOffset:a,cornerConfidence:e,brakeEarlyFactor:t,throttleRate:n,lookaheadBase:r,lookaheadGain:.24,mistakeChance:i,mistakeStrength:s,maxSpeedCap:it.maxSpeed}}const ei=[{id:"player",name:"YOU (LUMIERE)",short:"YOU",number:"4",isPlayer:!0,paint:1448482,accent:15084333,wing:15084333,secondary:15857145,suit:1119773,glove:15084333,gridSlot:11},{id:"ai_1",name:"L. Moreau",short:"MOR",number:"1",isPlayer:!1,tier:"Pro",paint:13114910,accent:16317180,wing:1120295,secondary:16436245,gridSlot:0,ai:ia(0,.95,.93,.98,.012,.12,11.2)},{id:"ai_2",name:"A. Chen",short:"CHE",number:"4",isPlayer:!1,tier:"Pro",paint:15357964,accent:988970,wing:1976635,secondary:3718648,gridSlot:1,ai:ia(.25,.93,.91,.96,.018,.14,11)},{id:"ai_3",name:"M. Lindqvist",short:"LIN",number:"63",isPlayer:!1,tier:"Pro",paint:13751771,accent:440020,wing:988970,secondary:1120295,gridSlot:2,ai:ia(-.3,.91,.89,.94,.024,.16,10.9)},{id:"ai_4",name:"D. Silva",short:"SIL",number:"11",isPlayer:!1,tier:"Midfield",paint:1920728,accent:16436245,wing:988970,secondary:15680580,gridSlot:3,ai:ia(.55,.89,.86,.92,.032,.19,10.7)},{id:"ai_5",name:"M. Rossi",short:"ROS",number:"14",isPlayer:!1,tier:"Midfield",paint:417606,accent:10741301,wing:988970,secondary:14870768,gridSlot:4,ai:ia(-.65,.87,.84,.9,.038,.21,10.6)},{id:"ai_6",name:"E. Navarro",short:"NAV",number:"10",isPlayer:!1,tier:"Midfield",paint:223649,accent:16317180,wing:988970,secondary:15084333,gridSlot:5,ai:ia(.75,.85,.82,.88,.045,.22,10.5)},{id:"ai_7",name:"J. Becker",short:"BEC",number:"23",isPlayer:!1,tier:"Club",paint:1981023,accent:3718648,wing:988970,secondary:16317180,gridSlot:6,ai:ia(-.9,.83,.8,.86,.052,.25,10.4)},{id:"ai_8",name:"R. Takahashi",short:"TAK",number:"22",isPlayer:!1,tier:"Club",paint:15857145,accent:14427686,wing:1976635,secondary:988970,gridSlot:7,ai:ia(1.05,.81,.78,.84,.058,.26,10.3)},{id:"ai_9",name:"N. Petrov",short:"PET",number:"27",isPlayer:!1,tier:"Club",paint:292951,accent:3462041,wing:988970,secondary:16317180,gridSlot:8,ai:ia(-1.15,.79,.75,.82,.068,.28,10.2)},{id:"ai_10",name:"T. Okafor",short:"OKA",number:"77",isPlayer:!1,tier:"Rookie",paint:3359061,accent:16096779,wing:988970,secondary:16317180,gridSlot:9,ai:ia(1.3,.76,.72,.79,.082,.3,10)},{id:"ai_11",name:"K. Sato",short:"SAT",number:"88",isPlayer:!1,tier:"Rookie",paint:3718648,accent:16347926,wing:988970,secondary:16317180,gridSlot:10,ai:ia(-1.4,.73,.69,.76,.095,.33,9.8)}];function dp(a){const e=Math.abs(a)*3.6;return a<-.5?"R":e<4?"N":e<68?"1":e<108?"2":e<146?"3":e<182?"4":e<218?"5":e<252?"6":e<284?"7":"8"}function oy(a){return function(){a|=0,a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}let rl=null;function cy(){if(rl)return rl;const a=document.createElement("canvas");a.width=512,a.height=512;const e=a.getContext("2d"),t=["#f5e6d3","#e8c4a2","#f2dcb8","#dfb28c","#ede4d8"];for(let i=0;i<4;i++){e.fillStyle=t[i%t.length],e.fillRect(i*128,0,128,512),e.fillStyle="rgba(0,0,0,0.08)",e.fillRect(i*128+124,0,4,512);for(let s=24;s<490;s+=54)for(let r=i*128+14;r<(i+1)*128-18;r+=34)e.fillStyle="#36556f",e.fillRect(r,s,18,28),e.fillStyle="#8aa2b5",e.fillRect(r+2,s+2,14,10),e.fillStyle="#e8eaed",e.fillRect(r-4,s+24,26,6),e.fillStyle="#475569",e.fillRect(r-4,s+20,26,2)}const n=new sn(a);return n.colorSpace=qt,n.wrapS=n.wrapT=Qn,rl=n,n}const ol=new Map;function ly(a){if(ol.has(a.id))return ol.get(a.id);const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");t.fillStyle="#0a0f1a",t.fillRect(0,0,512,256),t.fillStyle=a.bannerAccent||"#e62b2d",t.fillRect(0,0,512,14),t.fillStyle="#f8fafc",t.font="800 34px sans-serif",t.fillText(`LUMIERE LIVE  ·  ${a.shortName.toUpperCase()}`,22,54),t.fillStyle="#22c55e",t.fillRect(22,68,468,4);const n=["1  MOR   1:24.812","2  CHE   +0.184","3  LIN   +0.421","4  SIL   +0.785","5  YOU   TRACK LIVE"];t.font="700 26px monospace",n.forEach((s,r)=>{t.fillStyle=r===4?"#facc15":"#cbd5e1",t.fillText(s,26,108+r*32)});const i=new sn(e);return i.colorSpace=qt,ol.set(a.id,i),i}function dy(a){var r;const e=((r=a.flag)==null?void 0:r.colors)||["#e62b2d","#f8fafc","#0f172a"],t=document.createElement("canvas");t.width=128,t.height=64;const n=t.getContext("2d"),i=64/e.length;e.forEach((o,c)=>{n.fillStyle=o,n.fillRect(0,c*i,128,i+1)});const s=new sn(t);return s.colorSpace=qt,s}let Eo=null;function hy(){if(Eo)return Eo;const a=document.createElement("canvas");a.width=64,a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);return t.addColorStop(0,"rgba(255,252,240,1.0)"),t.addColorStop(.32,"rgba(235,244,255,0.68)"),t.addColorStop(.7,"rgba(180,210,255,0.18)"),t.addColorStop(1,"rgba(180,210,255,0.0)"),e.fillStyle=t,e.fillRect(0,0,64,64),Eo=new sn(a),Eo}function fy({trackGroup:a,samples:e,numSamples:t,barrierOffset:n,trackDef:i,weatherDef:s,isLowGfx:r,texLoader:o,getCachedTex:c,distanceToCenterline:l,sampleRenderedTerrainY:d,crowdTex:h}){const p=i.biome||"modern",b=p==="desert",u=p==="street_night",g=p==="monaco",m=p==="park_lake",f=!!s.isNight,_=oy(i.id.split("").reduce((H,D)=>H*31+D.charCodeAt(0),7)),x=new At,v=new ke;let w=1/0,E=-1/0,T=1/0,R=-1/0;for(let H=0;H<t;H+=4){const D=e[H].pos;D.x<w&&(w=D.x),D.x>E&&(E=D.x),D.z<T&&(T=D.z),D.z>R&&(R=D.z)}const M=(w+E)*.5,y=(T+R)*.5,P=ly(i),L=new $e({map:P,side:Ut}),F=new ht({color:3359061}),G=[Math.round(t*.08),Math.round(t*.48)];for(const H of G){const D=e[H%t],J=H===G[0]?1:-1,Y=new C().copy(D.pos).addScaledVector(D.left,J*(n+6.5)),ae=new kt,be=new _e(new Zt(14,7.2),L);be.position.set(0,10.6,0);const le=new _e(new nt(14.6,7.8,.55),F);le.position.set(0,10.6,-.35);const N=new _e(new nt(.65,11.2,.65),F);N.position.set(-5.2,5.2,-.4);const X=N.clone();X.position.x=5.2,ae.add(be,le,N,X),ae.position.copy(Y),ae.lookAt(D.pos.x-D.flatTan.x*24,D.pos.y+8,D.pos.z-D.flatTan.z*24),a.add(ae)}const W=[];for(let H=16;H<t;H+=52){const D=e[H];if(!D.isCorner&&W.length>0)continue;const J=H%104===16?1:-1,Y=new C().copy(D.pos).addScaledVector(D.left,J*(n+3));if(W.push({pos:Y,yaw:Math.atan2(D.left.x,D.left.z)}),W.length>=10)break}if(W.length>0){const H=new Pt(new nt(2.6,2.5,2.6),new ht({color:14870768}),W.length),D=new Pt(new nt(3,.32,3),new ht({color:16347926}),W.length);W.forEach((J,Y)=>{x.position.set(J.pos.x,J.pos.y+1.25,J.pos.z),x.rotation.set(0,J.yaw,0),x.scale.set(1,1,1),x.updateMatrix(),H.setMatrixAt(Y,x.matrix),x.position.y=J.pos.y+2.65,x.updateMatrix(),D.setMatrixAt(Y,x.matrix)}),H.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,a.add(H,D)}const U=[];for(let H=0;H<t;H+=4){const D=e[H];if(!D.isHairpin&&D.absCurvature<.01)continue;const J=D.curvature>=0?-1:1,Y=new C().copy(D.pos).addScaledVector(D.left,J*(n-.55));if(U.push({x:Y.x,y:Y.y+.55,z:Y.z,red:H/4%2===0}),U.length>=96)break}if(U.length>0){const H=new Pa(.68,.68,1.15,10),D=new Pt(H,new ht({color:16777215}),U.length);U.forEach((J,Y)=>{x.position.set(J.x,J.y,J.z),x.rotation.set(0,0,0),x.scale.set(1,1,1),x.updateMatrix(),D.setMatrixAt(Y,x.matrix),v.setHex(J.red?14427686:15857145),D.setColorAt(Y,v)}),D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),a.add(D)}{const H=r?14:28,D=new Pa(.24,.28,1.35,6),J=new Ei(.22,6,5),Y=new Pt(D,new ht({color:16777215}),H),ae=new Pt(J,new ht({color:16317180}),H),be=[15084333,15357964,440020,1920728,417606,16436245];for(let le=0;le<H;le++){const N=-76+le/H*86,X=-22.2+le%3*.9;x.position.set(X,.68,N),x.rotation.set(0,0,0),x.scale.set(1,1,1),x.updateMatrix(),Y.setMatrixAt(le,x.matrix),v.setHex(be[le%be.length]),Y.setColorAt(le,v),x.position.set(X,1.56,N),x.updateMatrix(),ae.setMatrixAt(le,x.matrix)}Y.instanceMatrix.needsUpdate=!0,Y.instanceColor&&(Y.instanceColor.needsUpdate=!0),ae.instanceMatrix.needsUpdate=!0,a.add(Y,ae)}{const H=new Zt(24,3.8),D=new $e({map:h,side:Ut}),J=dy(i),Y=new Zt(2.6,1.3),ae=new $e({map:J,side:Ut}),be=new Pa(.06,.08,6.2,5),le=[],N=[];let X=0;for(let fe=36;fe<t;fe+=48){const oe=e[fe],de=X%2===0?1:-1,ve=new C().copy(oe.pos).addScaledVector(oe.left,de*(n+4.8)),ze=new _e(H,D);if(ze.position.set(ve.x,ve.y+1.9,ve.z),ze.lookAt(oe.pos.x,oe.pos.y+1.9,oe.pos.z),a.add(ze),le.push({x:ve.x+oe.flatTan.x*9,y:ve.y+3.1,z:ve.z+oe.flatTan.z*9}),N.push({x:ve.x+oe.flatTan.x*9+1.3,y:ve.y+5.5,z:ve.z+oe.flatTan.z*9}),X++,X>=(r?5:9))break}if(le.length>0){const fe=new Pt(be,F,le.length),oe=new Pt(Y,ae,N.length);le.forEach((de,ve)=>{x.position.set(de.x,de.y,de.z),x.rotation.set(0,0,0),x.scale.set(1,1,1),x.updateMatrix(),fe.setMatrixAt(ve,x.matrix)}),N.forEach((de,ve)=>{x.position.set(de.x,de.y,de.z),x.rotation.set(0,ve*.6,0),x.scale.set(1,1,1),x.updateMatrix(),oe.setMatrixAt(ve,x.matrix)}),fe.instanceMatrix.needsUpdate=!0,oe.instanceMatrix.needsUpdate=!0,a.add(fe,oe)}}if(!u&&!r){const H=b?85:55,D=new Jd(1,0),J=new Bt({color:b?11898723:8091762,roughness:.96,metalness:.02}),Y=new Pt(D,J,H);let ae=0;for(let be=0;be<900&&ae<H;be++){const le=M+(_()-.5)*760,N=y+(_()-.5)*760,X=l(le,N);if(X<28||X>360)continue;const fe=d(le,N),oe=1.8+_()*5.2,de=1+_()*3.4,ve=1.8+_()*4.8;x.position.set(le,fe+de*.25,N),x.rotation.set(_()*.5,_()*Math.PI*2,_()*.5),x.scale.set(oe,de,ve),x.updateMatrix(),Y.setMatrixAt(ae++,x.matrix)}Y.count=ae,Y.instanceMatrix.needsUpdate=!0,a.add(Y)}if(f||u||b){const H=[],D=r?48:30;for(let le=0;le<t;le+=D){const N=e[le],X=le/D%2===0?1:-1,fe=new C().copy(N.pos).addScaledVector(N.left,X*(n+2.4));H.push({p:fe,yaw:Math.atan2(N.left.x,N.left.z)})}const J=new Pt(new nt(.32,16.5,.32),F,H.length),Y=new Pt(new nt(3.2,.9,1.4),new $e({color:16317439}),H.length),ae=hy(),be=new Rr({map:ae,transparent:!0,depthWrite:!1,blending:Si});H.forEach((le,N)=>{if(x.position.set(le.p.x,le.p.y+8.2,le.p.z),x.rotation.set(0,le.yaw,0),x.scale.set(1,1,1),x.updateMatrix(),J.setMatrixAt(N,x.matrix),x.position.set(le.p.x,le.p.y+16.6,le.p.z),x.updateMatrix(),Y.setMatrixAt(N,x.matrix),f||b||N%2===0){const X=new Vo(be);X.position.set(le.p.x,le.p.y+16.6,le.p.z),X.scale.set(f?18:11,f?14:9,1),a.add(X)}}),J.instanceMatrix.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0,a.add(J,Y)}if(u||g||m||p==="modern"){const H=g?cy():c(o,"/textures/city_facade.jpg",1,2,!0,2),D=f||u?new $e({map:H,color:f?15266047:16777215}):new ht({map:H}),J=r?28:u||g?72:34,Y=new nt(1,1,1),ae=new Pt(Y,D,J);let be=0;const le=u||g?32:165,N=u||g?210:480;for(let X=0;X<2600&&be<J;X++){const fe=M+(_()-.5)*920,oe=y+(_()-.5)*920;if(fe>8&&fe<66&&oe>-125&&oe<65||fe<-8&&fe>-56&&oe>-120&&oe<50)continue;const de=l(fe,oe);if(de<le||de>N)continue;const ve=d(fe,oe),ze=g?18+_()*18:20+_()*28,Ne=g?16+_()*16:20+_()*28,Ie=g?18+_()*34:32+_()*88;x.position.set(fe,ve+Ie*.5-2,oe),x.rotation.set(0,_()*Math.PI,0),x.scale.set(ze,Ie,Ne),x.updateMatrix(),ae.setMatrixAt(be,x.matrix);const st=f?.85+_()*.25:.88+_()*.16;v.setRGB(st,st,st*(f?1.06:1)),ae.setColorAt(be++,v)}ae.count=be,ae.instanceMatrix.needsUpdate=!0,ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),a.add(ae)}if(i.hasFerrisWheel||i.id==="bahrain"){const H=new kt,D=i.id==="singapore"?11032055:i.id==="bahrain"?15680580:3718648,J=new $e({color:D}),Y=new _e(new hr(46,1.8,8,36),J);Y.position.y=54;const ae=new _e(new hr(38,.7,6,32),new $e({color:14870768}));ae.position.y=54;const be=new _e(new nt(2.6,62,2.6),F);be.position.set(-14,28,0),be.rotation.z=-.22;const le=be.clone();le.position.x=14,le.rotation.z=.22,H.add(Y,ae,be,le),H.position.set(M-125,0,y+185),H.lookAt(0,20,0),a.add(H)}if(i.id==="bahrain"){const H=new kt,D=new _e(new Pa(7.5,9.5,44,14),F);D.position.y=22,H.add(D);const J=new $e({color:16721446});for(let Y=10;Y<=40;Y+=6){const ae=new _e(new hr(8.2+(44-Y)*.04,.65,6,20),J);ae.rotation.x=Math.PI/2,ae.position.y=Y,H.add(ae)}H.position.set(-88,0,22),a.add(H)}if(g){const H=new _e(new Zt(780,520),new Bt({color:749476,roughness:.14,metalness:.35,envMapIntensity:1.5}));H.rotation.x=-Math.PI/2,H.position.set(M-260,-1.6,y-260),a.add(H);const D=new Pt(new nt(5.8,2.8,17),new ht({color:16317180}),14),J=new Pt(new nt(4,2.2,8.5),new ht({color:14870768}),14);for(let N=0;N<14;N++){const X=-65-N%7*32,fe=-205-Math.floor(N/7)*42;x.position.set(X,-.3,fe),x.rotation.set(0,.28+N%3*.15,0),x.scale.set(1,1,1),x.updateMatrix(),D.setMatrixAt(N,x.matrix),x.position.y=1.9,x.updateMatrix(),J.setMatrixAt(N,x.matrix)}D.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,a.add(D,J);const Y=Math.round(t*.44),ae=Math.round(t*.1),be=new ht({color:3359061,side:Ut}),le=new $e({color:16775132});for(let N=0;N<ae;N+=4){const X=e[(Y+N)%t],fe=new kt,oe=new _e(new Pa(10.2,10.2,10.5,14,1,!0,0,Math.PI),be);oe.rotation.z=Math.PI/2,oe.rotation.y=Math.PI/2;const de=new _e(new nt(1.2,.16,8.6),le);de.position.y=9.4,fe.add(oe,de),fe.position.copy(X.pos),fe.lookAt(X.pos.x+X.flatTan.x*10,X.pos.y,X.pos.z+X.flatTan.z*10),a.add(fe)}}if(m||i.hasLake){const H=new Bt({color:f?1456216:2259368,roughness:.12,metalness:.42,envMapIntensity:1.45}),D=new _e(new lc(m?92:48,28),H);D.rotation.x=-Math.PI/2,D.position.set(M+(m?22:12),-.32,y),a.add(D)}if(i.hasBridge){const H=new ht({color:9741240}),D=[Math.round(t*.56),Math.round(t*.58),Math.round(t*.6)];for(const J of D){const Y=e[J%t],ae=new _e(new nt(14,Math.max(2,Y.pos.y+1),1.8),H);ae.position.set(Y.pos.x,Y.pos.y*.5-.5,Y.pos.z),a.add(ae)}}}const ot=720;function uy(a){return function(){a|=0,a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ja(a,e,t,n){const i=document.createElement("canvas");i.width=256,i.height=64;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,256,64),s.fillStyle=n,s.fillRect(0,0,12,64),s.fillRect(244,0,12,64),s.fillStyle=t,s.font="800 32px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(a,128,34);const r=new sn(i);return r.colorSpace=qt,r}function Gf(){const a=document.createElement("canvas");a.width=512,a.height=128;const e=a.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#78aad9"),t.addColorStop(.55,"#b6d2eb"),t.addColorStop(.56,"#475569"),t.addColorStop(1,"#1e293b"),e.fillStyle=t,e.fillRect(0,0,512,128),e.fillStyle="rgba(255,255,255,0.20)";for(let i=20;i<512;i+=96)e.beginPath(),e.moveTo(i,0),e.lineTo(i+28,0),e.lineTo(i-8,128),e.lineTo(i-36,128),e.closePath(),e.fill();e.fillStyle="#dbe2ea",e.fillRect(0,0,512,10),e.fillRect(0,114,512,14),e.fillStyle="#94a3b8";for(let i=0;i<512;i+=32)e.fillRect(i,0,4,128);const n=new sn(a);return n.colorSpace=qt,n.wrapS=Qn,n.repeat.set(3,1),n}function py(){const a=document.createElement("canvas");a.width=128,a.height=128;const e=a.getContext("2d");e.clearRect(0,0,128,128),e.fillStyle="rgba(42, 50, 62, 0.92)";for(const n of[4,28,54,80,106,123])e.fillRect(0,n,128,3);e.fillStyle="rgba(55, 65, 78, 0.55)";for(let n=0;n<128;n+=32)e.fillRect(n,0,2,128);const t=new sn(a);return t.wrapS=Qn,t.wrapT=Hn,t}const cl=new Map;function Ht(a,e,t=1,n=1,i=!0,s=2){const r=`${e}|${t}|${n}|${i}|${s}`;if(cl.has(r))return cl.get(r);const o=a.load(e);return o.wrapS=t===1&&n===1&&e.includes("sky_")?Hn:Qn,o.wrapT=e.includes("sky_")?Hn:Qn,o.repeat.set(t,n),o.anisotropy=s,o.generateMipmaps=!0,o.minFilter=oa,i&&(o.colorSpace=qt),cl.set(r,o),o}function my(a,e=!1,t=Ba[0],n=Ms[0]){const i=t.controlPoints.map(([B,V,te])=>new C(B,V,te)),s=new cs(i,!0,"catmullrom",.45),r=s.getLength(),o=[],c=new C(0,1,0);for(let B=0;B<ot;B++){const V=B/ot,te=s.getPointAt(V),Q=s.getTangentAt(V).normalize(),pe=new C(Q.x,0,Q.z).normalize(),xe=new C().crossVectors(c,pe).normalize(),Pe=new C().copy(xe).negate();o.push({i:B,t:V,s:V*r,pos:te,tangent:Q,flatTan:pe,left:xe,right:Pe,curvature:0,absCurvature:0,safeSpeed:it.maxSpeed,racingOffset:0,isCorner:!1,isHairpin:!1})}const l=r/ot;for(let B=0;B<ot;B++){const V=o[(B-2+ot)%ot],te=o[(B+2)%ot],pe=new C().subVectors(te.flatTan,V.flatTan).dot(o[B].left)/(4*l);o[B].curvature=pe,o[B].absCurvature=Math.abs(pe)}for(let B=0;B<ot;B++){let V=0,te=0,Q=0;const pe=4;for(let Ke=-pe;Ke<=pe;Ke++){const rt=o[(B+Ke+ot)%ot];V+=rt.curvature,te+=rt.absCurvature,rt.absCurvature>Q&&(Q=rt.absCurvature)}const xe=V/(pe*2+1),Pe=te/(pe*2+1);o[B].smoothCurv=xe,o[B].isCorner=Pe>.004,o[B].isHairpin=Pe>.011,o[B].racingOffset=Dn.clamp(xe*290,-3.8,3.8);const je=Math.max(1e-4,Math.max(Pe,Q*.92));let Xe=it.maxSpeed;for(let Ke=0;Ke<6;Ke++){const rt=Xe/it.maxSpeed,yt=it.baseLateralGrip+it.aeroLateralGrip*rt*rt;Xe=Math.min(it.maxSpeed,Math.sqrt(yt*.85/je))}o[B].safeSpeed=Math.max(19,Xe)}const d=it.brakeDecel*.86;for(let B=0;B<3;B++)for(let V=ot-1;V>=0;V--){const te=o[V],Q=o[(V+1)%ot],pe=Math.sqrt(Q.safeSpeed*Q.safeSpeed+2*d*l);pe<te.safeSpeed&&(te.safeSpeed=pe)}const h=[];function p(B,V,te){const Q=(B+V)%ot;for(let pe=0;pe<=V;pe++)o[(B+pe)%ot].isDrsZone=!0;h.push({startIdx:B,endIdx:Q,startFrac:B/ot,endFrac:Q/ot,label:te})}p(2,Math.round(145/l),"DRS 1");let b=Math.round(ot*.45),u=1/0;const g=Math.round(165/l);for(let B=Math.round(ot*.28);B<Math.round(ot*.72);B+=4){let V=0;for(let te=0;te<g;te++)V+=o[(B+te)%ot].absCurvature;V<u&&(u=V,b=B)}p(b,g,"DRS 2");function m(B,V){let te=1/0;for(let Q=0;Q<ot;Q+=2){const pe=o[Q].pos,xe=(B-pe.x)**2+(V-pe.z)**2;xe<te&&(te=xe)}return Math.sqrt(te)}function f(B,V,te=-1){let Q=0,pe=1/0;if(te>=0){for(let Pe=-28;Pe<=28;Pe++){const je=(te+Pe+ot)%ot,Xe=o[je].pos,Ke=(B-Xe.x)**2+(V-Xe.z)**2;Ke<pe&&(pe=Ke,Q=je)}if(pe<1600)return{sample:o[Q],dist:Math.sqrt(pe),idx:Q}}for(let xe=0;xe<ot;xe++){const Pe=o[xe].pos,je=(B-Pe.x)**2+(V-Pe.z)**2;je<pe&&(pe=je,Q=xe)}return{sample:o[Q],dist:Math.sqrt(pe),idx:Q}}function _(B,V,te=-1){const{sample:Q,dist:pe,idx:xe}=f(B,V,te),Pe=B-Q.pos.x,je=V-Q.pos.z,Xe=Pe*Q.left.x+je*Q.left.z,Ke=Math.abs(Xe),rt=wo*.5;let yt="asphalt";Ke>rt+Ya+$s?yt="grass":Ke>rt+Ya?yt=Q.isHairpin||Q.absCurvature>.008?"gravel":"grass":Ke>rt&&(yt=Q.isCorner?"kerb":"grass");const Qe=Pe*Q.flatTan.x+je*Q.flatTan.z,xt=Q.pos.y+Dn.clamp(Qe/l,-1,1)*Q.tangent.y*l;return{sample:Q,idx:xe,y:xt,lateral:Xe,absLat:Ke,dist:pe,surface:yt,maxBarrierOffset:rt+Ya+$s}}const x=new Qd,v=e?1:4,w=t.biome||"modern",E=w==="desert",T=w==="street_night",R=w==="monaco",M=w==="forest"||w==="old_park",y=t.id==="spa"||t.id==="portimao",P=Ht(x,"/textures/pbr/asphalt_rich.jpg",1,1,!0,v),L=e?null:Ht(x,"/textures/pbr/asphalt_nor.jpg",1,1,!1,v),F=e?null:Ht(x,"/textures/pbr/asphalt_rough.jpg",1,1,!1,v),G=Ht(x,t.grassTex,1,1,!0,v),W=e?null:Ht(x,"/textures/pbr/grass_nor.jpg",1,1,!1,v),U=e?null:Ht(x,"/textures/pbr/grass_rough.jpg",1,1,!1,v),D=Ht(x,E?"/textures/sand_desert.jpg":M?"/textures/grass_rich.jpg":"/textures/hill_diff.jpg",E?52:44,E?52:44,!0,v),J=e?null:Ht(x,E?"/textures/pbr/gravel_nor.jpg":"/textures/pbr/aerial_rock_nor.jpg",E?52:44,E?52:44,!1,v),Y=e?null:Ht(x,E?"/textures/pbr/gravel_rough.jpg":"/textures/pbr/aerial_rock_rough.jpg",E?52:44,E?52:44,!1,v),ae=Ht(x,E?"/textures/sand_desert.jpg":"/textures/gravel_diff.jpg",1,1,!0,v),be=e?null:Ht(x,"/textures/pbr/gravel_nor.jpg",1,1,!1,v),le=e?null:Ht(x,"/textures/pbr/gravel_rough.jpg",1,1,!1,v),N=t.kerbStyle==="red_yellow"?"/textures/kerb_red_yellow.jpg":"/textures/kerb_worn.jpg",X=Ht(x,N,1,1,!0,v),fe=e?null:Ht(x,"/textures/pbr/kerb_nor.jpg",1,1,!1,v),oe=e?null:Ht(x,"/textures/pbr/kerb_rough.jpg",1,1,!1,v),de=Ht(x,"/textures/pbr/concrete_diff.jpg",3,2,!0,v),ve=e?null:Ht(x,"/textures/pbr/concrete_nor.jpg",3,2,!1,v),ze=e?null:Ht(x,"/textures/pbr/concrete_rough.jpg",3,2,!1,v),Ne=Ht(x,"/textures/pbr/metal_diff.jpg",2,1,!0,v),Ie=e?null:Ht(x,"/textures/pbr/metal_nor.jpg",2,1,!1,v),st=e?null:Ht(x,"/textures/pbr/metal_rough.jpg",2,1,!1,v),k=Ht(x,"/textures/crowd_real.jpg",3,1,!0,v),Kt=Ht(x,"/textures/pit_real.jpg",2,1,!0,v),ie=Ht(x,t.treeTex,1,1,!0,2),me=Ht(x,"/textures/pbr/bush_sage.png",1,1,!0,2),ce=Ht(x,"/textures/pbr/grass_tuft.png",1,1,!0,2),ge=new kt;ge.name="track_world";const re=Ht(x,n.skyTex,1,1,!0,2),I=new Ei(1120,32,18),S=new $e({map:re,side:kn,depthWrite:!1,fog:!1}),q=new _e(I,S);if(q.position.set(-220,-40,40),q.name="cloud_sky_dome",ge.add(q),n.id==="sunny"||n.id==="sunset"){const B=n.id==="sunset",V=document.createElement("canvas");V.width=256,V.height=256;const te=V.getContext("2d"),Q=te.createRadialGradient(128,128,6,128,128,124);B?(Q.addColorStop(0,"rgba(255, 250, 224, 1.0)"),Q.addColorStop(.14,"rgba(255, 200, 120, 0.92)"),Q.addColorStop(.36,"rgba(255, 130, 56, 0.42)"),Q.addColorStop(1,"rgba(255, 110, 40, 0.0)")):(Q.addColorStop(0,"rgba(255, 255, 240, 1.0)"),Q.addColorStop(.16,"rgba(255, 245, 210, 0.65)"),Q.addColorStop(.45,"rgba(255, 235, 185, 0.16)"),Q.addColorStop(1,"rgba(255, 235, 185, 0.0)")),te.fillStyle=Q,te.fillRect(0,0,256,256);const pe=new Vo(new Rr({map:new sn(V),transparent:!0,depthWrite:!1,fog:!1,blending:Si})),xe=n.sunPos,Pe=new C(xe[0],xe[1],xe[2]).normalize();pe.position.set(-220+Pe.x*980,Pe.y*980,40+Pe.z*980),pe.scale.set(B?340:210,B?340:210,1),ge.add(pe)}const ee=2100,he=e?52:96,ne=new Zt(ee,ee,he,he);ne.rotateX(-Math.PI/2);const Le=ne.attributes.position,we=new Float32Array(Le.count*3),Ue=new ke(t.hillPalette.lush),_t=new ke(t.hillPalette.meadow),ye=new ke(t.hillPalette.moss),Oe=new ke(t.hillPalette.rock),We=new ke(y?5654075:5002072),Ye=new ke(15659766),Ce=new ke;function lt(B){const V=1-Math.abs(Math.sin(B));return V*V}const tt=T?.04:E?.08:t.id==="silverstone"?.22:w==="park_lake"||w==="modern"||w==="old_park"?.28:R?.68:w==="hills_festival"?.52:w==="rolling_hills"?.92:.72;function zt(B,V,te,Q){if(Q<32)return te-.55;if(B>12&&B<66&&V>-128&&V<68||B<-12&&B>-56&&V>-128&&V<48)return te-.35;const xe=Dn.smoothstep(Q,32,118),Pe=Dn.smoothstep(Q,92,340),je=lt(B*.0056+V*.0029+.5),Xe=lt(B*.0094-V*.0072+1.9),Ke=lt(B*.019+V*.015+.8),rt=(je*56+Xe*34+Ke*13)*tt,yt=Math.pow(lt(B*.0027-V*.0022+.7),1.6)*142*Pe*tt,Qe=Math.sin(B*.032+V*.024)*4.5*xe,xt=(xe*18+Pe*28+Math.max(0,Q-260)*.11)*tt;return te-.55+Math.max(-2,xt*.62+rt*xe*.78+yt+Qe)}for(let B=0;B<Le.count;B++){const V=Le.getX(B)-220,te=Le.getZ(B)+40;Le.setX(B,V),Le.setZ(B,te);const{sample:Q,dist:pe}=f(V,te),xe=zt(V,te,Q.pos.y,pe);Le.setY(B,xe);const Pe=xe-Q.pos.y,je=.5+.5*Math.sin(V*.019)*Math.cos(te*.015);Ce.copy(Ue).lerp(_t,je*.45),Ce.lerp(ye,(.5+.5*Math.cos((V+te)*.013))*.28);const Xe=Dn.smoothstep(Pe,16,56);Ce.lerp(Oe,Xe*.76);const Ke=lt(V*.014-te*.011+2.1);if(Pe>22&&Ke>.55&&Ce.lerp(We,(Ke-.55)*1.4),t.id==="spielberg"||t.id==="portimao"){const yt=t.id==="spielberg"?92:112,Qe=Dn.smoothstep(Pe,yt,yt+42);Qe>0&&Ce.lerp(Ye,Qe*(.72+.25*je))}we[B*3]=Ce.r,we[B*3+1]=Ce.g,we[B*3+2]=Ce.b}ne.setAttribute("color",new vt(we,3)),ne.computeVertexNormals();const O=e?new ht({map:D,vertexColors:!0,color:16777215}):new Bt({map:D,normalMap:J,normalScale:new Me(1.45,1.45),roughnessMap:Y,roughness:.94,metalness:.02,vertexColors:!0,color:16777215}),Ee=new _e(ne,O);Ee.receiveShadow=!e,Ee.name="terrain",ge.add(Ee);{const te=t.id==="spielberg"||t.id==="portimao",Q=T?.06:E?.12:t.id==="silverstone"?.18:Math.max(.28,tt*.95),pe=[],xe=[],Pe=[],je=[],Xe=new ke(n.fogHex).lerp(We,T?.1:.22),Ke=new ke(n.fogHex).lerp(Oe,T?.12:.26).lerp(Ye,te?.2:0);for(let Qe=0;Qe<=160;Qe++){const xt=Qe/160*Math.PI*2,Mt=820+Math.sin(xt*4)*55,St=-220+Math.cos(xt)*Mt,Xt=40+Math.sin(xt)*Mt,Dt=.5+.5*Math.sin(xt*5+.4),Vt=.5+.5*Math.cos(xt*11+1.9),Qt=.5+.5*Math.sin(xt*21+.8),dn=(Dt*68+Vt*38+Qt*16)*Q,gn=(T?4:E?8:20)+dn;pe.push(St,-20,Xt,St,gn,Xt);const ya=-Math.cos(xt),_h=-Math.sin(xt);if(xe.push(ya,.2,_h,ya,.45,_h),Pe.push(Xe.r,Xe.g,Xe.b,Ke.r,Ke.g,Ke.b),Qe<160){const ki=Qe*2;je.push(ki,ki+1,ki+2,ki+1,ki+3,ki+2)}}const rt=new Rt;rt.setAttribute("position",new qe(pe,3)),rt.setAttribute("normal",new qe(xe,3)),rt.setAttribute("color",new qe(Pe,3)),rt.setIndex(je);const yt=new _e(rt,new $e({vertexColors:!0,side:Ut,fog:!0}));yt.name="distant_mountain_ring",ge.add(yt)}function $(B,V,te,Q,pe,xe,Pe,je=!0){const Xe=[],Ke=[],rt=[],yt=[];for(let Mt=0;Mt<=ot;Mt++){const St=o[Mt%ot],Xt=typeof B=="function"?B(St):B,Dt=typeof V=="function"?V(St):V,Vt=new C().copy(St.pos).addScaledVector(St.left,Xt),Qt=new C().copy(St.pos).addScaledVector(St.left,Dt);Vt.y+=te,Qt.y+=te,Xe.push(Vt.x,Vt.y,Vt.z,Qt.x,Qt.y,Qt.z);const dn=new C().crossVectors(St.left,St.tangent).normalize();dn.y<0&&dn.negate(),Ke.push(dn.x,dn.y,dn.z,dn.x,dn.y,dn.z);const gn=Mt*l/pe;if(rt.push(0,gn,Q,gn),Mt<ot){const ya=Mt*2;yt.push(ya,ya+1,ya+2,ya+1,ya+3,ya+2)}}const Qe=new Rt;Qe.setAttribute("position",new qe(Xe,3)),Qe.setAttribute("normal",new qe(Ke,3)),Qe.setAttribute("uv",new qe(rt,2)),Qe.setIndex(yt);const xt=new _e(Qe,xe);return xt.receiveShadow=je&&!e,xt.name=Pe,xt}const se=wo*.5,Se=n.isWet,Te=!!n.isNight,at=e?new ht({map:P,color:Se?8095636:Te?10134706:16777215}):new Bt({map:P,normalMap:L,normalScale:new Me(Se?.25:1.05,Se?.25:1.05),roughnessMap:Se?null:F,roughness:Se?.12:Te?.62:.86,metalness:Se?.42:Te?.12:.05,envMapIntensity:Se?1.85:Te?.95:.72,color:Se?7306378:Te?11844808:13684424});ge.add($(se,-se,0,2.5,5.4,at,"track_asphalt",!0));const jt=document.createElement("canvas");jt.width=128,jt.height=16;const tn=jt.getContext("2d"),mt=tn.createLinearGradient(0,0,128,0);mt.addColorStop(0,"rgba(12,15,20,0)"),mt.addColorStop(.24,"rgba(12,15,20,0.44)"),mt.addColorStop(.42,"rgba(12,15,20,0.16)"),mt.addColorStop(.58,"rgba(12,15,20,0.16)"),mt.addColorStop(.76,"rgba(12,15,20,0.44)"),mt.addColorStop(1,"rgba(12,15,20,0)"),tn.fillStyle=mt,tn.fillRect(0,0,128,16);const On=new $e({map:new sn(jt),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});ge.add($(B=>B.racingOffset+2.7,B=>B.racingOffset-2.7,.013,1,18,On,"racing_groove",!1));{const B=document.createElement("canvas");B.width=64,B.height=16;const V=B.getContext("2d");V.fillStyle="rgba(10,12,16,0.52)",V.fillRect(10,0,9,16),V.fillRect(45,0,9,16);const te=new $e({map:new sn(B),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Q=[],pe=[],xe=[],Pe=[];for(let Xe=0;Xe<ot;Xe++){const Ke=o[Xe],rt=o[(Xe+1)%ot],yt=o[(Xe+6)%ot].isCorner;if(!Ke.isCorner&&!yt)continue;const Qe=Ke.racingOffset*.92,xt=rt.racingOffset*.92,Mt=new C().copy(Ke.pos).addScaledVector(Ke.left,Qe+1.15),St=new C().copy(Ke.pos).addScaledVector(Ke.left,Qe-1.15),Xt=new C().copy(rt.pos).addScaledVector(rt.left,xt+1.15),Dt=new C().copy(rt.pos).addScaledVector(rt.left,xt-1.15),Vt=Q.length/3;Q.push(Mt.x,Mt.y+.017,Mt.z,St.x,St.y+.017,St.z,Xt.x,Xt.y+.017,Xt.z,Dt.x,Dt.y+.017,Dt.z),pe.push(0,1,0,0,1,0,0,1,0,0,1,0),xe.push(0,0,1,0,0,1,1,1),Pe.push(Vt,Vt+1,Vt+2,Vt+1,Vt+3,Vt+2)}const je=new Rt;je.setAttribute("position",new qe(Q,3)),je.setAttribute("normal",new qe(pe,3)),je.setAttribute("uv",new qe(xe,2)),je.setIndex(Pe),ge.add(new _e(je,te))}const $n=Ja("DRS","#065f46","#ecfdf5","#22c55e"),Fr=new $e({color:2278750,polygonOffset:!0,polygonOffsetFactor:-2}),Nr=new Zt(4.6,1.35),xa=new $e({map:$n,side:Ut});for(const B of h){const V=o[B.startIdx],te=new _e(new Zt(wo-1.2,.42),Fr);te.rotation.x=-Math.PI/2,te.rotation.z=Math.atan2(V.flatTan.x,V.flatTan.z),te.position.set(V.pos.x,V.pos.y+.024,V.pos.z),ge.add(te);const Q=new _e(Nr,xa);Q.position.copy(V.pos).addScaledVector(V.left,-16.7),Q.position.y+=2.3,Q.lookAt(V.pos.x-V.flatTan.x*20,V.pos.y+2.3,V.pos.z-V.flatTan.z*20),ge.add(Q)}const ea=T||R,Fs=E?14203010:ea?5660782:M?7250002:8038492,Ns=ea?P:G,Ri=ea?L:W,Ur=ea?F:U,si=e?new ht({map:Ns,color:Fs}):new Bt({map:Ns,normalMap:Ri,normalScale:new Me(ea?.55:.85,ea?.55:.85),roughnessMap:Ur,roughness:ea?.88:.94,metalness:.02,color:Fs});ge.add($(se+Ya+$s+4.5,se+.08,-.025,2.4,6,si,"verge_left",!0)),ge.add($(-7.33,-20.35,-.025,2.4,6,si,"verge_right",!0));const Or=e?new ht({map:ae,color:15460054}):new Bt({map:ae,normalMap:be,normalScale:new Me(1,1),roughnessMap:le,roughness:.95,metalness:.02,color:15130315});{const B=[],V=[],te=[],Q=[];for(let Pe=0;Pe<ot;Pe++){const je=o[Pe],Xe=o[(Pe+1)%ot];if(!(!je.isHairpin&&je.absCurvature<=.008))for(const Ke of[1,-1]){const rt=Ke*(se+Ya-.05),yt=Ke*(se+Ya+$s+.1),Qe=new C().copy(je.pos).addScaledVector(je.left,rt),xt=new C().copy(je.pos).addScaledVector(je.left,yt),Mt=new C().copy(Xe.pos).addScaledVector(Xe.left,rt),St=new C().copy(Xe.pos).addScaledVector(Xe.left,yt);Qe.y-=.012,xt.y-=.012,Mt.y-=.012,St.y-=.012;const Xt=B.length/3;Ke===1?B.push(xt.x,xt.y,xt.z,Qe.x,Qe.y,Qe.z,St.x,St.y,St.z,Mt.x,Mt.y,Mt.z):B.push(Qe.x,Qe.y,Qe.z,xt.x,xt.y,xt.z,Mt.x,Mt.y,Mt.z,St.x,St.y,St.z),V.push(0,1,0,0,1,0,0,1,0,0,1,0);const Dt=Pe*l/5.5,Vt=(Pe+1)*l/5.5;te.push(0,Dt,1.4,Dt,0,Vt,1.4,Vt),Q.push(Xt,Xt+1,Xt+2,Xt+1,Xt+3,Xt+2)}}const pe=new Rt;pe.setAttribute("position",new qe(B,3)),pe.setAttribute("normal",new qe(V,3)),pe.setAttribute("uv",new qe(te,2)),pe.setIndex(Q);const xe=new _e(pe,Or);xe.receiveShadow=!e,ge.add(xe)}const Us=new $e({color:16053488,polygonOffset:!0,polygonOffsetFactor:-1});ge.add($(se-.16,se-.42,.016,1,10,Us,"edge_line_left",!1)),ge.add($(-6.83,-7.09,.016,1,10,Us,"edge_line_right",!1));const xc=e?new ht({map:X}):new Bt({map:X,normalMap:fe,normalScale:new Me(.75,.75),roughnessMap:oe,roughness:.78,metalness:.05});{const B=[],V=[],te=[],Q=[];let pe=0;for(let je=0;je<ot;je++){const Xe=o[je],Ke=o[(je+1)%ot];if(Xe.isCorner||Xe.s<32||Xe.s>150&&Xe.s<260){for(const yt of[1,-1]){const Qe=yt*se,xt=yt*(se+Ya),Mt=new C().copy(Xe.pos).addScaledVector(Xe.left,Qe),St=new C().copy(Xe.pos).addScaledVector(Xe.left,xt),Xt=new C().copy(Ke.pos).addScaledVector(Ke.left,Qe),Dt=new C().copy(Ke.pos).addScaledVector(Ke.left,xt);Mt.y+=.022,Xt.y+=.022,St.y+=.072,Dt.y+=.072;const Vt=B.length/3,Qt=pe,dn=pe+l/2.2;yt===1?B.push(St.x,St.y,St.z,Mt.x,Mt.y,Mt.z,Dt.x,Dt.y,Dt.z,Xt.x,Xt.y,Xt.z):B.push(Mt.x,Mt.y,Mt.z,St.x,St.y,St.z,Xt.x,Xt.y,Xt.z,Dt.x,Dt.y,Dt.z),V.push(0,1,0,0,1,0,0,1,0,0,1,0),te.push(0,Qt,1,Qt,0,dn,1,dn),Q.push(Vt,Vt+1,Vt+2,Vt+1,Vt+3,Vt+2)}pe+=l/2.2}}const xe=new Rt;xe.setAttribute("position",new qe(B,3)),xe.setAttribute("normal",new qe(V,3)),xe.setAttribute("uv",new qe(te,2)),xe.setIndex(Q);const Pe=new _e(xe,xc);Pe.receiveShadow=!e,ge.add(Pe)}const Ci=document.createElement("canvas");Ci.width=256,Ci.height=64;const Br=Ci.getContext("2d");for(let B=0;B<4;B++)for(let V=0;V<16;V++)Br.fillStyle=(B+V)%2===0?"#f8fafc":"#1e293b",Br.fillRect(V*16,B*16,16,16);const Os=new _e(new Zt(wo-.6,2.8),new $e({map:new sn(Ci),polygonOffset:!0,polygonOffsetFactor:-2}));Os.rotation.x=-Math.PI/2,Os.position.set(0,.025,0),ge.add(Os);const zr=[],Hr=new Zt(2.6,.16);Hr.rotateX(-Math.PI/2);const A=new Zt(.14,1.35);A.rotateX(-Math.PI/2);const j=new $e({color:16317180,polygonOffset:!0,polygonOffsetFactor:-2}),K=new Pt(Hr,j,12),Z=new Pt(A,j,24),z=new At;for(let B=0;B<12;B++){const V=B%2===0?-3.3:3.3,te=-10-B*8;zr.push({x:V,z:te,yaw:0}),z.position.set(V,.028,te+2.8),z.updateMatrix(),K.setMatrixAt(B,z.matrix),z.position.set(V-1.23,.028,te+2.18),z.updateMatrix(),Z.setMatrixAt(B*2,z.matrix),z.position.set(V+1.23,.028,te+2.18),z.updateMatrix(),Z.setMatrixAt(B*2+1,z.matrix)}K.instanceMatrix.needsUpdate=!0,Z.instanceMatrix.needsUpdate=!0,ge.add(K,Z);const ue=se+Ya+$s+.5,Re=e?new ht({map:Ne,side:Ut}):new Bt({map:Ne,normalMap:Ie,normalScale:new Me(.8,.8),roughnessMap:st,roughness:.48,metalness:.72,envMapIntensity:.95,side:Ut}),De=e?null:py(),Fe=De?new $e({map:De,alphaTest:.42,side:Ut}):null;function Je(B,V){const te=[],Q=[],pe=[],xe=[],Pe=[],je=[],Xe=[];let Qe=0;const xt=Math.floor(ot/3);for(let Dt=0;Dt<=xt;Dt++){const Vt=o[Dt*3%ot],Qt=new C().copy(Vt.pos).addScaledVector(Vt.left,B*ue),dn=new C().copy(Vt.left).multiplyScalar(-B);if(te.push(Qt.x,Qt.y-.1,Qt.z,Qt.x,Qt.y+1.15,Qt.z),Q.push(dn.x,0,dn.z,dn.x,0,dn.z),pe.push(Qe,0,Qe,1),Fe&&(Pe.push(Qt.x,Qt.y+1.15,Qt.z,Qt.x,Qt.y+1.15+3.2,Qt.z),je.push(Qe*2,0,Qe*2,1)),Qe+=l*3/8,Dt<xt){const gn=Dt*2;xe.push(gn,gn+1,gn+2,gn+1,gn+3,gn+2),Fe&&Xe.push(gn,gn+1,gn+2,gn+1,gn+3,gn+2)}}const Mt=new Rt;Mt.setAttribute("position",new qe(te,3)),Mt.setAttribute("normal",new qe(Q,3)),Mt.setAttribute("uv",new qe(pe,2)),Mt.setIndex(xe);const St=new kt,Xt=new _e(Mt,Re);if(Xt.name=V,St.add(Xt),Fe){const Dt=new Rt;Dt.setAttribute("position",new qe(Pe,3)),Dt.setAttribute("uv",new qe(je,2)),Dt.setIndex(Xe),St.add(new _e(Dt,Fe))}return St}if(ge.add(Je(1,"barrier_left")),ge.add(Je(-1,"barrier_right")),!e){const V=Math.floor(ot/6)*2,te=new Pt(new nt(.11,3.6,.11),new ht({color:3884114}),V),Q=new At;let pe=0;for(let xe=0;xe<ot;xe+=6){const Pe=o[xe];for(const je of[1,-1]){if(pe>=V)break;Q.position.copy(Pe.pos).addScaledVector(Pe.left,je*ue),Q.position.y+=2.7,Q.rotation.set(0,Math.atan2(Pe.left.x,Pe.left.z),0),Q.updateMatrix(),te.setMatrixAt(pe++,Q.matrix)}}te.instanceMatrix.needsUpdate=!0,ge.add(te)}const Ze=new kt,Ge=new ht({color:4674921}),ut=ue+1.5,pt=[];for(const B of[-ut,ut]){for(const V of[-.45,.45])for(const te of[-.45,.45])pt.push([B+V,4.5,te,.14,9,.14]);for(let V=1.8;V<=8.5;V+=2.2)pt.push([B,V,0,1.05,.11,1.05])}pt.push([0,8.95,0,ut*2+1.2,.22,1.2]),pt.push([0,7.25,0,ut*2+1.2,.22,1.2]);const Yt=new Pt(new nt(1,1,1),Ge,pt.length),Gt=new At;for(let B=0;B<pt.length;B++){const[V,te,Q,pe,xe,Pe]=pt[B];Gt.position.set(V,te,Q),Gt.scale.set(pe,xe,Pe),Gt.updateMatrix(),Yt.setMatrixAt(B,Gt.matrix)}Yt.instanceMatrix.needsUpdate=!0,Ze.add(Yt);const bt=document.createElement("canvas");bt.width=1280,bt.height=112;const Be=bt.getContext("2d");Be.fillStyle=t.bannerColor,Be.fillRect(0,0,1280,112),Be.fillStyle=t.bannerAccent,Be.fillRect(0,0,1280,8),Be.fillRect(0,104,1280,8),Be.fillStyle="#f8fafc",Be.font="800 50px sans-serif",Be.textAlign="center",Be.textBaseline="middle",Be.fillText(`LUMIERE  ·  ${t.name.toUpperCase()}`,640,58);const nn=new sn(bt);nn.colorSpace=qt;const Et=new _e(new Zt(23,1.8),new $e({map:nn,side:Ut}));Et.position.set(0,8.1,-.63),Et.rotation.y=Math.PI,Ze.add(Et),ge.add(Ze);const $t=new kt,va=e?new ht({map:de,color:15132384}):new Bt({map:de,normalMap:ve,normalScale:new Me(.7,.7),roughnessMap:ze,roughness:.88,metalness:.04}),xn=e?new ht({map:Ne,color:15857145}):new Bt({map:Ne,normalMap:Ie,roughnessMap:st,roughness:.42,metalness:.58,color:15133938}),Ha=e?new $e({map:Gf()}):new Bt({map:Gf(),roughness:.08,metalness:.85,envMapIntensity:1.35}),Tt=34,En=new _e(new nt(12,3.6,128),va);En.position.set(Tt,1.8,-32),$t.add(En);const vn=new Zt(128,12.2);vn.rotateY(-Math.PI/2);const rn=new _e(vn,new ht({map:k}));rn.rotation.z=-.36,rn.position.set(Tt-1.2,7.6,-32),$t.add(rn);{const B=document.createElement("canvas");B.width=16,B.height=128;const V=B.getContext("2d"),te=V.createLinearGradient(0,0,0,128);te.addColorStop(0,"rgba(10,14,20,0.68)"),te.addColorStop(.45,"rgba(10,14,20,0.28)"),te.addColorStop(1,"rgba(10,14,20,0.0)"),V.fillStyle=te,V.fillRect(0,0,16,128);const Q=new _e(vn,new $e({map:new sn(B),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Q.rotation.z=-.36,Q.position.set(Tt-1.32,7.62,-32),$t.add(Q)}const bn=new _e(new nt(6,3.2,124),Ha);bn.position.set(Tt+5.2,12.2,-32),$t.add(bn);const ri=new _e(new nt(21,.65,134),xn);ri.position.set(Tt-.8,14.8,-32),ri.rotation.z=.08,$t.add(ri);const _a=new nt(.48,11.4,.48),jr=new Pt(_a,Ge,14),Ii=new At;for(let B=0;B<7;B++){const V=-92+B*20;Ii.position.set(Tt-4.4,9.1,V),Ii.updateMatrix(),jr.setMatrixAt(B*2,Ii.matrix),Ii.position.set(Tt+6.6,9.1,V),Ii.updateMatrix(),jr.setMatrixAt(B*2+1,Ii.matrix)}jr.instanceMatrix.needsUpdate=!0,$t.add(jr);const vc=new _e(new Zt(36,1.45),new $e({map:Ja(`${t.name.toUpperCase()}`,t.bannerColor,"#f8fafc",t.bannerAccent),side:Ut}));vc.rotation.y=-Math.PI/2,vc.position.set(Tt-11.48,14.05,-32),$t.add(vc);const _c=new _e(new Zt(42,1.4),new $e({map:Ja("LUMIERE GRAND PRIX","#0f172a","#f8fafc","#e62b2d"),side:Ut}));_c.rotation.y=-Math.PI/2,_c.position.set(Tt-6.18,2.55,-32),$t.add(_c),ge.add($t);const Pi=new kt,uh=new _e(new nt(10,7.6,102),e?new ht({map:Kt}):new Bt({map:Kt,roughnessMap:ze,roughness:.56,metalness:.22,envMapIntensity:.9}));uh.position.set(-28.5,3.8,-34),Pi.add(uh);const ph=new _e(new nt(12.2,.55,104),xn);ph.position.set(-27.8,7.85,-34),Pi.add(ph);const yc=new _e(new Zt(32,1.25),new $e({map:Ja("PIT LANE  ·  LUMIERE","#111827","#f8fafc","#e62b2d"),side:Ut}));yc.rotation.y=Math.PI/2,yc.position.set(-21.45,7.85,-34),Pi.add(yc);const mh=new _e(new nt(8,13.8,10),va);mh.position.set(-29.5,6.9,20),Pi.add(mh);const bh=new _e(new nt(8.3,3.2,10.3),Ha);bh.position.set(-29.5,11.4,20),Pi.add(bh),ge.add(Pi);const gh=[Ja("LUMIERE","#0f172a","#ffffff","#e62b2d"),Ja("SOLEIL GP","#f8fafc","#0f172a","#e62b2d"),Ja("CHRONO","#18202c","#f8fafc","#facc15"),Ja("AERO","#14532d","#f8fafc","#facc15")],Pp=new Zt(7.2,1.5),xh=[[],[],[],[]];for(let B=14;B<ot;B+=24){const V=o[B],te=B/24%2===0?1:-1,Q=new At;Q.position.copy(V.pos).addScaledVector(V.left,te*(ue+1.05)),Q.position.y+=1.68,Q.lookAt(V.pos.x-V.flatTan.x*16,V.pos.y+1.68,V.pos.z-V.flatTan.z*16),Q.updateMatrix(),xh[Math.floor(B/24)%gh.length].push(Q.matrix.clone())}xh.forEach((B,V)=>{if(!B.length)return;const te=new Pt(Pp,new $e({map:gh[V],side:Ut}),B.length);B.forEach((Q,pe)=>te.setMatrixAt(pe,Q)),te.instanceMatrix.needsUpdate=!0,ge.add(te)});const Gr=he+1,vh=ee/he;function Vr(B,V){const te=Dn.clamp((B+220+ee*.5)/vh,0,he-.001),Q=Dn.clamp((V-40+ee*.5)/vh,0,he-.001),pe=Math.floor(te),xe=Math.floor(Q),Pe=te-pe,je=Q-xe,Xe=Le.getY(xe*Gr+pe),Ke=Le.getY(xe*Gr+pe+1),rt=Le.getY((xe+1)*Gr+pe),yt=Le.getY((xe+1)*Gr+pe+1),Qe=Xe*(1-Pe)+Ke*Pe,xt=rt*(1-Pe)+yt*Pe;return Math.min(Qe*(1-je)+xt*je,Math.min(Xe,Ke,rt,yt)*.35+(Qe*(1-je)+xt*je)*.65)}function Mc(B,V,te){const Q=new Zt(B,V);Q.translate(0,te,0);const pe=Q.clone();pe.rotateY(Math.PI/2);const xe=new Rt,Pe=new Float32Array(24),je=new Float32Array(16),Xe=new Float32Array(24),Ke=[];return[Q,pe].forEach((rt,yt)=>{Pe.set(rt.attributes.position.array,yt*12),je.set(rt.attributes.uv.array,yt*8),Xe.set(rt.attributes.normal.array,yt*12);const Qe=yt*4;Ke.push(Qe,Qe+1,Qe+2,Qe+2,Qe+1,Qe+3)}),xe.setAttribute("position",new vt(Pe,3)),xe.setAttribute("uv",new vt(je,2)),xe.setAttribute("normal",new vt(Xe,3)),xe.setIndex(Ke),xe}const It=uy(t.id==="verde"?2222:t.id==="silvercrest"?3333:1337),ja=[];for(let B=0;B<900&&ja.length<28;B++){const V=-720+It()*1040,te=-560+It()*1200,Q=m(V,te);Q<34||Q>360||V>8&&V<68&&te>-118&&te<62||V<-10&&V>-56&&te>-104&&te<44||ja.push({x:V,z:te,r:24+It()*48})}const Bs=[],kp=e?E||T?45:150:E?95:T?115:R?125:M?580:380;for(let B=0;B<9e3&&Bs.length<kp;B++){let V,te;if(ja.length>0&&It()<.72){const xe=ja[Math.floor(It()*ja.length)],Pe=It()*Math.PI*2,je=Math.sqrt(It())*xe.r;V=xe.x+Math.cos(Pe)*je,te=xe.z+Math.sin(Pe)*je}else V=-740+It()*1080,te=-580+It()*1240;const Q=m(V,te);if(Q<24||Q>420||V>12&&V<60&&te>-110&&te<58||V<-12&&V>-50&&te>-96&&te<40)continue;const pe=Vr(V,te)-.9;pe>98||Bs.push({x:V,y:pe,z:te,s:(.68+It()*1.28)*t.treeScale})}if(Bs.length>0){const B=new Pt(Mc(10.2,12.2,5.5),new $e({map:ie,alphaTest:.3,side:Ut}),Bs.length),V=new At,te=new ke;Bs.forEach((Q,pe)=>{V.position.set(Q.x,Q.y,Q.z),V.scale.set(Q.s,Q.s*(.88+It()*.24),Q.s),V.rotation.y=It()*Math.PI*2,V.updateMatrix(),B.setMatrixAt(pe,V.matrix);const xe=n.id==="rain"?.58+It()*.22:n.id==="sunset"?.85+It()*.25:.78+It()*.28;te.setRGB(xe*(n.id==="sunset"?1.12:.94),xe*1.04,xe*(n.id==="sunset"?.72:.86)),B.setColorAt(pe,te)}),B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),B.name="distant_trees_crowns",ge.add(B)}const zs=[],Lp=e?120:440;for(let B=0;B<8e3&&zs.length<Lp;B++){let V,te;if(ja.length>0&&It()<.45){const xe=ja[Math.floor(It()*ja.length)],Pe=It()*Math.PI*2,je=xe.r*(.65+It()*.55);V=xe.x+Math.cos(Pe)*je,te=xe.z+Math.sin(Pe)*je}else V=-660+It()*940,te=-500+It()*1100;const Q=m(V,te);if(Q<19.5||Q>260||V>12&&V<60&&te>-110&&te<58||V<-12&&V>-50&&te>-96&&te<40)continue;const pe=Vr(V,te)-.35;pe>84||zs.push({x:V,y:pe,z:te,s:.72+It()*1.45})}if(zs.length>0){const B=new Pt(Mc(3.8,2,.82),new $e({map:me,alphaTest:.28,side:Ut}),zs.length),V=new At,te=new ke;zs.forEach((Q,pe)=>{V.position.set(Q.x,Q.y,Q.z),V.scale.set(Q.s,Q.s,Q.s),V.rotation.y=It()*Math.PI*2,V.updateMatrix(),B.setMatrixAt(pe,V.matrix);const xe=n.id==="rain"?.58+It()*.22:.76+It()*.26;te.setRGB(xe*(n.id==="sunset"?1.12:.96),xe,xe*(n.id==="sunset"?.72:.85)),B.setColorAt(pe,te)}),B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),B.name="roadside_bushes",ge.add(B)}const Hs=[],Dp=e?90:380;for(let B=0;B<ot&&Hs.length<Dp;B+=2){const V=o[B];if(It()>.68)continue;const te=It()<.5?1:-1,Q=ue+1.4+It()*16,pe=V.pos.x+V.left.x*te*Q,xe=V.pos.z+V.left.z*te*Q;if(pe>12&&pe<60&&xe>-110&&xe<58||pe<-12&&pe>-50&&xe>-96&&xe<40)continue;const Pe=Vr(pe,xe)-.12;Hs.push({x:pe,y:Pe,z:xe,s:.78+It()*1.15})}if(Hs.length>0){const B=new Pt(Mc(2.4,1.35,.58),new $e({map:ce,alphaTest:.28,side:Ut}),Hs.length),V=new At,te=new ke;Hs.forEach((Q,pe)=>{V.position.set(Q.x,Q.y,Q.z),V.scale.set(Q.s,Q.s,Q.s),V.rotation.y=It()*Math.PI*2,V.updateMatrix(),B.setMatrixAt(pe,V.matrix);const xe=.78+It()*.24;te.setRGB(xe*(E?1.08:.88),xe*(E?.96:1.02),xe*(E?.68:.8)),B.setColorAt(pe,te)}),B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),B.name="roadside_grass_tufts",ge.add(B)}return fy({trackGroup:ge,samples:o,numSamples:ot,barrierOffset:ue,trackDef:t,weatherDef:n,isLowGfx:e,texLoader:x,getCachedTex:Ht,distanceToCenterline:m,sampleRenderedTerrainY:Vr,crowdTex:k}),a.add(ge),{def:t,curve:s,samples:o,numSamples:ot,totalLength:r,ds:l,gridSlots:zr,barrierOffset:ue,drsZones:h,findClosestSample:f,querySurface:_,distanceToCenterline:m}}function Vf(a,e){if(e===rm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===fd||e===Fu){let t=a.getIndex();if(t===null){const r=[],o=a.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);a.setIndex(r),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}const n=t.count-2,i=[];if(e===fd)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=a.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}class by extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Fy(t)})}load(e,t,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=fr.extractUrlBase(e);r=fr.resolveURL(l,this.path)}else r=fr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Zd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(d){t(d),s.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const r={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hp){try{r[gt.KHR_BINARY_GLTF]=new Ny(e)}catch(h){i&&i(h);return}s=JSON.parse(r[gt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Yy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){const h=s.extensionsUsed[d],p=s.extensionsRequired||[];switch(h){case gt.KHR_MATERIALS_UNLIT:r[h]=new vy;break;case gt.KHR_DRACO_MESH_COMPRESSION:r[h]=new Uy(s,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:r[h]=new Oy;break;case gt.KHR_MESH_QUANTIZATION:r[h]=new By;break;default:p.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function gy(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}const gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class xy{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const d=new ke(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],wn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new np(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $b(d),l.distance=h;break;case"spot":l=new Zb(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ca(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class vy{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return $e}extendParams(e,t,n){const i=[];e.color=new ke(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],wn),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,qt))}return Promise.all(i)}}class _y{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class yy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(s)}}class My{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Sy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class wy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],wn)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,qt)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class Ey{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class Ty{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(o[0],o[1],o[2],wn),Promise.all(s)}}class Ay{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Ry{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(o[0],o[1],o[2],wn),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,qt)),Promise.all(s)}}class Cy{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class Iy{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class Py{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class ky{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=i.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ly{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],o=i.images[r.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Dy{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,d=i.count,h=i.byteStride,p=new Uint8Array(o,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(d,h,p,i.mode,i.filter).then(function(b){return b.buffer}):r.ready.then(function(){const b=new ArrayBuffer(d*h);return r.decodeGltfBuffer(new Uint8Array(b),d,h,p,i.mode,i.filter),b})})}else return null}}class Fy{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Kn.TRIANGLES&&l.mode!==Kn.TRIANGLE_STRIP&&l.mode!==Kn.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,o=[],c={};for(const l in r)o.push(this.parser.getDependency("accessor",r[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],p=l[0].count,b=[];for(const u of h){const g=new Ve,m=new C,f=new ha,_=new C(1,1,1),x=new Pt(u.geometry,u.material,p);for(let v=0;v<p;v++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&f.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,g.compose(m,f,_));for(const v in c)if(v==="_COLOR_0"){const w=c[v];x.instanceColor=new pd(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&u.geometry.setAttribute(v,c[v]);At.prototype.copy.call(x,u),this.parser.assignFinalMaterial(x),b.push(x)}return d.isGroup?(d.clear(),d.add(...b),d):b[0]}))}}const hp="glTF",er=12,Wf={JSON:1313821514,BIN:5130562};class Ny{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-er,s=new DataView(e,er);let r=0;for(;r<i;){const o=s.getUint32(r,!0);r+=4;const c=s.getUint32(r,!0);if(r+=4,c===Wf.JSON){const l=new Uint8Array(e,er+r,o);this.content=n.decode(l)}else if(c===Wf.BIN){const l=er+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Uy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},c={},l={};for(const d in r){const h=vd[d]||d.toLowerCase();o[h]=r[d]}for(const d in e.attributes){const h=vd[d]||d.toLowerCase();if(r[d]!==void 0){const p=n.accessors[e.attributes[d]],b=ls[p.componentType];l[h]=b.name,c[h]=p.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(h,p){i.decodeDracoFile(d,function(b){for(const u in b.attributes){const g=b.attributes[u],m=c[u];m!==void 0&&(g.normalized=m)}h(b)},o,l,wn,p)})})}}class Oy{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class By{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}}class fp extends kr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=i-t,h=(n-t)/d,p=h*h,b=p*h,u=e*l,g=u-l,m=-2*b+3*p,f=b-p,_=1-m,x=f-p+h;for(let v=0;v!==o;v++){const w=r[g+v+o],E=r[g+v+c]*d,T=r[u+v+o],R=r[u+v]*d;s[v]=_*w+x*E+m*T+f*R}return s}}const zy=new ha;class Hy extends fp{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return zy.fromArray(s).normalize().toArray(s),s}}const Kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qf={9728:Ln,9729:pn,9984:Eu,9985:Po,9986:nr,9987:oa},Xf={33071:Hn,33648:Ho,10497:Qn},ll={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Za={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jy={CUBICSPLINE:void 0,LINEAR:wr,STEP:Sr},dl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gy(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new Bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ua})),a.DefaultMaterial}function ui(a,e,t){for(const n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ca(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vy(a,e,t){let n=!1,i=!1,s=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(a);const r=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const p=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):a.attributes.position;r.push(p)}if(i){const p=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):a.attributes.normal;o.push(p)}if(s){const p=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):a.attributes.color;c.push(p)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],p=l[2];return n&&(a.morphAttributes.position=d),i&&(a.morphAttributes.normal=h),s&&(a.morphAttributes.color=p),a.morphTargetsRelative=!0,a})}function Wy(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qy(a){let e;const t=a.extensions&&a.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hl(t.attributes):e=a.indices+":"+hl(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+hl(a.targets[n]);return e}function hl(a){let e="";const t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function _d(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xy(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ky=new Ve;class Yy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new Qd(this.options.manager):this.textureLoader=new tg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return ui(s,o,i),Ca(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i].joints;for(let o=0,c=r.length;o<c;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[l,d]of r.children.entries())s(d,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load(fr.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=ll[i.type],o=ls[i.componentType],c=i.normalized===!0,l=new o(i.count*r);return Promise.resolve(new vt(l,r,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const o=r[0],c=ll[i.type],l=ls[i.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,p=i.byteOffset||0,b=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,u=i.normalized===!0;let g,m;if(b&&b!==h){const f=Math.floor(p/b),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count;let x=t.cache.get(_);x||(g=new l(o,f*b,i.count*b/d),x=new Xu(g,b/d),t.cache.add(_,x)),m=new Ar(x,c,p%b/d,u)}else o===null?g=new l(i.count*c):g=new l(o,p,i.count*c),m=new vt(g,c,u);if(i.sparse!==void 0){const f=ll.SCALAR,_=ls[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new _(r[1],x,i.sparse.count*f),E=new l(r[2],v,i.sparse.count*c);o!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=w.length;T<R;T++){const M=w[T];if(m.setX(M,E[T*c]),c>=2&&m.setY(M,E[T*c+1]),c>=3&&m.setZ(M,E[T*c+2]),c>=4&&m.setW(M,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=u}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let o=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,r=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=r.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const p=(s.samplers||{})[r.sampler]||{};return d.magFilter=qf[p.magFilter]||pn,d.minFilter=qf[p.minFilter]||oa,d.wrapS=Xf[p.wrapS]||Qn,d.wrapT=Xf[p.wrapT]||Qn,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Ln&&d.minFilter!==pn,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const r=i.images[e],o=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(h){l=!0;const p=new Blob([h],{type:r.mimeType});return c=o.createObjectURL(p),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(h){return new Promise(function(p,b){let u=p;t.isImageBitmapLoader===!0&&(u=function(g){const m=new on(g);m.needsUpdate=!0,p(m)}),t.load(fr.resolveURL(h,s.path),u,void 0,b)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Ca(h,r),h.userData.mimeType=r.mimeType||Xy(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[gt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=s.associations.get(r);r=s.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,c)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Xo,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Ju,Vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||r){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Bt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let r;const o={},c=s.extensions||{},l=[];if(c[gt.KHR_MATERIALS_UNLIT]){const h=i[gt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new ke(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const p=h.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],wn),o.opacity=p[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,qt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),r=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ut);const d=s.alphaMode||dl.OPAQUE;if(d===dl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===dl.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==$e&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&r!==$e&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==$e){const h=s.emissiveFactor;o.emissive=new ke().setRGB(h[0],h[1],h[2],wn)}return s.emissiveTexture!==void 0&&r!==$e&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,qt)),Promise.all(l).then(function(){const h=new r(o);return s.name&&(h.name=s.name),Ca(h,s),t.associations.set(h,{materials:e}),s.extensions&&ui(i,h,s),h})}createUniqueName(e){const t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Kf(c,o,t)})}const r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=qy(l),h=i[d];if(h)r.push(h.promise);else{let p;l.extensions&&l.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?p=s(l):p=Kf(new Rt,l,t),i[d]={primitive:l,promise:p},r.push(p)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let c=0,l=r.length;c<l;c++){const d=r[c].material===void 0?Gy(this.cache):this.getDependency("material",r[c].material);o.push(d)}return o.push(t.loadGeometries(r)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let b=0,u=d.length;b<u;b++){const g=d[b],m=r[b];let f;const _=l[b];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new lb(g,_):new _e(g,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?f.geometry=Vf(f.geometry,Fu):m.mode===Kn.TRIANGLE_FAN&&(f.geometry=Vf(f.geometry,fd));else if(m.mode===Kn.LINES)f=new pb(g,_);else if(m.mode===Kn.LINE_STRIP)f=new Xd(g,_);else if(m.mode===Kn.LINE_LOOP)f=new mb(g,_);else if(m.mode===Kn.POINTS)f=new bd(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&Wy(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),Ca(f,s),m.extensions&&ui(i,f,m),t.assignFinalMaterial(f),h.push(f)}for(let b=0,u=h.length;b<u;b++)t.associations.set(h[b],{meshes:e,primitives:b});if(h.length===1)return s.extensions&&ui(i,h[0],s),h[0];const p=new kt;s.extensions&&ui(i,p,s),t.associations.set(p,{meshes:e});for(let b=0,u=h.length;b<u;b++)p.add(h[b]);return p})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rn(Dn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ca(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,o=[],c=[];for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h){o.push(h);const p=new Ve;s!==null&&p.fromArray(s.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Wd(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],c=[],l=[],d=[];for(let h=0,p=i.channels.length;h<p;h++){const b=i.channels[h],u=i.samplers[b.sampler],g=b.target,m=g.node,f=i.parameters!==void 0?i.parameters[u.input]:u.input,_=i.parameters!==void 0?i.parameters[u.output]:u.output;g.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),c.push(this.getDependency("accessor",_)),l.push(u),d.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const p=h[0],b=h[1],u=h[2],g=h[3],m=h[4],f=[];for(let _=0,x=p.length;_<x;_++){const v=p[_],w=b[_],E=u[_],T=g[_],R=m[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const M=n._createAnimationTracks(v,w,E,T,R);if(M)for(let y=0;y<M.length;y++)f.push(M[y])}return new Hb(s,void 0,f)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=i.children||[];for(let l=0,d=o.length;l<d;l++)r.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){const d=l[0],h=l[1],p=l[2];p!==null&&d.traverse(function(b){b.isSkinnedMesh&&b.bind(p,Ky)});for(let b=0,u=h.length;b<u;b++)d.add(h[b]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(s.isBone===!0?d=new Yu:l.length>1?d=new kt:l.length===1?d=l[0]:d=new At,d!==l[0])for(let h=0,p=l.length;h<p;h++)d.add(l[h]);if(s.name&&(d.userData.name=s.name,d.name=r),Ca(d,s),s.extensions&&ui(n,d,s),s.matrix!==void 0){const h=new Ve;h.fromArray(s.matrix),d.applyMatrix4(h)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new kt;n.name&&(s.name=i.createUniqueName(n.name)),Ca(s,n),n.extensions&&ui(t,s,n);const r=n.nodes||[],o=[];for(let c=0,l=r.length;c<l;c++)o.push(i.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++)s.add(c[d]);const l=d=>{const h=new Map;for(const[p,b]of i.associations)(p instanceof Vn||p instanceof on)&&h.set(p,b);return d.traverse(p=>{const b=i.associations.get(p);b!=null&&h.set(p,b)}),h};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const r=[],o=e.name?e.name:e.uuid,c=[];Za[s.path]===Za.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(o);let l;switch(Za[s.path]){case Za.weights:l=xs;break;case Za.rotation:l=vs;break;case Za.position:case Za.scale:l=_s;break;default:switch(n.itemSize){case 1:l=xs;break;case 2:case 3:default:l=_s;break}break}const d=i.interpolation!==void 0?jy[i.interpolation]:wr,h=this._getArrayFromAccessor(n);for(let p=0,b=c.length;p<b;p++){const u=new l(c[p]+"."+Za[s.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(u),r.push(u)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=_d(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof vs?Hy:fp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Jy(a,e,t){const n=e.attributes,i=new ma;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){const d=_d(ls[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new C,c=new C;for(let l=0,d=s.length;l<d;l++){const h=s[l];if(h.POSITION!==void 0){const p=t.json.accessors[h.POSITION],b=p.min,u=p.max;if(b!==void 0&&u!==void 0){if(c.setX(Math.max(Math.abs(b[0]),Math.abs(u[0]))),c.setY(Math.max(Math.abs(b[1]),Math.abs(u[1]))),c.setZ(Math.max(Math.abs(b[2]),Math.abs(u[2]))),p.normalized){const g=_d(ls[p.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}a.boundingBox=i;const r=new ba;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=r}function Kf(a,e,t){const n=e.attributes,i=[];function s(r,o){return t.getDependency("accessor",r).then(function(c){a.setAttribute(o,c)})}for(const r in n){const o=vd[r]||r.toLowerCase();o in a.attributes||i.push(s(n[r],o))}if(e.indices!==void 0&&!a.index){const r=t.getDependency("accessor",e.indices).then(function(o){a.setIndex(o)});i.push(r)}return wt.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Ca(a,e),Jy(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Vy(a,e.targets,t):a})}(function(){var a="b9H79TebbbeJq9Geueu9Geub9Gbb9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiKLdilevlevlooroowwvwbDDbelve9Weiiviebeoweuec:G:Qdkr;RiOo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbe8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbdE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UbiY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbl8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbv8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UboE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbra9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbwL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbDK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbqL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbkE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9Wbsa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbzK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbHl79IV9RbODwebcekdQXq;A9pLdbk;QqeKu8Jjjjjbcjo9Rgv8Kjjjjbcbhodnalcefae0mbabcbRbN:kjjbc:GeV86bbavcjdfcbcjdzNjjjb8AdnaiTmbavcjdfadalz:tjjjb8Akabaefhrabcefhwavalfcbcbcjdal9RalcFe0EzNjjjb8Aavavcjdfalz:tjjjbhDcj;abal9Uc;WFbGgecjdaecjd6Ehqcbhkindndnaiak9nmbaDcjlfcbcjdzNjjjb8Aaqaiak9Rakaqfai6Egxcsfgecl4cifcd4hmadakal2fhPdndndnaec9WGgsTmbcbhzaPhHawhOxekdnaxmbalheinaraw9Ram6miawcbamzNjjjbamfhwaecufgembxvkkcbhAaPhOinaDaAfRbbhCaDcjlfheaOhoaxhXinaeaoRbbgQaC9RgCcetaCcKtcK91cr4786bbaoalfhoaecefheaQhCaXcufgXmbkaraw9Ram6mdaOcefhOawcbamzNjjjbamfhwaAcefgAal9hmbxlkkindnaxTmbaDazfRbbhCaDcjlfheaHhoaxhXinaeaoRbbgQaC9RgCcetaCcKtcK91cr4786bbaoalfhoaecefheaQhCaXcufgXmbkkaraO9Ram6mearaOcbamzNjjjbgLamfgw9RcK6mecbhKaDcjlfhOinaDcjlfaKfhYcwhAczhQceheindndnaegXce9hmbcuhoaYRbbmecbhodninaogecsSmeaecefhoaOaefcefRbbTmbkkcucbaecs6EhoxekaXcethocuaXtc;:bGcFb7hCcbheinaoaCaOaefRbb9nfhoaecefgecz9hmbkkaoaQaoaQ6geEhQaXaAaeEhAaXcetheaXcl6mbkdndndndnaAcufPdiebkaLaKco4fgeaeRbbcdciaAclSEaKci4coGtV86bbaAcw9hmeawaY8Pbb83bbawcwfaYcwf8Pbb83bbawczfhwxdkaLaKco4fgeaeRbbceaKci4coGtV86bbkdncwaA9Tg8Ambinawcb86bbawcefhwxbkkcuaAtcu7hYcbhEaOh3ina3hea8AhCcbhoinaeRbbgQaYcFeGgXaQaX6EaoaAtVhoaecefheaCcufgCmbkawao86bba3a8Afh3awcefhwaEa8AfgEcz6mbkcbheindnaOaefRbbgoaX6mbawao86bbawcefhwkaecefgecz9hmbkkdnaKczfgKas9pmbaOczfhOaraw9RcL0mekkaKas6meawTmeaHcefhHawhOazcefgzalSmixbkkcbhoxikcbhoaraw9Ralcaalca0E6mddnalc8F0mbawcbcaal9RgezNjjjbaefhwkawaDcjdfalz:tjjjbalfab9RhoxdkaDaPaxcufal2falz:tjjjb8Aaxakfhkawmbkcbhokavcjof8Kjjjjbaok9heeuaecaaeca0Eabcj;abae9Uc;WFbGgdcjdadcjd6Egdfcufad9Uae2adcl4cifcd4adV2fcefkmbcbabBdN:kjjbk:zse5u8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaici9UgocHfae0mbabcbyd:e:kjjbgrc;GeV86bbalc;abfcFecjezNjjjb8AalcUfgw9cu83ibalc8WfgD9cu83ibalcyfgq9cu83ibalcafgk9cu83ibalcKfgx9cu83ibalczfgm9cu83ibal9cu83iwal9cu83ibabaefc9WfhPabcefgsaofhednaiTmbcmcsarcb9kgzEhHcbhOcbhAcbhCcbhXcbhQindnaeaP9nmbcbhvxikaQcufhvadaCcdtfgLydbhKaLcwfydbhYaLclfydbh8AcbhEdndndninalc;abfavcsGcitfgoydlh3dndndnaoydbgoaK9hmba3a8ASmekdnaoa8A9hmba3aY9hmbaEcefhExekaoaY9hmea3aK9hmeaEcdfhEkaEc870mdaXcufhvaLaEciGcx2goc:y1jjbfydbcdtfydbh3aLaocN1jjbfydbcdtfydbh8AaLaoc:q1jjbfydbcdtfydbhKcbhodnindnalavcsGcdtfydba39hmbaohYxdkcuhYavcufhvaocefgocz9hmbkkaOa3aOSgvaYce9iaYaH9oVgoGfhOdndndncbcsavEaYaoEgvcs9hmbarce9imba3a3aAa3cefaASgvEgAcefSmecmcsavEhvkasavaEcdtc;WeGV86bbavcs9hmea3aA9Rgvcetavc8F917hvinaeavcFb0crtavcFbGV86bbaecefheavcje6hoavcr4hvaoTmbka3hAxvkcPhvasaEcdtcPV86bba3hAkavTmiavaH9omicdhocehEaQhYxlkavcufhvaEclfgEc;ab9hmbkkdnaLceaYaOSceta8AaOSEcx2gvc:q1jjbfydbcdtfydbgKTaLavcN1jjbfydbcdtfydbg8AceSGaLavc:y1jjbfydbcdtfydbg3cdSGaOcb9hGazGg5ce9hmbaw9cu83ibaD9cu83ibaq9cu83ibak9cu83ibax9cu83ibam9cu83ibal9cu83iwal9cu83ibcbhOkcbhEaXcufgvhodnindnalaocsGcdtfydba8A9hmbaEhYxdkcuhYaocufhoaEcefgEcz9hmbkkcbhodnindnalavcsGcdtfydba39hmbaohExdkcuhEavcufhvaocefgocz9hmbkkaOaKaOSg8EfhLdndnaYcm0mbaYcefhYxekcbcsa8AaLSgvEhYaLavfhLkdndnaEcm0mbaEcefhExekcbcsa3aLSgvEhEaLavfhLkc9:cua8EEh8FcbhvaEaYcltVgacFeGhodndndninavcj1jjbfRbbaoSmeavcefgvcz9hmbxdkka5aKaO9havcm0VVmbasavc;WeV86bbxekasa8F86bbaeaa86bbaecefhekdna8EmbaKaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombkaKhAkdnaYcs9hmba8AaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka8AhAkdnaEcs9hmba3aA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka3hAkalaXcdtfaKBdbaXcefcsGhvdndnaYPzbeeeeeeeeeeeeeebekalavcdtfa8ABdbaXcdfcsGhvkdndnaEPzbeeeeeeeeeeeeeebekalavcdtfa3BdbavcefcsGhvkcihoalc;abfaQcitfgEaKBdlaEa8ABdbaQcefcsGhYcdhEavhXaLhOxekcdhoalaXcdtfa3BdbcehEaXcefcsGhXaQhYkalc;abfaYcitfgva8ABdlava3Bdbalc;abfaQaEfcsGcitfgva3BdlavaKBdbascefhsaQaofcsGhQaCcifgCai6mbkkcbhvaeaP0mbcbhvinaeavfavcj1jjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meceadtae6mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd:e:kjjbk:ydewu8Jjjjjbcz9Rhlcbhvdnaicvfae0mbcbhvabcbRb:e:kjjbc;qeV86bbal9cb83iwabcefhoabaefc98fhrdnaiTmbcbhwcbhDindnaoar6mbcbskadaDcdtfydbgqalcwfawaqav9Rgvavc8F91gv7av9Rc507gwcdtfgkydb9Rgvc8E91c9:Gavcdt7awVhvinaoavcFb0gecrtavcFbGV86bbavcr4hvaocefhoaembkakaqBdbaqhvaDcefgDai9hmbkkcbhvaoar0mbaocbBbbaoab9RclfhvkavkBeeucbhddninadcefgdc8F0meceadtae6mbkkadcwfcFeGcr9Uab2cvfk:bvli99dui99ludnaeTmbcuadcetcuftcu7:Yhvdndncuaicuftcu7:YgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhrdndnakJbbbb9GTmbaxhqxekJbbjZar:l:tgqaq:maxJbbbb9GEhqJbbjZax:l:tgxax:marJbbbb9GEhrkdndnalcxfIdbgxJbbj:;axJbbj:;9GEgkJbbjZakJbbjZ9FEavNJbbbZJbbb:;axJbbbb9GEMgx:lJbbb9p9DTmbax:Ohmxekcjjjj94hmkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEaoNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaifgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaDfgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkalczfhlaiclfhiaDcwfhDaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:YgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;3viDue99eu8Jjjjjbcjd9Rgo8Kjjjjbadcd4hrdndndndnavcd9hmbadcl6meaohwarhDinawc:CuBdbawclfhwaDcufgDmbkaeTmiadcl6mdarcdthqalhkcbhxinaohwakhDarhminawawydbgPcbaDIdbgs:8cL4cFeGc:cufasJbbbb9BEgzaPaz9kEBdbaDclfhDawclfhwamcufgmmbkakaqfhkaxcefgxaeSmixbkkaeTmdxekaeTmekarcdthkavce9hhqadcl6hdcbhxindndndnaqmbadmdc:CuhDalhwarhminaDcbawIdbgs:8cL4cFeGc:cufasJbbbb9BEgPaDaP9kEhDawclfhwamcufgmmbxdkkc:CuhDdndnavPleddbdkadmdaohwalhmarhPinawcbamIdbgs:8cL4cFeGgzc;:bazc;:b9kEc:cufasJbbbb9BEBdbamclfhmawclfhwaPcufgPmbxdkkadmecbhwarhminaoawfcbalawfIdbgs:8cL4cFeGgPc8AaPc8A9kEc:cufasJbbbb9BEBdbawclfhwamcufgmmbkkadmbcbhwarhPinaDhmdnavceSmbaoawfydbhmkdndnalawfIdbgscjjj;8iamai9RcefgmcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:Ohzxekcjjjj94hzkabawfazcFFFrGamcKtVBdbawclfhwaPcufgPmbkkabakfhbalakfhlaxcefgxae9hmbkkaocjdf8Kjjjjbk;HqdCui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;KbzNjjjb8AcbhodnadTmbcbhoaiTmbdnabae9hmbavcuadcdtgradcFFFFi0Ecbyd:m:kjjbHjjjjbbgeBd:SeavceBd:mdaeabarz:tjjjb8Akavc:GefcwfcbBdbav9cb83i:Geavc:Gefaeadaiavc:Sefz:njjjbavyd:Gehwadci9UgDcbyd:m:kjjbHjjjjbbhravc:Sefavyd:mdgqcdtfarBdbavaqcefgkBd:mdarcbaDzNjjjbhxavc:SefakcdtfcuaicdtaicFFFFi0Ecbyd:m:kjjbHjjjjbbgmBdbavaqcdfgPBd:mdawhramhkinakalIdbalarydbgscwascw6Ecdtfc;ebfIdbMUdbarclfhrakclfhkaicufgimbkavc:SefaPcdtfcuaDcdtadcFFFF970Ecbyd:m:kjjbHjjjjbbgPBdbdnadci6mbaehraPhkaDhiinakamarydbcdtfIdbamarclfydbcdtfIdbMamarcwfydbcdtfIdbMUdbarcxfhrakclfhkaicufgimbkkaqcifhoavc;qbfhzavhravyd:KehHavyd:OehOcbhscbhkcbhAcehCinarhXcihQaeakci2gLcdtfgrydbhdarclfydbhqabaAcx2fgicwfarcwfydbgKBdbaiclfaqBdbaiadBdbaxakfce86bbazaKBdwazaqBdlazadBdbaPakcdtfcbBdbdnasTmbcihQaXhiinazaQcdtfaiydbgrBdbaQaraK9harad9haraq9hGGfhQaiclfhiascufgsmbkkaAcefhAcbhsinaOaHaeasaLfcdtfydbcdtgifydbcdtfgKhrawaifgqydbgdhidnadTmbdninarydbakSmearclfhraicufgiTmdxbkkaraKadcdtfc98fydbBdbaqaqydbcufBdbkascefgsci9hmbkdndnaQTmbcuhkJbbbbhYcbhqavyd:KehKavyd:OehLindndnawazaqcdtfydbcdtgsfydbgrmbaqcefhqxekaqcs0hiamasfgdIdbh8AadalcbaqcefgqaiEcdtfIdbalarcwarcw6Ecdtfc;ebfIdbMgEUdbaEa8A:thEarcdthiaLaKasfydbcdtfhrinaParydbgscdtfgdaEadIdbMg8AUdba8AaYaYa8A9DgdEhYasakadEhkarclfhraic98fgimbkkaqaQ9hmbkakcu9hmekaCaD9pmdindnaxaCfRbbmbaChkxdkaDaCcefgC9hmbxikkaQczaQcz6EhsazhraXhzakcu9hmbkkaocdtavc:Seffc98fhrdninaoTmearydbcbyd1:kjjbH:bjjjbbarc98fhraocufhoxbkkavc:qdf8Kjjjjbk;IlevucuaicdtgvaicFFFFi0Egocbyd:m:kjjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd:m:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd:m:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavzNjjjb8Aadci9UhDdnadTmbabydbhoaehladhrinaoalydbcdtfgvavydbcefBdbalclfhlarcufgrmbkkdnaiTmbabydbhlabydlhrcbhvaihoinaravBdbarclfhralydbavfhvalclfhlaocufgombkkdnadci6mbabydlhrabydwhvcbhlinaecwfydbhoaeclfydbhdaraeydbcdtfgwawydbgwcefBdbavawcdtfalBdbaradcdtfgdadydbgdcefBdbavadcdtfalBdbaraocdtfgoaoydbgocefBdbavaocdtfalBdbaecxfheaDalcefgl9hmbkkdnaiTmbabydlheabydbhlinaeaeydbalydb9RBdbalclfhlaeclfheaicufgimbkkkQbabaeadaic:01jjbz:mjjjbkQbabaeadaic:C:jjjbz:mjjjbk9DeeuabcFeaicdtzNjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Wkivuo99lu8Jjjjjbc;W;Gb9Rgl8Kjjjjbcbhvalcj;Gbfcbc;KbzNjjjb8AalcuadcdtadcFFFFi0Egocbyd:m:kjjbHjjjjbbgrBdj9GalceBd;G9GalcFFF;7rBdwal9cFFF;7;3FF:;Fb83dbalcFFF97Bd;S9Gal9cFFF;7FFF:;u83d;K9Gaicd4hwdndnadmbJFFuFhDJFFuuhqJFFuuhkJFFuFhxJFFuuhmJFFuFhPxekawcdthsaehzincbhiinalaifgHazaifIdbgDaHIdbgxaxaD9EEUdbalc;K;GbfaifgHaDaHIdbgxaxaD9DEUdbaiclfgicx9hmbkazasfhzavcefgvad9hmbkalIdwhqalId;S9GhDalIdlhkalId;O9GhxalIdbhmalId;K9GhPkdndnadTmbJbbbbJbbjZJbbbbaPam:tgPaPJbbbb9DEgPaxak:tgxaxaP9DEgxaDaq:tgDaDax9DEgD:vaDJbbbb9BEhDawcdthsarhHadhzindndnaDaeIdbam:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcv2c;j:KM;jbGhvdndnaDaeclfIdbak:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcq2cM;j:KMeGavVhvdndnaDaecwfIdbaq:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaHavaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcC2c:KM;j:KdGVBdbaeasfheaHclfhHazcufgzmbkalcbcj;GbzNjjjbhiarhHadheinaiaHydbgzcFrGcx2fgvavydbcefBdbaiazcq4cFrGcx2fgvavydlcefBdlaiazcC4cFrGcx2fgzazydwcefBdwaHclfhHaecufgembxdkkalcbcj;GbzNjjjb8AkcbhHcbhzcbhecbhvinalaHfgiydbhsaiazBdbaicwfgwydbhOawavBdbaiclfgiydbhwaiaeBdbasazfhzaOavfhvawaefheaHcxfgHcj;Gb9hmbkcbhHalaocbyd:m:kjjbHjjjjbbgiBd:e9GdnadTmbabhzinazaHBdbazclfhzadaHcefgH9hmbkabhHadhzinalaraHydbgecdtfydbcFrGcx2fgvavydbgvcefBdbaiavcdtfaeBdbaHclfhHazcufgzmbkaihHadhzinalaraHydbgecdtfydbcq4cFrGcx2fgvavydlgvcefBdlabavcdtfaeBdbaHclfhHazcufgzmbkabhHadhzinalaraHydbgecdtfydbcC4cFrGcx2fgvavydwgvcefBdwaiavcdtfaeBdbaHclfhHazcufgzmbkcbhHinabaiydbcdtfaHBdbaiclfhiadaHcefgH9hmbkkclhidninaic98Smealcj;Gbfaifydbcbyd1:kjjbH:bjjjbbaic98fhixbkkalc;W;Gbf8Kjjjjbk9teiucbcbyd:q:kjjbgeabcifc98GfgbBd:q:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:kjjbgeabcrfc94GfgbBd:q:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd:q:kjjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd:q:kjjbfgdBd:q:kjjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akkk:Iddbcjwk:edb4:h9w9N94:P:gW:j9O:ye9Pbbbbbbebbbdbbbebbbdbbbbbbbdbbbbbbbebbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:bc:eqkzebbbebbbdbbba:vbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(b){t=b.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(0),t.exports.meshopt_encodeIndexVersion(1)});function i(b){for(var u=new Uint8Array(b.length),g=0;g<b.length;++g){var m=b.charCodeAt(g);u[g]=m>96?m-97:m>64?m-39:m+4}for(var f=0,g=0;g<b.length;++g)u[f++]=u[g]<60?e[u[g]]:(u[g]-60)*64+u[++g];return u.buffer.slice(0,f)}function s(b){if(!b)throw new Error("Assertion failed")}function r(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}function o(b,u,g,m){var f=t.exports.sbrk,_=f(u.length*4),x=f(g*4),v=new Uint8Array(t.exports.memory.buffer),w=r(u);v.set(w,_),m&&m(_,_,u.length,g);var E=b(x,_,u.length,g);v=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(g);new Uint8Array(T.buffer).set(v.subarray(x,x+g*4)),w.set(v.subarray(_,_+u.length*4)),f(_-f(0));for(var R=0;R<u.length;++R)u[R]=T[u[R]];return[T,E]}function c(b,u,g,m){var f=t.exports.sbrk,_=f(g*4),x=f(g*m),v=new Uint8Array(t.exports.memory.buffer);v.set(r(u),x),b(_,x,g,m),v=new Uint8Array(t.exports.memory.buffer);var w=new Uint32Array(g);return new Uint8Array(w.buffer).set(v.subarray(_,_+g*4)),f(_-f(0)),w}function l(b,u,g,m,f){var _=t.exports.sbrk,x=_(u),v=_(m*f),w=new Uint8Array(t.exports.memory.buffer);w.set(r(g),v);var E=b(x,u,v,m,f),T=new Uint8Array(E);return T.set(w.subarray(x,x+E)),_(x-_(0)),T}function d(b){for(var u=0,g=0;g<b.length;++g){var m=b[g];u=u<m?m:u}return u}function h(b,u){if(s(u==2||u==4),u==4)return new Uint32Array(b.buffer,b.byteOffset,b.byteLength/4);var g=new Uint16Array(b.buffer,b.byteOffset,b.byteLength/2);return new Uint32Array(g)}function p(b,u,g,m,f,_,x){var v=t.exports.sbrk,w=v(g*m),E=v(g*_),T=new Uint8Array(t.exports.memory.buffer);T.set(r(u),E),b(w,g,m,f,E,x);var R=new Uint8Array(g*m);return R.set(T.subarray(w,w+g*m)),v(w-v(0)),R}return{ready:n,supported:!0,reorderMesh:function(b,u,g){var m=u?g?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return o(t.exports.meshopt_optimizeVertexFetchRemap,b,d(b)+1,m)},reorderPoints:function(b,u){return s(b instanceof Float32Array),s(b.length%u==0),s(u>=3),c(t.exports.meshopt_spatialSortRemap,b,b.length/u,u*4)},encodeVertexBuffer:function(b,u,g){s(g>0&&g<=256),s(g%4==0);var m=t.exports.meshopt_encodeVertexBufferBound(u,g);return l(t.exports.meshopt_encodeVertexBuffer,m,b,u,g)},encodeIndexBuffer:function(b,u,g){s(g==2||g==4),s(u%3==0);var m=h(b,g),f=t.exports.meshopt_encodeIndexBufferBound(u,d(m)+1);return l(t.exports.meshopt_encodeIndexBuffer,f,m,u,4)},encodeIndexSequence:function(b,u,g){s(g==2||g==4);var m=h(b,g),f=t.exports.meshopt_encodeIndexSequenceBound(u,d(m)+1);return l(t.exports.meshopt_encodeIndexSequence,f,m,u,4)},encodeGltfBuffer:function(b,u,g,m){var f={ATTRIBUTES:this.encodeVertexBuffer,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return s(f[m]),f[m](b,u,g)},encodeFilterOct:function(b,u,g,m){return s(g==4||g==8),s(m>=1&&m<=16),p(t.exports.meshopt_encodeFilterOct,b,u,g,m,16)},encodeFilterQuat:function(b,u,g,m){return s(g==8),s(m>=4&&m<=16),p(t.exports.meshopt_encodeFilterQuat,b,u,g,m,16)},encodeFilterExp:function(b,u,g,m,f){s(g>0&&g%4==0),s(m>=1&&m<=24);var _={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return p(t.exports.meshopt_encodeFilterExp,b,u,g,m,g,f?_[f]:1)}}})();var Yf=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(a),s,r=WebAssembly.instantiate(i,{}).then(function(f){s=f.instance,s.exports.__wasm_call_ctors()});function o(f){for(var _=new Uint8Array(f.length),x=0;x<f.length;++x){var v=f.charCodeAt(x);_[x]=v>96?v-97:v>64?v-39:v+4}for(var w=0,x=0;x<f.length;++x)_[w++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,w)}function c(f,_,x,v,w,E,T){var R=f.exports.sbrk,M=v+3&-4,y=R(M*w),P=R(E.length),L=new Uint8Array(f.exports.memory.buffer);L.set(E,P);var F=_(y,v,w,P,E.length);if(F==0&&T&&T(y,M,w),x.set(L.subarray(y,y+v*w)),R(y-R(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],p=0;function b(f){var _={object:new Worker(f),pending:0,requests:{}};return _.object.onmessage=function(x){var v=x.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function u(f){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(x),w=h.length;w<f;++w)h[w]=b(v);for(var w=f;w<h.length;++w)h[w].object.postMessage({});h.length=f,URL.revokeObjectURL(v)}function g(f,_,x,v,w){for(var E=h[0],T=1;T<h.length;++T)h[T].pending<E.pending&&(E=h[T]);return new Promise(function(R,M){var y=new Uint8Array(x),P=++p;E.pending+=f,E.requests[P]={resolve:R,reject:M},E.object.postMessage({id:P,count:f,size:_,source:y,mode:v,filter:w},[y.buffer])})}function m(f){var _=f.data;if(!_.id)return self.close();self.ready.then(function(x){try{var v=new Uint8Array(_.count*_.size);c(x,x.exports[_.mode],v,_.count,_.size,_.source,x.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:_.id,count:_.count,action:"reject",value:w})}})}return{ready:r,supported:!0,useWorkers:function(f){u(f)},decodeVertexBuffer:function(f,_,x,v,w){c(s,s.exports.meshopt_decodeVertexBuffer,f,_,x,v,s.exports[l[w]])},decodeIndexBuffer:function(f,_,x,v){c(s,s.exports.meshopt_decodeIndexBuffer,f,_,x,v)},decodeIndexSequence:function(f,_,x,v){c(s,s.exports.meshopt_decodeIndexSequence,f,_,x,v)},decodeGltfBuffer:function(f,_,x,v,w,E){c(s,s.exports[d[w]],f,_,x,v,s.exports[l[E]])},decodeGltfBufferAsync:function(f,_,x,v,w){return h.length>0?g(f,_,x,d[v],l[w]):r.then(function(){var E=new Uint8Array(f*_);return c(s,s.exports[d[v]],E,f,_,x,s.exports[l[w]]),E})}}})();(function(){var a="b9H79Tebbbe9Hk9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gvuuuuue999Gquuuuuuu99uueu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9GiuuueuizsdilvoirwDbqqbeqlve9Weiiviebeoweuecj:Pdkr:Tewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bl8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bvQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7boX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2Wbra9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbwl79IV9RbDDwebcekdmxq;UMesdbk:kfvKue99euY99Qu8Jjjjjbc;W;qb9Rgs8Kjjjjbcbhzascxfcbc;Kbz:ljjjb8AdnabaeSmbabaeadcdtz:kjjjb8AkdnamcdGTmbalcrfci4gHcbyd;S1jjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhAcbhlcbhednadTmbcbhlabheadhHinaAaeydbgOci4fgCaCRbbgCceaOcrGgOtV86bbaCcu7aO4ceGalfhlaeclfheaHcufgHmbkcualcdtalcFFFFi0Ehekaecbyd;S1jjbHjjjjbbhzascxfasyd2gecdtfazBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;S1jjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhQdnadTmbaecufhCcbhLinabaXcdtfgKydbgAc:v;t;h;Ev2hOcbhedndninaQaOaCGgOcdtfgYydbgHcuSmeazaHcdtfydbaASmdaecefgeaOfhOaeaC9nmbxdkkazaLcdtfaABdbaYaLBdbaLhHaLcefhLkaKaHBdbaXcefgXad9hmbkkaQcbyd;O1jjbH:bjjjbbasasyd2cufBd2kcualcefgecdtaecFFFFi0Ecbyd;S1jjbHjjjjbbh8Aascxfasyd2gecdtfa8ABdbasa8ABdlasaecefBd2cuadcitadcFFFFe0Ecbyd;S1jjbHjjjjbbhEascxfasyd2gecdtfaEBdbasaEBdwasaecefBd2asclfabadalcbz:cjjjbcualcdtg3alcFFFFi0Eg5cbyd;S1jjbHjjjjbbhQascxfasyd2gecdtfaQBdbasaecefBd2a5cbyd;S1jjbHjjjjbbh8Eascxfasyd2gecdtfa8EBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhLcuaecdtgOaecFFFFi0Ecbyd;S1jjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhXdnalTmbavcd4hCaecufhHinaLhednazTmbazaLcdtfydbhekaiaeaC2cdtfgeydlgOcH4aO7c:F:b:DD2aeydbgOcH4aO7c;D;O:B8J27aeydwgecH4ae7c:3F;N8N27aHGheaLcdth8FdndndndndnazTmbaza8FfhKcbhOinaXaecdtfgYydbgAcuSmlaiazaAcdtfydbaC2cdtfaiaKydbaC2cdtfcxz:ojjjbTmiaOcefgOaefaHGheaOaH9nmbxdkkaiaLaC2cdtfhKcbhOinaXaecdtfgYydbgAcuSmiaiaAaC2cdtfaKcxz:ojjjbTmdaOcefgOaefaHGheaOaH9nmbkkcbhYkaYydbgecu9hmekaYaLBdbaLhekaQa8FfaeBdbaLcefgLal9hmbkcbhea8EhHinaHaeBdbaHclfhHalaecefge9hmbkcbheaQhHa8EhOindnaeaHydbgCSmbaOa8EaCcdtfgCydbBdbaCaeBdbkaHclfhHaOclfhOalaecefge9hmbkkcbhaaXcbyd;O1jjbH:bjjjbbasasyd2cufBd2alcbyd;S1jjbHjjjjbbhXascxfasyd2gecdtfaXBdbasaecefBd2a5cbyd;S1jjbHjjjjbbheascxfasyd2gHcdtfaeBdbasaHcefBd2a5cbyd;S1jjbHjjjjbbhHascxfasyd2gOcdtfaHBdbasaOcefBd2aecFea3z:ljjjbhhaHcFea3z:ljjjbhgdnalTmbaEcwfh8Jindna8AaagOcefgacdtfydbgCa8AaOcdtgefydbgHSmbaCaH9Rh8FaEaHcitfh3agaefh8KahaefhLcbhAindndna3aAcitfydbgYaO9hmbaLaOBdba8KaOBdbxekdna8AaYcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgCfydbaOSmeaHae9Rh8Maecu7aHfhKa8JaCfhHcbheinaKaeSmeaecefheaHydbhCaHcwfhHaCaO9hmbkaea8M6mekaga8LfgeaOaYaeydbcuSEBdbaLaYaOaLydbcuSEBdbkaAcefgAa8F9hmbkkaaal9hmbkaQhHa8EhOaghCahhAcbheindndnaeaHydbgY9hmbdnaeaOydbgY9hmbaAydbhYdnaCydbgKcu9hmbaYcu9hmbaXaefcb86bbxikaXaefhLdnaeaKSmbaeaYSmbaLce86bbxikaLcl86bbxdkdnaea8EaYcdtgKfydb9hmbdnaCydbgLcuSmbaeaLSmbaAydbg8FcuSmbaea8FSmbagaKfydbg3cuSmba3aYSmbahaKfydbgKcuSmbaKaYSmbdnaQaLcdtfydbgYaQaKcdtfydb9hmbaYaQa8FcdtfydbgKSmbaKaQa3cdtfydb9hmbaXaefcd86bbxlkaXaefcl86bbxikaXaefcl86bbxdkaXaefcl86bbxekaXaefaXaYfRbb86bbkaHclfhHaOclfhOaCclfhCaAclfhAalaecefge9hmbkdnaqTmbdndnazTmbazheaQhHalhOindnaqaeydbfRbbTmbaXaHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaQhealhHindnaqRbbTmbaXaeydbfcl86bbkaqcefhqaeclfheaHcufgHmbkkaQhealhOaXhHindnaXaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmbaXhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcualcx2alc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbhaascxfasyd2gecdtfaaBdbasaecefBd2aaaialavazz:djjjbh8NdndnaDmbcbhycbh8Jxekcbh8JawhecbhHindnaeIdbJbbbb9ETmbasc;Wbfa8JcdtfaHBdba8Jcefh8JkaeclfheaDaHcefgH9hmbkcua8Jal2gecdtaecFFFFi0Ecbyd;S1jjbHjjjjbbhyascxfasyd2gecdtfayBdbasaecefBd2alTmba8JTmbarcd4hLdnazTmba8JcdthicbhYayhKinaoazaYcdtfydbaL2cdtfhAasc;WbfheaKhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKaifhKaYcefgYal9hmbxdkka8JcdthicbhYayhKinaoaYaL2cdtfhAasc;WbfheaKhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKaifhKaYcefgYal9hmbkkcualc8S2gHalc;D;O;f8U0EgCcbyd;S1jjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhqdndndndna8JTmbaCcbyd;S1jjbHjjjjbbhvascxfasyd2gecdtfavBdbcehOasaecefBd2avcbaHz:ljjjb8Acua8Jal2gecltgHaecFFFFb0Ecbyd;S1jjbHjjjjbbhrascxfasyd2gecdtfarBdbasaecefBd2arcbaHz:ljjjb8AadmexikcbhvadTmecbhrkcbhAabhHindnaaaHclfydbgYcx2fgeIdbaaaHydbgKcx2fgOIdbg8P:tgIaaaHcwfydbgLcx2fgCIdlaOIdlg8R:tg8SNaCIdba8P:tgRaeIdla8R:tg8UN:tg8Va8VNa8UaCIdwaOIdwg8W:tg8XNa8SaeIdwa8W:tg8UN:tg8Sa8SNa8UaRNa8XaIN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaQaKcdtfydbc8S2fgea8SaR:rgRa8SNNg8UaeIdbMUdbaeaIaRaINg8YNg8XaeIdlMUdlaea8VaRa8VNg8ZNg80aeIdwMUdwaea8Ya8SNg8YaeIdxMUdxaea8Za8SNg81aeIdzMUdzaea8ZaINg8ZaeIdCMUdCaea8SaRa8Va8WNa8Sa8PNa8RaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaYcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaLcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaHcxfhHaAcifgAad6mbkcbhiabhKinabaicdtfhYcbhHinaXaYaHc:G1jjbfydbcdtfydbgOfRbbhedndnaXaKaHfydbgCfRbbgAc99fcFeGcpe0mbaeceSmbaecd9hmekdnaAcufcFeGce0mbahaCcdtfydbaO9hmekdnaecufcFeGce0mbagaOcdtfydbaC9hmekdnaAcv2aefcj1jjbfRbbTmbaQaOcdtfydbaQaCcdtfydb0mekJbbacJbbacJbbjZaeceSEaAceSEh8ZdnaaaYaHc:K1jjbfydbcdtfydbcx2fgeIdwaaaCcx2fgAIdwg8R:tg8VaaaOcx2fgLIdwa8R:tg8Sa8SNaLIdbaAIdbg8W:tgIaINaLIdlaAIdlg8U:tgRaRNMMg8PNa8Va8SNaeIdba8W:tg80aINaRaeIdla8U:tg8YNMMg8Xa8SN:tg8Va8VNa80a8PNa8XaIN:tg8Sa8SNa8Ya8PNa8XaRN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaQaCcdtfydbc8S2fgea8Sa8Za8P:rNgRa8SNNg8XaeIdbMUdbaeaIaRaINg8ZNg80aeIdlMUdlaea8VaRa8VNg8PNg8YaeIdwMUdwaea8Za8SNg8ZaeIdxMUdxaea8Pa8SNg81aeIdzMUdzaea8PaINgBaeIdCMUdCaea8SaRa8Va8RNa8Sa8WNa8UaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaOcdtfydbc8S2fgea8XaeIdbMUdbaea80aeIdlMUdlaea8YaeIdwMUdwaea8ZaeIdxMUdxaea81aeIdzMUdzaeaBaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdykaHclfgHcx9hmbkaKcxfhKaicifgiad6mbkdna8JTmbcbhKinJbbbbh8WaaabaKcdtfgeclfydbgLcx2fgHIdwaaaeydbgicx2fgOIdwg8Y:tgIaINaHIdbaOIdbg81:tg8Va8VNaHIdlaOIdlgB:tgRaRNMMg8Zaaaecwfydbg8Fcx2fgeIdwa8Y:tg8PNaIaIa8PNa8VaeIdba81:tg8RNaRaeIdlaB:tg8UNMMg8SN:tJbbbbJbbjZa8Za8Pa8PNa8Ra8RNa8Ua8UNMMg80Na8Sa8SN:tg8X:va8XJbbbb9BEg8XNh83a80aINa8Pa8SN:ta8XNhUa8Za8UNaRa8SN:ta8XNh85a80aRNa8Ua8SN:ta8XNh86a8Za8RNa8Va8SN:ta8XNh87a80a8VNa8Ra8SN:ta8XNh88a8Va8UNa8RaRN:tg8Sa8SNaRa8PNa8UaIN:tg8Sa8SNaIa8RNa8Pa8VN:tg8Sa8SNMM:rJbbbZNh8Sayaia8J2g3cdtfhHaya8Fa8J2gwcdtfhOayaLa8J2g8LcdtfhCa8Y:mh89aB:mh8:a81:mhZcbhAa8JhYJbbbbh8UJbbbbh8XJbbbbh8ZJbbbbh80Jbbbbh8YJbbbbh81JbbbbhBJbbbbhnJbbbbhcinasc;WbfaAfgecwfa8SaUaCIdbaHIdbg8P:tgRNa83aOIdba8P:tg8RNMgINUdbaeclfa8Sa86aRNa85a8RNMg8VNUdbaea8Sa88aRNa87a8RNMgRNUdbaecxfa8Sa89aINa8:a8VNa8PaZaRNMMMg8PNUdba8SaIa8VNNa80Mh80a8SaIaRNNa8YMh8Ya8Sa8VaRNNa81Mh81a8Sa8Pa8PNNa8WMh8Wa8SaIa8PNNa8UMh8Ua8Sa8Va8PNNa8XMh8Xa8SaRa8PNNa8ZMh8Za8SaIaINNaBMhBa8Sa8Va8VNNanMhna8SaRaRNNacMhcaHclfhHaCclfhCaOclfhOaAczfhAaYcufgYmbkavaic8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyavaLc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyava8Fc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyara3cltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkara8LcltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkarawcltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkaKcifgKad6mbkkcbhOxekcehOcbhrkcbh8FdndnamcwGg9cmbJbbbbh8ZcbhJcbhocbhCxekcbhea5cbyd;S1jjbHjjjjbbhCascxfasyd2gHcdtfaCBdbasaHcefBd2dnalTmbaChHinaHaeBdbaHclfhHalaecefge9hmbkkdnaOmbcbhiinabaicdtfhLcbhKinaQaLaKcdtgec:G1jjbfydbcdtfydbcdtfydbhHdnaCaQaLaefydbcdtfydbgOcdtfgAydbgeaOSmbinaAaCaegOcdtfgYydbgeBdbaYhAaOae9hmbkkdnaCaHcdtfgAydbgeaHSmbinaAaCaegHcdtfgYydbgeBdbaYhAaHae9hmbkkdnaOaHSmbaCaOaHaOaH0EcdtfaOaHaOaH6EBdbkaKcefgKci9hmbkaicifgiad6mbkkcbhJdnalTmbcbhYindnaQaYcdtgefydbaY9hmbaYhHdnaCaefgKydbgeaYSmbaKhOinaOaCaegHcdtfgAydbgeBdbaAhOaHae9hmbkkaKaHBdbkaYcefgYal9hmbkcbheaQhOaChHcbhJindndnaeaOydbgA9hmbdnaeaHydbgA9hmbaHaJBdbaJcefhJxdkaHaCaAcdtfydbBdbxekaHaCaAcdtfydbBdbkaOclfhOaHclfhHalaecefge9hmbkkcuaJcltgeaJcjjjjiGEcbyd;S1jjbHjjjjbbhoascxfasyd2gHcdtfaoBdbasaHcefBd2aocbaez:ljjjbhAdnalTmbaChOaahealhYinaecwfIdbh8SaeclfIdbhIaAaOydbcltfgHaeIdbaHIdbMUdbaHclfgKaIaKIdbMUdbaHcwfgKa8SaKIdbMUdbaHcxfgHaHIdbJbbjZMUdbaOclfhOaecxfheaYcufgYmbkkdnaJTmbaAheaJhHinaecxfgOIdbh8SaOcbBdbaeaeIdbJbbbbJbbjZa8S:va8SJbbbb9BEg8SNUdbaeclfgOa8SaOIdbNUdbaecwfgOa8SaOIdbNUdbaeczfheaHcufgHmbkkdnalTmbaChOaahealhYinaAaOydbcltfgHcxfgKaecwfIdbaHcwfIdb:tg8Sa8SNaeIdbaHIdb:tg8Sa8SNaeclfIdbaHclfIdb:tg8Sa8SNMMg8SaKIdbgIaIa8S9DEUdbaOclfhOaecxfheaYcufgYmbkkdnaJmbcbhJJFFuuh8ZxekaAcxfheaAhHaJhOinaHaeIdbUdbaeczfheaHclfhHaOcufgOmbkJFFuuh8ZaAheaJhHinaeIdbg8Sa8Za8Za8S9EEh8ZaeclfheaHcufgHmbkkasydlh9ednalTmba9eclfhea9eydbhAaXhHalhYcbhOincbaeydbgKaA9RaHRbbcpeGEaOfhOaHcefhHaeclfheaKhAaYcufgYmbkaOce4h8Fkcuada8F9RcifgTcx2aTc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbhDascxfasyd2gecdtfaDBdbasaecefBd2cuaTcdtaTcFFFFi0Ecbyd;S1jjbHjjjjbbhSascxfasyd2gecdtfaSBdbasaecefBd2a5cbyd;S1jjbHjjjjbbh8Mascxfasyd2gecdtfa8MBdbasaecefBd2alcbyd;S1jjbHjjjjbbh9hascxfasyd2gecdtfa9hBdbasaecefBd2axaxNa8NJbbjZamclGEg83a83N:vhcJbbbbhndnadak9nmbdnaTci6mba8Jclth9iaDcwfh6JbbbbhBJbbbbhninasclfabadalaQz:cjjjbabh8FcbhEcbh5inaba5cdtfh3cbheindnaQa8FaefydbgOcdtgifydbgYaQa3aec:W1jjbfydbcdtfydbgHcdtgwfydbgKSmbaXaHfRbbgLcv2aXaOfRbbgAfc;a1jjbfRbbg8AaAcv2aLfg8Lc;a1jjbfRbbg8KVcFeGTmbdnaKaY9nmba8Lcj1jjbfRbbcFeGmekaAcufhYdnaAaL9hmbaYcFeGce0mbahaifydbaH9hmekdndnaAclSmbaLcl9hmekdnaYcFeGce0mbahaifydbaH9hmdkaLcufcFeGce0mbagawfydbaO9hmekaDaEcx2fgAaHaOa8KcFeGgYEBdlaAaOaHaYEBdbaAaYa8AGcb9hBdwaEcefhEkaeclfgecx9hmbkdna5cifg5ad9pmba8Fcxfh8FaEcifaT9nmekkaETmdcbhiinJbbbbJbbjZaqaQaDaicx2fgAydlgKaAydbgYaAydwgHEgLcdtfydbc8S2fgeIdyg8S:va8SJbbbb9BEaeIdwaaaYaKaHEg8Fcx2fgHIdwgRNaeIdzaHIdbg8PNaeIdaMg8Sa8SMMaRNaeIdlaHIdlg8RNaeIdCaRNaeId3Mg8Sa8SMMa8RNaeIdba8PNaeIdxa8RNaeIdKMg8Sa8SMMa8PNaeId8KMMM:lNh80JbbbbJbbjZaqaQaYcdtfydbc8S2fgeIdyg8S:va8SJbbbb9BEaeIdwaaaKcx2fgHIdwg8VNaeIdzaHIdbg8WNaeIdaMg8Sa8SMMa8VNaeIdlaHIdlg8UNaeIdCa8VNaeId3Mg8Sa8SMMa8UNaeIdba8WNaeIdxa8UNaeIdKMg8Sa8SMMa8WNaeId8KMMM:lNh8YaAcwfh3aAclfhwdna8JTmbavaYc8S2fgOIdwa8VNaOIdza8WNaOIdaMg8Sa8SMMa8VNaOIdla8UNaOIdCa8VNaOId3Mg8Sa8SMMa8UNaOIdba8WNaOIdxa8UNaOIdKMg8Sa8SMMa8WNaOId8KMMMh8SayaKa8J2cdtfhHaraYa8J2cltfheaOIdyh8Xa8JhOinaHIdbgIaIa8XNaecxfIdba8VaecwfIdbNa8WaeIdbNa8UaeclfIdbNMMMgIaIM:tNa8SMh8SaHclfhHaeczfheaOcufgOmbkavaLc8S2fgOIdwaRNaOIdza8PNaOIdaMgIaIMMaRNaOIdla8RNaOIdCaRNaOId3MgIaIMMa8RNaOIdba8PNaOIdxa8RNaOIdKMgIaIMMa8PNaOId8KMMMhIaya8Fa8J2cdtfhHaraLa8J2cltfheaOIdyh8Wa8JhOinaHIdbg8Va8Va8WNaecxfIdbaRaecwfIdbNa8PaeIdbNa8RaeclfIdbNMMMg8Va8VM:tNaIMhIaHclfhHaeczfheaOcufgOmbka80aI:lMh80a8Ya8S:lMh8YkawaKa8Fa8Ya809FgeEBdbaAaYaLaeEBdba3a8Ya80aeEUdbaicefgiaE9hmbkasc;Wbfcbcj;qbz:ljjjb8Aa6heaEhHinasc;WbfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinasc;WbfaefgOydbhAaOaHBdbaAaHfhHaeclfgecj;qb9hmbkcbhea6hHinasc;WbfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdbaSaOcdtfaeBdbaHcxfhHaEaecefge9hmbkadak9RgOci9Uh9kdnalTmbcbhea8MhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh0a9hcbalz:ljjjbh9maOcO9Uh9na9kce4h9oasydwh9pcbh8KcbhwdninaDaSawcdtfydbcx2fg3Idwg8Sac9Emea8Ka9k9pmeJFFuuhIdna9oaE9pmbaDaSa9ocdtfydbcx2fIdwJbb;aZNhIkdna8SaI9ETmba8San9ETmba8Ka9n0mdkdna9maQa3ydlgicdtg9qfydbgAfg9rRbba9maQa3ydbgLcdtg9sfydbgHfg9tRbbVmbaXaLfRbbh9udna9eaHcdtfgeclfydbgOaeydbgeSmbaOae9RhKa9paecitfheaaaAcx2fg8Lcwfh5a8Lclfh9vaaaHcx2fg8Acwfh9wa8Aclfh9xcbhHceh8Fdnindna8MaeydbcdtfydbgOaASmba8MaeclfydbcdtfydbgYaASmbaOaYSmbaaaYcx2fgYIdbaaaOcx2fgOIdbg8V:tg8Sa9xIdbaOIdlgR:tg8WNa8AIdba8V:tg8UaYIdlaR:tgIN:tg8Pa8Sa9vIdbaR:tg8XNa8LIdba8V:tg80aIN:tgRNaIa9wIdbaOIdwg8R:tg8YNa8WaYIdwa8R:tg8VN:tg8WaIa5Idba8R:tg81Na8Xa8VN:tgINa8Va8UNa8Ya8SN:tg8Ra8Va80Na81a8SN:tg8SNMMa8Pa8PNa8Wa8WNa8Ra8RNMMaRaRNaIaINa8Sa8SNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaK6h8FaKaH9hmbkka8FceGTmba9ocefh9oxeka3cwfhHdndndndna9uc9:fPdebdkaLheina8MaecdtgefaiBdba8EaefydbgeaL9hmbxikkdnagahaha9sfydbaiSEa8Ea9sfydbgLcdtfydbgecu9hmba8Ea9qfydbheka8Ma9sfaiBdbaehika8MaLcdtfaiBdbka9tce86bba9rce86bbaHIdbg8Sanana8S9DEhna0cefh0cecda9uceSEa8Kfh8KkawcefgwaE9hmbkka0TmddnalTmbcbhKcbhiindna8MaicdtgefydbgOaiSmbaQaOcdtfydbh8FdnaiaQaefydb9hg3mbaqa8Fc8S2fgeaqaic8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyka8JTmbavaOc8S2fgeavaic8S2gwfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9iaO2hLarhHa8JhAinaHaLfgeaHaKfgOIdbaeIdbMUdbaeclfgYaOclfIdbaYIdbMUdbaecwfgYaOcwfIdbaYIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbka3mbJbbbbJbbjZaqawfgeIdyg8S:va8SJbbbb9BEaeIdwaaa8Fcx2fgHIdwg8SNaeIdzaHIdbgINaeIdaMg8Va8VMMa8SNaeIdlaHIdlg8VNaeIdCa8SNaeId3Mg8Sa8SMMa8VNaeIdbaINaeIdxa8VNaeIdKMg8Sa8SMMaINaeId8KMMM:lNg8SaBaBa8S9DEhBkaKa9ifhKaicefgial9hmbkcbhHahheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOahaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHagheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOagaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkkaBana8JEhBcbhYabhecbhKindna8MaeydbcdtfydbgHa8MaeclfydbcdtfydbgOSmbaHa8MaecwfydbcdtfydbgASmbaOaASmbabaYcdtfgLaHBdbaLcwfaABdbaLclfaOBdbaYcifhYkaecxfheaKcifgKad6mbkdndna9cTmbaYak9nmba8ZaB9FTmbcbhdabhecbhHindnaoaCaeydbgOcdtfydbcdtfIdbaB9ETmbabadcdtfgAaOBdbaAclfaeclfydbBdbaAcwfaecwfydbBdbadcifhdkaecxfheaHcifgHaY6mbkJFFuuh8ZaJTmeaoheaJhHJFFuuh8SinaeIdbgIa8Sa8SaI9EEg8Va8SaIaB9EgOEh8Sa8Va8ZaOEh8ZaeclfheaHcufgHmbxdkkaYhdkadak0mbxdkkasclfabadalaQz:cjjjbkdndnadak0mbadhOxekdna9cmbadhOxekdna8Zac9FmbadhOxekina8ZJbb;aZNg8Saca8Sac9DEh8VJbbbbh8SdnaJTmbaoheaJhHinaeIdbgIa8SaIa8V9FEa8SaIa8S9EEh8SaeclfheaHcufgHmbkkcbhOabhecbhHindnaoaCaeydbgAcdtfydbcdtfIdba8V9ETmbabaOcdtfgYaABdbaYclfaeclfydbBdbaYcwfaecwfydbBdbaOcifhOkaecxfheaHcifgHad6mbkJFFuuh8ZdnaJTmbaoheaJhHJFFuuhIinaeIdbgRaIaIaR9EEg8PaIaRa8V9EgAEhIa8Pa8ZaAEh8ZaeclfheaHcufgHmbkkdnaOad9hmbadhOxdka8Sanana8S9DEhnaOak9nmeaOhda8Zac9FmbkkdnamcjjjjlGTmbazmbaOTmbcbhQabheinaXaeydbgAfRbbc3thKaecwfgLydbhHdndnahaAcdtg8FfydbaeclfgiydbgCSmbcbhYagaCcdtfydbaA9hmekcjjjj94hYkaeaKaYVaAVBdbaXaCfRbbc3thKdndnahaCcdtfydbaHSmbcbhYagaHcdtfydbaC9hmekcjjjj94hYkaiaKaYVaCVBdbaXaHfRbbc3thYdndnahaHcdtfydbaASmbcbhCaga8FfydbaH9hmekcjjjj94hCkaLaYaCVaHVBdbaecxfheaQcifgQaO6mbkkdnazTmbaOTmbaOheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa83an:rNUdbkasyd2gecdtascxffc98fhHdninaeTmeaHydbcbyd;O1jjbH:bjjjbbaHc98fhHaecufhexbkkasc;W;qbf8KjjjjbaOk;Yieouabydlhvabydbclfcbaicdtz:ljjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk;Podvuv998Jjjjjbca9RgvcFFF;7rBd3av9cFFF;7;3FF:;Fb83dCavcFFF97Bdzav9cFFF;7FFF:;u83dwdnadTmbaicd4hodnabmbdnalTmbcbhrinaealarcdtfydbao2cdtfhwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxikkaocdthrcbhwincbhiinavcCfaifgDaeaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkaearfheawcefgwad9hmbxdkkdnalTmbcbhrinabarcx2fgiaealarcdtfydbao2cdtfgwIdbUdbaiawIdlUdlaiawIdwUdwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxdkkaocdthlcbhraehwinabarcx2fgiaearao2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkawalfhwarcefgrad9hmbkkJbbbbavIdwavIdCgk:tgqaqJbbbb9DEgqavIdxavIdKgx:tgmamaq9DEgqavIdzavId3gm:tgPaPaq9DEhPdnabTmbadTmbJbbbbJbbjZaP:vaPJbbbb9BEhqinabaqabIdbak:tNUdbabclfgvaqavIdbax:tNUdbabcwfgvaqavIdbam:tNUdbabcxfhbadcufgdmbkkaPk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbk:nCoDud99rue99lul998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:ljjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbgqBdxawceBd2aqaeadaicbz:djjjb8AawcuadcdtadcFFFFi0Egkcbyd;S1jjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd;S1jjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhmcbhCadhXcbhQinaChLaeamgKcufaeaK9iEaPgDcefaeaD9kEhYdndnadTmbaYcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbh5cbh8Eindna3axa8EcdtfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbaeaCSmbcehiina3amaifaAGgmcdtfgEydbgecuSmeaicefhiaeaC9hmbkkaEaCBdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:ljjjb8Acbh5kaDaYa5ar0giEhPaLa5aiEhCdna5arSmbaYaKaiEgmaP9Rcd9imbdndnaQcl0mbdnaX:ZgOaL:Zg8A:taY:Yg8FaD:Y:tgaa8FaK:Y:tgha5:ZggaH:tNNNaOaH:tahNa8Aag:tNa8AaH:taaNagaO:tNM:va8FMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPamfcd9Theka5aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd;S1jjbHjjjjbbg8EBdKawclBd2aPcuf:Yh8AdndnadTmbaqhiaxheadhmindndnaiIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbhDcbh5inaxa5cdtgYfydbgCcm4aC7c:v;t;h;Ev2gics4ai7hecbhidndnina3aeaAGgmcdtfgEydbgecuSmednaxaecdtgEfydbaCSmbaicefgiamfheaiaA9nmekka8EaEfydbhixekaEa5BdbaDhiaDcefhDka8EaYfaiBdba5cefg5ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:ljjjb8AcbhDcbhekawaecbyd;S1jjbHjjjjbbgeBd3awcvBd2aecbaiz:ljjjbhEavcd4hxdnadTmbdnalTmbaxcdth3a8EhCalheaqhmadhAinaEaCydbc32fgiamIdbaiIdbMUdbaiamclfIdbaiIdlMUdlaiamcwfIdbaiIdwMUdwaiaeIdbaiIdxMUdxaiaeclfIdbaiIdzMUdzaiaecwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaCclfhCaea3fheamcxfhmaAcufgAmbxdkka8EhmaqheadhCinaEamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaCcufgCmbkkdnaDTmbaEhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhCawcuaDcdtgYaDcFFFFi0Egicbyd;S1jjbHjjjjbbgeBdaawcoBd2awaicbyd;S1jjbHjjjjbbg3Bd8KaecFeaYz:ljjjbh5dnadTmbJbbjZJbbjZa8A:vaPceSEaoNgOaONh8Aaxcdthxalheina8Aaec;C1jjbalEgmIdwaEa8EydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgmydbcuSmba3aifIdbaO9ETmekamaCBdba3aifaOUdbka8Eclfh8EaeaxfheaqcxfhqadaCcefgC9hmbkkaba5aYz:kjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd;O1jjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Odieui99iu8Jjjjjbca9RgicFFF;7rBd3ai9cFFF;7;3FF:;Fb83dCaicFFF97Bdzai9cFFF;7FFF:;u83dwdndnaembJbbjFhlJbbjFhvJbbjFhoxekadcd4cdthrcbhwincbhdinaicCfadfgDabadfIdbglaDIdbgvaval9EEUdbaicwfadfgDalaDIdbgvaval9DEUdbadclfgdcx9hmbkabarfhbawcefgwae9hmbkaiIdzaiId3:thoaiIdxaiIdK:thvaiIdwaiIdC:thlkJbbbbalalJbbbb9DEglavaval9DEglaoaoal9DEk9DeeuabcFeaicdtz:ljjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk9teiucbcbyd;W1jjbgeabcifc98GfgbBd;W1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;W1jjbgeabcrfc94GfgbBd;W1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd;W1jjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd;W1jjbfgdBd;W1jjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk:bedbcjwk9Oeeebeebebbeeebebbbbbebebbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbbbbbbbbbbc;OwkxebbbdbbbjNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(u){t=u.instance,t.exports.__wasm_call_ctors()});function i(u){for(var g=new Uint8Array(u.length),m=0;m<u.length;++m){var f=u.charCodeAt(m);g[m]=f>96?f-97:f>64?f-39:f+4}for(var _=0,m=0;m<u.length;++m)g[_++]=g[m]<60?e[g[m]]:(g[m]-60)*64+g[++m];return g.buffer.slice(0,_)}function s(u){if(!u)throw new Error("Assertion failed")}function r(u){return new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}function o(u,g,m){var f=t.exports.sbrk,_=f(g.length*4),x=f(m*4),v=new Uint8Array(t.exports.memory.buffer),w=r(g);v.set(w,_);var E=u(x,_,g.length,m);v=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(m);new Uint8Array(T.buffer).set(v.subarray(x,x+m*4)),w.set(v.subarray(_,_+g.length*4)),f(_-f(0));for(var R=0;R<g.length;++R)g[R]=T[g[R]];return[T,E]}function c(u){for(var g=0,m=0;m<u.length;++m){var f=u[m];g=g<f?f:g}return g}function l(u,g,m,f,_,x,v,w,E){var T=t.exports.sbrk,R=T(4),M=T(m*4),y=T(_*x),P=T(m*4),L=new Uint8Array(t.exports.memory.buffer);L.set(r(f),y),L.set(r(g),P);var F=u(M,P,m,y,_,x,v,w,E,R);L=new Uint8Array(t.exports.memory.buffer);var G=new Uint32Array(F);r(G).set(L.subarray(M,M+F*4));var W=new Float32Array(1);return r(W).set(L.subarray(R,R+4)),T(R-T(0)),[G,W[0]]}function d(u,g,m,f,_,x,v,w,E,T,R,M,y){var P=t.exports.sbrk,L=P(4),F=P(m*4),G=P(_*x),W=P(_*w),U=P(E.length*4),H=P(m*4),D=T?P(_):0,J=new Uint8Array(t.exports.memory.buffer);J.set(r(f),G),J.set(r(v),W),J.set(r(E),U),J.set(r(g),H),T&&J.set(r(T),D);var Y=u(F,H,m,G,_,x,W,w,U,E.length,D,R,M,y,L);J=new Uint8Array(t.exports.memory.buffer);var ae=new Uint32Array(Y);r(ae).set(J.subarray(F,F+Y*4));var be=new Float32Array(1);return r(be).set(J.subarray(L,L+4)),P(L-P(0)),[ae,be[0]]}function h(u,g,m,f){var _=t.exports.sbrk,x=_(m*f),v=new Uint8Array(t.exports.memory.buffer);v.set(r(g),x);var w=u(x,m,f);return _(x-_(0)),w}function p(u,g,m,f,_,x,v,w){var E=t.exports.sbrk,T=E(w*4),R=E(m*f),M=E(m*x),y=new Uint8Array(t.exports.memory.buffer);y.set(r(g),R),_&&y.set(r(_),M);var P=u(T,R,m,f,M,x,v,w);y=new Uint8Array(t.exports.memory.buffer);var L=new Uint32Array(P);return r(L).set(y.subarray(T,T+P*4)),E(T-E(0)),L}var b={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,_InternalDebug:1<<30};return{ready:n,supported:!0,useExperimentalFeatures:!1,compactMesh:function(u){s(u instanceof Uint32Array||u instanceof Int32Array||u instanceof Uint16Array||u instanceof Int16Array),s(u.length%3==0);var g=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u);return o(t.exports.meshopt_optimizeVertexFetchRemap,g,c(u)+1)},simplify:function(u,g,m,f,_,x){s(u instanceof Uint32Array||u instanceof Int32Array||u instanceof Uint16Array||u instanceof Int16Array),s(u.length%3==0),s(g instanceof Float32Array),s(g.length%m==0),s(m>=3),s(f>=0&&f<=u.length),s(f%3==0),s(_>=0);for(var v=0,w=0;w<(x?x.length:0);++w)s(x[w]in b),s(this.useExperimentalFeatures||x[w]!="Prune"),v|=b[x[w]];var E=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u),T=l(t.exports.meshopt_simplify,E,u.length,g,g.length/m,m*4,f,_,v);return T[0]=u instanceof Uint32Array?T[0]:new u.constructor(T[0]),T},simplifyWithAttributes:function(u,g,m,f,_,x,v,w,E,T){s(this.useExperimentalFeatures),s(u instanceof Uint32Array||u instanceof Int32Array||u instanceof Uint16Array||u instanceof Int16Array),s(u.length%3==0),s(g instanceof Float32Array),s(g.length%m==0),s(m>=3),s(f instanceof Float32Array),s(f.length%_==0),s(_>=0),s(v==null||v instanceof Uint8Array),s(v==null||v.length==g.length/m),s(w>=0&&w<=u.length),s(w%3==0),s(E>=0),s(Array.isArray(x)),s(_>=x.length),s(x.length<=32);for(var R=0;R<x.length;++R)s(x[R]>=0);for(var M=0,R=0;R<(T?T.length:0);++R)s(T[R]in b),M|=b[T[R]];var y=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u),P=d(t.exports.meshopt_simplifyWithAttributes,y,u.length,g,g.length/m,m*4,f,_*4,new Float32Array(x),v?new Uint8Array(v):null,w,E,M);return P[0]=u instanceof Uint32Array?P[0]:new u.constructor(P[0]),P},getScale:function(u,g){return s(u instanceof Float32Array),s(u.length%g==0),s(g>=3),h(t.exports.meshopt_simplifyScale,u,u.length/g,g*4)},simplifyPoints:function(u,g,m,f,_,x){return s(this.useExperimentalFeatures),s(u instanceof Float32Array),s(u.length%g==0),s(g>=3),s(m>=0&&m<=u.length/g),f?(s(f instanceof Float32Array),s(f.length%_==0),s(_>=3),s(u.length/g==f.length/_),p(t.exports.meshopt_simplifyPoints,u,u.length/g,g*4,f,_*4,x,m)):p(t.exports.meshopt_simplifyPoints,u,u.length/g,g*4,void 0,0,0,m)}}})();(function(){var a="b9H79Tebbbefx9Geueu9Geub9Gbb9Giuuueu9Gkuuuuuuuuuu99eu9Gvuuuuueu9Gkuuuuuuuuu9999eu9Gruuuuuuub9Gkuuuuuuuuuuueu9Gouuuuuub9Giuuub9GluuuubiOHdilvorwDqrkbiibeilve9Weiiviebeoweuec:q:Odkr:Yewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeX9TW79O9V9Wt9F9I919P29K9nW79O2Wt7bd39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7br39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bDL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2Wtbql79IV9RbkDwebcekdsPq;L9kHdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:oAlPue99eux998Jjjjjbc:We9Rgk8Kjjjjbakc;mbfcbc;Kbz:njjjb8AakcuaocdtgxaocFFFFi0Egmcbyd:e1jjbHjjjjbbgPBd9makceBd:SeakaPBdnakamcbyd:e1jjbHjjjjbbgsBd9qakcdBd:SeakasBd9eakcualcdtalcFFFFi0Ecbyd:e1jjbHjjjjbbgzBd9uakazBd9iakciBd:SeaPcbaxz:njjjbhHalci9UhOdnalTmbaihPalhAinaHaPydbcdtfgCaCydbcefBdbaPclfhPaAcufgAmbkkdnaoTmbcbhPashAaHhCaohXinaAaPBdbaAclfhAaCydbaPfhPaCclfhCaXcufgXmbkkdnalci6mbcbhPaihAinaAcwfydbhCaAclfydbhXasaAydbcdtfgQaQydbgQcefBdbazaQcdtfaPBdbasaXcdtfgXaXydbgXcefBdbazaXcdtfaPBdbasaCcdtfgCaCydbgCcefBdbazaCcdtfaPBdbaAcxfhAaOaPcefgP9hmbkkdnaoTmbaHhAashPaohCinaPaPydbaAydb9RBdbaAclfhAaPclfhPaCcufgCmbkkakamcbyd:e1jjbHjjjjbbgPBd9yakclBd:SeaPaHaxz:mjjjbhmakaOcbyd:e1jjbHjjjjbbgPBd9CakcvBd:SeaPcbaOz:njjjbhLakcuaOcK2alcjjjjd0Ecbyd:e1jjbHjjjjbbgKBd9GakcoBd:SeJbbbbhYdnalci6g8Ambarcd4hxaihAaKhPaOhrJbbbbhEinavaAclfydbax2cdtfgCIdlh3avaAydbax2cdtfgXIdlhYavaAcwfydbax2cdtfgQIdlh5aCIdwh8EaXIdwh8FaQIdwhaaPaCIdbghaXIdbggMaQIdbg8JMJbbnn:vUdbaPclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8KaCIdwh8LaXIdwh8MaPcxfa3aY:tg3aaa8F:tgaNa5aY:tg5a8Ea8F:tg8EN:tgYJbbbbJbbjZahag:tgha5Na8Jag:tgga3N:tg8Fa8FNaYaYNa8EagNaaahN:tgYaYNMM:rgg:vagJbbbb9BEg3NUdbaPczfaYa3NUdbaPcCfa8Fa3NUdbaPcwfa8Ka8Ma8LMMJbbnn:vUdbaEagMhEaAcxfhAaPcKfhParcufgrmbkaEaO:Z:vJbbbZNhYkakcuaOcdtalcFFFF970Ecbyd:e1jjbHjjjjbbgCBd9KakcrBd:SeaYaD:ZN:rhYdna8AmbcbhPaChAinaAaPBdbaAclfhAaOaPcefgP9hmbkkaYJbbbZNh8MakcuaOcltalcFFFFd0Ecbyd:e1jjbHjjjjbbg8ABd9OakcwBd:Secba8AaKaCaOz:djjjb8Aakaocbyd:e1jjbHjjjjbbgPBd2aPcFeaoz:njjjbhrakc8Wfcwf9cb83ibak9cb83i8WcbhPJbbbbhEJbbbbh5Jbbbbh8EJbbbbhYJbbbbh8FJbbbbhgcbhlinJbbbbh3dnaPTmbJbbjZaP:Z:vh3kaka8Ea3NgaUdaaka5a3NghUd3akaEa3Ng8JUdKJbbbbh3dnagagNaYaYNa8Fa8FNMMg8KJbbbb9BmbJbbjZa8K:r:vh3kakaga3NUd8Saka8Fa3NUdyakaYa3NUd8Kdndndnakyd8WgQakydUgAakcKfaeaiakc;abfaKamara8Maqz:ejjjbgCcuSmbdnaPaD9pmbaAaraiaCcx2fgXydbfRbbcFeSfaraXclfydbfRbbcFeSfaraXcwfydbfRbbcFeSfaw9nmdkaQaAcbaeaiakc;abfaKamara8MJbbbbz:ejjjbgCcu9hmekakaaUdCakahUdzaka8JUdxakcuBdwakcFFF;7rBdla8AcbaKaLakcxfakcwfakclfz:fjjjbakydwgCcuSmekdnakc8WfaiaCcx2fgOydbgPaOclfydbgAaOcwfydbgXarabaeadalawaDz:gjjjbTmbalcefhlJbbbbhEJbbbbh5Jbbbbh8EJbbbbhYJbbbbh8FJbbbbhgkamaPcdtfgPaPydbcufBdbamaAcdtfgPaPydbcufBdbamaXcdtfgPaPydbcufBdbcbhXinazasaOaXcdtfydbcdtgAfydbcdtfgxhPaHaAfgvydbgQhAdnaQTmbdninaPydbaCSmeaPclfhPaAcufgATmdxbkkaPaxaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbkaKaCcK2fgPIdbh3aPIdlhaaPIdwhhaPIdxh8JaPIdzh8KaPIdCh8LaLaCfce86bbaga8LMhga8Fa8KMh8FaYa8JMhYa8EahMh8Ea5aaMh5aEa3MhEakyd88hPxekkdnaPTmbdnakyd80gAaPci2fgCciGTmbadaCfcbaPaAcu7fciGcefz:njjjb8AkabalcltfgPak8Pi8W83dbaPcwfakc8Wfcwf8Pib83dbalcefhlkcahPdninaPc98Smeakc;mbfaPfydbcbydj1jjbH:bjjjbbaPc98fhPxbkkakc:Wef8Kjjjjbalk;3vivuv99lu8Jjjjjbca9Rgv8Kjjjjbdndnalcw0mbaiydbhoaeabcitfgralcdtcufBdlaraoBdbdnalcd6mbaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkkalabfhrxekcbhDavczfcwfcbBdbav9cb83izavcwfcbBdbav9cb83ibJbbjZhqJbbjZhkinadaiaDcdtfydbcK2fhwcbhrinavczfarfgoawarfIdbgxaoIdbgm:tgPakNamMgmUdbavarfgoaPaxam:tNaoIdbMUdbarclfgrcx9hmbkJbbjZaqJbbjZMgq:vhkaDcefgDal9hmbkcbhoadcbcecdavIdlgxavIdwgm9GEgravIdbgPam9GEaraPax9GEgscdtgrfhzavczfarfIdbhxaihralhwinaiaocdtfgDydbhHaDarydbgOBdbaraHBdbarclfhraoazaOcK2fIdbax9Dfhoawcufgwmbkaeabcitfhrdndnaocv6mbaoalc98f6mekaraiydbBdbaralcdtcufBdlaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkalabfhrxekaraxUdbaeabcitfgrarydlc98GasVBdlabcefaeadaiaoz:djjjbhwararydlciGawabcu7fcdtVBdlawaeadaiaocdtfalao9Rz:djjjbhrkavcaf8Kjjjjbark;Bloeue99vue99Due99dndnaembcuhkxekJbbjZaq:thxaiabcdtfhmavydbhPavydlhsavydwhzcbhHJFFuuhOcvhbcuhkindnaPamaHcdtfydbcdtgvfydbgATmbazasavfydbcdtfhiindndnawalaiydbgCcx2fgvclfydbgXfRbbcFeSawavydbgQfRbbcFeSfawavcwfydbgLfRbbcFeSfgKmbcbhvxekcehvaraQcdtfydbgYceSmbcehvaraXcdtfydbg8AceSmbcehvaraLcdtfydbgEceSmbdna8AcdSaYcdSfaEcdSfcd6mbaKcefhvxekaKcdfhvkdnavab9kmbdndnadTmbaoaCcK2fgQIdwadIdw:tg3a3NaQIdbadIdb:tg3a3NaQIdladIdl:tg3a3NMM:raD:vaxNJbbjZMJ9VO:d86JbbjZaQIdCadIdCNaQIdxadIdxNaQIdzadIdzNMMaqN:tg3a3J9VO:d869DENh3xekaraQcdtfydbaraXcdtfydbfaraLcdtfydbfc99f:Zh3kaCakavab6a3aO9DVgQEhkavabaQEhba3aOaQEhOkaiclfhiaAcufgAmbkkaHcefgHae9hmbkkakk;bddlue99dndndnabaecitfgrydlgwciGgDci9hmbarclfhqxekinabcbawcd4gwalaDcdtfIdbabaecitfIdb:tgkJbbbb9FEgDaecefgefadaialavaoz:fjjjbak:laoIdb9FTmdabaDaw7aefgecitfgrydlgwciGgDci9hmbkarclfhqkabaecitfhecuhbindnaiaeydbgDfRbbmbadaDcK2fgrIdwalIdw:tgkakNarIdbalIdb:tgkakNarIdlalIdl:tgkakNMM:rgkaoIdb9DTmbaoakUdbavaDBdbaqydbhwkaecwfheabcefgbawcd46mbkkk;yleoudnaladfgkRbbcFeSalaefgxRbbgmcFeSfabydwgPfalaifgsRbbcFeSfaD0abydxaq9pVgzce9hmbavawcltfgmab8Pdb83dbamcwfabcwfgm8Pdb83dbdndnamydbmbcbhqxekcbhDaohminalamabydbcdtfydbfcFe86bbamclfhmaDcefgDabydwgq6mbkkdnabydxglci2gDabydlgmfgPciGTmbaraPfcbalamcu7fciGcefz:njjjb8Aabydxci2hDabydlhmabydwhqkab9cb83dwababydbaqfBdbabaDcifc98GamfBdlaxRbbhmcbhPkdnamcFeGcFe9hmbaxaP86bbababydwgmcefBdwaoabydbcdtfamcdtfaeBdbkdnakRbbcFe9hmbakabydw86bbababydwgmcefBdwaoabydbcdtfamcdtfadBdbkdnasRbbcFe9hmbasabydw86bbababydwgmcefBdwaoabydbcdtfamcdtfaiBdbkarabydlfabydxci2faxRbb86bbarabydlfabydxci2fcefakRbb86bbarabydlfabydxci2fcdfasRbb86bbababydxcefBdxazk;Ckovud99euv99eul998Jjjjjbc:G;ae9Rgo8KjjjjbdndnadTmbavcd4hrcbhwcbhDindnaiaeclfydbar2cdtfgvIdbaiaeydbar2cdtfgqIdbgk:tgxaiaecwfydbar2cdtfgmIdlaqIdlgP:tgsNamIdbak:tgzavIdlaP:tgPN:tgkakNaPamIdwaqIdwgH:tgONasavIdwaH:tgHN:tgPaPNaHazNaOaxN:tgxaxNMM:rgsJbbbb9Bmbaoc:G:qefawcx2fgAakas:vUdwaAaxas:vUdlaAaPas:vUdbaocafawc8K2fgAaq8Pdb83dbaAav8Pdb83dxaAam8Pdb83dKaAcwfaqcwfydbBdbaAcCfavcwfydbBdbaAcafamcwfydbBdbawcefhwkaecxfheaDcifgDad6mbkab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbawTmeao9cb83iKao9cb83izaoczfaocafawci2z1jjjbaoIdKhCaoIdChXaoIdzhQao9cb83iwao9cb83ibaoaoc:G:qefawz1jjjbJbbjZhkaoIdwgPJbbbbJbbjZaPaPNaoIdbgPaPNaoIdlgsasNMM:rgx:vaxJbbbb9BEgzNhxasazNhsaPazNhzaoc:G:qefheawhvinaecwfIdbaxNaeIdbazNasaeclfIdbNMMgPakaPak9DEhkaecxfheavcufgvmbkabaCUdwabaXUdlabaQUdbabaoId3UdxdndnakJ;n;m;m899FmbJbbbbhPaoc:G:qefheaocafhvinaCavcwfIdb:taecwfIdbgHNaQavIdb:taeIdbgONaXavclfIdb:taeclfIdbgLNMMaxaHNazaONasaLNMM:vgHaPaHaP9EEhPavc8KfhvaecxfheawcufgwmbkabazUd3abc8KfaxUdbabcafasUdbabcKfaCaxaPN:tUdbabcCfaXasaPN:tUdbabaQazaPN:tUdzabJbbjZakakN:t:rgkUdydndnaxJbbj:;axJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;axJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohexekcjjjj94hekabc8Ufae86bbdndnasJbbj:;asJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;asJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabcRfav86bbdndnazJbbj:;azJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;azJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohqxekcjjjj94hqkabaq86b8SdndnaecKtcK91:YJbb;:9c:vax:t:lavcKtcK91:YJbb;:9c:vas:t:laqcKtcK91:YJbb;:9c:vaz:t:lakMMMJbb;:9cNJbbjZMgk:lJbbb9p9DTmbak:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbkaoc:G;aef8Kjjjjbk:mvdouq99cbhi8Jjjjjbca9RglczfcwfcbBdbal9cb83izalcwfcbBdbal9cb83ibdnadTmbcbhvinaeaifhocbhrinalczfarfgwavawydbgwaoarfIdbgDaearawcx2ffIdb9DEBdbalarfgwavawydbgwaDaearawcx2ffIdb9EEBdbarclfgrcx9hmbkaicxfhiavcefgvad9hmbkkJbbbbhDcbhrcbhicbhvinaealarfydbcx2fgwIdwaealczfarfydbcx2fgoIdw:tgqaqNawIdbaoIdb:tgqaqNawIdlaoIdl:tgqaqNMMgqaDaqaD9EgwEhDavaiawEhiarclfhravcefgvci9hmbkaealczfaicdtgvfydbcx2fgrIdwaealavfydbcx2fglIdwMJbbbZNhqarIdlalIdlMJbbbZNhkarIdbalIdbMJbbbZNhxaD:rJbbbZNhDdnadTmbindnaecwfIdbgmaq:tgPaPNaeIdbgsax:tgPaPNaeclfIdbgzak:tgPaPNMMgPaDaDN9ETmbaqaDaP:rgH:vJbbbZNJbbbZMgPNamJbbjZaP:tgONMhqakaPNazaONMhkaxaPNasaONMhxaDaHMJbbbZNhDkaecxfheadcufgdmbkkabaDUdxabaqUdwabakUdlabaxUdbkjeeiu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwdnaiTmbawceawce0EhDarhiinaiaeadRbbcdtfydbBdbadcefhdaiclfhiaDcufgDmbkkabarawaladaoz:hjjjbarcj8Wf8Kjjjjbk:Ylequ8Jjjjjbcjx9Rgl8Kjjjjbcbhvalcjqfcbaiz:njjjb8AdndnadTmbcjehoaehrincuhwarhDcuhqavhkdninawakaoalcjqfaDcefRbbfRbb9RcFeGci6aoalcjqfaDRbbfRbb9RcFeGci6faoalcjqfaDcdfRbbfRbb9RcFeGci6fgxaq9mgmEhwdnammbaxce0mdkaxaqaxaq9kEhqaDcifhDadakcefgk9hmbkkaeawci2fgDcdfRbbhqaDcefRbbhxaDRbbhkaeavci2fgDcifaDawav9Rci2z:qjjjb8Aakalcjqffaocefgo86bbaxalcjqffao86bbaDcdfaq86bbaDcefax86bbaDak86bbaqalcjqffao86bbarcifhravcefgvad9hmbkalcFeaiz:njjjbhoadci2gDceaDce0EhqcbhxindnaoaeRbbgkfgwRbbgDcFe9hmbawax86bbaocjdfaxcdtfabakcdtfydbBdbaxhDaxcefhxkaeaD86bbaecefheaqcufgqmbkaxcdthDxekcbhDkabalcjdfaDz:mjjjb8Aalcjxf8Kjjjjbk9teiucbcbyd11jjbgeabcifc98GfgbBd11jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd11jjbgeabcrfc94GfgbBd11jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd11jjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd11jjbfgdBd11jjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk:;Deludndndnadch9pmbabaeSmdaeabadfgi9Rcbadcet9R0mekabaead;8qbbxekaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocd4cefciGgiTmbaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglcd4cefcrGgdTmbavadcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaiaeydzBdzaiaeydCBdCaiaeydKBdKaiaeyd3Bd3aecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaiaeRbe86beaiaeRbd86bdaiaeRbi86biaiaeRbl86blaiaeRbv86bvaiaeRbo86boaiaeRbr86braicwfhiaecwfhealc94fglmbkkabkkAebcjwkxebbbdbbbzNbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(i(a),{}).then(function(u){t=u.instance,t.exports.__wasm_call_ctors()});function i(u){for(var g=new Uint8Array(u.length),m=0;m<u.length;++m){var f=u.charCodeAt(m);g[m]=f>96?f-97:f>64?f-39:f+4}for(var _=0,m=0;m<u.length;++m)g[_++]=g[m]<60?e[g[m]]:(g[m]-60)*64+g[++m];return g.buffer.slice(0,_)}function s(u){if(!u)throw new Error("Assertion failed")}function r(u){return new Uint8Array(u.buffer,u.byteOffset,u.byteLength)}var o=48,c=16;function l(u,g){var m=u.meshlets[g*4+0],f=u.meshlets[g*4+1],_=u.meshlets[g*4+2],x=u.meshlets[g*4+3];return{vertices:u.vertices.subarray(m,m+_),triangles:u.triangles.subarray(f,f+x*3)}}function d(u,g,m,f,_,x,v){var w=t.exports.sbrk,E=t.exports.meshopt_buildMeshletsBound(u.length,_,x),T=w(E*c),R=w(E*_*4),M=w(E*x*3),y=w(u.byteLength),P=w(g.byteLength),L=new Uint8Array(t.exports.memory.buffer);L.set(r(u),y),L.set(r(g),P);var F=t.exports.meshopt_buildMeshlets(T,R,M,y,u.length,P,m,f,_,x,v);L=new Uint8Array(t.exports.memory.buffer);for(var G=L.subarray(T,T+F*c),W=new Uint32Array(G.buffer,G.byteOffset,G.byteLength/4).slice(),U=0;U<F;++U){var H=W[U*4+0],D=W[U*4+1],m=W[U*4+2],J=W[U*4+3];t.exports.meshopt_optimizeMeshlet(R+H*4,M+D,J,m)}var Y=W[(F-1)*4+0],ae=W[(F-1)*4+1],be=W[(F-1)*4+2],le=W[(F-1)*4+3],N=Y+be,X=ae+(le*3+3&-4),fe={meshlets:W,vertices:new Uint32Array(L.buffer,R,N).slice(),triangles:new Uint8Array(L.buffer,M,X*3).slice(),meshletCount:F};return w(T-w(0)),fe}function h(u){var g=new Float32Array(t.exports.memory.buffer,u,o/4);return{centerX:g[0],centerY:g[1],centerZ:g[2],radius:g[3],coneApexX:g[4],coneApexY:g[5],coneApexZ:g[6],coneAxisX:g[7],coneAxisY:g[8],coneAxisZ:g[9],coneCutoff:g[10]}}function p(u,g,m,f){var _=t.exports.sbrk,x=[],v=_(g.byteLength),w=_(u.vertices.byteLength),E=_(u.triangles.byteLength),T=_(o),R=new Uint8Array(t.exports.memory.buffer);R.set(r(g),v),R.set(r(u.vertices),w),R.set(r(u.triangles),E);for(var M=0;M<u.meshletCount;++M){var y=u.meshlets[M*4+0],P=u.meshlets[M*4+0+1],L=u.meshlets[M*4+0+3];t.exports.meshopt_computeMeshletBounds(T,w+y*4,E+P,L,v,m,f),x.push(h(T))}return _(v-_(0)),x}function b(u,g,m,f){var _=t.exports.sbrk,x=_(o),v=_(u.byteLength),w=_(g.byteLength),E=new Uint8Array(t.exports.memory.buffer);E.set(r(u),v),E.set(r(g),w),t.exports.meshopt_computeClusterBounds(x,v,u.length,w,m,f);var T=h(x);return _(x-_(0)),T}return{ready:n,supported:!0,buildMeshlets:function(u,g,m,f,_,x){s(u.length%3==0),s(g instanceof Float32Array),s(g.length%m==0),s(m>=3),s(f<=255||f>0),s(_<=512),s(_%4==0),x=x||0;var v=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u);return d(v,g,g.length/m,m*4,f,_,x)},computeClusterBounds:function(u,g,m){s(u.length%3==0),s(u.length/3<=512),s(g instanceof Float32Array),s(g.length%m==0),s(m>=3);var f=u.BYTES_PER_ELEMENT==4?u:new Uint32Array(u);return b(f,g,g.length/m,m*4)},computeMeshletBounds:function(u,g,m){return s(u.meshletCount!=0),s(g instanceof Float32Array),s(g.length%m==0),s(m>=3),p(u,g,g.length/m,m*4)},extractMeshlet:function(u,g){return s(g>=0&&g<u.meshletCount),l(u,g)}}})();const _i=.032,Zy=new ma(new C(-.145,.48,.63),new C(.145,.69,.81)),Qy=/^(discs|redbull_wheel_hub|sidewall)/,Yo=[new C(.775,.322,1.701),new C(-.775,.322,1.701),new C(.736,.324,-1.701),new C(-.736,.324,-1.701)],ur=new C(0,.578,.715),fl=new Map;let To=null,ul=null,pl=null;function sh(){if(!ul){const a=document.createElement("canvas");a.width=64,a.height=128;const e=a.getContext("2d"),t=e.createRadialGradient(32,64,6,32,64,54);t.addColorStop(0,"rgba(10, 14, 22, 0.62)"),t.addColorStop(.6,"rgba(10, 14, 22, 0.25)"),t.addColorStop(1,"rgba(10, 14, 22, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,128),ul=new sn(a),pl=new Zt(2.55,5.85),pl.rotateX(-Math.PI/2)}return{tex:ul,geo:pl}}function $y(a,e){const t=a.index?a.toNonIndexed():a,n=new Rt,i=t.attributes.position,s=i.count,r=new Float32Array(s*3),o=new C;for(let c=0;c<s;c++)o.fromBufferAttribute(i,c).applyMatrix4(e),r[c*3]=o.x,r[c*3+1]=o.y,r[c*3+2]=o.z;if(n.setAttribute("position",new vt(r,3)),t.attributes.normal){const c=t.attributes.normal,l=new Float32Array(s*3),d=new ct().getNormalMatrix(e);for(let h=0;h<s;h++)o.fromBufferAttribute(c,h).applyMatrix3(d).normalize(),l[h*3]=o.x,l[h*3+1]=o.y,l[h*3+2]=o.z;n.setAttribute("normal",new vt(l,3))}else n.computeVertexNormals();if(t.attributes.uv){const c=t.attributes.uv,l=new Float32Array(s*2);for(let d=0;d<s;d++)l[d*2]=c.getX(d),l[d*2+1]=c.getY(d);n.setAttribute("uv",new vt(l,2))}return n.computeBoundingBox(),n}function eM(a){const e=a.attributes.position,t=a.attributes.normal,n=a.attributes.uv,i=[],s=[];for(let o=0;o<e.count;o+=3){const c=(e.getX(o)+e.getX(o+1)+e.getX(o+2))/3,l=(e.getY(o)+e.getY(o+1)+e.getY(o+2))/3,d=(e.getZ(o)+e.getZ(o+1)+e.getZ(o+2))/3;l>.715&&l<.94&&d>.11&&d<.94&&Math.abs(c)<.4?s.push(o):i.push(o)}function r(o){if(o.length===0)return null;const c=new Float32Array(o.length*9),l=t?new Float32Array(o.length*9):null,d=n?new Float32Array(o.length*6):null;o.forEach((p,b)=>{for(let u=0;u<3;u++){const g=p+u,m=b*3+u;c[m*3]=e.getX(g),c[m*3+1]=e.getY(g),c[m*3+2]=e.getZ(g),l&&(l[m*3]=t.getX(g),l[m*3+1]=t.getY(g),l[m*3+2]=t.getZ(g)),d&&(d[m*2]=n.getX(g),d[m*2+1]=n.getY(g))}});const h=new Rt;return h.setAttribute("position",new vt(c,3)),l&&h.setAttribute("normal",new vt(l,3)),d&&h.setAttribute("uv",new vt(d,2)),h.computeBoundingSphere(),h}return{bodyGeom:r(i),haloGeom:r(s)}}function tM(a,e){const t=a.attributes.position,n=a.attributes.normal,i=a.attributes.uv,s=[[],[],[],[]];for(let r=0;r<t.count;r+=3){const o=(t.getX(r)+t.getX(r+1)+t.getX(r+2))/3,l=((t.getZ(r)+t.getZ(r+1)+t.getZ(r+2))/3>=0?0:2)+(o>=0?0:1);s[l].push(r)}return s.map((r,o)=>{if(r.length===0)return null;const c=e[o],l=new Float32Array(r.length*9),d=n?new Float32Array(r.length*9):null,h=i?new Float32Array(r.length*6):null;r.forEach((b,u)=>{for(let g=0;g<3;g++){const m=b+g,f=u*3+g;l[f*3]=t.getX(m)-c.x,l[f*3+1]=t.getY(m)-c.y,l[f*3+2]=t.getZ(m)-c.z,d&&(d[f*3]=n.getX(m),d[f*3+1]=n.getY(m),d[f*3+2]=n.getZ(m)),h&&(h[f*2]=i.getX(m),h[f*2+1]=i.getY(m))}});const p=new Rt;return p.setAttribute("position",new vt(l,3)),d&&p.setAttribute("normal",new vt(d,3)),h&&p.setAttribute("uv",new vt(h,2)),p.computeBoundingSphere(),p})}function nM(a,e){const t=a.attributes.position,n=t.array;for(let i=0;i<t.count;i++)n[i*3]-=e.x,n[i*3+1]-=e.y,n[i*3+2]-=e.z;return t.needsUpdate=!0,a.computeBoundingBox(),a.computeBoundingSphere(),a}async function aM(a){if(fl.has(a))return fl.get(a);await Yf.ready;const t=await new by().setMeshoptDecoder(Yf).loadAsync(a);t.scene.updateMatrixWorld(!0);const n={bodyMeshes:[],haloGeoms:[],wheelGeoms:[[],[],[],[]],steeringGeoms:[]};return t.scene.traverse(i=>{var o;if(!i.isMesh)return;const s=((o=i.material)==null?void 0:o.name)||"";if(/^redbull_decals|^redbull_number/.test(s))return;const r=$y(i.geometry,i.matrixWorld);if(Qy.test(s)){tM(r,Yo).forEach((l,d)=>{l&&n.wheelGeoms[d].push({geom:l,mat:i.material})});return}if(Zy.containsBox(r.boundingBox)||/^redbull_steeringwheel|^gp21_LCD|^sw_decals|^kers_blue|^clearled/.test(s)){nM(r,ur),n.steeringGeoms.push({geom:r,mat:i.material});return}if(/^redbull_paint/.test(s)){const{bodyGeom:c,haloGeom:l}=eM(r);c&&n.bodyMeshes.push({geom:c,mat:i.material}),l&&n.haloGeoms.push(l);return}n.bodyMeshes.push({geom:r,mat:i.material})}),fl.set(a,n),n}function iM(a="/models/rb22_ai.bin"){return To||(To=(async()=>{const t=await(await fetch(a)).arrayBuffer(),n=new Uint32Array(t,0,1)[0],i=new TextDecoder().decode(new Uint8Array(t,4,n)).replace(/\0+$/,""),s=JSON.parse(i),r=4+n,o={};for(const[c,l]of Object.entries(s)){const d=new Rt;d.setAttribute("position",new vt(new Float32Array(t,r+l.posOff,l.vertCount*3),3)),d.setAttribute("normal",new vt(new Float32Array(t,r+l.norOff,l.vertCount*3),3)),d.setIndex(new vt(new Uint16Array(t,r+l.idxOff,l.idxCount),1)),d.computeBoundingSphere(),o[c]=d}return o})(),To)}function sM(a,e,t="#ffffff"){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d");i.fillStyle=`#${e.toString(16).padStart(6,"0")}`,i.fillRect(0,0,128,128),i.fillStyle=t,i.font="800 72px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(a,64,68);const s=new sn(n);return s.colorSpace=qt,s}function rM(a,e){const t=new ht({color:a.suit||1119773}),n=new ht({color:a.glove||15084333}),i=new ht({color:16317180}),s=new kt,r=new kt;function o(x){const v=new kt;v.add(new _e(new nt(.032,.062,.042),n));const w=new _e(new nt(.026,.058,.02),n);w.position.set(-x*.008,.002,.024),v.add(w);const E=new _e(new nt(.022,.018,.022),i);E.position.set(-x*.02,.022,-.006),v.add(E);const T=new _e(new Pa(.022,.024,.048,8),t);return T.rotation.x=Math.PI/2,T.position.set(0,-.006,-.038),v.add(T),v.position.set(x*.116,-.005,-.008),v}s.add(o(1)),r.add(o(-1)),e.add(s,r);const c=new Pa(.022,.029,1,8);c.rotateX(Math.PI/2);const l=new _e(c,t),d=new _e(c,t),h=new C(.24,.36,.24),p=new C(-.24,.36,.24),b=new kt;b.add(l,d);const u=new C,g=new C;new C;function m(x){const v=e.rotation.z,w=Math.cos(v),E=Math.sin(v);for(let T=0;T<2;T++){const R=T===0?1:-1,M=T===0?l:d,y=T===0?h:p,P=R*.116,L=-.013;u.set(ur.x+P*w-L*E,ur.y+P*E+L*w,ur.z+-.064);const G=y.distanceTo(u);g.addVectors(y,u).multiplyScalar(.5),M.position.copy(g),M.scale.set(1,1,Math.max(.05,G)),M.quaternion.setFromUnitVectors(f,_.subVectors(u,y).normalize())}}const f=new C(0,0,1),_=new C;return{armsGroup:b,updateArms:m}}function up(){return ml||(ml=new $e({map:sh().tex,transparent:!0,depthWrite:!1,opacity:.72})),ml}let ml=null;function Ao(a,e){const t=new Map;for(const i of a){const s=e(i.mat);let r=t.get(s);r||(r={mat:s,geoms:[]},t.set(s,r)),r.geoms.push(i.geom)}const n=[];for(const{mat:i,geoms:s}of t.values()){if(s.length===1){n.push({geom:s[0],mat:i});continue}let r=0,o=!0,c=!0;for(const u of s)r+=u.attributes.position.count,u.attributes.normal||(o=!1),u.attributes.uv||(c=!1);const l=new Float32Array(r*3),d=o?new Float32Array(r*3):null,h=c?new Float32Array(r*2):null;let p=0;for(const u of s){const g=u.attributes.position;l.set(g.array,p*3),d&&d.set(u.attributes.normal.array,p*3),h&&h.set(u.attributes.uv.array,p*2),p+=g.count}const b=new Rt;b.setAttribute("position",new vt(l,3)),d&&b.setAttribute("normal",new vt(d,3)),h&&b.setAttribute("uv",new vt(h,2)),b.computeBoundingSphere(),n.push({geom:b,mat:i})}return n}const bl=new Map;function oM(a="#e62b2d",e="SOFT"){const t=`${a}_${e}`;if(bl.has(t))return bl.get(t);const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#191c22",i.fillRect(0,0,256,256),i.strokeStyle="rgba(255,255,255,0.06)",i.lineWidth=2,i.beginPath(),i.arc(128,128,118,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(128,128,86,0,Math.PI*2),i.stroke(),i.strokeStyle=a,i.lineWidth=10,i.beginPath(),i.arc(128,128,104,0,Math.PI*2),i.stroke(),i.save(),i.translate(128,128),i.fillStyle=a,i.font="800 18px sans-serif",i.textAlign="center",i.textBaseline="middle";const s=["L-ZERO",e,"LUMIERE",e];for(let o=0;o<4;o++)i.save(),i.rotate(o*Math.PI/2),i.fillText(s[o],0,-104),i.restore();i.restore(),i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(128,128,69,0,Math.PI*2),i.fill(),i.globalCompositeOperation="source-over";const r=new sn(n);return r.colorSpace=qt,bl.set(t,r),r}async function cM(a,e,t=!1,n=!1){const i=await aM(e),s=new kt;s.name=`car_${a.id}`;const r=new kt;r.position.y=_i,s.add(r);const o=new Qd().load("/textures/pbr/tyre_nor.jpg");o.wrapS=o.wrapT=Qn,o.repeat.set(4,1);const c=oM(n?"#38bdf8":"#e62b2d",n?"WET":"SOFT"),l=new Map,d={accent:t?new ht({color:a.accent}):new Pn({color:a.accent,roughness:.22,metalness:.25,clearcoat:.9,clearcoatRoughness:.1}),carbon:t?new ht({color:1185309}):new Bt({color:1316896,roughness:n?.56:.48,metalness:n?.12:.22,envMapIntensity:n?.22:.48}),detail:t?new ht({color:2501686}):new Bt({color:2370100,roughness:n?.46:.4,metalness:n?.25:.42,envMapIntensity:n?.28:.6}),mirror:t?new ht({color:6060694}):new Pn({color:2108990,roughness:.04,metalness:.94,clearcoat:1,envMapIntensity:1.4}),hub:t?new ht({color:4608612}):new Bt({color:6451332,metalness:.85,roughness:.24,envMapIntensity:1.15}),paint:t?new kb({color:856085,specular:n?1844013:3818580,shininess:n?28:52}):new Pn({color:658448,metalness:n?.05:.1,roughness:n?.34:.28,clearcoat:n?.22:.42,clearcoatRoughness:n?.26:.18,envMapIntensity:n?.18:.38})};function h(ie){if(l.has(ie.uuid))return l.get(ie.uuid);const me=ie.name||"";let ce;return/^redbull_paint/.test(me)?ce=d.paint:/^redbull_color/.test(me)?ce=d.accent:/^redbull_carbon1|^redbull_carbon2|^redbull_carbon3/.test(me)?ce=d.carbon:/^redbull_detail/.test(me)?ce=d.detail:/^redbull_wheel_hub/.test(me)?ce=d.hub:/^sidewall/.test(me)?t?ce=new ht({color:ie.color,map:ie.map}):ce=new Bt({color:16777215,map:ie.map,normalMap:o,normalScale:new Me(.55,.55),roughness:.78,metalness:.08,envMapIntensity:.85}):/^redbull_mirror/.test(me)?ce=d.mirror:/^gp21_LCD/.test(me)?ce=new $e({map:ie.map||null,color:ie.map?16777215:1976635}):ce=t?new ht({color:ie.color,map:ie.map}):ie.clone(),ce.needsUpdate=!0,l.set(ie.uuid,ce),ce}for(const ie of Ao(i.bodyMeshes,h)){const me=new _e(ie.geom,ie.mat);me.castShadow=!t,me.receiveShadow=!1,r.add(me)}const p=t?new ht({color:1448482}):new Bt({color:1316895,roughness:.58,metalness:.28,envMapIntensity:.72});if(i.haloGeoms.length>0){const ie=i.haloGeoms.map(me=>({geom:me,mat:p}));for(const me of Ao(ie,()=>p)){const ce=new _e(me.geom,p);ce.name="halo_matte_black",r.add(ce)}}const b=d.accent,u=new _e(new nt(.06,.22,1.32),b);u.position.set(0,.87,-.78),r.add(u);const g=[new C(0,.742,1.05),new C(0,.706,1.3),new C(0,.688,1.5),new C(0,.642,1.72),new C(0,.608,1.88),new C(0,.534,2.2),new C(0,.483,2.42)],m=new cs(g),f=[],_=[],x=16,v=.022;for(let ie=0;ie<=x;ie++){const me=m.getPoint(ie/x);if(f.push(-v,me.y,me.z,v,me.y,me.z),ie<x){const ce=ie*2;_.push(ce,ce+1,ce+2,ce+1,ce+3,ce+2)}}const w=new Rt;w.setAttribute("position",new qe(f,3)),w.setIndex(_),w.computeVertexNormals(),r.add(new _e(w,new ht({color:a.accent,side:Ut})));for(const ie of[-.66,.66]){const me=new _e(new nt(.028,.032,1.38),b);me.position.set(ie,.48,-.05),r.add(me);const ce=new _e(new nt(.024,.014,1.44),new $e({color:15857145}));ce.position.set(ie*1.02,.25,-.08),r.add(ce)}const E=p;for(const ie of[1,-1])for(const[me,ce,ge,re]of[[.44,1.82,.4,1.7],[.44,1.54,.4,1.7],[.24,1.82,.24,1.7]]){const I=new C(ie*.16,me,ce),S=new C(ie*.67,ge,re),q=I.distanceTo(S),ee=new _e(new nt(.026,.016,q),E);ee.position.copy(I).add(S).multiplyScalar(.5),ee.lookAt(S),r.add(ee)}const T=sM(a.number,a.accent,"#ffffff"),R=new _e(new Zt(.22,.22),new $e({map:T}));R.rotation.x=-Math.PI/2+.255,R.position.set(0,.596,1.98),r.add(R);const M=p;for(const ie of[-.92,.92]){const me=new _e(new nt(.022,.19,.36),M);me.position.set(ie,.22,2.38),r.add(me);const ce=new _e(new nt(.026,.026,.36),b);ce.position.set(ie,.31,2.38),r.add(ce)}const y=new kt;y.name="drs_flap_pivot",y.position.set(0,.87,-2.02);const P=new _e(new nt(.96,.036,.24),b);P.position.set(0,.02,-.09),y.add(P);const L=new _e(new nt(.96,.018,.03),new $e({color:16317180}));L.position.set(0,.035,-.205),y.add(L),r.add(y);const F=new $e({color:n?16720418:5574929}),G=new _e(new nt(.065,.145,.04),F);G.position.set(0,.34,-2.26),r.add(G);let W=null;if(n){const ie=document.createElement("canvas");ie.width=64,ie.height=64;const me=ie.getContext("2d"),ce=me.createRadialGradient(32,32,2,32,32,30);ce.addColorStop(0,"rgba(255,48,48,0.92)"),ce.addColorStop(.4,"rgba(255,24,24,0.38)"),ce.addColorStop(1,"rgba(255,24,24,0)"),me.fillStyle=ce,me.fillRect(0,0,64,64),W=new Vo(new Rr({map:new sn(ie),transparent:!0,depthWrite:!1,blending:Si})),W.scale.set(1.15,.72,1),W.position.set(0,.34,-2.32),r.add(W);const ge=document.createElement("canvas");ge.width=64,ge.height=64;const re=ge.getContext("2d"),I=re.createRadialGradient(32,32,2,32,32,30);I.addColorStop(0,"rgba(240,248,255,0.65)"),I.addColorStop(.45,"rgba(200,228,255,0.22)"),I.addColorStop(1,"rgba(200,228,255,0)"),re.fillStyle=I,re.fillRect(0,0,64,64);const S=new sn(ge);for(const q of[-.36,.36]){const ee=new Vo(new Rr({map:S,transparent:!0,depthWrite:!1,blending:Si}));ee.scale.set(1.2,.5,1),ee.position.set(q,.32,2.35),r.add(ee)}}const U=new kt;U.name="halo_centre_pillar";const H=new cs([new C(0,.892,.655),new C(0,.795,.745),new C(0,.695,.845)]);U.add(new _e(new Ko(H,8,.0078,5,!1),p));const D=new cs([new C(0,.888,.648),new C(0,.792,.738),new C(0,.695,.838)]);U.add(new _e(new Ko(D,8,.002,4,!1),b)),r.add(U);const J=new kt,Y=new _e(new Ei(.148,12,8),b);Y.scale.set(.92,1,1.14),Y.position.set(0,.72,.14);const ae=new _e(new Ei(.132,10,6,0,Math.PI*2,0,Math.PI*.45),new $e({color:16317180}));ae.scale.set(.93,1.02,1.15),ae.position.set(0,.725,.14);const be=new _e(new nt(.19,.068,.12),new Pn({color:725272,roughness:.08,metalness:.9,clearcoat:1}));be.position.set(0,.73,.252),J.add(Y,ae,be),r.add(J);const le=new kt;le.position.copy(ur);for(const ie of Ao(i.steeringGeoms,h))le.add(new _e(ie.geom,ie.mat));const N=new _e(new nt(.098,.017,.026),p);N.position.set(0,.072,-.056),le.add(N);const X=[],fe=new nt(.008,.008,.006);for(let ie=0;ie<7;ie++){const me=new _e(fe,new $e({color:1976635}));me.userData.onColor=ie<2?2278750:ie<5?15680580:3900150,me.position.set(-.042+ie*.014,.072,-.071),le.add(me),X.push(me)}r.add(le);const oe=rM(a,le);r.add(oe.armsGroup);const de=[],ve=[],ze=new $e({map:c,transparent:!0,alphaTest:.35,side:Ut}),Ne=new lc(.325,24);Ne.rotateY(Math.PI/2);for(let ie=0;ie<4;ie++){const me=new kt;me.position.copy(Yo[ie]),me.position.y+=_i;const ce=new kt;for(const S of Ao(i.wheelGeoms[ie],h))ce.add(new _e(S.geom,S.mat));const ge=ie%2===0,re=ie<2?.165:.21,I=new _e(Ne,ze);I.position.x=ge?re:-re,ce.add(I),me.add(ce),s.add(me),de.push(me),ve.push(ce)}const Ie=sh(),st=new _e(Ie.geo,up());st.position.y=.03,s.add(st);let k=0;function Kt(ie,me,ce,ge=!1){s.position.set(ie.x,ie.y,ie.z),s.rotation.order="YXZ",s.rotation.set(ie.roadPitch||0,ie.yaw,0),r.position.y=_i+Dn.clamp(ie.suspBounce||0,-.04,.045),r.rotation.z=Dn.clamp(ie.visualRoll+(ie.suspRoll||0),-.055,.055),r.rotation.x=Dn.clamp(ie.visualPitch+(ie.suspPitch||0),-.042,.038);const re=ie.frontWheelAngle!==void 0?ie.frontWheelAngle:-ie.steer*ie.currentSteerLock;de[0].rotation.y=re,de[1].rotation.y=re;for(let ee=0;ee<4;ee++)ve[ee].rotation.x=ie.wheelSpin;le.rotation.z=ie.steer*it.steeringWheelVisualMaxRad,oe.updateArms();const I=ie.drsActive?.52:0;k+=(I-k)*.25,y.rotation.x=-k;const S=ie.brake>.15,q=n&&Math.floor(performance.now()/220)%2===0;if(S?F.color.setHex(16726843):q?F.color.setHex(16719390):F.color.setHex(n?11145489:4459789),W&&(W.material.opacity=S||q?.95:.35),ge?(st.position.set(-.58,.03,-.46),st.scale.set(1.24,1,1.34)):(st.position.set(0,.03,0),st.scale.set(1,1,1)),X.length>0){const ee=Math.max(0,ie.speed*3.6),he=ee<10?0:Math.min(7,Math.floor(ee%42/42*8));for(let ne=0;ne<X.length;ne++)X[ne].material.color.setHex(ne<he?X[ne].userData.onColor:1976635)}if(ce){const ee=me==="cockpit";J.visible=!ee,U.visible=ee||me==="tcam"}}return{root:s,bodyTilt:r,steeringWheelPivot:le,wheelSteerPivots:de,wheelSpinPivots:ve,helmetGroup:J,drsFlapPivot:y,syncVisuals:Kt}}async function lM(a,e=!1,t=!1){const n=await iM(),i=a.length,s=new kt;s.name="ai_fleet_instanced";const r=e?new ht({color:16777215}):new Pn({color:16777215,roughness:.2,metalness:.42,clearcoat:.92,clearcoatRoughness:.08,envMapIntensity:1.45}),o=e?new ht({color:1711654}):new Bt({color:1711654,roughness:.52,metalness:.32}),c=e?new ht({color:16777215}):new Bt({color:16777215,roughness:.24,metalness:.35,envMapIntensity:1.15}),l=e?new ht({color:2106669}):new Bt({color:1909033,roughness:.78,metalness:.1}),d=e?new ht({color:16777215}):new Bt({color:16777215,roughness:.26,metalness:.3}),h=new $e({color:16777215}),p=new $e({color:t?16720418:8917265}),b=new nt(.96,.036,.24);b.translate(0,.02,-.09);const u=new Ei(.145,8,6),g=new nt(.065,.145,.04),m=new Pt(n.paint,r,i),f=new Pt(n.dark,o,i),_=n.accent?new Pt(n.accent,c,i):null,x=new Pt(b,d,i),v=new Pt(u,h,i),w=new Pt(g,p,i),E=new Pt(n.wheel_fl,l,i*4),T=new Pt(sh().geo,up(),i),R=new ke;for(let de=0;de<i;de++)R.setHex(a[de].paint),m.setColorAt(de,R),R.setHex(a[de].accent),_&&_.setColorAt(de,R),x.setColorAt(de,R),R.setHex(a[de].secondary||a[de].accent),v.setColorAt(de,R);m.instanceColor&&(m.instanceColor.needsUpdate=!0),_!=null&&_.instanceColor&&(_.instanceColor.needsUpdate=!0),x.instanceColor&&(x.instanceColor.needsUpdate=!0),v.instanceColor&&(v.instanceColor.needsUpdate=!0);for(const de of[m,f,_,x,v,w,E,T])de&&(de.frustumCulled=!1);s.add(m,f,x,v,w,E,T),_&&s.add(_);const M=4,y=[];for(let de=0;de<M;de++){const ve=new kt;ve.visible=!1;const ze=new Bt({color:16777215,transparent:!0,opacity:.35,depthWrite:!1,roughness:.25,metalness:.35}),Ne=new Bt({color:1711654,transparent:!0,opacity:.35,depthWrite:!1,roughness:.55}),Ie=new Bt({color:16777215,transparent:!0,opacity:.35,depthWrite:!1,roughness:.28}),st=new Bt({color:1909033,transparent:!0,opacity:.35,depthWrite:!1,roughness:.8}),k=new kt;k.add(new _e(n.paint,ze)),k.add(new _e(n.dark,Ne)),n.accent&&k.add(new _e(n.accent,Ie));const Kt=new _e(u,Ie);Kt.position.set(0,.72,.14),k.add(Kt);const ie=new _e(b,Ie);ie.position.set(0,.87,-2.02),k.add(ie),ve.add(k);const me=[];for(let ce=0;ce<4;ce++){const ge=new _e(n.wheel_fl,st);ve.add(ge),me.push(ge)}s.add(ve),y.push({group:ve,bodyG:k,dFlap:ie,wMeshes:me,mats:[ze,Ne,Ie,st]})}const P=new Ve().makeScale(0,0,0),L=new Ve,F=new Ve,G=new Ve,W=new Ve,U=new Ve,H=new Ve,D=new Ve,J=new Ve,Y=new ha,ae=new ha,be=new ha,le=new Wn(0,0,0,"YXZ"),N=new C,X=new C(1,1,1),fe=new C(1.22,1,1.32);function oe(de,ve=!1){let ze=0;for(let Ne=0;Ne<M;Ne++)y[Ne].group.visible=!1;for(let Ne=0;Ne<i;Ne++){const Ie=de[Ne],st=Ie.ghostOpacity===void 0?1:Ie.ghostOpacity,k=st<.99;le.set(Ie.roadPitch||0,Ie.yaw,0,"YXZ"),Y.setFromEuler(le),N.set(Ie.x,Ie.y,Ie.z),L.compose(N,Y,X);const Kt=Dn.clamp(Ie.suspBounce||0,-.03,.03),ie=Dn.clamp(Ie.visualRoll||0,-.045,.045),me=Ie.drsActive?-.52:0,ce=Ie.frontWheelAngle!==void 0?Ie.frontWheelAngle:-Ie.steer*Ie.currentSteerLock;if(k&&ze<M){m.setMatrixAt(Ne,P),f.setMatrixAt(Ne,P),_&&_.setMatrixAt(Ne,P),x.setMatrixAt(Ne,P),v.setMatrixAt(Ne,P),w.setMatrixAt(Ne,P),T.setMatrixAt(Ne,P);for(let re=0;re<4;re++)E.setMatrixAt(Ne*4+re,P);const ge=y[ze++];ge.group.visible=!0,ge.group.position.set(Ie.x,Ie.y,Ie.z),ge.group.rotation.order="YXZ",ge.group.rotation.set(Ie.roadPitch||0,Ie.yaw,0),ge.bodyG.position.y=_i+Kt,ge.bodyG.rotation.z=ie,ge.dFlap.rotation.x=me,ge.mats[0].color.setHex(a[Ne].paint),ge.mats[2].color.setHex(a[Ne].accent);for(let re=0;re<ge.mats.length;re++)ge.mats[re].opacity=st;for(let re=0;re<4;re++){const I=Yo[re],S=ge.wMeshes[re];S.position.set(I.x,I.y+_i,I.z),S.rotation.order="YXZ",S.rotation.set(Ie.wheelSpin,re<2?ce:0,0)}continue}le.set(0,0,ie,"YXZ"),ae.setFromEuler(le),N.set(0,_i+Kt,0),F.compose(N,ae,X),G.multiplyMatrices(L,F),m.setMatrixAt(Ne,G),f.setMatrixAt(Ne,G),_&&_.setMatrixAt(Ne,G),le.set(me,0,0,"YXZ"),ae.setFromEuler(le),N.set(0,.87,-2.02),W.compose(N,ae,X),U.multiplyMatrices(G,W),x.setMatrixAt(Ne,U),ae.identity(),N.set(0,.72,.14),W.compose(N,ae,X),U.multiplyMatrices(G,W),v.setMatrixAt(Ne,U),N.set(0,.34,-2.26),W.compose(N,ae,X),U.multiplyMatrices(G,W),w.setMatrixAt(Ne,U),ve?N.set(-.55,.03,-.45):N.set(0,.03,0),F.compose(N,ae,ve?fe:X),H.multiplyMatrices(L,F),T.setMatrixAt(Ne,H);for(let ge=0;ge<4;ge++){const re=Yo[ge];le.set(Ie.wheelSpin,ge<2?ce:0,0,"YXZ"),be.setFromEuler(le),N.set(re.x,re.y+_i,re.z),D.compose(N,be,X),J.multiplyMatrices(L,D),E.setMatrixAt(Ne*4+ge,J)}}m.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,_&&(_.instanceMatrix.needsUpdate=!0),x.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0}return{group:s,syncFleet:oe}}function Jo(a,e){return{id:a.id,name:a.name,short:a.short,number:a.number,tier:a.tier||"Player",isPlayer:a.isPlayer,x:e.x,y:0,z:e.z,vx:0,vz:0,yaw:e.yaw,speed:0,steer:0,steerTarget:0,throttle:0,brake:0,currentSteerLock:it.maxSteerRad,frontWheelAngle:0,wheelSpin:0,visualRoll:0,visualPitch:0,suspBounce:0,suspVel:0,suspRoll:0,suspPitch:0,suspPhase:0,surface:"asphalt",trackIdx:0,lateralOffset:0,progress:0,lastS:0,lap:1,sectorPassed:0,lapStartTime:0,lastLapTime:null,bestLapTime:null,finished:!1,finishTime:null,wrongWay:!1,topSpeedKmh:0,avgSpeedAccum:0,avgSpeedSamples:0,mistakeCount:0,aiState:null,drsActive:!1,drsTimer:0,drsCooldownTimer:0,inDrsZone:!1,drsReady:!1,ghostOpacity:1}}function Ss(a,e,t){a.x=e.x,a.z=e.z,a.yaw=e.yaw;const n=t.querySurface(a.x,a.z,-1);a.y=n.y,a.trackIdx=n.idx,a.lastS=n.sample.s,a.lateralOffset=n.lateral,a.vx=0,a.vz=0,a.speed=0,a.steer=0,a.steerTarget=0,a.throttle=0,a.brake=0,a.wheelSpin=0,a.visualRoll=0,a.visualPitch=0,a.suspBounce=0,a.suspVel=0,a.suspRoll=0,a.suspPitch=0,a.suspPhase=0,a.surface="asphalt",a.lap=1,a.sectorPassed=0,a.progress=-((t.totalLength-n.sample.s)%t.totalLength)/t.totalLength,n.sample.s<t.totalLength*.5&&(a.progress=(n.sample.s-t.totalLength)/t.totalLength,n.sample.s<50&&(a.progress=n.sample.s/t.totalLength)),a.lapStartTime=0,a.lastLapTime=null,a.bestLapTime=null,a.finished=!1,a.finishTime=null,a.wrongWay=!1,a.topSpeedKmh=0,a.avgSpeedAccum=0,a.avgSpeedSamples=0,a.mistakeCount=0,a.drsActive=!1,a.drsTimer=0,a.drsCooldownTimer=0,a.inDrsZone=!1,a.drsReady=!1,a.ghostOpacity=1}function rh(a){return a.drsActive||a.drsCooldownTimer>0||!a.inDrsZone||a.speed<it.drsMinSpeedMs?!1:(a.drsActive=!0,a.drsTimer=it.drsDuration,!0)}function pp(a){const e=Math.sin(a),t=Math.cos(a);return{fx:e,fz:t,lx:t,lz:-e}}function yd(a,e,t,n,i,s,r=1,o=1,c=lp){a.steerTarget=Math.max(-1,Math.min(1,e.steer));const l=a.steerTarget-a.steer,d=a.steerTarget!==0&&a.steer!==0&&Math.sign(a.steerTarget)!==Math.sign(a.steer),h=Math.abs(a.steerTarget)>Math.abs(a.steer);if(a.isPlayer&&Math.abs(a.steerTarget)>.01&&Math.abs(a.steer)<.02)a.steer=Math.sign(a.steerTarget)*Math.min(Math.abs(a.steerTarget),it.steerInitialBite);else{const I=(d?it.steerCrossRate:h?Math.abs(a.steer)<.45?it.steerRampFast:it.steerRampIn:it.steerRampReturn)*t;Math.abs(l)<=I?a.steer=a.steerTarget:a.steer+=Math.sign(l)*I}a.throttle=s?Math.max(0,Math.min(1,e.throttle)):0,a.brake=s?Math.max(0,Math.min(1,e.brake)):1;const p=n.querySurface(a.x,a.z,a.trackIdx);a.trackIdx=p.idx,a.surface=p.surface,a.lateralOffset=p.lateral,a.y=p.y;const b=Math.sin(a.yaw)*p.sample.tangent.x+Math.cos(a.yaw)*p.sample.tangent.z,u=-Math.asin(Math.max(-.26,Math.min(.26,p.sample.tangent.y)))*b;a.roadPitch=(a.roadPitch||0)+(u-(a.roadPitch||0))*Math.min(1,10*t),a.inDrsZone=!!p.sample.isDrsZone,a.drsCooldownTimer>0&&(a.drsCooldownTimer=Math.max(0,a.drsCooldownTimer-t)),s?a.drsActive?(a.drsTimer-=t,(a.drsTimer<=0||a.brake>.25)&&(a.drsActive=!1,a.drsTimer=0,a.drsCooldownTimer=it.drsCooldown)):e.drs&&rh(a):(a.drsActive=!1,a.drsTimer=0),a.drsReady=s&&a.inDrsZone&&!a.drsActive&&a.drsCooldownTimer<=0&&a.speed>=it.drsMinSpeedMs;let g=o,m=0;p.surface==="kerb"?(g*=.94,m=.4):p.surface==="grass"?(g*=.56,m=5.5):p.surface==="gravel"&&(g*=.42,m=11.5);const{fx:f,fz:_,lx:x,lz:v}=pp(a.yaw),w=a.vx*f+a.vz*_,E=a.vx*x+a.vz*v,T=Math.abs(w),R=a.drsActive?it.drsMaxSpeed:it.maxSpeed;let M=0;if(s){if(a.throttle>.01)if(w<-.5)M+=a.throttle*it.brakeDecel;else{const re=Math.min(1,T/R),I=1-(a.drsActive?.28:.36)*re;M+=a.throttle*it.engineAccel*(a.drsActive?1.12:1)*I}if(a.brake>.01)if(w>.5)M-=a.brake*it.brakeDecel;else{const re=Math.max(0,1-Math.abs(w)/it.reverseMaxSpeed);M-=a.brake*10.5*re}}else M=-w*12;const y=a.drsActive?it.aeroDrag*it.drsDragMult:it.aeroDrag,P=it.rollingDrag+y*w*T+m*(T>.2?1:0);w>.01?M-=P:w<-.01&&(M+=P);let L=w+M*t;L=Math.max(-18,Math.min(R,L)),Math.abs(L)<.06&&a.throttle<.02&&a.brake<.02&&(L=0);const F=Math.min(1,Math.abs(L)/it.maxSpeed),G=a.isPlayer?Math.max(.6,Math.min(2,r)):1,W=it.maxSteerRad*(1-.58*Math.pow(F,.7)),U=Math.min(.78,W*G);a.currentSteerLock=U;const D=-(Math.sign(a.steer)*Math.pow(Math.abs(a.steer),1.12))*U;a.frontWheelAngle=D;let J=L/it.wheelbase*Math.tan(D);const Y=(it.baseLateralGrip+it.aeroLateralGrip*F*F)*g;if(Math.abs(L)>1){const re=Y/Math.abs(L);J=Math.max(-re,Math.min(re,J))}a.yaw+=J*t,a.yawRate=J;const ae=Math.sin(a.yaw),be=Math.cos(a.yaw),le=g*(16.5+5.5*F),N=E*Math.exp(-le*t);a.vx=ae*L+be*N,a.vz=be*L-ae*N,a.speed=L,a.x+=a.vx*t,a.z+=a.vz*t;const X=n.querySurface(a.x,a.z,a.trackIdx),fe=X.maxBarrierOffset-.55;if(Math.abs(X.lateral)>fe){const re=Math.sign(X.lateral),I=Math.abs(X.lateral)-fe;a.x-=X.sample.left.x*re*I,a.z-=X.sample.left.z*re*I;const S=a.vx*X.sample.left.x*re+a.vz*X.sample.left.z*re;S>0&&(a.vx-=X.sample.left.x*re*S*1.25,a.vz-=X.sample.left.z*re*S*1.25,a.vx*=.9,a.vz*=.9)}a.wheelSpin+=L/it.wheelRadius*t;const oe=gl(J*L*.00125,-.045,.045),de=gl(-M*.0013,-.034,.028);a.visualRoll+=(oe-a.visualRoll)*Math.min(1,10*t),a.visualPitch+=(de-a.visualPitch)*Math.min(1,10*t);const ve=Math.abs(L);a.suspPhase+=ve*t*1.45;let ze=0,Ne=0,Ie=0;if(ve>2){const re=Math.min(1,ve/it.maxSpeed);ze+=Math.sin(a.suspPhase*1.15)*.004*re,p.surface==="kerb"?(ze+=Math.sin(a.suspPhase*5.8)*.017*(.45+.55*re),Ne=Math.sign(p.lateral||1)*(.008+.007*Math.sin(a.suspPhase*5.8)),Ie=Math.cos(a.suspPhase*5.8)*.004):(p.surface==="gravel"||p.surface==="grass")&&(ze+=(Math.sin(a.suspPhase*4.2)*.6+Math.sin(a.suspPhase*7.3)*.4)*.026*(.4+.6*re),Ne=Math.sin(a.suspPhase*3.7)*.015)}const Kt=180*(ze-(a.suspBounce||0))-15*(a.suspVel||0);a.suspVel=(a.suspVel||0)+Kt*t,a.suspBounce=gl((a.suspBounce||0)+a.suspVel*t,-.04,.045),a.suspRoll=(a.suspRoll||0)+(Ne-(a.suspRoll||0))*Math.min(1,14*t),a.suspPitch=(a.suspPitch||0)+(Ie-(a.suspPitch||0))*Math.min(1,14*t);const ie=ae*X.sample.tangent.x+be*X.sample.tangent.z;a.wrongWay=s&&L>4&&ie<-.35;const me=X.sample.s,ce=me/n.totalLength;if(ce>.2&&ce<.45&&(a.sectorPassed|=1),ce>.48&&ce<.72&&(a.sectorPassed|=2),ce>.75&&ce<.95&&(a.sectorPassed|=4),s&&a.lastS>n.totalLength*.85&&me<n.totalLength*.15&&a.sectorPassed===7){const re=i-a.lapStartTime;re>8&&(a.lastLapTime=re,(a.bestLapTime===null||re<a.bestLapTime)&&(a.bestLapTime=re),a.lapStartTime=i,a.sectorPassed=0,a.lap>=c&&!a.finished?(a.finished=!0,a.finishTime=i):a.lap+=1)}a.lastS=me;let ge=me/n.totalLength;if(a.lap===1&&a.sectorPassed===0&&ge>.85&&(ge-=1),a.progress=a.lap-1+ge,s){const re=Math.max(0,a.speed*3.6);re>a.topSpeedKmh&&(a.topSpeedKmh=re),a.avgSpeedAccum+=re,a.avgSpeedSamples+=1}}function gl(a,e,t){return a<e?e:a>t?t:a}function mp(a){const e=it.carRadius*2.05;for(let t=0;t<a.length;t++){const n=a[t];if(!n.isPlayer)for(let i=t+1;i<a.length;i++){const s=a[i];if(s.isPlayer)continue;const r=s.x-n.x,o=s.z-n.z,c=r*r+o*o;if(c<e*e&&c>1e-6){const l=Math.sqrt(c),d=r/l,h=o/l,p=(e-l)*.52;n.x-=d*p,n.z-=h*p,s.x+=d*p,s.z+=h*p;const b=s.vx-n.vx,u=s.vz-n.vz,g=b*d+u*h;if(g<0){const m=-1.28*g*.5;n.vx-=m*d,n.vz-=m*h,s.vx+=m*d,s.vz+=m*h,n.vx*=.96,n.vz*=.96,s.vx*=.96,s.vz*=.96}}}}}function bp(a,e,t){if(!a)return;const n=Math.sin(a.yaw),i=Math.cos(a.yaw),s=Math.min(1,t*8.5);for(let r=0;r<e.length;r++){const o=e[r],c=o.x-a.x,l=o.z-a.z,d=c*n+l*i,h=c*i-l*n,p=Math.abs(d),b=Math.abs(h);let u=1;if(p<6.4&&b<3.1)if(p<4.9&&b<2.15)u=.35;else{const f=Math.max(0,Math.min(1,(p-4.9)/1.5)),_=Math.max(0,Math.min(1,(b-2.15)/.95));u=.35+Math.max(f,_)*.65}const g=o.ghostOpacity===void 0?1:o.ghostOpacity,m=g+(u-g)*s;o.ghostOpacity=m>.992?1:m}}function Md(a,e,t,n,i){a.aiState||(a.aiState={mistakeTimer:0,mistakeSteerBias:0,mistakeThrottleCut:0,lastCornerIdx:-100,passOffset:0,defendOffset:0});const s=a.aiState,r=n.numSamples,o=a.trackIdx,c=n.samples[o];s.mistakeTimer>0?s.mistakeTimer=Math.max(0,s.mistakeTimer-i):c.isCorner&&Math.abs(o-s.lastCornerIdx)>42&&(s.lastCornerIdx=o,Math.random()<e.mistakeChance&&(s.mistakeTimer=.5+Math.random()*.45,s.mistakeSteerBias=(Math.random()<.5?-1:1)*e.mistakeStrength*.42,s.mistakeThrottleCut=e.mistakeStrength,a.mistakeCount+=1));const l=Math.sin(a.yaw),d=Math.cos(a.yaw),h=d,p=-l;let b=0,u=0,g=!1,m=!1,f=null,_=24,x=!1;for(let N=0;N<t.length;N++){const X=t[N];if(X.id===a.id)continue;const fe=X.x-a.x,oe=X.z-a.z,de=fe*l+oe*d,ve=fe*h+oe*p;de>-4.5&&de<5.5&&(ve>.6&&ve<4.5&&(g=!0),ve<-.6&&ve>-4.5&&(m=!0)),de>1.8&&de<_&&Math.abs(ve)<3.4&&(_=de,f=X),!c.isCorner&&de<-5&&de>-18&&Math.abs(ve)<3.8&&X.speed>a.speed+1.5&&(x=!0)}if(f){const N=f.lateralOffset<=0;N&&!g?b=3.2:!N&&!m?b=-3.2:g?m||(b=-3.2):b=3.2}else if(x&&e.cornerConfidence>.87){const N=a.lateralOffset>=0?1:-1;(N>0&&!g||N<0&&!m)&&(u=N*2.2)}s.passOffset+=(b-s.passOffset)*Math.min(1,3.6*i),s.defendOffset+=(u-s.defendOffset)*Math.min(1,1.8*i);const v=e.lookaheadBase+a.speed*e.lookaheadGain,w=Math.max(3,Math.round(v/n.ds)),E=n.samples[(o+w)%r],T=Math.max(-5,Math.min(5,E.racingOffset+e.lineOffset+s.passOffset+s.defendOffset)),R=E.pos.x+E.left.x*T,M=E.pos.z+E.left.z*T,y=R-a.x,P=M-a.z,L=y*l+P*d,F=y*h+P*p,G=Math.atan2(F,L>.5?L:.5),W=Math.max(.16,a.currentSteerLock*1.18);let U=-G/W;s.mistakeTimer>0&&(U+=s.mistakeSteerBias),U>1?U=1:U<-1&&(U=-1);let H=e.maxSpeedCap;const D=Math.round(135/n.ds),J=it.brakeDecel*e.brakeEarlyFactor;for(let N=1;N<=D;N++){const X=n.samples[(o+N)%r],fe=Math.min(it.maxSpeed,X.safeSpeed*e.cornerConfidence),oe=N*n.ds,de=Math.sqrt(fe*fe+2*J*oe);de<H&&(H=de)}let Y=0,ae=0;const be=a.speed-H;be>1.8?(ae=Math.min(1,be/9.5*(.75+.25*e.brakeEarlyFactor)),Y=0):be>-.8?(Y=.45*e.throttleRate,ae=0):(Y=Math.min(1,e.throttleRate),Math.abs(U)>.72&&(Y*=.84)),s.mistakeTimer>0&&(Y*=1-s.mistakeThrottleCut);const le=!!c.isDrsZone&&Y>.85&&ae<.05&&Math.abs(U)<.35&&a.speed>=it.drsMinSpeedMs&&!a.drsActive&&(a.drsCooldownTimer||0)<=0;return{throttle:Y,brake:ae,steer:U,drs:le}}class dM{constructor(){this.ctx=null,this.enabled=!0,this.volume=.8,this.ready=!1,this.masterGain=null,this.osc1=null,this.osc2=null,this.oscWhine=null,this.engineFilter=null,this.engineGain=null,this.whineGain=null,this.screechFilter=null,this.screechGain=null,this.windFilter=null,this.windGain=null,this.noiseBuffer=null,this.lastGear="N",this.shiftBlipTimer=0}unlock(){if(this.ready||typeof window>"u")return;const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.enabled?this.volume:0,this.masterGain.connect(this.ctx.destination),this.osc1=this.ctx.createOscillator(),this.osc2=this.ctx.createOscillator(),this.oscWhine=this.ctx.createOscillator(),this.engineFilter=this.ctx.createBiquadFilter(),this.engineGain=this.ctx.createGain(),this.whineGain=this.ctx.createGain(),this.osc1.type="sawtooth",this.osc2.type="triangle",this.oscWhine.type="sine",this.engineFilter.type="lowpass",this.engineFilter.frequency.value=600,this.engineGain.gain.value=0,this.whineGain.gain.value=0,this.osc1.connect(this.engineFilter),this.osc2.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.oscWhine.connect(this.whineGain),this.whineGain.connect(this.masterGain),this.osc1.start(),this.osc2.start(),this.oscWhine.start();const t=this.ctx.sampleRate,n=t*2;this.noiseBuffer=this.ctx.createBuffer(1,n,t);const i=this.noiseBuffer.getChannelData(0);for(let o=0;o<n;o++)i[o]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer,s.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1320,this.screechFilter.Q.value=4.2,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,s.connect(this.screechFilter),this.screechFilter.connect(this.screechGain),this.screechGain.connect(this.masterGain),s.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=340,this.windFilter.Q.value=.85,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,r.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),r.start(),this.ready=!0}catch{this.ready=!1}}setEnabled(e){if(this.enabled=e,!this.ready||!this.ctx)return;const t=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(e?this.volume:0,t,.03),e||(this.engineGain.gain.setTargetAtTime(0,t,.04),this.whineGain.gain.setTargetAtTime(0,t,.04),this.screechGain.gain.setTargetAtTime(0,t,.04),this.windGain.gain.setTargetAtTime(0,t,.04))}setVolume(e){this.volume=Math.max(0,Math.min(1,Number(e)||0)),!(!this.ready||!this.ctx||!this.masterGain)&&this.masterGain.gain.setTargetAtTime(this.enabled?this.volume:0,this.ctx.currentTime,.03)}playBeep(e=!1){if(!(!this.enabled||this.volume<=.01)&&(this.ready||this.unlock(),!(!this.ready||!this.ctx))){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});try{const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type=e?"triangle":"sine",n.frequency.setValueAtTime(e?880:440,t),e&&n.frequency.exponentialRampToValueAtTime(1046,t+.22),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(e?.14:.09,t+.015),i.gain.exponentialRampToValueAtTime(8e-4,t+(e?.38:.16)),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+(e?.4:.18))}catch{}}}playDrsBeep(e=!0){if(!(!this.enabled||this.volume<=.01)&&(this.ready||this.unlock(),!(!this.ready||!this.ctx))){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});try{const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",e?(n.frequency.setValueAtTime(1120,t),n.frequency.setValueAtTime(1560,t+.075)):(n.frequency.setValueAtTime(840,t),n.frequency.exponentialRampToValueAtTime(520,t+.14)),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.11,t+.012),i.gain.exponentialRampToValueAtTime(8e-4,t+(e?.19:.16)),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.21)}catch{}}}update(e,t,n,i=0,s="asphalt",r=!1,o="N",c=!1){if(!this.ready||!this.ctx)return;this.ctx.state==="suspended"&&n&&this.enabled&&this.ctx.resume().catch(()=>{});const l=this.ctx.currentTime;if(!n||!this.enabled||this.volume<=.005){this.engineGain.gain.setTargetAtTime(0,l,.06),this.whineGain.gain.setTargetAtTime(0,l,.06),this.screechGain.gain.setTargetAtTime(0,l,.05),this.windGain.gain.setTargetAtTime(0,l,.06);return}const d=Math.abs(e),h=d*3.6;if(o!==this.lastGear){const E=parseInt(this.lastGear,10),T=parseInt(o,10);Number.isFinite(E)&&Number.isFinite(T)&&T>E&&(this.shiftBlipTimer=.065),this.lastGear=o}this.shiftBlipTimer>0&&(this.shiftBlipTimer=Math.max(0,this.shiftBlipTimer-.016));const p=this.shiftBlipTimer>0?.42:1,b=[0,68,108,146,182,218,252,284,340],u=parseInt(o,10);let g=.15;if(Number.isFinite(u)&&u>=1&&u<=8){const E=b[u-1],T=b[u];g=Math.max(.18,Math.min(1,(h-E*.72)/Math.max(20,T-E*.72)))}else o==="R"&&(g=Math.min(.85,h/65));const m=95+g*225+(c?22:0);this.osc1.frequency.setTargetAtTime(m,l,.025),this.osc2.frequency.setTargetAtTime(m*1.98,l,.025),this.oscWhine.frequency.setTargetAtTime(m*4.2+g*380,l,.04),this.engineFilter.frequency.setTargetAtTime(480+t*1150+g*820,l,.035);const f=(.028+t*.068+g*.032)*p;this.engineGain.gain.setTargetAtTime(f,l,.025),this.whineGain.gain.setTargetAtTime(t*g*(c?.022:.013)*p,l,.04);const _=Math.abs(i*d),x=Math.max(0,Math.min(1,(_-16.5)/25))*(d>8?1:0);if((s==="grass"||s==="gravel")&&d>5)this.screechFilter.frequency.setTargetAtTime(s==="gravel"?520:340,l,.05),this.screechFilter.Q.setTargetAtTime(1.1,l,.05),this.screechGain.gain.setTargetAtTime(Math.min(.09,d/42*.09),l,.05);else{const E=(r?960:1290)+x*280;this.screechFilter.frequency.setTargetAtTime(E,l,.04),this.screechFilter.Q.setTargetAtTime(r?2.4:4.6,l,.04),this.screechGain.gain.setTargetAtTime(x*(r?.034:.062),l,.04)}const w=Math.max(0,Math.min(1,(h-70)/260));this.windFilter.frequency.setTargetAtTime(300+w*(c?860:700),l,.05),this.windGain.gain.setTargetAtTime(w*w*(c?.075:.058),l,.05)}}const pr=["cockpit","chase","tcam"],hM={cockpit:"Cockpit",chase:"Chase",tcam:"T-Cam"},fM=document.getElementById("game-canvas"),uc=document.getElementById("loading-overlay"),Ro=document.getElementById("loading-bar-fill"),xl=document.getElementById("loading-status"),oh=document.getElementById("menu-overlay"),Jf=document.getElementById("menu-track-label"),pc=document.getElementById("track-select-overlay"),vl=document.getElementById("track-cards"),Zo=document.getElementById("hud"),Lr=document.getElementById("start-lights"),Sd=document.getElementById("start-lights-label"),Qo=[1,2,3,4,5].map(a=>document.getElementById(`light-${a}`)),Cr=document.getElementById("pause-overlay"),ch=document.getElementById("finish-overlay"),gp=document.getElementById("credits-overlay"),uM=document.getElementById("hud-pos"),pM=document.getElementById("hud-lap"),mM=document.getElementById("hud-time"),bM=document.getElementById("hud-fps"),gM=document.getElementById("hud-speed"),xM=document.getElementById("hud-gear"),_l=document.getElementById("hud-drs-badge"),yl=document.getElementById("btn-drs"),vM=document.getElementById("hud-wrongway"),_M=document.getElementById("bar-gas"),yM=document.getElementById("bar-brake"),Ml=document.getElementById("bar-steer"),mr=document.getElementById("minimap-canvas"),et=mr?mr.getContext("2d"):null,Zf=document.getElementById("hud-fps-pill"),ks=document.getElementById("setup-overlay"),Qf=document.getElementById("setup-track-name"),$o=document.getElementById("btn-setup-cam"),ni=document.getElementById("settings-overlay"),$f=document.getElementById("setting-gfx-label"),eu=document.getElementById("setting-cam-label"),ec=document.getElementById("setting-audio-label"),tu=document.getElementById("setting-fps-label"),nu=document.getElementById("pause-best-lap"),au=document.getElementById("pause-gfx-label"),tc=document.getElementById("pause-audio-label"),iu=document.getElementById("finish-best-lap"),Mi=document.getElementById("steer-sens-slider"),ws=document.getElementById("steer-sens-value"),br=document.getElementById("btn-size-slider"),su=document.getElementById("btn-size-value"),gr=document.getElementById("volume-slider"),nc=document.getElementById("volume-value"),Es=new URLSearchParams(window.location.search);let Ct="menu",un=Es.get("gfx")==="low",Gn=pr.includes(Es.get("cam"))?Es.get("cam"):"cockpit",La=(()=>{const a=Es.get("track");if(a&&Ba.some(e=>e.id===a))return a;try{const e=localStorage.getItem("lumiere_track");if(e&&Ba.some(t=>t.id===e))return e}catch{}return"spa"})(),Cn=(()=>{const a=Es.get("weather");if(a&&Ms.some(t=>t.id===a))return a;try{const t=localStorage.getItem("lumiere_weather");if(t&&Ms.some(n=>n.id===t))return t}catch{}const e=Ba.find(t=>t.id===La)||Ba[0];return(e==null?void 0:e.defaultWeather)||"sunny"})(),Ti=(()=>{const a=parseInt(Es.get("laps"),10);if(jf.includes(a))return a;try{const e=parseInt(localStorage.getItem("lumiere_laps"),10);if(jf.includes(e))return e}catch{}return lp})();function mc(){return Ba.find(a=>a.id===La)||Ba[0]}function ai(){return Ms.find(a=>a.id===Cn)||Ms[0]}let pa=(()=>{try{const a=parseFloat(localStorage.getItem("lumiere_steer_sens"));if(Number.isFinite(a)&&a>=.6&&a<=2)return a}catch{}return 1})();Mi&&(Mi.value=String(pa));ws&&(ws.textContent=`${pa.toFixed(1)}×`);let ts=(()=>{try{const a=parseFloat(localStorage.getItem("lumiere_btn_size"));if(Number.isFinite(a)&&a>=.75&&a<=1.35)return a}catch{}return 1})(),Dr=!0;function lh(a){ts=Math.max(.75,Math.min(1.35,Number(a)||1)),document.documentElement.style.setProperty("--btn-scale",String(ts)),br&&(br.value=String(ts)),su&&(su.textContent=`${Math.round(ts*100)}%`),Dr=!0}lh(ts);let ac=0,xr=0,Co=.55,Sl=0,wd=performance.now(),Io=0,wl=0,Ir=60,en=new dM,yi=(()=>{try{const a=parseFloat(localStorage.getItem("lumiere_volume"));if(Number.isFinite(a)&&a>=0&&a<=1)return a}catch{}return .8})();en.setVolume(yi);gr&&(gr.value=String(yi));nc&&(nc.textContent=`${Math.round(yi*100)}%`);let Ed=-1;const Mn=new Y_({canvas:fM,antialias:!1,powerPreference:"high-performance"});Mn.toneMapping=Dd;Mn.outputColorSpace=qt;Mn.shadowMap.type=xu;Mn.shadowMap.enabled=!un;const Jt=new ob,fn=new Rn(62,window.innerWidth/window.innerHeight,.08,1250),Oo=new Yb(13690106,9534047,.72);Jt.add(Oo);const mn=new np(16773590,2.85);mn.castShadow=!un;mn.shadow.mapSize.set(512,512);mn.shadow.camera.near=20;mn.shadow.camera.far=320;const bc=36;mn.shadow.camera.left=-bc;mn.shadow.camera.right=bc;mn.shadow.camera.top=bc;mn.shadow.camera.bottom=-bc;mn.shadow.bias=-7e-4;mn.shadow.radius=2.6;Jt.add(mn);Jt.add(mn.target);const MM=new J_,xp=new gd(Mn);xp.compileEquirectangularShader();const Bo=new Map;async function SM(a){if(Bo.has(a.id))return Bo.get(a.id);const e=await MM.loadAsync(a.hdriUrl);e.mapping=zo;const t=xp.fromEquirectangular(e),n={bg:e,env:t.texture};return Bo.set(a.id,n),n}const wM={uniforms:{tDiffuse:{value:null},uVignette:{value:.24},uWarmth:{value:.03},uSaturation:{value:1.07},uContrast:{value:1.05}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uWarmth;
    uniform float uSaturation;
    uniform float uContrast;
    varying vec2 vUv;
    void main() {
      vec4 col = texture2D(tDiffuse, vUv);
      vec3 c = col.rgb;
      // Subtle filmic colour grade (warm sunlit highlights, crisp shadows)
      c.r += uWarmth * (c.r * 0.6);
      c.b -= uWarmth * 0.35 * (c.r * 0.5);
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(luma), c, uSaturation);
      c = (c - 0.5) * uContrast + 0.5;
      // Soft natural corner vignette
      vec2 p = vUv - 0.5;
      float vig = 1.0 - dot(p, p) * uVignette * 2.1;
      c *= clamp(vig, 0.72, 1.0);
      gl_FragColor = vec4(max(c, 0.0), col.a);
    }
  `},ii=new ty(Mn),EM=new ny(Jt,fn),vp=new ys(new Me(window.innerWidth,window.innerHeight),.14,.32,.96),TM=new sy,_p=new ih(ry),Td=new ih(wM);ii.addPass(EM);ii.addPass(vp);ii.addPass(TM);ii.addPass(_p);ii.addPass(Td);function AM(a,e,t){ii.setPixelRatio(t),ii.setSize(a,e),vp.resolution.set(Math.max(1,Math.floor(a*t*.5)),Math.max(1,Math.floor(e*t*.5))),_p.material.uniforms.resolution.value.set(1/Math.max(1,a*t),1/Math.max(1,e*t))}let vr=(()=>{try{if(localStorage.getItem("lumiere_show_fps")==="0")return!1}catch{}return!0})();function dh(){Zf&&Zf.classList.toggle("hidden",!vr),tu&&(tu.textContent=vr?"On":"Off")}dh();let Ad=0;function gc(){const a=mc(),e=ai();Jf&&(Jf.textContent=`${a.shortName} · ${e.label} · ${Ti}L`),Qf&&(Qf.textContent=`${a.shortName} — ${a.city}`),document.querySelectorAll(".weather-card").forEach(t=>{t.classList.toggle("active",t.dataset.weather===Cn)}),document.querySelectorAll(".lap-chip").forEach(t=>{t.classList.toggle("active",parseInt(t.dataset.laps,10)===Ti)})}function yp(){const a=ai(),e=un?1:Math.min(window.devicePixelRatio||1,1.25);Mn.setPixelRatio(e),Mn.setSize(window.innerWidth,window.innerHeight),Mn.toneMappingExposure=a.exposure,Mn.shadowMap.enabled=!un,mn.castShadow=!un,AM(window.innerWidth,window.innerHeight,e);const t=Bo.get(a.id);Jt.background=new ke(a.bgHex),!un&&t?(Jt.environment=t.env,Jt.environmentIntensity=a.envInt):(Jt.environment=t?t.env:null,Jt.environmentIntensity=un?.45:a.envInt),Jt.fog=new Gd(a.fogHex,un?a.fogDensity*.85:a.fogDensity),Td.uniforms.uWarmth.value=a.id==="sunset"?.085:a.id==="rain"?-.02:a.id==="cloudy"?0:.025,Td.uniforms.uSaturation.value=a.id==="rain"?.94:a.id==="sunset"?1.14:1.07,Oo.color.setHex(a.hemiSky),Oo.groundColor.setHex(a.hemiGround),Oo.intensity=a.hemiInt,mn.color.setHex(a.sunColor),mn.intensity=a.sunInt;const n=un?"Low":"Standard";au&&(au.textContent=n),$f&&($f.textContent=n),ec&&(ec.textContent=en.enabled?"On":"Off"),tc&&(tc.textContent=en.enabled?"On":"Off"),dh(),gc()}function hh(){const a=hM[Gn];$o&&($o.textContent=a),eu&&(eu.textContent=a)}let xi=null,sa=null;const Rd=520;let vi=null,ns=null;const Cd=14,RM=ei.length*Cd;function CM(){const a=document.createElement("canvas");a.width=64,a.height=64;const e=a.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);return t.addColorStop(0,"rgba(240, 247, 255, 0.85)"),t.addColorStop(.35,"rgba(225, 238, 250, 0.42)"),t.addColorStop(.7,"rgba(210, 226, 242, 0.12)"),t.addColorStop(1,"rgba(210, 226, 242, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new sn(a)}function IM(){const a=document.createElement("canvas");a.width=16,a.height=64;const e=a.getContext("2d"),t=e.createLinearGradient(0,0,0,64);return t.addColorStop(0,"rgba(225, 238, 250, 0.0)"),t.addColorStop(.3,"rgba(235, 245, 255, 0.82)"),t.addColorStop(.8,"rgba(225, 238, 250, 0.55)"),t.addColorStop(1,"rgba(225, 238, 250, 0.0)"),e.fillStyle=t,e.fillRect(6,0,4,64),new sn(a)}function PM(){if(!xi){sa=new Float32Array(Rd*3);for(let t=0;t<Rd;t++)sa[t*3]=(Math.random()-.5)*90,sa[t*3+1]=Math.random()*26,sa[t*3+2]=(Math.random()-.5)*90;const e=new Rt;e.setAttribute("position",new vt(sa,3)),xi=new bd(e,new Xo({map:IM(),color:15134712,size:.58,transparent:!0,opacity:.58,depthWrite:!1})),xi.frustumCulled=!1,Jt.add(xi)}if(!vi){ns=new Float32Array(RM*3);const e=new Rt;e.setAttribute("position",new vt(ns,3)),vi=new bd(e,new Xo({map:CM(),color:15397626,size:1.85,transparent:!0,opacity:.24,depthWrite:!1})),vi.frustumCulled=!1,Jt.add(vi)}const a=ai().hasRain;xi.visible=a,vi.visible=a}function kM(a){if(!ai().hasRain||!xi||!vi||!He)return;const e=He.state;for(let n=0;n<Rd;n++){let i=sa[n*3],s=sa[n*3+1]-34*a,r=sa[n*3+2];s<e.y-1&&(i=e.x+(Math.random()-.5)*86,s=e.y+18+Math.random()*14,r=e.z+(Math.random()-.5)*86),sa[n*3]=i,sa[n*3+1]=s,sa[n*3+2]=r}xi.geometry.attributes.position.needsUpdate=!0;let t=0;for(let n=0;n<Sn.length;n++){const i=Sn[n].state,s=i.speed>0?i.speed:0,r=Math.sin(i.yaw),o=Math.cos(i.yaw),c=o,l=-r;for(let d=0;d<Cd;d++){if(s<5)ns[t*3+1]=-999;else{const h=d/Cd*(2.6+s*.14),p=(d%2===0?1:-1)*(.45+Math.random()*.85);ns[t*3]=i.x-r*(2.3+h)+c*p,ns[t*3+1]=i.y+.18+Math.random()*(.5+h*.14),ns[t*3+2]=i.z-o*(2.3+h)+l*p}t++}}vi.geometry.attributes.position.needsUpdate=!0}function LM(a){const e=(a==null?void 0:a.colors)||["#e62b2d","#ffffff","#0f172a"];if((a==null?void 0:a.type)==="v"){const n=24/e.length;return`<svg class="flag-badge" viewBox="0 0 24 16">${e.map((i,s)=>`<rect x="${s*n}" y="0" width="${n+.5}" height="16" fill="${i}"/>`).join("")}</svg>`}if((a==null?void 0:a.type)==="circle")return`<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${e[0]}"/><circle cx="12" cy="8" r="4.2" fill="${e[1]}"/></svg>`;if((a==null?void 0:a.type)==="diamond")return`<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${e[0]}"/><polygon points="12,2 22,8 12,14 2,8" fill="${e[1]}"/><circle cx="12" cy="8" r="3.2" fill="${e[2]}"/></svg>`;if((a==null?void 0:a.type)==="uae")return`<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="5.4" y="0" fill="${e[1]}"/><rect width="24" height="5.4" y="5.3" fill="${e[2]}"/><rect width="24" height="5.4" y="10.6" fill="${e[3]}"/><rect width="6.5" height="16" fill="${e[0]}"/></svg>`;if((a==null?void 0:a.type)==="union"||(a==null?void 0:a.type)==="canton")return`<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${e[0]}"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="${e[2]}" stroke-width="2.8"/><path d="M12,0 V16 M0,8 H24" stroke="${e[2]}" stroke-width="4.5"/><path d="M12,0 V16 M0,8 H24" stroke="${e[1]}" stroke-width="2.4"/></svg>`;if((a==null?void 0:a.type)==="stripes")return`<svg class="flag-badge" viewBox="0 0 24 16">${[0,1,2,3,4,5,6].map(n=>`<rect y="${n*2.3}" width="24" height="2.35" fill="${n%2===0?e[0]:e[1]}"/>`).join("")}<rect width="10" height="9" fill="${e[2]}"/></svg>`;if((a==null?void 0:a.type)==="solid")return`<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${e[0]}"/><rect x="6" y="6.5" width="12" height="3" rx="1" fill="${e[1]}"/></svg>`;const t=16/e.length;return`<svg class="flag-badge" viewBox="0 0 24 16">${e.map((n,i)=>`<rect x="0" y="${i*t}" width="24" height="${t+.5}" fill="${n}"/>`).join("")}</svg>`}function DM(a){const e=a.controlPoints,n=new cs(e.map(([f,_,x])=>new C(f,_,x)),!0,"catmullrom",.45).getPoints(100);let i=1/0,s=-1/0,r=1/0,o=-1/0;for(const f of n)f.x<i&&(i=f.x),f.x>s&&(s=f.x),f.z<r&&(r=f.z),f.z>o&&(o=f.z);const c=200,l=96,d=12,h=Math.min((c-d*2)/Math.max(1,s-i),(l-d*2)/Math.max(1,o-r)),p=(c-(s-i)*h)*.5,b=(l-(o-r)*h)*.5,u=n.map((f,_)=>`${_===0?"M":"L"}${(p+(s-f.x)*h).toFixed(1)},${(b+(o-f.z)*h).toFixed(1)}`).join(" ")+" Z",g=(p+(s-n[0].x)*h).toFixed(1),m=(b+(o-n[0].z)*h).toFixed(1);return`<svg class="track-outline-svg" viewBox="0 0 ${c} ${l}"><path d="${u}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="7.5" stroke-linejoin="round"/><path d="${u}" fill="none" stroke="#f8fafc" stroke-width="3.0" stroke-linejoin="round"/><circle cx="${g}" cy="${m}" r="4.2" fill="#e62b2d" stroke="#ffffff" stroke-width="1.3"/></svg>`}function Mp(){vl&&(vl.innerHTML=Ba.map(a=>`
    <button class="track-card track-card-24 ${a.id===La?"selected":""}" data-track="${a.id}" type="button">
      ${DM(a)}
      <div class="track-card-head">
        ${LM(a.flag)}
        <div>
          <div class="track-card-title">${a.shortName}</div>
          <div class="track-card-sub">${a.city}</div>
        </div>
      </div>
      <div class="track-card-meta"><span>${a.lengthLabel}</span><span>${a.cornersLabel}T</span><span>${a.elevLabel}</span></div>
    </button>
  `).join(""),vl.querySelectorAll(".track-card").forEach(a=>{a.addEventListener("click",async()=>{La=a.dataset.track,Cn=mc().defaultWeather||"sunny";try{localStorage.setItem("lumiere_track",La),localStorage.setItem("lumiere_weather",Cn)}catch{}Mp(),pc.classList.add("hidden"),uc.classList.remove("hidden"),await Ts(),gc(),Ct==="menu"&&ks.classList.remove("hidden")})}))}let Wt=null;const Sn=[];let He=null,Pr=!1,Id=null;function FM(a){if(!a||!mr)return;const e=a.samples;let t=1/0,n=-1/0,i=1/0,s=-1/0;for(const f of e)f.pos.x<t&&(t=f.pos.x),f.pos.x>n&&(n=f.pos.x),f.pos.z<i&&(i=f.pos.z),f.pos.z>s&&(s=f.pos.z);const r=mr.width,o=mr.height,c=20,l=Math.min((r-c*2)/Math.max(1,n-t),(o-c*2)/Math.max(1,s-i)),d=(r-(n-t)*l)*.5,h=(o-(s-i)*l)*.5,p=f=>d+(n-f)*l,b=f=>h+(s-f)*l,u=[],g=[];for(let f=0;f<e.length;f+=3)u.push([p(e[f].pos.x),b(e[f].pos.z)]),g.push(!!e[f].isDrsZone);const m=e[0];Id={pts:u,drsPts:g,toMapX:p,toMapY:b,w:r,h:o,startPt:[p(m.pos.x),b(m.pos.z)],startDir:[-m.left.x,-m.left.z]}}function NM(){if(!et||!Id||Ct==="menu")return;const{pts:a,drsPts:e,toMapX:t,toMapY:n,w:i,h:s,startPt:r,startDir:o}=Id;et.clearRect(0,0,i,s),et.lineCap="round",et.lineJoin="round",et.beginPath();for(let l=0;l<a.length;l++)l===0?et.moveTo(a[l][0],a[l][1]):et.lineTo(a[l][0],a[l][1]);et.closePath(),et.strokeStyle="rgba(15, 23, 42, 0.72)",et.lineWidth=11.5,et.stroke(),et.strokeStyle="rgba(248, 250, 252, 0.92)",et.lineWidth=5,et.stroke(),et.strokeStyle="#22c55e",et.lineWidth=5.2,et.beginPath();let c=!1;for(let l=0;l<a.length;l++)e[l]?c?et.lineTo(a[l][0],a[l][1]):(et.moveTo(a[l][0],a[l][1]),c=!0):c&&(c=!1);et.stroke(),et.beginPath(),et.moveTo(r[0]-o[0]*8,r[1]-o[1]*8),et.lineTo(r[0]+o[0]*8,r[1]+o[1]*8),et.strokeStyle="#facc15",et.lineWidth=4,et.stroke();for(const l of Sn){if(l.cfg.isPlayer)continue;const d=t(l.state.x),h=n(l.state.z);et.beginPath(),et.arc(d,h,4.8,0,Math.PI*2),et.fillStyle=`#${l.cfg.paint.toString(16).padStart(6,"0")}`,et.fill(),et.lineWidth=1.5,et.strokeStyle="#ffffff",et.stroke()}if(He){const l=t(He.state.x),d=n(He.state.z),{fx:h,fz:p}=pp(He.state.yaw),b=-h,u=-p;et.beginPath(),et.arc(l,d,10.5,0,Math.PI*2),et.fillStyle="rgba(230, 43, 45, 0.34)",et.fill(),et.beginPath(),et.moveTo(l+b*13,d+u*13),et.lineTo(l-u*7-b*5.5,d+b*7-u*5.5),et.lineTo(l+u*7-b*5.5,d-b*7-u*5.5),et.closePath(),et.fillStyle="#e62b2d",et.fill(),et.lineWidth=2,et.strokeStyle="#ffffff",et.stroke()}}let Nn=null,ds=[],ca=[];function UM(a){a&&a.traverse(e=>{var t;if(e.geometry&&!((t=e.userData)!=null&&t.keepGeom)&&e.geometry.dispose(),e.material){const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)i.map&&i.map.isCanvasTexture&&i.map.dispose()}})}async function Ts(){const a=mc(),e=ai();Ro.style.width="18%",xl.textContent=`Loading ${a.name} (${e.label})…`;try{await SM(e)}catch(h){console.warn("HDRI load fallback:",h)}yp(),hh();const t=Jt.getObjectByName("track_world");t&&(UM(t),Jt.remove(t)),He&&Jt.remove(He.rig.root),Nn&&(Jt.remove(Nn.group),Nn=null),Sn.length=0,ds=[],ca=[],Wt=my(Jt,un,a,e),FM(Wt),PM(),Ro.style.width="48%",xl.textContent="Loading F1 grid (12 cars)…";const n=e.sunPos;mn.position.set(n[0],n[1],n[2]);const i=ei.find(h=>h.isPlayer),s=ei.filter(h=>!h.isPlayer),o=await cM(i,un?"/models/rb22_low.glb":"/models/rb22.glb",un,e.isWet),c=Wt.gridSlots[i.gridSlot],l=Jo(i,c);Ss(l,c,Wt);const d=e.id==="sunset";o.syncVisuals(l,Gn,!0,d),Jt.add(o.root),He={cfg:i,state:l,rig:o},Sn.push(He),ds.push(l),Ro.style.width="78%",Nn=await lM(s,un,e.isWet);for(let h=0;h<s.length;h++){const p=s[h],b=Wt.gridSlots[p.gridSlot],u=Jo(p,b);Ss(u,b,Wt),Sn.push({cfg:p,state:u,rig:null}),ds.push(u),ca.push(u)}Nn.syncFleet(ca,d),Jt.add(Nn.group),Ro.style.width="100%",xl.textContent="Ready!",setTimeout(()=>{uc.classList.add("hidden"),Ct==="menu"&&oh.classList.remove("hidden")},120)}const Yn=new Set,as={left:!1,right:!1,gas:!1,brake:!1},Da={left:!1,right:!1,gas:!1,brake:!1},Sp=[{id:"btn-steer-left",field:"left"},{id:"btn-steer-right",field:"right"},{id:"btn-gas",field:"gas"},{id:"btn-brake",field:"brake"}],_r=new Map,is=new Map,ir=new Set,sr={events:0,maxSimultaneous:0,dropped:0};function rr(a,e){const t=is.get(a)||document.getElementById(a);t&&t.classList.toggle("pressed",e)}function ic(){var a;for(const{id:e,field:t}of Sp){const n=Da[t]||(((a=_r.get(e))==null?void 0:a.size)||0)>0;as[t]=n,rr(e,n)}}function OM(){Da.left=!1,Da.right=!1,Da.gas=!1,Da.brake=!1,ir.clear();for(const a of _r.values())a.clear();ic()}let Xn=null;function BM(){const a=is.get("btn-steer-left"),e=is.get("btn-steer-right"),t=is.get("btn-brake"),n=is.get("btn-gas");if(!a||!e||!t||!n)return;const i=a.getBoundingClientRect(),s=e.getBoundingClientRect(),r=t.getBoundingClientRect(),o=n.getBoundingClientRect();i.width===0||o.width===0||(Xn={leftTop:Math.min(i.top,s.top)-38,leftMaxX:s.right+32,leftMidX:(i.right+s.left)*.5,rightTop:Math.min(r.top,o.top)-38,rightMinX:r.left-32,rightMidX:(r.right+o.left)*.5,vw:window.innerWidth,vh:window.innerHeight},Dr=!1)}function ru(a,e){return(Dr||!Xn)&&BM(),Xn?a>=0&&a<=Xn.leftMaxX&&e>=Xn.leftTop&&e<=Xn.vh?a<=Xn.leftMidX?"left":"right":a>=Xn.rightMinX&&a<=Xn.vw&&e>=Xn.rightTop&&e<=Xn.vh?a<=Xn.rightMidX?"brake":"gas":null:null}function ou(a){var e;return!!((e=a==null?void 0:a.closest)!=null&&e.call(a,".hud-btn, .quick-btn, .modal-card, #menu-overlay, #track-select-overlay, #credits-overlay, input, a"))}const El=new Map;function zM(a){var i,s;if(Ct!=="racing"&&Ct!=="countdown")return;if(sr.events+=1,a.type==="touchstart")for(let r=0;r<a.changedTouches.length;r++){const o=a.changedTouches[r];ou(o.target)?ir.add(o.identifier):(ir.delete(o.identifier),ru(o.clientX,o.clientY)||El.set(o.identifier,{startX:o.clientX,startY:o.clientY,triggered:!1}))}else if(a.type==="touchmove")for(let r=0;r<a.changedTouches.length;r++){const o=a.changedTouches[r],c=El.get(o.identifier);if(c&&!c.triggered){const l=o.clientY-c.startY,d=Math.abs(o.clientX-c.startX);Math.abs(l)>=48&&Math.abs(l)>d*1.35&&(c.triggered=!0,Ds())}}let e=0,t=0;const n={left:!1,right:!1,gas:!1,brake:!1};for(let r=0;r<a.touches.length;r++){const o=a.touches[r];if(ir.has(o.identifier))continue;const c=ru(o.clientX,o.clientY);if(c)n[c]=!0,t++,e++;else if((s=(i=o.target)==null?void 0:i.closest)!=null&&s.call(i,".touch-btn")){e++;const l=o.target.closest(".touch-btn").id;l==="btn-steer-left"?(n.left=!0,t++):l==="btn-steer-right"?(n.right=!0,t++):l==="btn-brake"?(n.brake=!0,t++):l==="btn-gas"&&(n.gas=!0,t++)}}if(t>sr.maxSimultaneous&&(sr.maxSimultaneous=t),t<e&&(sr.dropped+=e-t),a.type==="touchend"||a.type==="touchcancel")for(let r=0;r<a.changedTouches.length;r++){const o=a.changedTouches[r].identifier;ir.delete(o),El.delete(o)}(e>0||!ou(a.target))&&a.cancelable&&a.preventDefault(),Da.left=n.left,Da.right=n.right,Da.gas=n.gas,Da.brake=n.brake,(n.left||n.right||n.gas||n.brake)&&en.unlock(),ic()}for(const{id:a}of Sp){const e=document.getElementById(a);if(!e)continue;is.set(a,e),_r.set(a,new Set),e.addEventListener("pointerdown",n=>{if(n.pointerType==="touch"&&n.isTrusted)return;n.preventDefault(),en.unlock();const i=n.pointerType==="touch"?"ps":"p";if(_r.get(a).add(`${i}:${n.pointerId}`),n.pointerType!=="touch")try{e.setPointerCapture(n.pointerId)}catch{}ic()});const t=n=>{if(n.pointerType==="touch"&&n.isTrusted)return;const i=n.pointerType==="touch"?"ps":"p";_r.get(a).delete(`${i}:${n.pointerId}`),ic()};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("contextmenu",n=>n.preventDefault())}for(const a of["touchstart","touchmove","touchend","touchcancel"])document.addEventListener(a,zM,{capture:!0,passive:!1});document.addEventListener("gesturestart",a=>a.preventDefault(),{passive:!1});let Pd=!1;function wp(){en.unlock(),Ct==="racing"&&He&&(rh(He.state)?en.playDrsBeep(!0):Pd=!0)}window.addEventListener("keydown",a=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(a.code)&&a.preventDefault(),a.repeat||(a.code==="KeyC"?Ds():a.code==="KeyE"||a.code==="ShiftLeft"||a.code==="ShiftRight"?wp():a.code==="KeyP"||a.code==="Escape"?fh():a.code==="KeyR"&&(Ct==="racing"||Ct==="paused")?jM():a.code==="Enter"&&Ct==="menu"&&Ls()),en.unlock(),Yn.add(a.code)});window.addEventListener("keyup",a=>Yn.delete(a.code));window.addEventListener("blur",()=>{Yn.clear(),OM()});function HM(){const a=Yn.has("KeyA")||Yn.has("ArrowLeft")||as.left,e=Yn.has("KeyD")||Yn.has("ArrowRight")||as.right,t=Yn.has("KeyW")||Yn.has("ArrowUp")||as.gas,n=Yn.has("KeyS")||Yn.has("ArrowDown")||Yn.has("Space")||as.brake,i=Pd;return Pd=!1,rr("btn-steer-left",a),rr("btn-steer-right",e),rr("btn-gas",t),rr("btn-brake",n),{steer:(e?1:0)-(a?1:0),throttle:t?1:0,brake:n?1:0,drs:i}}function jM(){if(!He||!Wt)return;const a=He.state,e=Wt.samples[a.trackIdx];a.x=e.pos.x,a.z=e.pos.z,a.y=e.pos.y,a.yaw=Math.atan2(e.flatTan.x,e.flatTan.z),a.vx=0,a.vz=0,a.speed=0,a.steer=0}function Ls(){en.unlock(),ac=0,xr=0,Ad=0,Pr=!1;for(let e=0;e<Sn.length;e++){const t=Sn[e];Ss(t.state,Wt.gridSlots[t.cfg.gridSlot],Wt),t.state.aiState=null}const a=Cn==="sunset";He&&He.rig.syncVisuals(He.state,Gn,!0,a),Nn&&Nn.syncFleet(ca,a),oh.classList.add("hidden"),pc.classList.add("hidden"),ks.classList.add("hidden"),ni.classList.add("hidden"),Cr.classList.add("hidden"),ch.classList.add("hidden"),Zo.classList.remove("hidden"),Lr.classList.remove("hidden"),Qo.forEach(e=>{e.className="light-bulb"}),Sd.textContent="LIGHTS",Dr=!0,Ct="countdown"}function Ds(){Gn=pr[(pr.indexOf(Gn)+1)%pr.length],hh(),He&&He.rig.syncVisuals(He.state,Gn,!0,Cn==="sunset")}async function Ep(){un=!un;const a=!ni.classList.contains("hidden");uc.classList.remove("hidden"),await Ts(),Ct==="paused"?(Cr.classList.remove("hidden"),Zo.classList.remove("hidden")):(Ct==="racing"||Ct==="countdown")&&Zo.classList.remove("hidden"),a&&ni.classList.remove("hidden")}function GM(){en.unlock(),en.setEnabled(!en.enabled);const a=en.enabled?"On":"Off";tc&&(tc.textContent=a),ec&&(ec.textContent=a)}function VM(){vr=!vr;try{localStorage.setItem("lumiere_show_fps",vr?"1":"0")}catch{}dh()}function fh(){Ct==="racing"?(Ct="paused",nu&&He&&(nu.textContent=He.state.bestLapTime?yr(He.state.bestLapTime):"—"),Cr.classList.remove("hidden"),en.update(0,0,!1)):Ct==="paused"&&(Ct="racing",ni.classList.add("hidden"),Cr.classList.add("hidden"))}function Tp(){Ct="menu",Pr=!1,Cr.classList.add("hidden"),ch.classList.add("hidden"),ks.classList.add("hidden"),ni.classList.add("hidden"),Zo.classList.add("hidden"),Lr.classList.add("hidden"),oh.classList.remove("hidden"),en.update(0,0,!1);for(let e=0;e<Sn.length;e++)Ss(Sn[e].state,Wt.gridSlots[Sn[e].cfg.gridSlot],Wt);const a=Cn==="sunset";He&&He.rig.syncVisuals(He.state,"chase",!1,a),Nn&&Nn.syncFleet(ca,a)}function yr(a){if(a===null||!Number.isFinite(a))return"--:--.-";const e=Math.floor(a/60),t=Math.floor(a%60),n=Math.floor(a*10%10);return`${e}:${String(t).padStart(2,"0")}.${n}`}function Ap(){return[...Sn].sort((a,e)=>a.state.finished&&e.state.finished?a.state.finishTime-e.state.finishTime:a.state.finished?-1:e.state.finished?1:e.state.progress-a.state.progress)}function WM(){Ct="finished",Lr.classList.add("hidden"),en.update(0,0,!1);const a=Ap();document.getElementById("finish-pos").textContent=`P${a.findIndex(e=>e.cfg.isPlayer)+1}`,iu&&He&&(iu.textContent=He.state.bestLapTime?`Best Lap: ${yr(He.state.bestLapTime)}`:"Best Lap: —"),document.getElementById("finish-results").innerHTML=a.map((e,t)=>{const n=e.state.avgSpeedSamples>0?e.state.avgSpeedAccum/e.state.avgSpeedSamples:0,i=e.state.finished?yr(e.state.finishTime):`Lap ${e.state.lap}`,s=e.state.bestLapTime?yr(e.state.bestLapTime):"—";return`<div class="result-row ${e.cfg.isPlayer?"is-player":""}"><strong>P${t+1}</strong><span>${e.cfg.name}</span><span>${Math.round(e.state.topSpeedKmh)}/${Math.round(n)}</span><span>${s}</span><span>${i}</span></div>`}).join(""),ch.classList.remove("hidden")}document.getElementById("btn-play").addEventListener("click",Ls);document.getElementById("btn-menu-tracks").addEventListener("click",()=>{Mp(),pc.classList.remove("hidden")});document.getElementById("btn-tracks-close").addEventListener("click",()=>pc.classList.add("hidden"));document.getElementById("btn-menu-setup").addEventListener("click",()=>{gc(),ks.classList.remove("hidden")});document.getElementById("btn-setup-close").addEventListener("click",()=>ks.classList.add("hidden"));document.getElementById("btn-setup-start").addEventListener("click",Ls);$o&&$o.addEventListener("click",Ds);document.querySelectorAll(".weather-card").forEach(a=>{a.addEventListener("click",async()=>{const e=a.dataset.weather;if(e!==Cn){Cn=e;try{localStorage.setItem("lumiere_weather",e)}catch{}uc.classList.remove("hidden"),await Ts(),Ct==="menu"&&ks.classList.remove("hidden")}})});document.querySelectorAll(".lap-chip").forEach(a=>{a.addEventListener("click",()=>{const e=parseInt(a.dataset.laps,10);if([1,3,5,10].includes(e)){Ti=e;try{localStorage.setItem("lumiere_laps",String(Ti))}catch{}gc()}})});document.getElementById("btn-menu-settings").addEventListener("click",()=>ni.classList.remove("hidden"));document.getElementById("btn-settings-close").addEventListener("click",()=>ni.classList.add("hidden"));document.getElementById("btn-setting-gfx").addEventListener("click",Ep);document.getElementById("btn-setting-cam").addEventListener("click",Ds);document.getElementById("btn-setting-audio").addEventListener("click",GM);document.getElementById("btn-setting-fps").addEventListener("click",VM);document.getElementById("btn-menu-credits").addEventListener("click",()=>gp.classList.remove("hidden"));document.getElementById("btn-credits-close").addEventListener("click",()=>gp.classList.add("hidden"));function Rp(a,e){const t=document.getElementById(a);if(!t)return;let n=0;t.addEventListener("touchstart",i=>{i.preventDefault(),i.stopPropagation(),n=performance.now(),t.classList.add("pressed"),e()},{passive:!1}),t.addEventListener("touchend",()=>t.classList.remove("pressed")),t.addEventListener("touchcancel",()=>t.classList.remove("pressed")),t.addEventListener("click",i=>{performance.now()-n<400||(i.preventDefault(),e())})}Rp("btn-cam",Ds);Rp("btn-drs",wp);document.getElementById("btn-pause").addEventListener("click",fh);document.getElementById("btn-resume").addEventListener("click",fh);document.getElementById("btn-pause-settings").addEventListener("click",()=>ni.classList.remove("hidden"));document.getElementById("btn-pause-cam").addEventListener("click",Ds);document.getElementById("btn-restart").addEventListener("click",Ls);document.getElementById("btn-pause-menu").addEventListener("click",Tp);document.getElementById("btn-finish-restart").addEventListener("click",Ls);document.getElementById("btn-finish-menu").addEventListener("click",Tp);Mi&&Mi.addEventListener("input",()=>{pa=Math.max(.6,Math.min(2,parseFloat(Mi.value)||1)),ws&&(ws.textContent=`${pa.toFixed(1)}×`);try{localStorage.setItem("lumiere_steer_sens",String(pa))}catch{}});br&&br.addEventListener("input",()=>{lh(parseFloat(br.value)||1);try{localStorage.setItem("lumiere_btn_size",String(ts))}catch{}});gr&&gr.addEventListener("input",()=>{yi=Math.max(0,Math.min(1,parseFloat(gr.value)||0)),en.setVolume(yi),nc&&(nc.textContent=`${Math.round(yi*100)}%`);try{localStorage.setItem("lumiere_volume",String(yi))}catch{}});window.addEventListener("resize",()=>{fn.aspect=window.innerWidth/window.innerHeight,fn.updateProjectionMatrix(),Ed=fn.fov,Dr=!0,yp()});const Tl=new C,Al=new C,Rl=new C,Cl=new C;let $i=!1,fa=null;function tr(a){Math.abs(a-Ed)>.15&&(fn.fov=a,fn.updateProjectionMatrix(),Ed=a)}function qM(a){if(!He)return;if(fa){tr(fa.fov||46),fn.position.set(fa.px,fa.py,fa.pz),fn.lookAt(fa.lx,fa.ly,fa.lz);return}const e=He.state;if(Ct==="menu"){Co+=a*.24,tr(42),fn.position.set(e.x+Math.sin(Co)*5.6,e.y+1.65+Math.sin(Co*.7)*.18,e.z+Math.cos(Co)*5.6),fn.lookAt(e.x,e.y+.5,e.z+.35),$i=!1;return}const t=Math.sin(e.yaw),n=Math.cos(e.yaw),i=n,s=-t,r=Math.min(1,Math.max(0,(Math.abs(e.speed)*3.6-140)/185)),o=r*r*.0045,c=e.surface==="kerb"?.011:e.surface==="gravel"||e.surface==="grass"?.015:0,l=performance.now()*.001,d=Math.sin(l*58)*o+(c>0?Math.sin(l*39)*c*.45:0),h=(e.suspBounce||0)*.52+Math.cos(l*71)*o+(c>0?Math.cos(l*46)*c:0),p=e.roadPitch||0,b=Math.sin(p);if(Gn==="cockpit"){tr(74+Math.min(9,Math.max(0,e.speed*.095)));const u=e.y+1.12+h;fn.position.set(e.x+i*d,u,e.z+s*d);const g=d*.5-e.steer*.65;fn.lookAt(e.x+t*14+i*g,e.y+.66+h*.35-b*14,e.z+n*14+s*g),fn.rotateZ((e.visualRoll+(e.suspRoll||0))*.3),$i=!1;return}if(Gn==="tcam"){tr(66+Math.min(9,Math.max(0,e.speed*.09))),fn.position.set(e.x-t*.35+i*d*.6,e.y+1.32+h*.5,e.z-n*.35+s*d*.6),fn.lookAt(e.x+t*16-i*e.steer*.4,e.y+.7-b*16,e.z+n*16-s*e.steer*.4),$i=!1;return}if(tr(54+Math.min(11,Math.max(0,e.speed*.11))),Rl.set(e.x-t*5.05+d*2,e.y+1.98+h*1.3,e.z-n*5.05),Cl.set(e.x+t*9.5,e.y+.78,e.z+n*9.5),!$i)Tl.copy(Rl),Al.copy(Cl),$i=!0;else{const u=1-Math.exp(-11.5*a);Tl.lerp(Rl,u),Al.lerp(Cl,u)}fn.position.copy(Tl),fn.lookAt(Al)}let cu=0,lu="",du="",hu=-1,fu=-1,uu=!1,pu="",mu="",bu=!1,Cp=0,kd=0;function XM(a){if(!He||Ct==="menu")return;const e=He.state,t=String(Math.round(Math.max(0,Math.abs(e.speed)*3.6)));t!==lu&&(gM.textContent=t,lu=t);const n=dp(e.speed);n!==du&&(xM.textContent=n,du=n);const i=Math.round(e.throttle*100);i!==hu&&(_M.style.height=`${i}%`,hu=i);const s=Math.round(e.brake*100);if(s!==fu&&(yM.style.height=`${s}%`,fu=s),Ml){const c=Math.min(50,Math.abs(e.steer)*50);Ml.style.width=`${c.toFixed(1)}%`,Ml.style.left=e.steer<0?`${(50-c).toFixed(1)}%`:"50%"}let r="drs-off",o="DRS";if(e.drsActive?(r="drs-active",o=`DRS ${e.drsTimer.toFixed(1)}s`):e.drsCooldownTimer>0?(r="drs-cool",o=`${Math.ceil(e.drsCooldownTimer)}s`):e.drsReady&&(r="drs-ready",o="DRS"),(r!==pu||o!==mu)&&(pu=r,mu=o,_l&&(_l.className=`drs-badge ${r}`,_l.textContent=o),yl&&(yl.className=`quick-btn drs-quick-btn ${r}`,yl.textContent=e.drsActive?"OPEN":e.drsCooldownTimer>0?o:"DRS")),e.wrongWay!==uu&&(vM.classList.toggle("hidden",!e.wrongWay),uu=e.wrongWay),a-cu>110){cu=a;const c=Ap().findIndex(l=>l.cfg.isPlayer)+1;uM.innerHTML=`P${c}<span class="hud-dim">/${ei.length}</span>`,pM.innerHTML=`${Math.min(Ti,e.lap)}<span class="hud-dim">/${Ti}</span>`,mM.textContent=yr(ac),bM.textContent=String(Ir)}}const Fn=1/60,KM={lineOffset:0,cornerConfidence:.94,brakeEarlyFactor:.92,throttleRate:1,lookaheadBase:14,lookaheadGain:.34,mistakeChance:0,mistakeStrength:0,maxSpeedCap:it.maxSpeed};function Ip(a){requestAnimationFrame(Ip);const e=Math.min(.05,Math.max(.001,(a-wd)/1e3));if(wd=a,Io+=e,wl++,Io>=.4&&(Ir=Math.round(wl/Io),Ct==="racing"&&(Cp+=Ir,kd++),Io=0,wl=0),Ct==="countdown"){xr+=e;const t=Math.min(5,Math.floor(xr/.42)+1);xr<2.3?(t>Ad&&(Ad=t,en.playBeep(!1)),Qo.forEach((n,i)=>n.classList.toggle("red",i<t)),Sd.textContent=t>=5?"HOLD…":"READY"):(en.playBeep(!0),Qo.forEach(n=>{n.className="light-bulb go"}),Sd.textContent="GO!",Ct="racing",setTimeout(()=>{Ct==="racing"&&Lr.classList.add("hidden")},650))}if(Ct==="racing"||Ct==="countdown"){const t=Ct==="racing",n=ai(),i=n.gripMult,s=n.id==="sunset",r=Pr?null:HM();for(Sl+=e;Sl>=Fn;){Sl-=Fn,t&&(ac+=Fn);for(let o=0;o<Sn.length;o++){const c=Sn[o],l=c.cfg.isPlayer?Pr?Md(c.state,KM,ds,Wt,Fn):r:Md(c.state,c.cfg.ai,ds,Wt,Fn);yd(c.state,l,Fn,Wt,ac,t,c.cfg.isPlayer?pa:1,i,Ti)}t&&(mp(ds),bp(He==null?void 0:He.state,ca,Fn))}if(He){const o=He.state;bu&&!o.drsActive&&en.playDrsBeep(!1),bu=!!o.drsActive,He.rig.syncVisuals(o,Gn,!0,s),en.update(o.speed,o.throttle,t,o.yawRate||0,o.surface,n.isWet,dp(o.speed),o.drsActive),o.finished&&Ct==="racing"&&WM()}Nn&&Nn.syncFleet(ca,s),XM(a),NM()}if(kM(e),qM(e),!un&&He){const t=He.state,n=ai().sunPos;mn.position.set(t.x+n[0]*.65,t.y+n[1]*.65,t.z+n[2]*.65),mn.target.position.set(t.x,t.y,t.z),ii.render()}else Mn.render(Jt,fn)}window.__LUMIERE__={getMode:()=>Ct,getTouchState:()=>({...as}),getTouchStats:()=>({...sr}),getCameraMode:()=>Gn,getFps:()=>Ir,getAvgFps:()=>kd>0?+(Cp/kd).toFixed(1):Ir,setCustomCam:a=>{fa=a},clearCustomCam:()=>{fa=null,$i=!1},forceDrsActive:()=>{if(!He)return!1;const a=He.state;return a.inDrsZone=!0,a.drsCooldownTimer=0,a.speed=Math.max(a.speed,65),a.vx=Math.sin(a.yaw)*a.speed,a.vz=Math.cos(a.yaw)*a.speed,rh(a)},placePlayerOverAI:(a=10)=>{if(!He||!ca[a])return null;const e=ca[a],t=He.state;t.x=e.x+.5,t.z=e.z-.8,t.y=e.y,t.yaw=e.yaw,t.speed=e.speed,t.vx=e.vx,t.vz=e.vz;for(let n=0;n<25;n++)bp(t,ca,Fn);return He&&He.rig.syncVisuals(t,Gn,!0,Cn==="sunset"),Nn&&Nn.syncFleet(ca,Cn==="sunset"),{aiId:e.id,ghostOpacity:+e.ghostOpacity.toFixed(3)}},getDrsStatus:()=>He?{inZone:He.state.inDrsZone,ready:He.state.drsReady,active:He.state.drsActive,timer:+He.state.drsTimer.toFixed(2),cooldown:+He.state.drsCooldownTimer.toFixed(2)}:null,testLaneChange100:()=>{if(!Wt||!He)return null;const a=ei.find(n=>n.isPlayer),e=Jo(a,{x:0,z:0,yaw:0});Ss(e,{x:0,z:0,yaw:0},Wt),e.speed=100/3.6,e.vx=0,e.vz=100/3.6;const t={};for(let n=1;n<=60;n++)yd(e,{steer:-1,throttle:.4,brake:0},Fn,Wt,n*Fn,!0,pa,1),(n===4||n===15||n===30||n===60)&&(t[`f${n}_${(n*Fn*1e3).toFixed(0)}ms`]={steer:+e.steer.toFixed(3),wheelDeg:+(e.frontWheelAngle*180/Math.PI).toFixed(1),headingDeg:+(e.yaw*180/Math.PI).toFixed(1),lateralM:+e.x.toFixed(2),yawRateDegS:+(e.yawRate*180/Math.PI).toFixed(1)});return t},getTrackId:()=>La,getWeatherId:()=>Cn,setTrack:async a=>{if(Ba.some(e=>e.id===a)){La=a;try{localStorage.setItem("lumiere_track",a)}catch{}await Ts()}},setWeather:async a=>{if(Ms.some(e=>e.id===a)){Cn=a;try{localStorage.setItem("lumiere_weather",a)}catch{}await Ts()}},setButtonScale:a=>lh(a),setSteerSensitivity:a=>{pa=Math.max(.6,Math.min(2,Number(a)||1)),Mi&&(Mi.value=String(pa)),ws&&(ws.textContent=`${pa.toFixed(1)}×`)},getRenderStats:()=>{var a,e,t;return{calls:Mn.info.render.calls,triangles:Mn.info.render.triangles,geometries:Mn.info.memory.geometries,textures:Mn.info.memory.textures,isLowGfx:un,pixelRatio:Mn.getPixelRatio(),carCount:Sn.length,treeCount:((a=Jt.getObjectByName("distant_trees_crowns"))==null?void 0:a.count)||0,bushCount:((e=Jt.getObjectByName("roadside_bushes"))==null?void 0:e.count)||0,tuftCount:((t=Jt.getObjectByName("roadside_grass_tufts"))==null?void 0:t.count)||0}},setCameraMode:a=>{pr.includes(a)&&(Gn=a,hh(),He&&He.rig.syncVisuals(He.state,Gn,!0,Cn==="sunset"))},setLowGfx:async a=>{a!==un&&await Ep()},setAutoPilotTest:a=>{Pr=!!a},startInstantRace:()=>{Ls(),xr=2.4,Qo.forEach(a=>{a.className="light-bulb go"}),Lr.classList.add("hidden"),Ct="racing"},simulateFullLap:()=>{if(!Wt||!He)return null;const a=ei.map(u=>{const g=Jo(u,Wt.gridSlots[u.gridSlot]);return Ss(g,Wt.gridSlots[u.gridSlot],Wt),g}),e=ai().gripMult,t=ei.findIndex(u=>u.isPlayer),n=a[t];let i=0,s=0,r=0,o=1/0,c=-1/0,l=0,d=0;const h=130;let p=!1;for(;i<h&&n.lap<2;){i+=Fn;for(let u=0;u<a.length;u++){const g=ei[u],m=g.isPlayer?{lineOffset:0,cornerConfidence:.94,brakeEarlyFactor:.92,throttleRate:1,lookaheadBase:13.5,lookaheadGain:.32,mistakeChance:0,mistakeStrength:0,maxSpeedCap:it.maxSpeed}:g.ai,f=Md(a[u],m,a,Wt,Fn);yd(a[u],f,Fn,Wt,i,!0,1,e)}mp(a),n.drsActive&&!p&&d++,p=n.drsActive,r=Math.max(r,n.speed*3.6),s=Math.max(s,Math.abs(n.yawRate||0)*180/Math.PI),o=Math.min(o,n.y),c=Math.max(c,n.y),(n.surface==="grass"||n.surface==="gravel")&&l++}const b=a.filter(u=>!u.isPlayer).map(u=>+u.topSpeedKmh.toFixed(1));return{track:La,weather:Cn,gripMult:e,completedLap:n.lap>=2,lapTimeS:+i.toFixed(2),playerTopKmh:+r.toFixed(1),aiMaxTopKmh:Math.max(...b),aiMinTopKmh:Math.min(...b),drsActivations:d,maxYawRateDegS:+s.toFixed(1),minElevM:+o.toFixed(1),maxElevM:+c.toFixed(1),offTrackTicks:l}},getTelemetry:()=>Sn.map(a=>({id:a.cfg.id,name:a.cfg.name,tier:a.cfg.tier||"Player",x:+a.state.x.toFixed(2),y:+a.state.y.toFixed(2),z:+a.state.z.toFixed(2),yaw:+a.state.yaw.toFixed(4),yawRateDegS:+((a.state.yawRate||0)*180/Math.PI).toFixed(1),steer:+a.state.steer.toFixed(3),speedKmh:+(a.state.speed*3.6).toFixed(1),lap:a.state.lap,progress:+a.state.progress.toFixed(3),surface:a.state.surface,drsActive:!!a.state.drsActive,ghostOpacity:+(a.state.ghostOpacity??1).toFixed(2),maxSpeedCapKmh:a.cfg.ai?+(a.cfg.ai.maxSpeedCap*3.6).toFixed(1):it.maxSpeedKmh})),getTrackInfo:()=>({id:La,name:mc().name,totalLengthM:Math.round(Wt.totalLength),drsZones:Wt.drsZones.map(a=>({label:a.label,startFrac:+a.startFrac.toFixed(2),endFrac:+a.endFrac.toFixed(2)})),minTreeDistM:(()=>{const a=Jt.getObjectByName("distant_trees_crowns");if(!a)return null;let e=1/0;const t=new Ve,n=new C;for(let i=0;i<a.count;i++)a.getMatrixAt(i,t),n.setFromMatrixPosition(t),e=Math.min(e,Wt.distanceToCenterline(n.x,n.z));return+e.toFixed(1)})()})};Ts().then(()=>{wd=performance.now(),requestAnimationFrame(Ip)});

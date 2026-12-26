/* three.js 0.188.0, https://threejs.org
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
/*! three.js 0.188.0, MIT licence, https://threejs.org. Only the parts the games use. */
var xW="188";var gW=0,QQ=1,pW=2;var V8=1,mW=2,B8=3,z8=0,vJ=1,eJ=2,n9=0,u8=1,$Q=2,WQ=3,ZQ=4,lW=5;var I8=100,dW=101,uW=102,cW=103,nW=104,sW=200,iW=201,oW=202,aW=203,rW=204,tW=205,eW=206,JZ=207,QZ=208,$Z=209,WZ=210,ZZ=211,KZ=212,HZ=213,YZ=214,XZ=0,UZ=1,GZ=2,KQ=3,NZ=4,EZ=5,qZ=6,FZ=7,DZ=0,OZ=1,RZ=2,Y9=0,HQ=1,YQ=2,XQ=3,f7=4,UQ=5,GQ=6,NQ=7;var s9=301,T9=302,c8=303,n8=304,EQ=1000,h7=1001,MZ=1002,xJ=1003,b7=1004;var qQ=1005;var lJ=1006,kZ=1007;var A8=1008;var J9=1009,LZ=1010,VZ=1011,s8=1012,FQ=1013,S9=1014,X9=1015,U9=1016,DQ=1017,OQ=1018,i9=1020,BZ=35902,zZ=35899,IZ=1021,AZ=1022,k9=1023,o9=1026,L9=1027,PZ=1028,RQ=1029,a9=1030,MQ=1031;var kQ=1033,x7=33776,g7=33777,p7=33778,m7=33779,LQ=35840,VQ=35841,BQ=35842,zQ=35843,IQ=36196,AQ=37492,PQ=37496,_Q=37488,CQ=37489,l7=37490,wQ=37491,TQ=37808,SQ=37809,jQ=37810,yQ=37811,vQ=37812,fQ=37813,hQ=37814,bQ=37815,xQ=37816,gQ=37817,pQ=37818,mQ=37819,lQ=37820,dQ=37821,uQ=36492,cQ=36494,nQ=36495,sQ=36283,iQ=36284,d7=36285,oQ=36286;var aQ=0,_Z=1,r9="",rQ="srgb",tQ="srgb-linear",eQ="linear",GJ="srgb";var CZ=512,wZ=513,TZ=514,J$=515,SZ=516,jZ=517,Q$=518,$$=519;var W$="300 es",Z$=2000;function mK(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}var lK={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")lK.Float16Array=Float16Array;function dK(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function p8(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function yZ(){let J=p8("canvas");return J.style.display="block",J}var ZW={},k8=null;function K$(...J){let Q="THREE."+J.shift();if(k8)k8("log",Q,...J);else console.log(Q,...J)}function vZ(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let $=J[1];if($&&$.isStackTrace)J[0]+=" "+$.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function g0(...J){J=vZ(J);let Q="THREE."+J.shift();if(k8)k8("warn",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.warn($.getError(Q));else console.warn(Q,...J)}}function x0(...J){J=vZ(J);let Q="THREE."+J.shift();if(k8)k8("error",Q,...J);else{let $=J[0];if($&&$.isStackTrace)console.error($.getError(Q));else console.error(Q,...J)}}function K9(...J){let Q=J.join(" ");if(Q in ZW)return;ZW[Q]=!0,g0(...J)}function fZ(J,Q,$){return new Promise(function(W,Z){function K(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:Z();break;case J.TIMEOUT_EXPIRED:setTimeout(K,$);break;default:W()}}setTimeout(K,$)})}var hZ={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class V9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let $=this._listeners;if($[J]===void 0)$[J]=[];if($[J].indexOf(Q)===-1)$[J].push(Q)}hasEventListener(J,Q){let $=this._listeners;if($===void 0)return!1;return $[J]!==void 0&&$[J].indexOf(Q)!==-1}removeEventListener(J,Q){let $=this._listeners;if($===void 0)return;let W=$[J];if(W!==void 0){let Z=W.indexOf(Q);if(Z!==-1)W.splice(Z,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let $=Q[J.type];if($!==void 0){J.target=this;let W=$.slice(0);for(let Z=0,K=W.length;Z<K;Z++)W[Z].call(this,J);J.target=null}}}var wJ=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var A6=Math.PI/180,j7=180/Math.PI;function P8(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0,W=Math.random()*4294967295|0;return(wJ[J&255]+wJ[J>>8&255]+wJ[J>>16&255]+wJ[J>>24&255]+"-"+wJ[Q&255]+wJ[Q>>8&255]+"-"+wJ[Q>>16&15|64]+wJ[Q>>24&255]+"-"+wJ[$&63|128]+wJ[$>>8&255]+"-"+wJ[$>>16&255]+wJ[$>>24&255]+wJ[W&255]+wJ[W>>8&255]+wJ[W>>16&255]+wJ[W>>24&255]).toLowerCase()}function t0(J,Q,$){return Math.max(Q,Math.min($,J))}function uK(J,Q){return(J%Q+Q)%Q}function P6(J,Q,$){return(1-$)*J+$*Q}function u7(J){return Math.pow(2,Math.floor(Math.log2(J)))}function H$(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=H$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/$,-1)}function nK(J,Q){if(Q.constructor===Float32Array||typeof Float16Array<"u"&&Q.constructor===Float16Array)return J;let $=H$(Q);if($===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*$)}class U0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,$=this.y,W=J.elements;return this.x=W[0]*Q+W[3]*$+W[6],this.y=W[1]*Q+W[4]*$+W[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=t0(this.x,J.x,Q.x),this.y=t0(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=t0(this.x,J,Q),this.y=t0(this.y,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(t0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(t0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y;return Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=this.x-J.x,K=this.y-J.y;return this.x=Z*$-K*W+J.x,this.y=Z*W+K*$+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class B9{constructor(J=0,Q=0,$=0,W=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=$,this._w=W}static slerpFlat(J,Q,$,W,Z,K,H){let Y=$[W+0],X=$[W+1],U=$[W+2],E=$[W+3],q=Z[K+0],N=Z[K+1],O=Z[K+2],M=Z[K+3];if(E!==M||Y!==q||X!==N||U!==O){let I=Y*q+X*N+U*O+E*M;if(I<0)q=-q,N=-N,O=-O,M=-M,I=-I;let D=1-H;if(I<0.9995){let F=Math.acos(I),z=Math.sin(F);D=Math.sin(D*F)/z,H=Math.sin(H*F)/z,Y=Y*D+q*H,X=X*D+N*H,U=U*D+O*H,E=E*D+M*H}else{Y=Y*D+q*H,X=X*D+N*H,U=U*D+O*H,E=E*D+M*H;let F=1/Math.sqrt(Y*Y+X*X+U*U+E*E);Y*=F,X*=F,U*=F,E*=F}}J[Q]=Y,J[Q+1]=X,J[Q+2]=U,J[Q+3]=E}static multiplyQuaternionsFlat(J,Q,$,W,Z,K){let H=$[W],Y=$[W+1],X=$[W+2],U=$[W+3],E=Z[K],q=Z[K+1],N=Z[K+2],O=Z[K+3];return J[Q]=H*O+U*E+Y*N-X*q,J[Q+1]=Y*O+U*q+X*E-H*N,J[Q+2]=X*O+U*N+H*q-Y*E,J[Q+3]=U*O-H*E-Y*q-X*N,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,$,W){return this._x=J,this._y=Q,this._z=$,this._w=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:$,_y:W,_z:Z,_order:K}=J,H=Math.cos,Y=Math.sin,X=H($/2),U=H(W/2),E=H(Z/2),q=Y($/2),N=Y(W/2),O=Y(Z/2);switch(K){case"XYZ":this._x=q*U*E+X*N*O,this._y=X*N*E-q*U*O,this._z=X*U*O+q*N*E,this._w=X*U*E-q*N*O;break;case"YXZ":this._x=q*U*E+X*N*O,this._y=X*N*E-q*U*O,this._z=X*U*O-q*N*E,this._w=X*U*E+q*N*O;break;case"ZXY":this._x=q*U*E-X*N*O,this._y=X*N*E+q*U*O,this._z=X*U*O+q*N*E,this._w=X*U*E-q*N*O;break;case"ZYX":this._x=q*U*E-X*N*O,this._y=X*N*E+q*U*O,this._z=X*U*O-q*N*E,this._w=X*U*E+q*N*O;break;case"YZX":this._x=q*U*E+X*N*O,this._y=X*N*E+q*U*O,this._z=X*U*O-q*N*E,this._w=X*U*E-q*N*O;break;case"XZY":this._x=q*U*E-X*N*O,this._y=X*N*E-q*U*O,this._z=X*U*O+q*N*E,this._w=X*U*E+q*N*O;break;default:g0("Quaternion: .setFromEuler() encountered an unknown order: "+K)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let $=Q/2,W=Math.sin($);return this._x=J.x*W,this._y=J.y*W,this._z=J.z*W,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,$=Q[0],W=Q[4],Z=Q[8],K=Q[1],H=Q[5],Y=Q[9],X=Q[2],U=Q[6],E=Q[10],q=$+H+E;if(q>0){let N=0.5/Math.sqrt(q+1);this._w=0.25/N,this._x=(U-Y)*N,this._y=(Z-X)*N,this._z=(K-W)*N}else if($>H&&$>E){let N=2*Math.sqrt(1+$-H-E);this._w=(U-Y)/N,this._x=0.25*N,this._y=(W+K)/N,this._z=(Z+X)/N}else if(H>E){let N=2*Math.sqrt(1+H-$-E);this._w=(Z-X)/N,this._x=(W+K)/N,this._y=0.25*N,this._z=(Y+U)/N}else{let N=2*Math.sqrt(1+E-$-H);this._w=(K-W)/N,this._x=(Z+X)/N,this._y=(Y+U)/N,this._z=0.25*N}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let $=J.dot(Q)+1;if($<0.00000001)if($=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=$;else this._x=0,this._y=-J.z,this._z=J.y,this._w=$;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=$;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(t0(this.dot(J),-1,1)))}rotateTowards(J,Q){let $=this.angleTo(J);if($===0)return this;let W=Math.min(1,Q/$);return this.slerp(J,W),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=Q._x,Y=Q._y,X=Q._z,U=Q._w;return this._x=$*U+K*H+W*X-Z*Y,this._y=W*U+K*Y+Z*H-$*X,this._z=Z*U+K*X+$*Y-W*H,this._w=K*U-$*H-W*Y-Z*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:$,_y:W,_z:Z,_w:K}=J,H=this.dot(J);if(H<0)$=-$,W=-W,Z=-Z,K=-K,H=-H;let Y=1-Q;if(H<0.9995){let X=Math.acos(H),U=Math.sin(X);Y=Math.sin(Y*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this._onChangeCallback()}else this._x=this._x*Y+$*Q,this._y=this._y*Y+W*Q,this._z=this._z*Y+Z*Q,this._w=this._w*Y+K*Q,this.normalize();return this}slerpQuaternions(J,Q,$){return this.copy(J).slerp(Q,$)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),$=Math.random(),W=Math.sqrt(1-$),Z=Math.sqrt($);return this.set(W*Math.sin(J),W*Math.cos(J),Z*Math.sin(Q),Z*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class v{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,$=0){this.x=J,this.y=Q,this.z=$}set(J,Q,$){if($===void 0)$=this.z;return this.x=J,this.y=Q,this.z=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(KW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(KW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[3]*$+Z[6]*W,this.y=Z[1]*Q+Z[4]*$+Z[7]*W,this.z=Z[2]*Q+Z[5]*$+Z[8]*W,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements,K=1/(Z[3]*Q+Z[7]*$+Z[11]*W+Z[15]);return this.x=(Z[0]*Q+Z[4]*$+Z[8]*W+Z[12])*K,this.y=(Z[1]*Q+Z[5]*$+Z[9]*W+Z[13])*K,this.z=(Z[2]*Q+Z[6]*$+Z[10]*W+Z[14])*K,this}applyQuaternion(J){let Q=this.x,$=this.y,W=this.z,Z=J.x,K=J.y,H=J.z,Y=J.w,X=2*(K*W-H*$),U=2*(H*Q-Z*W),E=2*(Z*$-K*Q);return this.x=Q+Y*X+K*E-H*U,this.y=$+Y*U+H*X-Z*E,this.z=W+Y*E+Z*U-K*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,$=this.y,W=this.z,Z=J.elements;return this.x=Z[0]*Q+Z[4]*$+Z[8]*W,this.y=Z[1]*Q+Z[5]*$+Z[9]*W,this.z=Z[2]*Q+Z[6]*$+Z[10]*W,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=t0(this.x,J.x,Q.x),this.y=t0(this.y,J.y,Q.y),this.z=t0(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=t0(this.x,J,Q),this.y=t0(this.y,J,Q),this.z=t0(this.z,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(t0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:$,y:W,z:Z}=J,K=Q.x,H=Q.y,Y=Q.z;return this.x=W*Y-Z*H,this.y=Z*K-$*Y,this.z=$*H-W*K,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let $=J.dot(this)/Q;return this.copy(J).multiplyScalar($)}projectOnPlane(J){return _6.copy(this).projectOnVector(J),this.sub(_6)}reflect(J){return this.sub(_6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let $=this.dot(J)/Q;return Math.acos(t0($,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,$=this.y-J.y,W=this.z-J.z;return Q*Q+$*$+W*W}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,$){let W=Math.sin(Q)*J;return this.x=W*Math.sin($),this.y=Math.cos(Q)*J,this.z=W*Math.cos($),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,$){return this.x=J*Math.sin(Q),this.y=$,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),$=this.setFromMatrixColumn(J,1).length(),W=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=$,this.z=W,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,$=Math.sqrt(1-Q*Q);return this.x=$*Math.cos(J),this.y=Q,this.z=$*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var _6=new v,KW=new B9;class l0{static{this.prototype.isMatrix3=!0}constructor(J,Q,$,W,Z,K,H,Y,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X)}set(J,Q,$,W,Z,K,H,Y,X){let U=this.elements;return U[0]=J,U[1]=W,U[2]=H,U[3]=Q,U[4]=Z,U[5]=Y,U[6]=$,U[7]=K,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],this}extractBasis(J,Q,$){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[3],Y=$[6],X=$[1],U=$[4],E=$[7],q=$[2],N=$[5],O=$[8],M=W[0],I=W[3],D=W[6],F=W[1],z=W[4],B=W[7],V=W[2],_=W[5],P=W[8];return Z[0]=K*M+H*F+Y*V,Z[3]=K*I+H*z+Y*_,Z[6]=K*D+H*B+Y*P,Z[1]=X*M+U*F+E*V,Z[4]=X*I+U*z+E*_,Z[7]=X*D+U*B+E*P,Z[2]=q*M+N*F+O*V,Z[5]=q*I+N*z+O*_,Z[8]=q*D+N*B+O*P,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8];return Q*K*U-Q*H*X-$*Z*U+$*H*Y+W*Z*X-W*K*Y}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],E=U*K-H*X,q=H*Y-U*Z,N=X*Z-K*Y,O=Q*E+$*q+W*N;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/O;return J[0]=E*M,J[1]=(W*X-U*$)*M,J[2]=(H*$-W*K)*M,J[3]=q*M,J[4]=(U*Q-W*Y)*M,J[5]=(W*Z-H*Q)*M,J[6]=N*M,J[7]=($*Y-X*Q)*M,J[8]=(K*Q-$*Z)*M,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,$,W,Z,K,H){let Y=Math.cos(Z),X=Math.sin(Z);return this.set($*Y,$*X,-$*(Y*K+X*H)+K+J,-W*X,W*Y,-W*(-X*K+Y*H)+H+Q,0,0,1),this}scale(J,Q){return K9("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(C6.makeScale(J,Q)),this}rotate(J){return K9("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(C6.makeRotation(-J)),this}translate(J,Q){return K9("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(C6.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,$,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<9;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<9;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var C6=new l0,HW=new l0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),YW=new l0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function sK(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Z,K,H){if(this.enabled===!1||K===H||!K||!H)return Z;if(this.spaces[K].transfer==="srgb")Z.r=M9(Z.r),Z.g=M9(Z.g),Z.b=M9(Z.b);if(this.spaces[K].primaries!==this.spaces[H].primaries)Z.applyMatrix3(this.spaces[K].toXYZ),Z.applyMatrix3(this.spaces[H].fromXYZ);if(this.spaces[H].transfer==="srgb")Z.r=M8(Z.r),Z.g=M8(Z.g),Z.b=M8(Z.b);return Z},workingToColorSpace:function(Z,K){return this.convert(Z,this.workingColorSpace,K)},colorSpaceToWorking:function(Z,K){return this.convert(Z,K,this.workingColorSpace)},getPrimaries:function(Z){return this.spaces[Z].primaries},getTransfer:function(Z){if(Z==="")return"linear";return this.spaces[Z].transfer},getToneMappingMode:function(Z){return this.spaces[Z].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Z,K=this.workingColorSpace){return Z.fromArray(this.spaces[K].luminanceCoefficients)},define:function(Z){Object.assign(this.spaces,Z)},_getMatrix:function(Z,K,H){return Z.copy(this.spaces[H].fromXYZ).multiply(this.spaces[K].toXYZ)},_getDrawingBufferColorSpace:function(Z){return this.spaces[Z].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Z=this.workingColorSpace){return this.spaces[Z].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],$=[0.2126,0.7152,0.0722],W=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:W,transfer:"linear",toXYZ:HW,fromXYZ:YW,luminanceCoefficients:$,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:W,transfer:"srgb",toXYZ:HW,fromXYZ:YW,luminanceCoefficients:$,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var JJ=sK();function M9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function M8(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Z8;class Y${static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(Z8===void 0)Z8=p8("canvas");Z8.width=J.width,Z8.height=J.height;let W=Z8.getContext("2d");if(J instanceof ImageData)W.putImageData(J,0,0);else W.drawImage(J,0,0,J.width,J.height);$=Z8}return $.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=p8("canvas");Q.width=J.width,Q.height=J.height;let $=Q.getContext("2d");$.drawImage(J,0,0,J.width,J.height);let W=$.getImageData(0,0,J.width,J.height),Z=W.data;for(let K=0;K<Z.length;K++)Z[K]=M9(Z[K]/255)*255;return $.putImageData(W,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let $=0;$<Q.length;$++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[$]=Math.floor(M9(Q[$]/255)*255);else Q[$]=M9(Q[$]);return{data:Q,width:J.width,height:J.height}}else return g0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var iK=0;class i8{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iK++}),this.uuid=P8(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let $={uuid:this.uuid,url:""},W=this.data;if(W!==null){let Z;if(Array.isArray(W)){Z=[];for(let K=0,H=W.length;K<H;K++)if(W[K].isDataTexture)Z.push(w6(W[K].image));else Z.push(w6(W[K]))}else Z=w6(W);$.url=Z}if(!Q)J.images[this.uuid]=$;return $}}function w6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return Y$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return g0("Texture: Unable to serialize Texture."),{}}var oK=0,T6=new v;class PJ extends V9{constructor(J=PJ.DEFAULT_IMAGE,Q=PJ.DEFAULT_MAPPING,$=1001,W=1001,Z=1006,K=1008,H=1023,Y=1009,X=PJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:oK++}),this.uuid=P8(),this.name="",this.source=new i8(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=$,this.wrapT=W,this.magFilter=Z,this.minFilter=K,this.anisotropy=X,this.format=H,this.internalFormat=null,this.type=Y,this.offset=new U0(0,0),this.repeat=new U0(1,1),this.center=new U0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new l0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(T6).x}get height(){return this.source.getSize(T6).y}get depth(){return this.source.getSize(T6).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let $=J[Q];if($===void 0){g0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){g0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(W&&$&&(W.isVector2&&$.isVector2))W.copy($);else if(W&&$&&(W.isVector3&&$.isVector3))W.copy($);else if(W&&$&&(W.isMatrix3&&$.isMatrix3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let $={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)$.userData=this.userData;if(!Q)J.textures[this.uuid]=$;return $}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}PJ.DEFAULT_IMAGE=null;PJ.DEFAULT_MAPPING=300;PJ.DEFAULT_ANISOTROPY=1;class qJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,$=0,W=1){this.x=J,this.y=Q,this.z=$,this.w=W}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,$,W){return this.x=J,this.y=Q,this.z=$,this.w=W,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,$=this.y,W=this.z,Z=this.w,K=J.elements;return this.x=K[0]*Q+K[4]*$+K[8]*W+K[12]*Z,this.y=K[1]*Q+K[5]*$+K[9]*W+K[13]*Z,this.z=K[2]*Q+K[6]*$+K[10]*W+K[14]*Z,this.w=K[3]*Q+K[7]*$+K[11]*W+K[15]*Z,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){let Q=t0(J.w,-1,1);this.w=2*Math.acos(Q);let $=Math.sqrt(1-Q*Q);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let Q,$,W,Z,K=0.01,H=0.1,Y=J.elements,X=Y[0],U=Y[4],E=Y[8],q=Y[1],N=Y[5],O=Y[9],M=Y[2],I=Y[6],D=Y[10];if(Math.abs(U-q)<0.01&&Math.abs(E-M)<0.01&&Math.abs(O-I)<0.01){if(Math.abs(U+q)<0.1&&Math.abs(E+M)<0.1&&Math.abs(O+I)<0.1&&Math.abs(X+N+D-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let z=(X+1)/2,B=(N+1)/2,V=(D+1)/2,_=(U+q)/4,P=(E+M)/4,G=(O+I)/4;if(z>B&&z>V)if(z<0.01)$=0,W=0.707106781,Z=0.707106781;else $=Math.sqrt(z),W=_/$,Z=P/$;else if(B>V)if(B<0.01)$=0.707106781,W=0,Z=0.707106781;else W=Math.sqrt(B),$=_/W,Z=G/W;else if(V<0.01)$=0.707106781,W=0.707106781,Z=0;else Z=Math.sqrt(V),$=P/Z,W=G/Z;return this.set($,W,Z,Q),this}let F=Math.sqrt((I-O)*(I-O)+(E-M)*(E-M)+(q-U)*(q-U));if(Math.abs(F)<0.001)F=1;return this.x=(I-O)/F,this.y=(E-M)/F,this.z=(q-U)/F,this.w=Math.acos((X+N+D-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=t0(this.x,J.x,Q.x),this.y=t0(this.y,J.y,Q.y),this.z=t0(this.z,J.z,Q.z),this.w=t0(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=t0(this.x,J,Q),this.y=t0(this.y,J,Q),this.z=t0(this.z,J,Q),this.w=t0(this.w,J,Q),this}clampLength(J,Q){let $=this.length();return this.divideScalar($||1).multiplyScalar(t0($,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,$){return this.x=J.x+(Q.x-J.x)*$,this.y=J.y+(Q.y-J.y)*$,this.z=J.z+(Q.z-J.z)*$,this.w=J.w+(Q.w-J.w)*$,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class X$ extends V9{constructor(J=1,Q=1,$={}){super();$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},$),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=$.depth,this.scissor=new qJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new qJ(0,0,J,Q),this.textures=[];let W=$.count;for(let Z=0;Z<W;Z++)this.textures[Z]=new PJ({width:J,height:Q,depth:$.depth}),this.textures[Z].isRenderTargetTexture=!0,this.textures[Z].renderTarget=this;this._setTextureOptions($),this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveColorBuffer=$.resolveColorBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.storeMultisampledColorBuffer=$.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=$.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=$.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=$.depthTexture,this.samples=$.samples,this.multiview=$.multiview,this.useArrayDepthTexture=$.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let $=0;$<this.textures.length;$++)this.textures[$].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,$=1){if(this.width!==J||this.height!==Q||this.depth!==$){this.width=J,this.height=Q,this.depth=$;for(let Z=0,K=this.textures.length;Z<K;Z++){let H=this.textures[Z],Y=H.images?H.images[0]:H.image;if(Y.width=J,Y.height=Q,Y.depth=$,H.isData3DTexture!==!0)H.isArrayTexture=Y.depth>1}let W=this._depthTexture;if(this.textures.length===0&&W!==null&&W.renderTarget===this)W.image.width=J,W.image.height=Q,W.image.depth=$;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let W=Object.assign({},J.textures[Q].image);this.textures[Q].source=new i8(W)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dJ extends X${constructor(J=1,Q=1,$={}){super(J,Q,$);this.isWebGLRenderTarget=!0}}class c7 extends PJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class U$ extends PJ{constructor(J=null,Q=1,$=1,W=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:$,depth:W},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class XJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,$,W,Z,K,H,Y,X,U,E,q,N,O,M,I){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,$,W,Z,K,H,Y,X,U,E,q,N,O,M,I)}set(J,Q,$,W,Z,K,H,Y,X,U,E,q,N,O,M,I){let D=this.elements;return D[0]=J,D[4]=Q,D[8]=$,D[12]=W,D[1]=Z,D[5]=K,D[9]=H,D[13]=Y,D[2]=X,D[6]=U,D[10]=E,D[14]=q,D[3]=N,D[7]=O,D[11]=M,D[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new XJ().fromArray(this.elements)}copy(J){let Q=this.elements,$=J.elements;return Q[0]=$[0],Q[1]=$[1],Q[2]=$[2],Q[3]=$[3],Q[4]=$[4],Q[5]=$[5],Q[6]=$[6],Q[7]=$[7],Q[8]=$[8],Q[9]=$[9],Q[10]=$[10],Q[11]=$[11],Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],Q[15]=$[15],this}copyPosition(J){let Q=this.elements,$=J.elements;return Q[12]=$[12],Q[13]=$[13],Q[14]=$[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,$){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),$.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(J,Q,$){return this.set(J.x,Q.x,$.x,0,J.y,Q.y,$.y,0,J.z,Q.z,$.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,$=J.elements,W=1/K8.setFromMatrixColumn(J,0).length(),Z=1/K8.setFromMatrixColumn(J,1).length(),K=1/K8.setFromMatrixColumn(J,2).length();return Q[0]=$[0]*W,Q[1]=$[1]*W,Q[2]=$[2]*W,Q[3]=0,Q[4]=$[4]*Z,Q[5]=$[5]*Z,Q[6]=$[6]*Z,Q[7]=0,Q[8]=$[8]*K,Q[9]=$[9]*K,Q[10]=$[10]*K,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z,K=Math.cos($),H=Math.sin($),Y=Math.cos(W),X=Math.sin(W),U=Math.cos(Z),E=Math.sin(Z);if(J.order==="XYZ"){let q=K*U,N=K*E,O=H*U,M=H*E;Q[0]=Y*U,Q[4]=-Y*E,Q[8]=X,Q[1]=N+O*X,Q[5]=q-M*X,Q[9]=-H*Y,Q[2]=M-q*X,Q[6]=O+N*X,Q[10]=K*Y}else if(J.order==="YXZ"){let q=Y*U,N=Y*E,O=X*U,M=X*E;Q[0]=q+M*H,Q[4]=O*H-N,Q[8]=K*X,Q[1]=K*E,Q[5]=K*U,Q[9]=-H,Q[2]=N*H-O,Q[6]=M+q*H,Q[10]=K*Y}else if(J.order==="ZXY"){let q=Y*U,N=Y*E,O=X*U,M=X*E;Q[0]=q-M*H,Q[4]=-K*E,Q[8]=O+N*H,Q[1]=N+O*H,Q[5]=K*U,Q[9]=M-q*H,Q[2]=-K*X,Q[6]=H,Q[10]=K*Y}else if(J.order==="ZYX"){let q=K*U,N=K*E,O=H*U,M=H*E;Q[0]=Y*U,Q[4]=O*X-N,Q[8]=q*X+M,Q[1]=Y*E,Q[5]=M*X+q,Q[9]=N*X-O,Q[2]=-X,Q[6]=H*Y,Q[10]=K*Y}else if(J.order==="YZX"){let q=K*Y,N=K*X,O=H*Y,M=H*X;Q[0]=Y*U,Q[4]=M-q*E,Q[8]=O*E+N,Q[1]=E,Q[5]=K*U,Q[9]=-H*U,Q[2]=-X*U,Q[6]=N*E+O,Q[10]=q-M*E}else if(J.order==="XZY"){let q=K*Y,N=K*X,O=H*Y,M=H*X;Q[0]=Y*U,Q[4]=-E,Q[8]=X*U,Q[1]=q*E+M,Q[5]=K*U,Q[9]=N*E-O,Q[2]=O*E-N,Q[6]=H*U,Q[10]=M*E+q}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(aK,J,rK)}lookAt(J,Q,$){let W=this.elements;if(fJ.subVectors(J,Q),fJ.lengthSq()===0)fJ.z=1;if(fJ.normalize(),P9.crossVectors($,fJ),P9.lengthSq()===0){if(Math.abs($.z)===1)fJ.x+=0.0001;else fJ.z+=0.0001;fJ.normalize(),P9.crossVectors($,fJ)}return P9.normalize(),Z7.crossVectors(fJ,P9),W[0]=P9.x,W[4]=Z7.x,W[8]=fJ.x,W[1]=P9.y,W[5]=Z7.y,W[9]=fJ.y,W[2]=P9.z,W[6]=Z7.z,W[10]=fJ.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let $=J.elements,W=Q.elements,Z=this.elements,K=$[0],H=$[4],Y=$[8],X=$[12],U=$[1],E=$[5],q=$[9],N=$[13],O=$[2],M=$[6],I=$[10],D=$[14],F=$[3],z=$[7],B=$[11],V=$[15],_=W[0],P=W[4],G=W[8],L=W[12],C=W[1],y=W[5],j=W[9],m=W[13],h=W[2],f=W[6],u=W[10],o=W[14],g=W[3],t=W[7],c=W[11],i=W[15];return Z[0]=K*_+H*C+Y*h+X*g,Z[4]=K*P+H*y+Y*f+X*t,Z[8]=K*G+H*j+Y*u+X*c,Z[12]=K*L+H*m+Y*o+X*i,Z[1]=U*_+E*C+q*h+N*g,Z[5]=U*P+E*y+q*f+N*t,Z[9]=U*G+E*j+q*u+N*c,Z[13]=U*L+E*m+q*o+N*i,Z[2]=O*_+M*C+I*h+D*g,Z[6]=O*P+M*y+I*f+D*t,Z[10]=O*G+M*j+I*u+D*c,Z[14]=O*L+M*m+I*o+D*i,Z[3]=F*_+z*C+B*h+V*g,Z[7]=F*P+z*y+B*f+V*t,Z[11]=F*G+z*j+B*u+V*c,Z[15]=F*L+z*m+B*o+V*i,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[12],K=J[1],H=J[5],Y=J[9],X=J[13],U=J[2],E=J[6],q=J[10],N=J[14],O=J[3],M=J[7],I=J[11],D=J[15],F=Y*N-X*q,z=H*N-X*E,B=H*q-Y*E,V=K*N-X*U,_=K*q-Y*U,P=K*E-H*U;return Q*(M*F-I*z+D*B)-$*(O*F-I*V+D*_)+W*(O*z-M*V+D*P)-Z*(O*B-M*_+I*P)}determinantAffine(){let J=this.elements,Q=J[0],$=J[4],W=J[8],Z=J[1],K=J[5],H=J[9],Y=J[2],X=J[6],U=J[10];return Q*(K*U-H*X)-$*(Z*U-H*Y)+W*(Z*X-K*Y)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,$){let W=this.elements;if(J.isVector3)W[12]=J.x,W[13]=J.y,W[14]=J.z;else W[12]=J,W[13]=Q,W[14]=$;return this}invert(){let J=this.elements,Q=J[0],$=J[1],W=J[2],Z=J[3],K=J[4],H=J[5],Y=J[6],X=J[7],U=J[8],E=J[9],q=J[10],N=J[11],O=J[12],M=J[13],I=J[14],D=J[15],F=Q*H-$*K,z=Q*Y-W*K,B=Q*X-Z*K,V=$*Y-W*H,_=$*X-Z*H,P=W*X-Z*Y,G=U*M-E*O,L=U*I-q*O,C=U*D-N*O,y=E*I-q*M,j=E*D-N*M,m=q*D-N*I,h=F*m-z*j+B*y+V*C-_*L+P*G;if(h===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let f=1/h;return J[0]=(H*m-Y*j+X*y)*f,J[1]=(W*j-$*m-Z*y)*f,J[2]=(M*P-I*_+D*V)*f,J[3]=(q*_-E*P-N*V)*f,J[4]=(Y*C-K*m-X*L)*f,J[5]=(Q*m-W*C+Z*L)*f,J[6]=(I*B-O*P-D*z)*f,J[7]=(U*P-q*B+N*z)*f,J[8]=(K*j-H*C+X*G)*f,J[9]=($*C-Q*j-Z*G)*f,J[10]=(O*_-M*B+D*F)*f,J[11]=(E*B-U*_-N*F)*f,J[12]=(H*L-K*y-Y*G)*f,J[13]=(Q*y-$*L+W*G)*f,J[14]=(M*z-O*V-I*F)*f,J[15]=(U*V-E*z+q*F)*f,this}scale(J){let Q=this.elements,$=J.x,W=J.y,Z=J.z;return Q[0]*=$,Q[4]*=W,Q[8]*=Z,Q[1]*=$,Q[5]*=W,Q[9]*=Z,Q[2]*=$,Q[6]*=W,Q[10]*=Z,Q[3]*=$,Q[7]*=W,Q[11]*=Z,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],$=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],W=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,$,W))}makeTranslation(J,Q,$){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,$,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(1,0,0,0,0,Q,-$,0,0,$,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,0,$,0,0,1,0,0,-$,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),$=Math.sin(J);return this.set(Q,-$,0,0,$,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let $=Math.cos(Q),W=Math.sin(Q),Z=1-$,K=J.x,H=J.y,Y=J.z,X=Z*K,U=Z*H;return this.set(X*K+$,X*H-W*Y,X*Y+W*H,0,X*H+W*Y,U*H+$,U*Y-W*K,0,X*Y-W*H,U*Y+W*K,Z*Y*Y+$,0,0,0,0,1),this}makeScale(J,Q,$){return this.set(J,0,0,0,0,Q,0,0,0,0,$,0,0,0,0,1),this}makeShear(J,Q,$,W,Z,K){return this.set(1,$,Z,0,J,1,K,0,Q,W,1,0,0,0,0,1),this}compose(J,Q,$){let W=this.elements,Z=Q._x,K=Q._y,H=Q._z,Y=Q._w,X=Z+Z,U=K+K,E=H+H,q=Z*X,N=Z*U,O=Z*E,M=K*U,I=K*E,D=H*E,F=Y*X,z=Y*U,B=Y*E,V=$.x,_=$.y,P=$.z;return W[0]=(1-(M+D))*V,W[1]=(N+B)*V,W[2]=(O-z)*V,W[3]=0,W[4]=(N-B)*_,W[5]=(1-(q+D))*_,W[6]=(I+F)*_,W[7]=0,W[8]=(O+z)*P,W[9]=(I-F)*P,W[10]=(1-(q+M))*P,W[11]=0,W[12]=J.x,W[13]=J.y,W[14]=J.z,W[15]=1,this}decompose(J,Q,$){let W=this.elements;J.x=W[12],J.y=W[13],J.z=W[14];let Z=this.determinantAffine();if(Z===0)return $.set(1,1,1),Q.identity(),this;let K=K8.set(W[0],W[1],W[2]).length(),H=K8.set(W[4],W[5],W[6]).length(),Y=K8.set(W[8],W[9],W[10]).length();if(Z<0)K=-K;iJ.copy(this);let X=1/K,U=1/H,E=1/Y;return iJ.elements[0]*=X,iJ.elements[1]*=X,iJ.elements[2]*=X,iJ.elements[4]*=U,iJ.elements[5]*=U,iJ.elements[6]*=U,iJ.elements[8]*=E,iJ.elements[9]*=E,iJ.elements[10]*=E,Q.setFromRotationMatrix(iJ),$.x=K,$.y=H,$.z=Y,this}makePerspective(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2*Z/(Q-J),E=2*Z/($-W),q=(Q+J)/(Q-J),N=($+W)/($-W),O,M;if(Y)O=Z/(K-Z),M=K*Z/(K-Z);else if(H===2000)O=-(K+Z)/(K-Z),M=-2*K*Z/(K-Z);else if(H===2001)O=-K/(K-Z),M=-K*Z/(K-Z);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=q,X[12]=0,X[1]=0,X[5]=E,X[9]=N,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=M,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,$,W,Z,K,H=2000,Y=!1){let X=this.elements,U=2/(Q-J),E=2/($-W),q=-(Q+J)/(Q-J),N=-($+W)/($-W),O,M;if(Y)O=1/(K-Z),M=K/(K-Z);else if(H===2000)O=-2/(K-Z),M=-(K+Z)/(K-Z);else if(H===2001)O=-1/(K-Z),M=-Z/(K-Z);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+H);return X[0]=U,X[4]=0,X[8]=0,X[12]=q,X[1]=0,X[5]=E,X[9]=0,X[13]=N,X[2]=0,X[6]=0,X[10]=O,X[14]=M,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,$=J.elements;for(let W=0;W<16;W++)if(Q[W]!==$[W])return!1;return!0}fromArray(J,Q=0){for(let $=0;$<16;$++)this.elements[$]=J[$+Q];return this}toArray(J=[],Q=0){let $=this.elements;return J[Q]=$[0],J[Q+1]=$[1],J[Q+2]=$[2],J[Q+3]=$[3],J[Q+4]=$[4],J[Q+5]=$[5],J[Q+6]=$[6],J[Q+7]=$[7],J[Q+8]=$[8],J[Q+9]=$[9],J[Q+10]=$[10],J[Q+11]=$[11],J[Q+12]=$[12],J[Q+13]=$[13],J[Q+14]=$[14],J[Q+15]=$[15],J}}var K8=new v,iJ=new XJ,aK=new v(0,0,0),rK=new v(1,1,1),P9=new v,Z7=new v,fJ=new v,XW=new XJ,UW=new B9;class H9{constructor(J=0,Q=0,$=0,W=H9.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=$,this._order=W}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,$,W=this._order){return this._x=J,this._y=Q,this._z=$,this._order=W,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,$=!0){let W=J.elements,Z=W[0],K=W[4],H=W[8],Y=W[1],X=W[5],U=W[9],E=W[2],q=W[6],N=W[10];switch(Q){case"XYZ":if(this._y=Math.asin(t0(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(-U,N),this._z=Math.atan2(-K,Z);else this._x=Math.atan2(q,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-t0(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(H,N),this._z=Math.atan2(Y,X);else this._y=Math.atan2(-E,Z),this._z=0;break;case"ZXY":if(this._x=Math.asin(t0(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(-E,N),this._z=Math.atan2(-K,X);else this._y=0,this._z=Math.atan2(Y,Z);break;case"ZYX":if(this._y=Math.asin(-t0(E,-1,1)),Math.abs(E)<0.9999999)this._x=Math.atan2(q,N),this._z=Math.atan2(Y,Z);else this._x=0,this._z=Math.atan2(-K,X);break;case"YZX":if(this._z=Math.asin(t0(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-E,Z);else this._x=0,this._y=Math.atan2(H,N);break;case"XZY":if(this._z=Math.asin(-t0(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(q,X),this._y=Math.atan2(H,Z);else this._x=Math.atan2(-U,N),this._y=0;break;default:g0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,$===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,$){return XW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(XW,Q,$)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return UW.setFromEuler(this),this.setFromQuaternion(UW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}H9.DEFAULT_ORDER="XYZ";class n7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var tK=0,GW=new v,H8=new B9,E9=new XJ,K7=new v,S8=new v,eK=new v,JH=new B9,NW=new v(1,0,0),EW=new v(0,1,0),qW=new v(0,0,1),FW={type:"added"},QH={type:"removed"},Y8={type:"childadded",child:null},S6={type:"childremoved",child:null},j6=!0,y6=!0;class yJ extends V9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:tK++}),this.uuid=P8(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yJ.DEFAULT_UP.clone();let J=new v,Q=new H9,$=new B9,W=new v(1,1,1);function Z(){$.setFromEuler(Q,!1)}function K(){Q.setFromQuaternion($,void 0,!1)}Q._onChange(Z),$._onChange(K),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:W},modelViewMatrix:{value:new XJ},normalMatrix:{value:new l0}}),this.matrix=new XJ,this.matrixWorld=new XJ,this.matrixAutoUpdate=j6,this.matrixWorldAutoUpdate=y6,this.matrixWorldNeedsUpdate=!1,this.layers=new n7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return H8.setFromAxisAngle(J,Q),this.quaternion.multiply(H8),this}rotateOnWorldAxis(J,Q){return H8.setFromAxisAngle(J,Q),this.quaternion.premultiply(H8),this}rotateX(J){return this.rotateOnAxis(NW,J)}rotateY(J){return this.rotateOnAxis(EW,J)}rotateZ(J){return this.rotateOnAxis(qW,J)}translateOnAxis(J,Q){return GW.copy(J).applyQuaternion(this.quaternion),this.position.add(GW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(NW,J)}translateY(J){return this.translateOnAxis(EW,J)}translateZ(J){return this.translateOnAxis(qW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(E9.copy(this.matrixWorld).invert())}lookAt(J,Q,$){if(J.isVector3)K7.copy(J);else K7.set(J,Q,$);let W=this.parent;if(this.updateWorldMatrix(!0,!1),S8.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)E9.lookAt(S8,K7,this.up);else E9.lookAt(K7,S8,this.up);if(this.quaternion.setFromRotationMatrix(E9),W)E9.extractRotation(W.matrixWorld),H8.setFromRotationMatrix(E9),this.quaternion.premultiply(H8.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return x0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(FW),Y8.child=J,this.dispatchEvent(Y8),Y8.child=null;else x0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(QH),S6.child=J,this.dispatchEvent(S6),S6.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),E9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),E9.multiply(J.parent.matrixWorld);return J.applyMatrix4(E9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(FW),Y8.child=J,this.dispatchEvent(Y8),Y8.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let $=0,W=this.children.length;$<W;$++){let K=this.children[$].getObjectByProperty(J,Q);if(K!==void 0)return K}return}getObjectsByProperty(J,Q,$=[]){if(this[J]===Q)$.push(this);let W=this.children;for(let Z=0,K=W.length;Z<K;Z++)W[Z].getObjectsByProperty(J,Q,$);return $}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S8,J,eK),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(S8,JH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:$,z:W}=J,Z=this.matrix.elements;Z[12]+=Q-Z[0]*Q-Z[4]*$-Z[8]*W,Z[13]+=$-Z[1]*Q-Z[5]*$-Z[9]*W,Z[14]+=W-Z[2]*Q-Z[6]*$-Z[10]*W}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let $=0,W=Q.length;$<W;$++)Q[$].updateMatrixWorld(J)}updateWorldMatrix(J,Q,$=!1){let W=this.parent;if(J===!0&&W!==null){if(W.updateWorldMatrix(!0,!1)===!0)$=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||$){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,$=!0}if(Q===!0){let Z=this.children;for(let K=0,H=Z.length;K<H;K++)Z[K].updateWorldMatrix(!1,!0,$)}return $}toJSON(J){let Q=J===void 0||typeof J==="string",$={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let W={};if(W.uuid=this.uuid,W.type=this.type,W.name=this.name,W.castShadow=this.castShadow,W.receiveShadow=this.receiveShadow,W.visible=this.visible,W.frustumCulled=this.frustumCulled,W.renderOrder=this.renderOrder,W.static=this.static,W.matrixAutoUpdate=this.matrixAutoUpdate,W.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)W.userData=this.userData;if(W.layers=this.layers.mask,W.matrix=this.matrix.toArray(),W.up=this.up.toArray(),this.pivot!==null)W.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)W.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)W.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)W.count=this.count;if(this.isInstancedMesh){if(W.type="InstancedMesh",W.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)W.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)W.morphTexture=this.morphTexture.toJSON(J)}if(this.isBatchedMesh){if(W.type="BatchedMesh",W.perObjectFrustumCulled=this.perObjectFrustumCulled,W.sortObjects=this.sortObjects,W.drawRanges=this._drawRanges,W.reservedRanges=this._reservedRanges,W.geometryInfo=this._geometryInfo.map((H)=>({...H,boundingBox:H.boundingBox?H.boundingBox.toJSON():void 0,boundingSphere:H.boundingSphere?H.boundingSphere.toJSON():void 0})),W.instanceInfo=this._instanceInfo.map((H)=>({...H})),W.availableInstanceIds=this._availableInstanceIds.slice(),W.availableGeometryIds=this._availableGeometryIds.slice(),W.nextIndexStart=this._nextIndexStart,W.nextVertexStart=this._nextVertexStart,W.geometryCount=this._geometryCount,W.maxInstanceCount=this._maxInstanceCount,W.maxVertexCount=this._maxVertexCount,W.maxIndexCount=this._maxIndexCount,W.geometryInitialized=this._geometryInitialized,W.matricesTexture=this._matricesTexture.toJSON(J),W.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)W.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)W.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)W.boundingBox=this.boundingBox.toJSON()}function Z(H,Y){if(H[Y.uuid]===void 0)H[Y.uuid]=Y.toJSON(J);return Y.uuid}if(this.isScene){if(this.background){if(this.background.isColor)W.background=this.background.toJSON();else if(this.background.isTexture)W.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)W.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){W.geometry=Z(J.geometries,this.geometry);let H=this.geometry.parameters;if(H!==void 0&&H.shapes!==void 0){let Y=H.shapes;if(Array.isArray(Y))for(let X=0,U=Y.length;X<U;X++){let E=Y[X];Z(J.shapes,E)}else Z(J.shapes,Y)}}if(this.isSkinnedMesh){if(W.bindMode=this.bindMode,W.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Z(J.skeletons,this.skeleton),W.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let H=[];for(let Y=0,X=this.material.length;Y<X;Y++)H.push(Z(J.materials,this.material[Y]));W.material=H}else W.material=Z(J.materials,this.material);if(this.children.length>0){W.children=[];for(let H=0;H<this.children.length;H++)W.children.push(this.children[H].toJSON(J).object)}if(this.animations.length>0){W.animations=[];for(let H=0;H<this.animations.length;H++){let Y=this.animations[H];W.animations.push(Z(J.animations,Y))}}if(Q){let H=K(J.geometries),Y=K(J.materials),X=K(J.textures),U=K(J.images),E=K(J.shapes),q=K(J.skeletons),N=K(J.animations),O=K(J.nodes);if(H.length>0)$.geometries=H;if(Y.length>0)$.materials=Y;if(X.length>0)$.textures=X;if(U.length>0)$.images=U;if(E.length>0)$.shapes=E;if(q.length>0)$.skeletons=q;if(N.length>0)$.animations=N;if(O.length>0)$.nodes=O}return $.object=W,$;function K(H){let Y=[];for(let X in H){let U=H[X];delete U.metadata,Y.push(U)}return Y}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let $=0;$<J.children.length;$++){let W=J.children[$];this.add(W.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return K9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),j6}static set DEFAULT_MATRIX_AUTO_UPDATE(J){K9('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),j6=J}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return K9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y6}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(J){K9('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y6=J}}yJ.DEFAULT_UP=new v(0,1,0);class l9 extends yJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var $H={type:"move"};class o8{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new l9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new l9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new l9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let $ of J.hand.values())this._getHandJoint(Q,$)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,$){let W=null,Z=null,K=null,H=this._targetRay,Y=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){K=!0;for(let M of J.hand.values()){let I=Q.getJointPose(M,$),D=this._getHandJoint(X,M);if(I!==null)D.matrix.fromArray(I.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=I.radius;D.visible=I!==null}let U=X.joints["index-finger-tip"],E=X.joints["thumb-tip"],q=U.position.distanceTo(E.position),N=0.02,O=0.005;if(X.inputState.pinching&&q>N+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&q<=N-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(Y!==null&&J.gripSpace){if(Z=Q.getPose(J.gripSpace,$),Z!==null){if(Y.matrix.fromArray(Z.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,Z.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Z.linearVelocity);else Y.hasLinearVelocity=!1;if(Z.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Z.angularVelocity);else Y.hasAngularVelocity=!1;if(Y.eventsEnabled)Y.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(H!==null){if(W=Q.getPose(J.targetRaySpace,$),W===null&&Z!==null)W=Z;if(W!==null){if(H.matrix.fromArray(W.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.matrixWorldNeedsUpdate=!0,W.linearVelocity)H.hasLinearVelocity=!0,H.linearVelocity.copy(W.linearVelocity);else H.hasLinearVelocity=!1;if(W.angularVelocity)H.hasAngularVelocity=!0,H.angularVelocity.copy(W.angularVelocity);else H.hasAngularVelocity=!1;this.dispatchEvent($H)}}}if(H!==null)H.visible=W!==null;if(Y!==null)Y.visible=Z!==null;if(X!==null)X.visible=K!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let $=new l9;$.matrixAutoUpdate=!1,$.visible=!1,J.joints[Q.jointName]=$,J.add($)}return J.joints[Q.jointName]}}var bZ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oJ={h:0,s:0,l:0},b9={h:0,s:0,l:0};function v6(J,Q,$){if($<0)$+=1;if($>1)$-=1;if($<0.16666666666666666)return J+(Q-J)*6*$;if($<0.5)return Q;if($<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-$);return J}class c0{constructor(J,Q,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,$)}set(J,Q,$){if(Q===void 0&&$===void 0){let W=J;if(W&&W.isColor)this.copy(W);else if(typeof W==="number")this.setHex(W);else if(typeof W==="string")this.setStyle(W)}else this.setRGB(J,Q,$);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,JJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,$,W=JJ.workingColorSpace){return this.r=J,this.g=Q,this.b=$,JJ.colorSpaceToWorking(this,W),this}setHSL(J,Q,$,W=JJ.workingColorSpace){if(J=uK(J,1),Q=t0(Q,0,1),$=t0($,0,1),Q===0)this.r=this.g=this.b=$;else{let Z=$<=0.5?$*(1+Q):$+Q-$*Q,K=2*$-Z;this.r=v6(K,Z,J+0.3333333333333333),this.g=v6(K,Z,J),this.b=v6(K,Z,J-0.3333333333333333)}return JJ.colorSpaceToWorking(this,W),this}setStyle(J,Q="srgb"){function $(Z){if(Z===void 0)return;if(parseFloat(Z)<1)g0("Color: Alpha component of "+J+" will be ignored.")}let W;if(W=/^(\w+)\(([^\)]*)\)/.exec(J)){let Z,K=W[1],H=W[2];switch(K){case"rgb":case"rgba":if(Z=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(255,parseInt(Z[1],10))/255,Math.min(255,parseInt(Z[2],10))/255,Math.min(255,parseInt(Z[3],10))/255,Q);if(Z=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setRGB(Math.min(100,parseFloat(Z[1]))/100,Math.min(100,parseFloat(Z[2]))/100,Math.min(100,parseFloat(Z[3]))/100,Q);break;case"hsl":case"hsla":if(Z=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(H))return $(Z[4]),this.setHSL(parseFloat(Z[1])/360,parseFloat(Z[2])/100,parseFloat(Z[3])/100,Q);break;default:g0("Color: Unknown color model "+J)}}else if(W=/^\#([A-Fa-f\d]+)$/.exec(J)){let Z=W[1],K=Z.length;if(K===3)return this.setRGB(parseInt(Z.charAt(0),16)/15,parseInt(Z.charAt(1),16)/15,parseInt(Z.charAt(2),16)/15,Q);else if(K===6)return this.setHex(parseInt(Z,16),Q);else g0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let $=bZ[J.toLowerCase()];if($!==void 0)this.setHex($,Q);else g0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=M9(J.r),this.g=M9(J.g),this.b=M9(J.b),this}copyLinearToSRGB(J){return this.r=M8(J.r),this.g=M8(J.g),this.b=M8(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return JJ.workingToColorSpace(TJ.copy(this),J),Math.round(t0(TJ.r*255,0,255))*65536+Math.round(t0(TJ.g*255,0,255))*256+Math.round(t0(TJ.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=JJ.workingColorSpace){JJ.workingToColorSpace(TJ.copy(this),Q);let{r:$,g:W,b:Z}=TJ,K=Math.max($,W,Z),H=Math.min($,W,Z),Y,X,U=(H+K)/2;if(H===K)Y=0,X=0;else{let E=K-H;switch(X=U<=0.5?E/(K+H):E/(2-K-H),K){case $:Y=(W-Z)/E+(W<Z?6:0);break;case W:Y=(Z-$)/E+2;break;case Z:Y=($-W)/E+4;break}Y/=6}return J.h=Y,J.s=X,J.l=U,J}getRGB(J,Q=JJ.workingColorSpace){return JJ.workingToColorSpace(TJ.copy(this),Q),J.r=TJ.r,J.g=TJ.g,J.b=TJ.b,J}getStyle(J="srgb"){JJ.workingToColorSpace(TJ.copy(this),J);let{r:Q,g:$,b:W}=TJ;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${$.toFixed(3)} ${W.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round($*255)},${Math.round(W*255)})`}offsetHSL(J,Q,$){return this.getHSL(oJ),this.setHSL(oJ.h+J,oJ.s+Q,oJ.l+$)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,$){return this.r=J.r+(Q.r-J.r)*$,this.g=J.g+(Q.g-J.g)*$,this.b=J.b+(Q.b-J.b)*$,this}lerpHSL(J,Q){if(this.getHSL(oJ),J.getHSL(b9),oJ.s===0)oJ.h=b9.h;if(b9.s===0)b9.h=oJ.h;let $=P6(oJ.h,b9.h,Q),W=P6(oJ.s,b9.s,Q),Z=P6(oJ.l,b9.l,Q);return this.setHSL($,W,Z),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,$=this.g,W=this.b,Z=J.elements;return this.r=Z[0]*Q+Z[3]*$+Z[6]*W,this.g=Z[1]*Q+Z[4]*$+Z[7]*W,this.b=Z[2]*Q+Z[5]*$+Z[8]*W,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var TJ=new c0;c0.NAMES=bZ;class s7{constructor(J,Q=1,$=1000){this.isFog=!0,this.name="",this.color=new c0(J),this.near=Q,this.far=$}clone(){return new s7(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class G$ extends yJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new H9,this.environmentIntensity=1,this.environmentRotation=new H9,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var aJ=new v,q9=new v,f6=new v,F9=new v,X8=new v,U8=new v,DW=new v,h6=new v,b6=new v,x6=new v,g6=new qJ,p6=new qJ,m6=new qJ;class R9{constructor(J=new v,Q=new v,$=new v){this.a=J,this.b=Q,this.c=$}static getNormal(J,Q,$,W){W.subVectors($,Q),aJ.subVectors(J,Q),W.cross(aJ);let Z=W.lengthSq();if(Z>0)return W.multiplyScalar(1/Math.sqrt(Z));return W.set(0,0,0)}static getBarycoord(J,Q,$,W,Z){aJ.subVectors(W,Q),q9.subVectors($,Q),f6.subVectors(J,Q);let K=aJ.dot(aJ),H=aJ.dot(q9),Y=aJ.dot(f6),X=q9.dot(q9),U=q9.dot(f6),E=K*X-H*H;if(E===0)return Z.set(0,0,0),null;let q=1/E,N=(X*Y-H*U)*q,O=(K*U-H*Y)*q;return Z.set(1-N-O,O,N)}static containsPoint(J,Q,$,W){if(this.getBarycoord(J,Q,$,W,F9)===null)return!1;return F9.x>=0&&F9.y>=0&&F9.x+F9.y<=1}static getInterpolation(J,Q,$,W,Z,K,H,Y){if(this.getBarycoord(J,Q,$,W,F9)===null){if(Y.x=0,Y.y=0,"z"in Y)Y.z=0;if("w"in Y)Y.w=0;return null}return Y.setScalar(0),Y.addScaledVector(Z,F9.x),Y.addScaledVector(K,F9.y),Y.addScaledVector(H,F9.z),Y}static getInterpolatedAttribute(J,Q,$,W,Z,K){return g6.setScalar(0),p6.setScalar(0),m6.setScalar(0),g6.fromBufferAttribute(J,Q),p6.fromBufferAttribute(J,$),m6.fromBufferAttribute(J,W),K.setScalar(0),K.addScaledVector(g6,Z.x),K.addScaledVector(p6,Z.y),K.addScaledVector(m6,Z.z),K}static isFrontFacing(J,Q,$,W){return aJ.subVectors($,Q),q9.subVectors(J,Q),aJ.cross(q9).dot(W)<0}set(J,Q,$){return this.a.copy(J),this.b.copy(Q),this.c.copy($),this}setFromPointsAndIndices(J,Q,$,W){return this.a.copy(J[Q]),this.b.copy(J[$]),this.c.copy(J[W]),this}setFromAttributeAndIndices(J,Q,$,W){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,$),this.c.fromBufferAttribute(J,W),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return aJ.subVectors(this.c,this.b),q9.subVectors(this.a,this.b),aJ.cross(q9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return R9.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return R9.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,$,W,Z){return R9.getInterpolation(J,this.a,this.b,this.c,Q,$,W,Z)}containsPoint(J){return R9.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return R9.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let $=this.a,W=this.b,Z=this.c,K,H;X8.subVectors(W,$),U8.subVectors(Z,$),h6.subVectors(J,$);let Y=X8.dot(h6),X=U8.dot(h6);if(Y<=0&&X<=0)return Q.copy($);b6.subVectors(J,W);let U=X8.dot(b6),E=U8.dot(b6);if(U>=0&&E<=U)return Q.copy(W);let q=Y*E-U*X;if(q<=0&&Y>=0&&U<=0&&Y-U>0)return K=Y/(Y-U),Q.copy($).addScaledVector(X8,K);x6.subVectors(J,Z);let N=X8.dot(x6),O=U8.dot(x6);if(O>=0&&N<=O)return Q.copy(Z);let M=N*X-Y*O;if(M<=0&&X>=0&&O<=0)return H=X/(X-O),Q.copy($).addScaledVector(U8,H);let I=U*O-N*E;if(I<=0&&E-U>=0&&N-O>=0)return DW.subVectors(Z,W),H=(E-U)/(E-U+(N-O)),Q.copy(W).addScaledVector(DW,H);let D=1/(I+M+q);return K=M*D,H=q*D,Q.copy($).addScaledVector(X8,K).addScaledVector(U8,H)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class z9{constructor(J=new v(1/0,1/0,1/0),Q=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q+=3)this.expandByPoint(rJ.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,$=J.count;Q<$;Q++)this.expandByPoint(rJ.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,$=J.length;Q<$;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let $=rJ.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub($),this.max.copy(J).add($),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let $=J.geometry;if($!==void 0){let Z=$.getAttribute("position");if(Q===!0&&Z!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let K=0,H=Z.count;K<H;K++){if(J.isMesh===!0)J.getVertexPosition(K,rJ);else rJ.fromBufferAttribute(Z,K);rJ.applyMatrix4(J.matrixWorld),this.expandByPoint(rJ)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();H7.copy(J.boundingBox)}else{if($.boundingBox===null)$.computeBoundingBox();H7.copy($.boundingBox)}H7.applyMatrix4(J.matrixWorld),this.union(H7)}}let W=J.children;for(let Z=0,K=W.length;Z<K;Z++)this.expandByObject(W[Z],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){if(J.isEmpty())return!1;return this.clampPoint(J.center,rJ),rJ.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,$;if(J.normal.x>0)Q=J.normal.x*this.min.x,$=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,$=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,$+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,$+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,$+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,$+=J.normal.z*this.min.z;return Q<=-J.constant&&$>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;if(this.getCenter(j8),Y7.subVectors(this.max,j8),G8.subVectors(J.a,j8),N8.subVectors(J.b,j8),E8.subVectors(J.c,j8),!l6(WH,G8,N8,E8,Y7))return!1;_9.subVectors(N8,G8),C9.subVectors(E8,N8),x9.subVectors(G8,E8);let Q=[0,-_9.z,_9.y,0,-C9.z,C9.y,0,-x9.z,x9.y,_9.z,0,-_9.x,C9.z,0,-C9.x,x9.z,0,-x9.x,-_9.y,_9.x,0,-C9.y,C9.x,0,-x9.y,x9.x,0];if(!l6(Q,G8,N8,E8,Y7))return!1;return X7.crossVectors(_9,C9),Q=[X7.x,X7.y,X7.z],l6(Q,G8,N8,E8,Y7)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,rJ).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(rJ).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return D9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),D9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),D9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),D9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),D9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),D9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),D9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),D9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(D9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var D9=[new v,new v,new v,new v,new v,new v,new v,new v],rJ=new v,H7=new z9,G8=new v,N8=new v,E8=new v,_9=new v,C9=new v,x9=new v,j8=new v,Y7=new v,X7=new v,g9=new v,WH=[1,0,0,0,1,0,0,0,1];function l6(J,Q,$,W,Z){for(let K=0,H=J.length-3;K<=H;K+=3){g9.fromArray(J,K);let Y=Z.x*Math.abs(g9.x)+Z.y*Math.abs(g9.y)+Z.z*Math.abs(g9.z),X=Q.dot(g9),U=$.dot(g9),E=W.dot(g9);if(Math.max(-Math.max(X,U,E),Math.min(X,U,E))>Y)return!1}return!0}var kJ=new v,U7=new U0,ZH=0;class tJ extends V9{constructor(J,Q,$=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZH++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=$,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?H$(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,$){J*=this.itemSize,$*=Q.itemSize;for(let W=0,Z=this.itemSize;W<Z;W++)this.array[J+W]=Q.array[$+W];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,$=this.count;Q<$;Q++)U7.fromBufferAttribute(this,Q),U7.applyMatrix3(J),this.setXY(Q,U7.x,U7.y);else if(this.itemSize===3)for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.applyMatrix3(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}applyMatrix4(J){for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.applyMatrix4(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}applyNormalMatrix(J){for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.applyNormalMatrix(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}transformDirection(J){for(let Q=0,$=this.count;Q<$;Q++)kJ.fromBufferAttribute(this,Q),kJ.transformDirection(J),this.setXYZ(Q,kJ.x,kJ.y,kJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let $=this.array[J*this.itemSize+Q];if(this.normalized)$=this._denormalize($);return $}setComponent(J,Q,$){if(this.normalized)$=this._normalize($);return this.array[J*this.itemSize+Q]=$,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,$){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($);return this.array[J+0]=Q,this.array[J+1]=$,this}setXYZ(J,Q,$,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this}setXYZW(J,Q,$,W,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),$=this._normalize($),W=this._normalize(W),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=$,this.array[J+2]=W,this.array[J+3]=Z,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):cK(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):nK(J,this.array)}}class i7 extends tJ{constructor(J,Q,$){super(new Uint16Array(J),Q,$)}}class o7 extends tJ{constructor(J,Q,$){super(new Uint32Array(J),Q,$)}}class OJ extends tJ{constructor(J,Q,$){super(new Float32Array(J),Q,$)}}var KH=new z9,y8=new v,d6=new v;class t9{constructor(J=new v,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let $=this.center;if(Q!==void 0)$.copy(Q);else KH.setFromPoints(J).getCenter($);let W=0;for(let Z=0,K=J.length;Z<K;Z++)W=Math.max(W,$.distanceToSquared(J[Z]));return this.radius=Math.sqrt(W),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return this.radius>=0&&J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){if(this.isEmpty()||J.isEmpty())return!1;let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let $=this.center.distanceToSquared(J);if(Q.copy(J),$>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;y8.subVectors(J,this.center);let Q=y8.lengthSq();if(Q>this.radius*this.radius){let $=Math.sqrt(Q),W=($-this.radius)*0.5;this.center.addScaledVector(y8,W/$),this.radius+=W}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else d6.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(y8.copy(J.center).add(d6)),this.expandByPoint(y8.copy(J.center).sub(d6));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var HH=0,mJ=new XJ,u6=new yJ,q8=new v,hJ=new z9,v8=new z9,$9=new v,G7=new v,N7=new v;class gJ extends V9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HH++}),this.uuid=P8(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((mK(J))?o7:i7)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,$=0){this.groups.push({start:J,count:Q,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let $=this.attributes.normal;if($!==void 0){let Z=new l0().getNormalMatrix(J);$.applyNormalMatrix(Z),$.needsUpdate=!0}let W=this.attributes.tangent;if(W!==void 0)W.transformDirection(J),W.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return mJ.makeRotationFromQuaternion(J),this.applyMatrix4(mJ),this}rotateX(J){return mJ.makeRotationX(J),this.applyMatrix4(mJ),this}rotateY(J){return mJ.makeRotationY(J),this.applyMatrix4(mJ),this}rotateZ(J){return mJ.makeRotationZ(J),this.applyMatrix4(mJ),this}translate(J,Q,$){return mJ.makeTranslation(J,Q,$),this.applyMatrix4(mJ),this}scale(J,Q,$){return mJ.makeScale(J,Q,$),this.applyMatrix4(mJ),this}lookAt(J){return u6.lookAt(J),u6.updateMatrix(),this.applyMatrix4(u6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(q8).negate(),this.translate(q8.x,q8.y,q8.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let $=[];for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.push(K.x,K.y,K.z||0)}this.setAttribute("position",new OJ($,3))}else{let $=Math.min(J.length,Q.count);for(let W=0;W<$;W++){let Z=J[W];Q.setXYZ(W,Z.x,Z.y,Z.z||0)}if(J.length>Q.count)g0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new z9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let $=0,W=Q.length;$<W;$++){let Z=Q[$];if(hJ.setFromBufferAttribute(Z),this.morphTargetsRelative)G7.addVectors(this.boundingBox.min,hJ.min),N7.addVectors(this.boundingBox.max,hJ.max),this.boundingBox.expandByPoint(G7),this.boundingBox.expandByPoint(N7);else this.boundingBox.expandByPoint(hJ.min),this.boundingBox.expandByPoint(hJ.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))x0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new t9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){x0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(J){let $=this.boundingSphere.center;if(hJ.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z];if(v8.setFromBufferAttribute(H),this.morphTargetsRelative)G7.addVectors(hJ.min,v8.min),N7.addVectors(hJ.max,v8.max),hJ.expandByPoint(G7),hJ.expandByPoint(N7);else hJ.expandByPoint(v8.min),hJ.expandByPoint(v8.max)}hJ.getCenter($);let W=0;for(let Z=0,K=J.count;Z<K;Z++)$9.fromBufferAttribute(J,Z),W=Math.max(W,$.distanceToSquared($9));if(Q)for(let Z=0,K=Q.length;Z<K;Z++){let H=Q[Z],Y=this.morphTargetsRelative;for(let X=0,U=H.count;X<U;X++){if($9.fromBufferAttribute(H,X),Y)q8.fromBufferAttribute(J,X),$9.add(q8);W=Math.max(W,$.distanceToSquared($9))}}if(this.boundingSphere.radius=Math.sqrt(W),isNaN(this.boundingSphere.radius))x0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){x0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:$,normal:W,uv:Z}=Q,K=this.getAttribute("tangent");if(K===void 0||K.count!==$.count)K=new tJ(new Float32Array(4*$.count),4),this.setAttribute("tangent",K);let H=[],Y=[],X=new Uint8Array($.count);for(let L=0;L<$.count;L++)H[L]=new v,Y[L]=new v;let U=new v,E=new v,q=new v,N=new U0,O=new U0,M=new U0,I=new v,D=new v;function F(L,C,y){X[L]=X[C]=X[y]=1,U.fromBufferAttribute($,L),E.fromBufferAttribute($,C),q.fromBufferAttribute($,y),N.fromBufferAttribute(Z,L),O.fromBufferAttribute(Z,C),M.fromBufferAttribute(Z,y),E.sub(U),q.sub(U),O.sub(N),M.sub(N);let j=1/(O.x*M.y-M.x*O.y);if(!isFinite(j))return;I.copy(E).multiplyScalar(M.y).addScaledVector(q,-O.y).multiplyScalar(j),D.copy(q).multiplyScalar(O.x).addScaledVector(E,-M.x).multiplyScalar(j),H[L].add(I),H[C].add(I),H[y].add(I),Y[L].add(D),Y[C].add(D),Y[y].add(D)}let z=this.groups;if(z.length===0)z=[{start:0,count:J.count}];for(let L=0,C=z.length;L<C;++L){let y=z[L],j=y.start,m=y.count;for(let h=j,f=Math.min(J.count,j+m);h<f;h+=3)F(J.getX(h+0),J.getX(h+1),J.getX(h+2))}let B=new v,V=new v,_=new v,P=new v;function G(L){_.fromBufferAttribute(W,L),P.copy(_);let C=H[L];if(B.copy(C),B.sub(_.multiplyScalar(_.dot(C))).normalize(),B.lengthSq()===0){if(Math.abs(P.x)<0.9)B.set(1,0,0);else B.set(0,1,0);B.crossVectors(P,B).normalize()}V.crossVectors(P,C);let j=V.dot(Y[L])<0?-1:1;K.setXYZW(L,B.x,B.y,B.z,j)}for(let L=0,C=$.count;L<C;++L)if(X[L])G(L);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let $=this.getAttribute("normal");if($===void 0||$.count!==Q.count)$=new tJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",$);else for(let q=0,N=$.count;q<N;q++)$.setXYZ(q,0,0,0);let W=new v,Z=new v,K=new v,H=new v,Y=new v,X=new v,U=new v,E=new v;if(J)for(let q=0,N=J.count;q<N;q+=3){let O=J.getX(q+0),M=J.getX(q+1),I=J.getX(q+2);W.fromBufferAttribute(Q,O),Z.fromBufferAttribute(Q,M),K.fromBufferAttribute(Q,I),U.subVectors(K,Z),E.subVectors(W,Z),U.cross(E),H.fromBufferAttribute($,O),Y.fromBufferAttribute($,M),X.fromBufferAttribute($,I),H.add(U),Y.add(U),X.add(U),$.setXYZ(O,H.x,H.y,H.z),$.setXYZ(M,Y.x,Y.y,Y.z),$.setXYZ(I,X.x,X.y,X.z)}else for(let q=0,N=Q.count;q<N;q+=3)W.fromBufferAttribute(Q,q+0),Z.fromBufferAttribute(Q,q+1),K.fromBufferAttribute(Q,q+2),U.subVectors(K,Z),E.subVectors(W,Z),U.cross(E),$.setXYZ(q+0,U.x,U.y,U.z),$.setXYZ(q+1,U.x,U.y,U.z),$.setXYZ(q+2,U.x,U.y,U.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,$=J.count;Q<$;Q++)$9.fromBufferAttribute(J,Q),$9.normalize(),J.setXYZ(Q,$9.x,$9.y,$9.z)}toNonIndexed(){function J(H,Y){let{array:X,itemSize:U,normalized:E}=H,q=new X.constructor(Y.length*U),N=0,O=0;for(let M=0,I=Y.length;M<I;M++){if(H.isInterleavedBufferAttribute)N=Y[M]*H.data.stride+H.offset;else N=Y[M]*U;for(let D=0;D<U;D++)q[O++]=X[N++]}return new tJ(q,U,E)}if(this.index===null)return g0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new gJ,$=this.index.array,W=this.attributes;for(let H in W){let Y=W[H],X=J(Y,$);Q.setAttribute(H,X)}let Z=this.morphAttributes;for(let H in Z){let Y=[],X=Z[H];for(let U=0,E=X.length;U<E;U++){let q=X[U],N=J(q,$);Y.push(N)}Q.morphAttributes[H]=Y}Q.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;for(let H=0,Y=K.length;H<Y;H++){let X=K[H];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let Y=this.parameters;for(let X in Y)if(Y[X]!==void 0)J[X]=Y[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let $=this.attributes;for(let Y in $){let X=$[Y];J.data.attributes[Y]=X.toJSON(J.data)}let W={},Z=!1;for(let Y in this.morphAttributes){let X=this.morphAttributes[Y],U=[];for(let E=0,q=X.length;E<q;E++){let N=X[E];U.push(N.toJSON(J.data))}if(U.length>0)W[Y]=U,Z=!0}if(Z)J.data.morphAttributes=W,J.data.morphTargetsRelative=this.morphTargetsRelative;let K=this.groups;if(K.length>0)J.data.groups=JSON.parse(JSON.stringify(K));let H=this.boundingSphere;if(H!==null)J.data.boundingSphere=H.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let $=J.index;if($!==null)this.setIndex($.clone());let W=J.attributes;for(let X in W){let U=W[X];this.setAttribute(X,U.clone(Q))}let Z=J.morphAttributes;for(let X in Z){let U=[],E=Z[X];for(let q=0,N=E.length;q<N;q++)U.push(E[q].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let K=J.groups;for(let X=0,U=K.length;X<U;X++){let E=K[X];this.addGroup(E.start,E.count,E.materialIndex)}let H=J.boundingBox;if(H!==null)this.boundingBox=H.clone();let Y=J.boundingSphere;if(Y!==null)this.boundingSphere=Y.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var c6=new v,YH=new v,XH=new l0;class Z9{constructor(J=new v(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,$,W){return this.normal.set(J,Q,$),this.constant=W,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,$){let W=c6.subVectors($,Q).cross(YH.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(W,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,$=!0){let W=J.delta(c6),Z=this.normal.dot(W);if(Z===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let K=-(J.start.dot(this.normal)+this.constant)/Z;if($===!0&&(K<0||K>1))return null;return Q.copy(J.start).addScaledVector(W,K)}intersectsLine(J){let Q=this.distanceToPoint(J.start),$=this.distanceToPoint(J.end);return Q<0&&$>0||$<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let $=Q||XH.getNormalMatrix(J),W=this.coplanarPoint(c6).applyMatrix4(J),Z=this.normal.applyMatrix3($).normalize();return this.constant=-W.dot(Z),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var UH=0;class j9 extends V9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:UH++}),this.uuid=P8(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new c0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let $=J[Q];if($===void 0){g0(`Material: parameter '${Q}' has value of undefined.`);continue}let W=this[Q];if(W===void 0){g0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(W&&W.isColor)W.set($);else if(W&&W.isVector2&&($&&$.isVector2)||W&&W.isEuler&&($&&$.isEuler)||W&&W.isVector3&&($&&$.isVector3))W.copy($);else this[Q]=$}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let $={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if($.uuid=this.uuid,$.type=this.type,$.blending=this.blending,$.side=this.side,$.shadowSide=this.shadowSide,$.vertexColors=this.vertexColors,$.opacity=this.opacity,$.transparent=this.transparent,$.blendSrc=this.blendSrc,$.blendDst=this.blendDst,$.blendEquation=this.blendEquation,$.blendSrcAlpha=this.blendSrcAlpha,$.blendDstAlpha=this.blendDstAlpha,$.blendEquationAlpha=this.blendEquationAlpha,$.blendColor=this.blendColor.getHex(),$.blendAlpha=this.blendAlpha,$.depthFunc=this.depthFunc,$.depthTest=this.depthTest,$.depthWrite=this.depthWrite,$.colorWrite=this.colorWrite,$.clipIntersection=this.clipIntersection,$.clipShadows=this.clipShadows,$.stencilWriteMask=this.stencilWriteMask,$.stencilFunc=this.stencilFunc,$.stencilRef=this.stencilRef,$.stencilFuncMask=this.stencilFuncMask,$.stencilFail=this.stencilFail,$.stencilZFail=this.stencilZFail,$.stencilZPass=this.stencilZPass,$.stencilWrite=this.stencilWrite,$.polygonOffset=this.polygonOffset,$.polygonOffsetFactor=this.polygonOffsetFactor,$.polygonOffsetUnits=this.polygonOffsetUnits,$.dithering=this.dithering,$.alphaTest=this.alphaTest,$.alphaHash=this.alphaHash,$.alphaToCoverage=this.alphaToCoverage,$.premultipliedAlpha=this.premultipliedAlpha,$.forceSinglePass=this.forceSinglePass,$.allowOverride=this.allowOverride,$.visible=this.visible,$.toneMapped=this.toneMapped,$.name=this.name,this.color&&this.color.isColor)$.color=this.color.getHex();if(this.roughness!==void 0)$.roughness=this.roughness;if(this.metalness!==void 0)$.metalness=this.metalness;if(this.sheen!==void 0)$.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)$.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)$.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)$.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)$.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)$.specular=this.specular.getHex();if(this.specularIntensity!==void 0)$.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)$.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)$.shininess=this.shininess;if(this.clearcoat!==void 0)$.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)$.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)$.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)$.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)$.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)$.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)$.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)$.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)$.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)$.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)$.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)$.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)$.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)$.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)$.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)$.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)$.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)$.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)$.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)$.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)$.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)$.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)$.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)$.lightMap=this.lightMap.toJSON(J).uuid,$.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)$.aoMap=this.aoMap.toJSON(J).uuid,$.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)$.bumpMap=this.bumpMap.toJSON(J).uuid,$.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)$.normalMap=this.normalMap.toJSON(J).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)$.displacementMap=this.displacementMap.toJSON(J).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)$.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)$.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)$.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)$.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)$.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)$.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if($.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)$.combine=this.combine}if(this.envMapRotation!==void 0)$.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)$.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)$.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)$.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)$.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)$.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)$.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)$.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)$.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)$.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)$.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)$.size=this.size;if(this.sizeAttenuation!==void 0)$.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)$.clippingPlanes=this.clippingPlanes.map((Z)=>Z.toJSON());if(this.rotation!==void 0)$.rotation=this.rotation;if(this.depthPacking!==void 0)$.depthPacking=this.depthPacking;if(this.linewidth!==void 0)$.linewidth=this.linewidth;if(this.linecap!==void 0)$.linecap=this.linecap;if(this.linejoin!==void 0)$.linejoin=this.linejoin;if(this.dashSize!==void 0)$.dashSize=this.dashSize;if(this.gapSize!==void 0)$.gapSize=this.gapSize;if(this.scale!==void 0)$.scale=this.scale;if(this.wireframe!==void 0)$.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)$.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)$.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)$.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)$.flatShading=this.flatShading;if(this.fog!==void 0)$.fog=this.fog;if(Object.keys(this.userData).length>0)$.userData=this.userData;function W(Z){let K=[];for(let H in Z){let Y=Z[H];delete Y.metadata,K.push(Y)}return K}if(Q){let Z=W(J.textures),K=W(J.images);if(Z.length>0)$.textures=Z;if(K.length>0)$.images=K}return $}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new c0().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance===null?1/0:J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map(($)=>new Z9().fromJSON($));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let $=J.normalScale;if(Array.isArray($)===!1)$=[$,$];this.normalScale=new U0().fromArray($)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new U0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,$=null;if(Q!==null){let W=Q.length;$=Array(W);for(let Z=0;Z!==W;++Z)$[Z]=Q[Z].clone()}return this.clippingPlanes=$,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var O9=new v,n6=new v,E7=new v,q7=new v;class N${constructor(J=new v,Q=new v(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,O9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let $=Q.dot(this.direction);if($<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=O9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return O9.copy(this.origin).addScaledVector(this.direction,Q),O9.distanceToSquared(J)}distanceSqToSegment(J,Q,$,W){n6.copy(J).add(Q).multiplyScalar(0.5),E7.copy(Q).sub(J).normalize(),q7.copy(this.origin).sub(n6);let Z=J.distanceTo(Q)*0.5,K=-this.direction.dot(E7),H=q7.dot(this.direction),Y=-q7.dot(E7),X=q7.lengthSq(),U=Math.abs(1-K*K),E,q,N,O;if(U>0)if(E=K*Y-H,q=K*H-Y,O=Z*U,E>=0)if(q>=-O)if(q<=O){let M=1/U;E*=M,q*=M,N=E*(E+K*q+2*H)+q*(K*E+q+2*Y)+X}else q=Z,E=Math.max(0,-(K*q+H)),N=-E*E+q*(q+2*Y)+X;else q=-Z,E=Math.max(0,-(K*q+H)),N=-E*E+q*(q+2*Y)+X;else if(q<=-O)E=Math.max(0,-(-K*Z+H)),q=E>0?-Z:Math.min(Math.max(-Z,-Y),Z),N=-E*E+q*(q+2*Y)+X;else if(q<=O)E=0,q=Math.min(Math.max(-Z,-Y),Z),N=q*(q+2*Y)+X;else E=Math.max(0,-(K*Z+H)),q=E>0?Z:Math.min(Math.max(-Z,-Y),Z),N=-E*E+q*(q+2*Y)+X;else q=K>0?-Z:Z,E=Math.max(0,-(K*q+H)),N=-E*E+q*(q+2*Y)+X;if($)$.copy(this.origin).addScaledVector(this.direction,E);if(W)W.copy(n6).addScaledVector(E7,q);return N}intersectSphere(J,Q){if(J.radius<0)return null;O9.subVectors(J.center,this.origin);let $=O9.dot(this.direction),W=O9.dot(O9)-$*$,Z=J.radius*J.radius;if(W>Z)return null;let K=Math.sqrt(Z-W),H=$-K,Y=$+K;if(Y<0)return null;if(H<0)return this.at(Y,Q);return this.at(H,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let $=-(this.origin.dot(J.normal)+J.constant)/Q;return $>=0?$:null}intersectPlane(J,Q){let $=this.distanceToPlane(J);if($===null)return null;return this.at($,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let $,W,Z,K,H,Y,X=1/this.direction.x,U=1/this.direction.y,E=1/this.direction.z,q=this.origin;if(X>=0)$=(J.min.x-q.x)*X,W=(J.max.x-q.x)*X;else $=(J.max.x-q.x)*X,W=(J.min.x-q.x)*X;if(U>=0)Z=(J.min.y-q.y)*U,K=(J.max.y-q.y)*U;else Z=(J.max.y-q.y)*U,K=(J.min.y-q.y)*U;if($>K||Z>W)return null;if(Z>$||isNaN($))$=Z;if(K<W||isNaN(W))W=K;if(E>=0)H=(J.min.z-q.z)*E,Y=(J.max.z-q.z)*E;else H=(J.max.z-q.z)*E,Y=(J.min.z-q.z)*E;if($>Y||H>W)return null;if(H>$||$!==$)$=H;if(Y<W||W!==W)W=Y;if(W<0)return null;return this.at($>=0?$:W,Q)}intersectsBox(J){return this.intersectBox(J,O9)!==null}intersectTriangle(J,Q,$,W,Z){let K=this.origin,H=this.direction,Y=H.x,X=H.y,U=H.z,E=J.x-K.x,q=J.y-K.y,N=J.z-K.z,O=Q.x-K.x,M=Q.y-K.y,I=Q.z-K.z,D=$.x-K.x,F=$.y-K.y,z=$.z-K.z,B=Math.abs(Y),V=Math.abs(X),_=Math.abs(U),P,G,L,C,y,j,m,h,f,u,o,g;if(B>=V&&B>=_)if(L=Y,j=E,f=O,g=D,Y>=0)P=X,G=U,C=q,y=N,m=M,h=I,u=F,o=z;else P=U,G=X,C=N,y=q,m=I,h=M,u=z,o=F;else if(V>=_)if(L=X,j=q,f=M,g=F,X>=0)P=U,G=Y,C=N,y=E,m=I,h=O,u=z,o=D;else P=Y,G=U,C=E,y=N,m=O,h=I,u=D,o=z;else if(L=U,j=N,f=I,g=z,U>=0)P=Y,G=X,C=E,y=q,m=O,h=M,u=D,o=F;else P=X,G=Y,C=q,y=E,m=M,h=O,u=F,o=D;if(L===0)return null;let t=P/L,c=G/L,i=1/L,I0=C-t*j,k0=y-c*j,a=m-t*f,$0=h-c*f,A0=u-t*g,j0=o-c*g,S0=A0*$0-j0*a,L0=I0*j0-k0*A0,$J=a*k0-$0*I0;if(W){if(S0<0||L0<0||$J<0)return null}else if((S0<0||L0<0||$J<0)&&(S0>0||L0>0||$J>0))return null;let n0=S0+L0+$J;if(n0===0)return null;let h0=i*(S0*j+L0*f+$J*g);if(n0>0?h0<0:h0>0)return null;return this.at(h0/n0,Z)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class a7 extends j9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new c0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new H9,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var OW=new XJ,p9=new N$,F7=new t9,RW=new v,D7=new v,O7=new v,R7=new v,MW=new v,kW=new v,LW=new v,M7=new U0,k7=new U0,L7=new U0,s6=new qJ,V7=new qJ,VW=new v,B7=new v;class uJ extends yJ{constructor(J=new gJ,Q=new a7){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this.count=J.count,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,$=Object.keys(Q);if($.length>0){let W=Q[$[0]];if(W!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Z=0,K=W.length;Z<K;Z++){let H=W[Z].name||String(Z);this.morphTargetInfluences.push(0),this.morphTargetDictionary[H]=Z}}}}getVertexPosition(J,Q){return this.getVertexAttribute("position",J,Q)}getVertexAttribute(J,Q,$){let W=this.geometry,Z=W.attributes[J],K=W.morphAttributes[J],H=W.morphTargetsRelative;$.fromBufferAttribute(Z,Q);let Y=this.morphTargetInfluences;if(K&&Y){V7.setScalar(0);for(let X=0,U=K.length;X<U;X++){let E=Y[X];if(E===0)continue;if(s6.fromBufferAttribute(K[X],Q),H)V7.addScaledVector(s6,E);else V7.addScaledVector(s6.sub($),E)}$.add(V7)}return $}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let $=this.geometry,W=this.material,Z=this.matrixWorld;if(W===void 0)return;if($.boundingSphere===null)$.computeBoundingSphere();if(F7.copy($.boundingSphere),F7.applyMatrix4(Z),p9.copy(J.ray).recast(J.near),F7.containsPoint(p9.origin)===!1){if(p9.intersectSphere(F7,RW)===null)return;if(p9.origin.distanceToSquared(RW)>(J.far-J.near)**2)return}if(OW.copy(Z).invert(),p9.copy(J.ray).applyMatrix4(OW),$.boundingBox!==null){if(p9.intersectsBox($.boundingBox)===!1)return}this._computeIntersections(J,Q,p9)}_computeIntersections(J,Q,$){let W,Z=this.geometry,K=this.material,H=Z.index,Y=Z.attributes.position,X=Z.attributes.uv,U=Z.attributes.uv1,E=Z.attributes.normal,q=Z.groups,N=Z.drawRange;if(H!==null)if(Array.isArray(K))for(let O=0,M=q.length;O<M;O++){let I=q[O],D=K[I.materialIndex],F=Math.max(I.start,N.start),z=Math.min(H.count,Math.min(I.start+I.count,N.start+N.count));for(let B=F,V=z;B<V;B+=3){let _=H.getX(B),P=H.getX(B+1),G=H.getX(B+2);if(W=z7(this,D,J,$,X,U,E,_,P,G),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=I.materialIndex,Q.push(W)}}else{let O=Math.max(0,N.start),M=Math.min(H.count,N.start+N.count);for(let I=O,D=M;I<D;I+=3){let F=H.getX(I),z=H.getX(I+1),B=H.getX(I+2);if(W=z7(this,K,J,$,X,U,E,F,z,B),W)W.faceIndex=Math.floor(I/3),Q.push(W)}}else if(Y!==void 0)if(Array.isArray(K))for(let O=0,M=q.length;O<M;O++){let I=q[O],D=K[I.materialIndex],F=Math.max(I.start,N.start),z=Math.min(Y.count,Math.min(I.start+I.count,N.start+N.count));for(let B=F,V=z;B<V;B+=3){let _=B,P=B+1,G=B+2;if(W=z7(this,D,J,$,X,U,E,_,P,G),W)W.faceIndex=Math.floor(B/3),W.face.materialIndex=I.materialIndex,Q.push(W)}}else{let O=Math.max(0,N.start),M=Math.min(Y.count,N.start+N.count);for(let I=O,D=M;I<D;I+=3){let F=I,z=I+1,B=I+2;if(W=z7(this,K,J,$,X,U,E,F,z,B),W)W.faceIndex=Math.floor(I/3),Q.push(W)}}}}function GH(J,Q,$,W,Z,K,H,Y){let X;if(Q.side===1)X=W.intersectTriangle(H,K,Z,!0,Y);else X=W.intersectTriangle(Z,K,H,Q.side===0,Y);if(X===null)return null;B7.copy(Y),B7.applyMatrix4(J.matrixWorld);let U=$.ray.origin.distanceTo(B7);if(U<$.near||U>$.far)return null;return{distance:U,point:B7.clone(),object:J}}function z7(J,Q,$,W,Z,K,H,Y,X,U){J.getVertexAttribute("position",Y,D7),J.getVertexAttribute("position",X,O7),J.getVertexAttribute("position",U,R7);let E=GH(J,Q,$,W,D7,O7,R7,VW);if(E){let q=new v;if(R9.getBarycoord(VW,D7,O7,R7,q),Z)J.getVertexAttribute("uv",Y,M7),J.getVertexAttribute("uv",X,k7),J.getVertexAttribute("uv",U,L7),E.uv=new U0().addScaledVector(M7,q.x).addScaledVector(k7,q.y).addScaledVector(L7,q.z);if(K)J.getVertexAttribute("uv1",Y,M7),J.getVertexAttribute("uv1",X,k7),J.getVertexAttribute("uv1",U,L7),E.uv1=new U0().addScaledVector(M7,q.x).addScaledVector(k7,q.y).addScaledVector(L7,q.z);if(H){if(J.getVertexAttribute("normal",Y,MW),J.getVertexAttribute("normal",X,kW),J.getVertexAttribute("normal",U,LW),E.normal=new v().addScaledVector(MW,q.x).addScaledVector(kW,q.y).addScaledVector(LW,q.z),E.normal.dot(W.direction)>0)E.normal.multiplyScalar(-1)}let N={a:Y,b:X,c:U,normal:new v,materialIndex:0};R9.getNormal(D7,O7,R7,N.normal),E.face=N,E.barycoord=q}return E}class r7 extends PJ{constructor(J=null,Q=1,$=1,W,Z,K,H,Y,X=1003,U=1003,E,q){super(null,K,H,Y,X,U,W,Z,E,q);this.isDataTexture=!0,this.image={data:J,width:Q,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y7 extends tJ{constructor(J,Q,$,W=1){super(J,Q,$);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=W}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var F8=new XJ,BW=new XJ,I7=[],zW=new z9,NH=new XJ,f8=new uJ,h8=new t9;class E$ extends uJ{constructor(J,Q,$){super(J,Q);this.isInstancedMesh=!0,this.instanceMatrix=new y7(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let W=0;W<$;W++)this.setMatrixAt(W,NH)}computeBoundingBox(){let J=this.geometry,Q=this.count;if(this.boundingBox===null)this.boundingBox=new z9;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,F8),zW.copy(J.boundingBox).applyMatrix4(F8),this.boundingBox.union(zW)}computeBoundingSphere(){let J=this.geometry,Q=this.count;if(this.boundingSphere===null)this.boundingSphere=new t9;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let $=0;$<Q;$++)this.getMatrixAt($,F8),h8.copy(J.boundingSphere).applyMatrix4(F8),this.boundingSphere.union(h8)}copy(J,Q){return super.copy(J,Q),this.instanceMatrix.copy(J.instanceMatrix),this.morphTexture=J.morphTexture!==null?J.morphTexture.clone():null,this.instanceColor=J.instanceColor!==null?J.instanceColor.clone():null,this.count=J.count,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this}getColorAt(J,Q){if(this.instanceColor===null)return Q.setRGB(1,1,1);else return Q.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Q){return Q.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Q){let $=Q.morphTargetInfluences,W=this.morphTexture.source.data.data,Z=$.length+1,K=J*Z+1;for(let H=0;H<$.length;H++)$[H]=W[K+H]}raycast(J,Q){let $=this.matrixWorld,W=this.count;if(f8.geometry=this.geometry,f8.material=this.material,f8.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(h8.copy(this.boundingSphere),h8.applyMatrix4($),J.ray.intersectsSphere(h8)===!1)return;for(let Z=0;Z<W;Z++){this.getMatrixAt(Z,F8),BW.multiplyMatrices($,F8),f8.matrixWorld=BW,f8.raycast(J,I7);for(let K=0,H=I7.length;K<H;K++){let Y=I7[K];Y.instanceId=Z,Y.object=this,Q.push(Y)}I7.length=0}}setColorAt(J,Q){if(this.instanceColor===null)this.instanceColor=new y7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return Q.toArray(this.instanceColor.array,J*3),this}setMatrixAt(J,Q){return Q.toArray(this.instanceMatrix.array,J*16),this}setMorphAt(J,Q){let $=Q.morphTargetInfluences,W=$.length+1;if(this.morphTexture===null)this.morphTexture=new r7(new Float32Array(W*this.count),W,this.count,1028,1015);let Z=this.morphTexture.source.data.data,K=0;for(let X=0;X<$.length;X++)K+=$[X];let H=this.geometry.morphTargetsRelative?1:1-K,Y=W*J;return Z[Y]=H,Z.set($,Y+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var m9=new t9,EH=new U0(0.5,0.5),A7=new v;class u9{constructor(J=new Z9,Q=new Z9,$=new Z9,W=new Z9,Z=new Z9,K=new Z9){this.planes=[J,Q,$,W,Z,K]}set(J,Q,$,W,Z,K){let H=this.planes;return H[0].copy(J),H[1].copy(Q),H[2].copy($),H[3].copy(W),H[4].copy(Z),H[5].copy(K),this}copy(J){let Q=this.planes;for(let $=0;$<6;$++)Q[$].copy(J.planes[$]);return this}setFromProjectionMatrix(J,Q=2000,$=!1){let W=this.planes,Z=J.elements,K=Z[0],H=Z[1],Y=Z[2],X=Z[3],U=Z[4],E=Z[5],q=Z[6],N=Z[7],O=Z[8],M=Z[9],I=Z[10],D=Z[11],F=Z[12],z=Z[13],B=Z[14],V=Z[15];if(W[0].setComponents(X-K,N-U,D-O,V-F).normalize(),W[1].setComponents(X+K,N+U,D+O,V+F).normalize(),W[2].setComponents(X+H,N+E,D+M,V+z).normalize(),W[3].setComponents(X-H,N-E,D-M,V-z).normalize(),$)W[4].setComponents(Y,q,I,B).normalize(),W[5].setComponents(X-Y,N-q,D-I,V-B).normalize();else if(W[4].setComponents(X-Y,N-q,D-I,V-B).normalize(),Q===2000)W[5].setComponents(X+Y,N+q,D+I,V+B).normalize();else if(Q===2001)W[5].setComponents(Y,q,I,B).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();m9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();m9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(m9)}intersectsSprite(J){m9.center.set(0,0,0);let Q=EH.distanceTo(J.center);return m9.radius=0.7071067811865476+Q,m9.applyMatrix4(J.matrixWorld),this.intersectsSphere(m9)}intersectsSphere(J){let Q=this.planes,$=J.center,W=-J.radius;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint($)<W)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let $=0;$<6;$++){let W=Q[$];if(A7.x=W.normal.x>0?J.max.x:J.min.x,A7.y=W.normal.y>0?J.max.y:J.min.y,A7.z=W.normal.z>0?J.max.z:J.min.z,W.distanceToPoint(A7)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let $=0;$<6;$++)if(Q[$].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var IW=new XJ;class t7{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,$=this._frustums;for(let W=0;W<Q.length;W++){let Z=Q[W];if(IW.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$[W]===void 0)$[W]=new u9;$[W].setFromProjectionMatrix(IW,Z.coordinateSystem,Z.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let $=0;$<this._count;$++)if(Q[$].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,$=J._frustums;for(let W=0;W<J._count;W++){if(Q[W]===void 0)Q[W]=new u9;Q[W].copy($[W])}return this._count=J._count,this}clone(){return new t7().copy(this)}}class e7 extends PJ{constructor(J=[],Q=301,$,W,Z,K,H,Y,X,U){super(J,Q,$,W,Z,K,H,Y,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class q$ extends PJ{constructor(J,Q,$,W,Z,K,H,Y,X){super(J,Q,$,W,Z,K,H,Y,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class y9 extends PJ{constructor(J,Q,$=1014,W,Z,K,H=1003,Y=1003,X,U=1026,E=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let q={width:J,height:Q,depth:E};super(q,W,Z,K,H,Y,U,$,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new i8(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class J6 extends y9{constructor(J,Q=1014,$=301,W,Z,K=1003,H=1003,Y,X=1026){let U={width:J,height:J,depth:1},E=[U,U,U,U,U,U];super(J,J,Q,$,W,Z,K,H,Y,X);this.image=E,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class Q6 extends PJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class e9 extends gJ{constructor(J=1,Q=1,$=1,W=1,Z=1,K=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:$,widthSegments:W,heightSegments:Z,depthSegments:K};let H=this;W=Math.floor(W),Z=Math.floor(Z),K=Math.floor(K);let Y=[],X=[],U=[],E=[],q=0,N=0;O("z","y","x",-1,-1,$,Q,J,K,Z,0),O("z","y","x",1,-1,$,Q,-J,K,Z,1),O("x","z","y",1,1,J,$,Q,W,K,2),O("x","z","y",1,-1,J,$,-Q,W,K,3),O("x","y","z",1,-1,J,Q,$,W,Z,4),O("x","y","z",-1,-1,J,Q,-$,W,Z,5),this.setIndex(Y),this.setAttribute("position",new OJ(X,3)),this.setAttribute("normal",new OJ(U,3)),this.setAttribute("uv",new OJ(E,2));function O(M,I,D,F,z,B,V,_,P,G,L){let C=B/P,y=V/G,j=B/2,m=V/2,h=_/2,f=P+1,u=G+1,o=0,g=0,t=new v;for(let c=0;c<u;c++){let i=c*y-m;for(let I0=0;I0<f;I0++){let k0=I0*C-j;t[M]=k0*F,t[I]=i*z,t[D]=h,X.push(t.x,t.y,t.z),t[M]=0,t[I]=0,t[D]=_>0?1:-1,U.push(t.x,t.y,t.z),E.push(I0/P),E.push(1-c/G),o+=1}}for(let c=0;c<G;c++)for(let i=0;i<P;i++){let I0=q+i+f*c,k0=q+i+f*(c+1),a=q+(i+1)+f*(c+1),$0=q+(i+1)+f*c;Y.push(I0,k0,$0),Y.push(k0,a,$0),g+=6}H.addGroup(N,g,L),N+=g,q+=o}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new e9(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class a8 extends gJ{constructor(J=1,Q=1,$=1,W=32,Z=1,K=!1,H=0,Y=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:$,radialSegments:W,heightSegments:Z,openEnded:K,thetaStart:H,thetaLength:Y};let X=this;W=Math.floor(W),Z=Math.floor(Z);let U=[],E=[],q=[],N=[],O=0,M=[],I=$/2,D=0;if(F(),K===!1){if(J>0)z(!0);if(Q>0)z(!1)}this.setIndex(U),this.setAttribute("position",new OJ(E,3)),this.setAttribute("normal",new OJ(q,3)),this.setAttribute("uv",new OJ(N,2));function F(){let B=new v,V=new v,_=0,P=(Q-J)/$;for(let G=0;G<=Z;G++){let L=[],C=G/Z,y=C*(Q-J)+J;for(let j=0;j<=W;j++){let m=j/W,h=m*Y+H,f=Math.sin(h),u=Math.cos(h);V.x=y*f,V.y=-C*$+I,V.z=y*u,E.push(V.x,V.y,V.z),B.set(f,P,u).normalize(),q.push(B.x,B.y,B.z),N.push(m,1-C),L.push(O++)}M.push(L)}for(let G=0;G<W;G++)for(let L=0;L<Z;L++){let C=M[L][G],y=M[L+1][G],j=M[L+1][G+1],m=M[L][G+1];if(J>0||L!==0)U.push(C,y,m),_+=3;if(Q>0||L!==Z-1)U.push(y,j,m),_+=3}X.addGroup(D,_,0),D+=_}function z(B){let V=O,_=new U0,P=new v,G=0,L=B===!0?J:Q,C=B===!0?1:-1;for(let j=1;j<=W;j++)E.push(0,I*C,0),q.push(0,C,0),N.push(0.5,0.5),O++;let y=O;for(let j=0;j<=W;j++){let h=j/W*Y+H,f=Math.cos(h),u=Math.sin(h);P.x=L*u,P.y=I*C,P.z=L*f,E.push(P.x,P.y,P.z),q.push(0,C,0),_.x=f*0.5+0.5,_.y=u*0.5*C+0.5,N.push(_.x,_.y),O++}for(let j=0;j<W;j++){let m=V+j,h=y+j;if(B===!0)U.push(h,h+1,m);else U.push(h+1,h,m);G+=3}X.addGroup(D,G,B===!0?1:2),D+=G}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new a8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class $6 extends a8{constructor(J=1,Q=1,$=32,W=1,Z=!1,K=0,H=Math.PI*2){super(0,J,Q,$,W,Z,K,H);this.type="ConeGeometry",this.parameters={radius:J,height:Q,radialSegments:$,heightSegments:W,openEnded:Z,thetaStart:K,thetaLength:H}}static fromJSON(J){return new $6(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class W6 extends gJ{constructor(J=[],Q=[],$=1,W=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Q,radius:$,detail:W};let Z=[],K=[];if(H(W),X($),U(),this.setAttribute("position",new OJ(Z,3)),this.setAttribute("normal",new OJ(Z.slice(),3)),this.setAttribute("uv",new OJ(K,2)),W===0)this.computeVertexNormals();else this.normalizeNormals();function H(F){let z=new v,B=new v,V=new v;for(let _=0;_<Q.length;_+=3)N(Q[_+0],z),N(Q[_+1],B),N(Q[_+2],V),Y(z,B,V,F)}function Y(F,z,B,V){let _=V+1,P=[];for(let G=0;G<=_;G++){P[G]=[];let L=F.clone().lerp(B,G/_),C=z.clone().lerp(B,G/_),y=_-G;for(let j=0;j<=y;j++)if(j===0&&G===_)P[G][j]=L;else P[G][j]=L.clone().lerp(C,j/y)}for(let G=0;G<_;G++)for(let L=0;L<2*(_-G)-1;L++){let C=Math.floor(L/2);if(L%2===0)q(P[G][C+1]),q(P[G+1][C]),q(P[G][C]);else q(P[G][C+1]),q(P[G+1][C+1]),q(P[G+1][C])}}function X(F){let z=new v;for(let B=0;B<Z.length;B+=3)z.x=Z[B+0],z.y=Z[B+1],z.z=Z[B+2],z.normalize().multiplyScalar(F),Z[B+0]=z.x,Z[B+1]=z.y,Z[B+2]=z.z}function U(){let F=new v;for(let z=0;z<Z.length;z+=3){F.x=Z[z+0],F.y=Z[z+1],F.z=Z[z+2];let B=I(F)/2/Math.PI+0.5,V=D(F)/Math.PI+0.5;K.push(B,1-V)}O(),E()}function E(){for(let F=0;F<K.length;F+=6){let z=K[F+0],B=K[F+2],V=K[F+4],_=Math.max(z,B,V),P=Math.min(z,B,V);if(_>0.9&&P<0.1){if(z<0.2)K[F+0]+=1;if(B<0.2)K[F+2]+=1;if(V<0.2)K[F+4]+=1}}}function q(F){Z.push(F.x,F.y,F.z)}function N(F,z){let B=F*3;z.x=J[B+0],z.y=J[B+1],z.z=J[B+2]}function O(){let F=new v,z=new v,B=new v,V=new v,_=new U0,P=new U0,G=new U0;for(let L=0,C=0;L<Z.length;L+=9,C+=6){F.set(Z[L+0],Z[L+1],Z[L+2]),z.set(Z[L+3],Z[L+4],Z[L+5]),B.set(Z[L+6],Z[L+7],Z[L+8]),_.set(K[C+0],K[C+1]),P.set(K[C+2],K[C+3]),G.set(K[C+4],K[C+5]),V.copy(F).add(z).add(B).divideScalar(3);let y=I(V);M(_,C+0,F,y),M(P,C+2,z,y),M(G,C+4,B,y)}}function M(F,z,B,V){if(V<0&&F.x===1)K[z]=F.x-1;if(B.x===0&&B.z===0)K[z]=V/2/Math.PI+0.5}function I(F){return Math.atan2(F.z,-F.x)}function D(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W6(J.vertices,J.indices,J.radius,J.detail)}}class cJ{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){g0("Curve: .getPoint() not implemented.")}getPointAt(J,Q){let $=this.getUtoTmapping(J);return this.getPoint($,Q)}getPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));return Q}getSpacedPoints(J=5){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPointAt($/J));return Q}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Q=[],$,W=this.getPoint(0),Z=0;Q.push(0);for(let K=1;K<=J;K++)$=this.getPoint(K/J),Z+=$.distanceTo(W),Q.push(Z),W=$;return this.cacheArcLengths=Q,Q}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Q=null){let $=this.getLengths(),W=0,Z=$.length,K;if(Q)K=Q;else K=J*$[Z-1];let H=0,Y=Z-1,X;while(H<=Y)if(W=Math.floor(H+(Y-H)/2),X=$[W]-K,X<0)H=W+1;else if(X>0)Y=W-1;else{Y=W;break}if(W=Y,$[W]===K)return W/(Z-1);let U=$[W],q=$[W+1]-U,N=(K-U)/q;return(W+N)/(Z-1)}getTangent(J,Q){let W=J-0.0001,Z=J+0.0001;if(W<0)W=0;if(Z>1)Z=1;let K=this.getPoint(W),H=this.getPoint(Z),Y=Q||(K.isVector2?new U0:new v);return Y.copy(H).sub(K).normalize(),Y}getTangentAt(J,Q){let $=this.getUtoTmapping(J);return this.getTangent($,Q)}computeFrenetFrames(J,Q=!1){let $=new v,W=[],Z=[],K=[],H=new v,Y=new XJ;for(let N=0;N<=J;N++){let O=N/J;W[N]=this.getTangentAt(O,new v)}Z[0]=new v,K[0]=new v;let X=Number.MAX_VALUE,U=Math.abs(W[0].x),E=Math.abs(W[0].y),q=Math.abs(W[0].z);if(U<=X)X=U,$.set(1,0,0);if(E<=X)X=E,$.set(0,1,0);if(q<=X)$.set(0,0,1);H.crossVectors(W[0],$).normalize(),Z[0].crossVectors(W[0],H),K[0].crossVectors(W[0],Z[0]);for(let N=1;N<=J;N++){if(Z[N]=Z[N-1].clone(),K[N]=K[N-1].clone(),H.crossVectors(W[N-1],W[N]),H.length()>Number.EPSILON){H.normalize();let O=Math.acos(t0(W[N-1].dot(W[N]),-1,1));Z[N].applyMatrix4(Y.makeRotationAxis(H,O))}K[N].crossVectors(W[N],Z[N])}if(Q===!0){let N=Math.acos(t0(Z[0].dot(Z[J]),-1,1));if(N/=J,W[0].dot(H.crossVectors(Z[0],Z[J]))>0)N=-N;for(let O=1;O<=J;O++)Z[O].applyMatrix4(Y.makeRotationAxis(W[O],N*O)),K[O].crossVectors(W[O],Z[O])}return{tangents:W,normals:Z,binormals:K}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let J={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this.cacheArcLengths=null,this}}class r8 extends cJ{constructor(J=0,Q=0,$=1,W=1,Z=0,K=Math.PI*2,H=!1,Y=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Q,this.xRadius=$,this.yRadius=W,this.aStartAngle=Z,this.aEndAngle=K,this.aClockwise=H,this.aRotation=Y}getPoint(J,Q=new U0){let $=Q,W=Math.PI*2,Z=this.aEndAngle-this.aStartAngle,K=Math.abs(Z)<Number.EPSILON;while(Z<0)Z+=W;while(Z>W)Z-=W;if(Z<Number.EPSILON)if(K)Z=0;else Z=W;if(this.aClockwise===!0&&!K)if(Z===W)Z=-W;else Z=Z-W;let H=this.aStartAngle+J*Z,Y=this.aX+this.xRadius*Math.cos(H),X=this.aY+this.yRadius*Math.sin(H);if(this.aRotation!==0){let U=Math.cos(this.aRotation),E=Math.sin(this.aRotation),q=Y-this.aX,N=X-this.aY;Y=q*U-N*E+this.aX,X=q*E+N*U+this.aY}return $.set(Y,X)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class F$ extends r8{constructor(J,Q,$,W,Z,K){super(J,Q,$,$,W,Z,K);this.isArcCurve=!0,this.type="ArcCurve"}}function D$(){let J=0,Q=0,$=0,W=0;function Z(K,H,Y,X){J=K,Q=Y,$=-3*K+3*H-2*Y-X,W=2*K-2*H+Y+X}return{initCatmullRom:function(K,H,Y,X,U){Z(H,Y,U*(Y-K),U*(X-H))},initNonuniformCatmullRom:function(K,H,Y,X,U,E,q){let N=(H-K)/U-(Y-K)/(U+E)+(Y-H)/E,O=(Y-H)/E-(X-H)/(E+q)+(X-Y)/q;N*=E,O*=E,Z(H,Y,N,O)},calc:function(K){let H=K*K,Y=H*K;return J+Q*K+$*H+W*Y}}}var AW=new v,PW=new v,i6=new D$,o6=new D$,a6=new D$;class O$ extends cJ{constructor(J=[],Q=!1,$="centripetal",W=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Q,this.curveType=$,this.tension=W}getPoint(J,Q=new v){let $=Q,W=this.points,Z=W.length,K=(Z-(this.closed?0:1))*J,H=Math.floor(K),Y=K-H;if(this.closed)H+=H>0?0:(Math.floor(Math.abs(H)/Z)+1)*Z;else if(Y===0&&H===Z-1)H=Z-2,Y=1;let X,U;if(this.closed||H>0)X=W[(H-1)%Z];else PW.subVectors(W[0],W[1]).add(W[0]),X=PW;let E=W[H%Z],q=W[(H+1)%Z];if(this.closed||H+2<Z)U=W[(H+2)%Z];else AW.subVectors(W[Z-1],W[Z-2]).add(W[Z-1]),U=AW;if(this.curveType==="centripetal"||this.curveType==="chordal"){let N=this.curveType==="chordal"?0.5:0.25,O=Math.pow(X.distanceToSquared(E),N),M=Math.pow(E.distanceToSquared(q),N),I=Math.pow(q.distanceToSquared(U),N);if(M<0.0001)M=1;if(O<0.0001)O=M;if(I<0.0001)I=M;i6.initNonuniformCatmullRom(X.x,E.x,q.x,U.x,O,M,I),o6.initNonuniformCatmullRom(X.y,E.y,q.y,U.y,O,M,I),a6.initNonuniformCatmullRom(X.z,E.z,q.z,U.z,O,M,I)}else if(this.curveType==="catmullrom")i6.initCatmullRom(X.x,E.x,q.x,U.x,this.tension),o6.initCatmullRom(X.y,E.y,q.y,U.y,this.tension),a6.initCatmullRom(X.z,E.z,q.z,U.z,this.tension);return $.set(i6.calc(Y),o6.calc(Y),a6.calc(Y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new v().fromArray(W))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function _W(J,Q,$,W,Z){let K=(W-Q)*0.5,H=(Z-$)*0.5,Y=J*J,X=J*Y;return(2*$-2*W+K+H)*X+(-3*$+3*W-2*K-H)*Y+K*J+$}function qH(J,Q){let $=1-J;return $*$*Q}function FH(J,Q){return 2*(1-J)*J*Q}function DH(J,Q){return J*J*Q}function x8(J,Q,$,W){return qH(J,Q)+FH(J,$)+DH(J,W)}function OH(J,Q){let $=1-J;return $*$*$*Q}function RH(J,Q){let $=1-J;return 3*$*$*J*Q}function MH(J,Q){return 3*(1-J)*J*J*Q}function kH(J,Q){return J*J*J*Q}function g8(J,Q,$,W,Z){return OH(J,Q)+RH(J,$)+MH(J,W)+kH(J,Z)}class Z6 extends cJ{constructor(J=new U0,Q=new U0,$=new U0,W=new U0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new U0){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(g8(J,W.x,Z.x,K.x,H.x),g8(J,W.y,Z.y,K.y,H.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class R$ extends cJ{constructor(J=new v,Q=new v,$=new v,W=new v){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Q,this.v2=$,this.v3=W}getPoint(J,Q=new v){let $=Q,W=this.v0,Z=this.v1,K=this.v2,H=this.v3;return $.set(g8(J,W.x,Z.x,K.x,H.x),g8(J,W.y,Z.y,K.y,H.y),g8(J,W.z,Z.z,K.z,H.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class K6 extends cJ{constructor(J=new U0,Q=new U0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Q}getPoint(J,Q=new U0){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new U0){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class M$ extends cJ{constructor(J=new v,Q=new v){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Q}getPoint(J,Q=new v){let $=Q;if(J===1)$.copy(this.v2);else $.copy(this.v2).sub(this.v1),$.multiplyScalar(J).add(this.v1);return $}getPointAt(J,Q){return this.getPoint(J,Q)}getTangent(J,Q=new v){return Q.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Q){return this.getTangent(J,Q)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class H6 extends cJ{constructor(J=new U0,Q=new U0,$=new U0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new U0){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(x8(J,W.x,Z.x,K.x),x8(J,W.y,Z.y,K.y)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class k$ extends cJ{constructor(J=new v,Q=new v,$=new v){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Q,this.v2=$}getPoint(J,Q=new v){let $=Q,W=this.v0,Z=this.v1,K=this.v2;return $.set(x8(J,W.x,Z.x,K.x),x8(J,W.y,Z.y,K.y),x8(J,W.z,Z.z,K.z)),$}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class Y6 extends cJ{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Q=new U0){let $=Q,W=this.points,Z=(W.length-1)*J,K=Math.floor(Z),H=Z-K,Y=W[K===0?K:K-1],X=W[K],U=W[K>W.length-2?W.length-1:K+1],E=W[K>W.length-3?W.length-1:K+2];return $.set(_W(H,Y.x,X.x,U.x,E.x),_W(H,Y.y,X.y,U.y,E.y)),$}copy(J){super.copy(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Q=0,$=this.points.length;Q<$;Q++){let W=this.points[Q];J.points.push(W.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Q=0,$=J.points.length;Q<$;Q++){let W=J.points[Q];this.points.push(new U0().fromArray(W))}return this}}var t6=Object.freeze({__proto__:null,ArcCurve:F$,CatmullRomCurve3:O$,CubicBezierCurve:Z6,CubicBezierCurve3:R$,EllipseCurve:r8,LineCurve:K6,LineCurve3:M$,QuadraticBezierCurve:H6,QuadraticBezierCurve3:k$,SplineCurve:Y6});class L$ extends cJ{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Q=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Q)){let $=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new t6[$](Q,J))}return this}getPoint(J,Q){let $=J*this.getLength(),W=this.getCurveLengths(),Z=0;while(Z<W.length){if(W[Z]>=$){let K=W[Z]-$,H=this.curves[Z],Y=H.getLength(),X=Y===0?0:1-K/Y;return H.getPointAt(X,Q)}Z++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Q=0;for(let $=0,W=this.curves.length;$<W;$++)Q+=this.curves[$].getLength(),J.push(Q);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Q=[];for(let $=0;$<=J;$++)Q.push(this.getPoint($/J));if(this.autoClose)Q.push(Q[0]);return Q}getPoints(J=12){let Q=[],$;for(let W=0,Z=this.curves;W<Z.length;W++){let K=Z[W],H=K.isEllipseCurve?J*2:K.isLineCurve||K.isLineCurve3?1:K.isSplineCurve?J*K.points.length:J,Y=K.getPoints(H);for(let X=0;X<Y.length;X++){let U=Y[X];if($&&$.equals(U))continue;Q.push(U),$=U}}if(this.autoClose&&Q.length>1&&!Q[Q.length-1].equals(Q[0]))Q.push(Q[0]);return Q}copy(J){super.copy(J),this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(W.clone())}return this.autoClose=J.autoClose,this.cacheLengths=null,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Q=0,$=this.curves.length;Q<$;Q++){let W=this.curves[Q];J.curves.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Q=0,$=J.curves.length;Q<$;Q++){let W=J.curves[Q];this.curves.push(new t6[W.type]().fromJSON(W))}return this.cacheLengths=null,this}}class v7 extends L${constructor(J){super();if(this.type="Path",this.currentPoint=new U0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Q=1,$=J.length;Q<$;Q++)this.lineTo(J[Q].x,J[Q].y);return this}moveTo(J,Q){return this.currentPoint.set(J,Q),this}lineTo(J,Q){let $=new K6(this.currentPoint.clone(),new U0(J,Q));return this.curves.push($),this.currentPoint.set(J,Q),this}quadraticCurveTo(J,Q,$,W){let Z=new H6(this.currentPoint.clone(),new U0(J,Q),new U0($,W));return this.curves.push(Z),this.currentPoint.set($,W),this}bezierCurveTo(J,Q,$,W,Z,K){let H=new Z6(this.currentPoint.clone(),new U0(J,Q),new U0($,W),new U0(Z,K));return this.curves.push(H),this.currentPoint.set(Z,K),this}splineThru(J){let Q=[this.currentPoint.clone()].concat(J),$=new Y6(Q);return this.curves.push($),this.currentPoint.copy(J[J.length-1]),this}arc(J,Q,$,W,Z,K){let H=this.currentPoint.x,Y=this.currentPoint.y;return this.absarc(J+H,Q+Y,$,W,Z,K),this}absarc(J,Q,$,W,Z,K){return this.absellipse(J,Q,$,$,W,Z,K),this}ellipse(J,Q,$,W,Z,K,H,Y){let X=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+X,Q+U,$,W,Z,K,H,Y),this}absellipse(J,Q,$,W,Z,K,H,Y){let X=new r8(J,Q,$,W,Z,K,H,Y);if(this.curves.length>0){let E=X.getPoint(0);if(!E.equals(this.currentPoint))this.lineTo(E.x,E.y)}this.curves.push(X);let U=X.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class X6 extends v7{constructor(J){super(J);this.uuid=P8(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Q=[];for(let $=0,W=this.holes.length;$<W;$++)Q[$]=this.holes[$].getPoints(J);return Q}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(W.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Q=0,$=this.holes.length;Q<$;Q++){let W=this.holes[Q];J.holes.push(W.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Q=0,$=J.holes.length;Q<$;Q++){let W=J.holes[Q];this.holes.push(new v7().fromJSON(W))}return this}}function LH(J,Q,$=2){let W=Q&&Q.length,Z=W?Q[0]*$:J.length,K=xZ(J,0,Z,$,!0),H=[];if(!K||K.next===K.prev)return H;let Y,X,U;if(W)K=AH(J,Q,K,$);if(J.length>80*$){Y=J[0],X=J[1];let E=Y,q=X;for(let N=$;N<Z;N+=$){let O=J[N],M=J[N+1];if(O<Y)Y=O;if(M<X)X=M;if(O>E)E=O;if(M>q)q=M}U=Math.max(E-Y,q-X),U=U!==0?32767/U:0}return m8(K,H,$,Y,X,U,0),H}function xZ(J,Q,$,W,Z){let K;if(Z===hH(J,Q,$,W)>0)for(let H=Q;H<$;H+=W)K=CW(H/W|0,J[H],J[H+1],K);else for(let H=$-W;H>=Q;H-=W)K=CW(H/W|0,J[H],J[H+1],K);if(K&&L8(K,K.next))d8(K),K=K.next;return K}function c9(J,Q){if(!J)return J;if(!Q)Q=J;let $=J,W;do if(W=!1,!$.steiner&&(L8($,$.next)||FJ($.prev,$,$.next)===0)){if(d8($),$=Q=$.prev,$===$.next)break;W=!0}else $=$.next;while(W||$!==Q);return Q}function m8(J,Q,$,W,Z,K,H){if(!J)return;if(!H&&K)TH(J,W,Z,K);let Y=J;while(J.prev!==J.next){let{prev:X,next:U}=J;if(K?BH(J,W,Z,K):VH(J)){Q.push(X.i,J.i,U.i),d8(J),J=U.next,Y=U.next;continue}if(J=U,J===Y){if(!H)m8(c9(J),Q,$,W,Z,K,1);else if(H===1)J=zH(c9(J),Q),m8(J,Q,$,W,Z,K,2);else if(H===2)IH(J,Q,$,W,Z,K);break}}}function VH(J){let Q=J.prev,$=J,W=J.next;if(FJ(Q,$,W)>=0)return!1;let Z=Q.x,K=$.x,H=W.x,Y=Q.y,X=$.y,U=W.y,E=Math.min(Z,K,H),q=Math.min(Y,X,U),N=Math.max(Z,K,H),O=Math.max(Y,X,U),M=W.next;while(M!==Q){if(M.x>=E&&M.x<=N&&M.y>=q&&M.y<=O&&b8(Z,Y,K,X,H,U,M.x,M.y)&&FJ(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function BH(J,Q,$,W){let Z=J.prev,K=J,H=J.next;if(FJ(Z,K,H)>=0)return!1;let Y=Z.x,X=K.x,U=H.x,E=Z.y,q=K.y,N=H.y,O=Math.min(Y,X,U),M=Math.min(E,q,N),I=Math.max(Y,X,U),D=Math.max(E,q,N),F=e6(O,M,Q,$,W),z=e6(I,D,Q,$,W),B=J.prevZ,V=J.nextZ;while(B&&B.z>=F&&V&&V.z<=z){if(B.x>=O&&B.x<=I&&B.y>=M&&B.y<=D&&B!==Z&&B!==H&&b8(Y,E,X,q,U,N,B.x,B.y)&&FJ(B.prev,B,B.next)>=0)return!1;if(B=B.prevZ,V.x>=O&&V.x<=I&&V.y>=M&&V.y<=D&&V!==Z&&V!==H&&b8(Y,E,X,q,U,N,V.x,V.y)&&FJ(V.prev,V,V.next)>=0)return!1;V=V.nextZ}while(B&&B.z>=F){if(B.x>=O&&B.x<=I&&B.y>=M&&B.y<=D&&B!==Z&&B!==H&&b8(Y,E,X,q,U,N,B.x,B.y)&&FJ(B.prev,B,B.next)>=0)return!1;B=B.prevZ}while(V&&V.z<=z){if(V.x>=O&&V.x<=I&&V.y>=M&&V.y<=D&&V!==Z&&V!==H&&b8(Y,E,X,q,U,N,V.x,V.y)&&FJ(V.prev,V,V.next)>=0)return!1;V=V.nextZ}return!0}function zH(J,Q){let $=J;do{let W=$.prev,Z=$.next.next;if(!L8(W,Z)&&pZ(W,$,$.next,Z)&&l8(W,Z)&&l8(Z,W))Q.push(W.i,$.i,Z.i),d8($),d8($.next),$=J=Z;$=$.next}while($!==J);return c9($)}function IH(J,Q,$,W,Z,K){let H=J;do{let Y=H.next.next;while(Y!==H.prev){if(H.i!==Y.i&&yH(H,Y)){let X=mZ(H,Y);H=c9(H,H.next),X=c9(X,X.next),m8(H,Q,$,W,Z,K,0),m8(X,Q,$,W,Z,K,0);return}Y=Y.next}H=H.next}while(H!==J)}function AH(J,Q,$,W){let Z=[];for(let K=0,H=Q.length;K<H;K++){let Y=Q[K]*W,X=K<H-1?Q[K+1]*W:J.length,U=xZ(J,Y,X,W,!1);if(U===U.next)U.steiner=!0;Z.push(jH(U))}Z.sort(PH);for(let K=0;K<Z.length;K++)$=_H(Z[K],$);return $}function PH(J,Q){let $=J.x-Q.x;if($===0){if($=J.y-Q.y,$===0){let W=(J.next.y-J.y)/(J.next.x-J.x),Z=(Q.next.y-Q.y)/(Q.next.x-Q.x);$=W-Z}}return $}function _H(J,Q){let $=CH(J,Q);if(!$)return Q;let W=mZ($,J);return c9(W,W.next),c9($,$.next)}function CH(J,Q){let $=Q,W=J.x,Z=J.y,K=-1/0,H;if(L8(J,$))return $;do{if(L8(J,$.next))return $.next;else if(Z<=$.y&&Z>=$.next.y&&$.next.y!==$.y){let q=$.x+(Z-$.y)*($.next.x-$.x)/($.next.y-$.y);if(q<=W&&q>K){if(K=q,H=$.x<$.next.x?$:$.next,q===W)return H}}$=$.next}while($!==Q);if(!H)return null;let Y=H,X=H.x,U=H.y,E=1/0;$=H;do{if(W>=$.x&&$.x>=X&&W!==$.x&&gZ(Z<U?W:K,Z,X,U,Z<U?K:W,Z,$.x,$.y)){let q=Math.abs(Z-$.y)/(W-$.x);if(l8($,J)&&(q<E||q===E&&($.x>H.x||$.x===H.x&&wH(H,$))))H=$,E=q}$=$.next}while($!==Y);return H}function wH(J,Q){return FJ(J.prev,J,Q.prev)<0&&FJ(Q.next,J,J.next)<0}function TH(J,Q,$,W){let Z=J;do{if(Z.z===0)Z.z=e6(Z.x,Z.y,Q,$,W);Z.prevZ=Z.prev,Z.nextZ=Z.next,Z=Z.next}while(Z!==J);Z.prevZ.nextZ=null,Z.prevZ=null,SH(Z)}function SH(J){let Q,$=1;do{let W=J,Z;J=null;let K=null;Q=0;while(W){Q++;let H=W,Y=0;for(let U=0;U<$;U++)if(Y++,H=H.nextZ,!H)break;let X=$;while(Y>0||X>0&&H){if(Y!==0&&(X===0||!H||W.z<=H.z))Z=W,W=W.nextZ,Y--;else Z=H,H=H.nextZ,X--;if(K)K.nextZ=Z;else J=Z;Z.prevZ=K,K=Z}W=H}K.nextZ=null,$*=2}while(Q>1);return J}function e6(J,Q,$,W,Z){return J=(J-$)*Z|0,Q=(Q-W)*Z|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Q=(Q|Q<<8)&16711935,Q=(Q|Q<<4)&252645135,Q=(Q|Q<<2)&858993459,Q=(Q|Q<<1)&1431655765,J|Q<<1}function jH(J){let Q=J,$=J;do{if(Q.x<$.x||Q.x===$.x&&Q.y<$.y)$=Q;Q=Q.next}while(Q!==J);return $}function gZ(J,Q,$,W,Z,K,H,Y){return(Z-H)*(Q-Y)>=(J-H)*(K-Y)&&(J-H)*(W-Y)>=($-H)*(Q-Y)&&($-H)*(K-Y)>=(Z-H)*(W-Y)}function b8(J,Q,$,W,Z,K,H,Y){return!(J===H&&Q===Y)&&gZ(J,Q,$,W,Z,K,H,Y)}function yH(J,Q){return J.next.i!==Q.i&&J.prev.i!==Q.i&&!vH(J,Q)&&(l8(J,Q)&&l8(Q,J)&&fH(J,Q)&&(FJ(J.prev,J,Q.prev)||FJ(J,Q.prev,Q))||L8(J,Q)&&FJ(J.prev,J,J.next)>0&&FJ(Q.prev,Q,Q.next)>0)}function FJ(J,Q,$){return(Q.y-J.y)*($.x-Q.x)-(Q.x-J.x)*($.y-Q.y)}function L8(J,Q){return J.x===Q.x&&J.y===Q.y}function pZ(J,Q,$,W){let Z=_7(FJ(J,Q,$)),K=_7(FJ(J,Q,W)),H=_7(FJ($,W,J)),Y=_7(FJ($,W,Q));if(Z!==K&&H!==Y)return!0;if(Z===0&&P7(J,$,Q))return!0;if(K===0&&P7(J,W,Q))return!0;if(H===0&&P7($,J,W))return!0;if(Y===0&&P7($,Q,W))return!0;return!1}function P7(J,Q,$){return Q.x<=Math.max(J.x,$.x)&&Q.x>=Math.min(J.x,$.x)&&Q.y<=Math.max(J.y,$.y)&&Q.y>=Math.min(J.y,$.y)}function _7(J){return J>0?1:J<0?-1:0}function vH(J,Q){let $=J;do{if($.i!==J.i&&$.next.i!==J.i&&$.i!==Q.i&&$.next.i!==Q.i&&pZ($,$.next,J,Q))return!0;$=$.next}while($!==J);return!1}function l8(J,Q){return FJ(J.prev,J,J.next)<0?FJ(J,Q,J.next)>=0&&FJ(J,J.prev,Q)>=0:FJ(J,Q,J.prev)<0||FJ(J,J.next,Q)<0}function fH(J,Q){let $=J,W=!1,Z=(J.x+Q.x)/2,K=(J.y+Q.y)/2;do{if($.y>K!==$.next.y>K&&$.next.y!==$.y&&Z<($.next.x-$.x)*(K-$.y)/($.next.y-$.y)+$.x)W=!W;$=$.next}while($!==J);return W}function mZ(J,Q){let $=JQ(J.i,J.x,J.y),W=JQ(Q.i,Q.x,Q.y),Z=J.next,K=Q.prev;return J.next=Q,Q.prev=J,$.next=Z,Z.prev=$,W.next=$,$.prev=W,K.next=W,W.prev=K,W}function CW(J,Q,$,W){let Z=JQ(J,Q,$);if(!W)Z.prev=Z,Z.next=Z;else Z.next=W.next,Z.prev=W,W.next.prev=Z,W.next=Z;return Z}function d8(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function JQ(J,Q,$){return{i:J,x:Q,y:$,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hH(J,Q,$,W){let Z=0;for(let K=Q,H=$-W;K<$;K+=W)Z+=(J[H]-J[K])*(J[K+1]+J[H+1]),H=K;return Z}class lZ{static triangulate(J,Q,$=2){return LH(J,Q,$)}}class d9{static area(J){let Q=J.length,$=0;for(let W=Q-1,Z=0;Z<Q;W=Z++)$+=J[W].x*J[Z].y-J[Z].x*J[W].y;return $*0.5}static isClockWise(J){return d9.area(J)<0}static triangulateShape(J,Q){let $=[],W=[],Z=[];wW(J),TW($,J);let K=J.length;Q.forEach(wW);for(let Y=0;Y<Q.length;Y++)W.push(K),K+=Q[Y].length,TW($,Q[Y]);let H=lZ.triangulate($,W);for(let Y=0;Y<H.length;Y+=3)Z.push(H.slice(Y,Y+3));return Z}}function wW(J){let Q=J.length;if(Q>2&&J[Q-1].equals(J[0]))J.pop()}function TW(J,Q){for(let $=0;$<Q.length;$++)J.push(Q[$].x),J.push(Q[$].y)}class U6 extends gJ{constructor(J=new X6([new U0(0.5,0.5),new U0(-0.5,0.5),new U0(-0.5,-0.5),new U0(0.5,-0.5)]),Q={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Q},J=Array.isArray(J)?J:[J];let $=this,W=[],Z=[];for(let H=0,Y=J.length;H<Y;H++){let X=J[H];K(X)}this.setAttribute("position",new OJ(W,3)),this.setAttribute("uv",new OJ(Z,2)),this.computeVertexNormals();function K(H){let Y=[],X=Q.curveSegments!==void 0?Q.curveSegments:12,U=Q.steps!==void 0?Q.steps:1,E=Q.depth!==void 0?Q.depth:1,q=Q.bevelEnabled!==void 0?Q.bevelEnabled:!0,N=Q.bevelThickness!==void 0?Q.bevelThickness:0.2,O=Q.bevelSize!==void 0?Q.bevelSize:N-0.1,M=Q.bevelOffset!==void 0?Q.bevelOffset:0,I=Q.bevelSegments!==void 0?Q.bevelSegments:3,D=Q.extrudePath,F=Q.UVGenerator!==void 0?Q.UVGenerator:bH,z,B=!1,V,_,P,G;if(D){z=D.getSpacedPoints(U),B=!0,q=!1;let e=D.isCatmullRomCurve3?D.closed:!1;V=D.computeFrenetFrames(U,e),_=new v,P=new v,G=new v}if(!q)I=0,N=0,O=0,M=0;let L=H.extractPoints(X),C=L.shape,y=L.holes;if(!d9.isClockWise(C))C=C.reverse();for(let e=0,Z0=y.length;e<Z0;e++){let H0=y[e];if(d9.isClockWise(H0))y[e]=H0.reverse()}function m(e){let V0=e[0];for(let B0=1;B0<=e.length;B0++){let y0=B0%e.length,T0=e[y0],a0=T0.x-V0.x,i0=T0.y-V0.y,ZJ=a0*a0+i0*i0,S=Math.max(Math.abs(T0.x),Math.abs(T0.y),Math.abs(V0.x),Math.abs(V0.y)),LJ=0.000000000000000000010000000000000001*S*S;if(ZJ<=LJ){e.splice(y0,1),B0--;continue}V0=T0}}m(C),y.forEach(m);let h=y.length,f=C;for(let e=0;e<h;e++){let Z0=y[e];C=C.concat(Z0)}function u(e,Z0,H0){if(!Z0)x0("ExtrudeGeometry: vec does not exist");return e.clone().addScaledVector(Z0,H0)}let o=C.length;function g(e,Z0,H0){let V0,B0,y0,T0=e.x-Z0.x,a0=e.y-Z0.y,i0=H0.x-e.x,ZJ=H0.y-e.y,S=T0*T0+a0*a0,LJ=T0*ZJ-a0*i0;if(Math.abs(LJ)>Number.EPSILON){let d0=Math.sqrt(S),RJ=Math.sqrt(i0*i0+ZJ*ZJ),G0=Z0.x-a0/d0,HJ=Z0.y+T0/d0,b0=H0.x-ZJ/RJ,m0=H0.y+i0/RJ,VJ=((b0-G0)*ZJ-(m0-HJ)*i0)/(T0*ZJ-a0*i0);V0=G0+T0*VJ-e.x,B0=HJ+a0*VJ-e.y;let A=V0*V0+B0*B0;if(A<=2)return new U0(V0,B0);else y0=Math.sqrt(A/2)}else{let d0=!1;if(T0>Number.EPSILON){if(i0>Number.EPSILON)d0=!0}else if(T0<-Number.EPSILON){if(i0<-Number.EPSILON)d0=!0}else if(Math.sign(a0)===Math.sign(ZJ))d0=!0;if(d0)V0=-a0,B0=T0,y0=Math.sqrt(S);else V0=T0,B0=a0,y0=Math.sqrt(S/2)}return new U0(V0/y0,B0/y0)}let t=[];for(let e=0,Z0=f.length,H0=Z0-1,V0=e+1;e<Z0;e++,H0++,V0++){if(H0===Z0)H0=0;if(V0===Z0)V0=0;t[e]=g(f[e],f[H0],f[V0])}let c=[],i,I0=t.concat();for(let e=0,Z0=h;e<Z0;e++){let H0=y[e];i=[];for(let V0=0,B0=H0.length,y0=B0-1,T0=V0+1;V0<B0;V0++,y0++,T0++){if(y0===B0)y0=0;if(T0===B0)T0=0;i[V0]=g(H0[V0],H0[y0],H0[T0])}c.push(i),I0=I0.concat(i)}let k0;if(I===0)k0=d9.triangulateShape(f,y);else{let e=[],Z0=[];for(let H0=0;H0<I;H0++){let V0=H0/I,B0=N*Math.cos(V0*Math.PI/2),y0=O*Math.sin(V0*Math.PI/2)+M;for(let T0=0,a0=f.length;T0<a0;T0++){let i0=u(f[T0],t[T0],y0);if(L0(i0.x,i0.y,-B0),V0===0)e.push(i0)}for(let T0=0,a0=h;T0<a0;T0++){let i0=y[T0];i=c[T0];let ZJ=[];for(let S=0,LJ=i0.length;S<LJ;S++){let d0=u(i0[S],i[S],y0);if(L0(d0.x,d0.y,-B0),V0===0)ZJ.push(d0)}if(V0===0)Z0.push(ZJ)}}k0=d9.triangulateShape(e,Z0)}let a=k0.length,$0=O+M;for(let e=0;e<o;e++){let Z0=q?u(C[e],I0[e],$0):C[e];if(!B)L0(Z0.x,Z0.y,0);else P.copy(V.normals[0]).multiplyScalar(Z0.x),_.copy(V.binormals[0]).multiplyScalar(Z0.y),G.copy(z[0]).add(P).add(_),L0(G.x,G.y,G.z)}for(let e=1;e<=U;e++)for(let Z0=0;Z0<o;Z0++){let H0=q?u(C[Z0],I0[Z0],$0):C[Z0];if(!B)L0(H0.x,H0.y,E/U*e);else P.copy(V.normals[e]).multiplyScalar(H0.x),_.copy(V.binormals[e]).multiplyScalar(H0.y),G.copy(z[e]).add(P).add(_),L0(G.x,G.y,G.z)}for(let e=I-1;e>=0;e--){let Z0=e/I,H0=N*Math.cos(Z0*Math.PI/2),V0=O*Math.sin(Z0*Math.PI/2)+M;for(let B0=0,y0=f.length;B0<y0;B0++){let T0=u(f[B0],t[B0],V0);L0(T0.x,T0.y,E+H0)}for(let B0=0,y0=y.length;B0<y0;B0++){let T0=y[B0];i=c[B0];for(let a0=0,i0=T0.length;a0<i0;a0++){let ZJ=u(T0[a0],i[a0],V0);if(!B)L0(ZJ.x,ZJ.y,E+H0);else L0(ZJ.x,ZJ.y+z[U-1].y,z[U-1].x+H0)}}}A0(),j0();function A0(){let e=W.length/3;if(q){let Z0=0,H0=o*Z0;for(let V0=0;V0<a;V0++){let B0=k0[V0];$J(B0[2]+H0,B0[1]+H0,B0[0]+H0)}Z0=U+I*2,H0=o*Z0;for(let V0=0;V0<a;V0++){let B0=k0[V0];$J(B0[0]+H0,B0[1]+H0,B0[2]+H0)}}else{for(let Z0=0;Z0<a;Z0++){let H0=k0[Z0];$J(H0[2],H0[1],H0[0])}for(let Z0=0;Z0<a;Z0++){let H0=k0[Z0];$J(H0[0]+o*U,H0[1]+o*U,H0[2]+o*U)}}$.addGroup(e,W.length/3-e,0)}function j0(){let e=W.length/3,Z0=0;S0(f,Z0),Z0+=f.length;for(let H0=0,V0=y.length;H0<V0;H0++){let B0=y[H0];S0(B0,Z0),Z0+=B0.length}$.addGroup(e,W.length/3-e,1)}function S0(e,Z0){let H0=e.length;while(--H0>=0){let V0=H0,B0=H0-1;if(B0<0)B0=e.length-1;for(let y0=0,T0=U+I*2;y0<T0;y0++){let a0=o*y0,i0=o*(y0+1),ZJ=Z0+V0+a0,S=Z0+B0+a0,LJ=Z0+B0+i0,d0=Z0+V0+i0;n0(ZJ,S,LJ,d0)}}}function L0(e,Z0,H0){Y.push(e),Y.push(Z0),Y.push(H0)}function $J(e,Z0,H0){h0(e),h0(Z0),h0(H0);let V0=W.length/3,B0=F.generateTopUV($,W,V0-3,V0-2,V0-1);QJ(B0[0]),QJ(B0[1]),QJ(B0[2])}function n0(e,Z0,H0,V0){h0(e),h0(Z0),h0(V0),h0(Z0),h0(H0),h0(V0);let B0=W.length/3,y0=F.generateSideWallUV($,W,B0-6,B0-3,B0-2,B0-1);QJ(y0[0]),QJ(y0[1]),QJ(y0[3]),QJ(y0[1]),QJ(y0[2]),QJ(y0[3])}function h0(e){W.push(Y[e*3+0]),W.push(Y[e*3+1]),W.push(Y[e*3+2])}function QJ(e){Z.push(e.x),Z.push(e.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Q=this.parameters.shapes,$=this.parameters.options;return xH(Q,$,J)}static fromJSON(J,Q){let $=[];for(let Z=0,K=J.shapes.length;Z<K;Z++){let H=Q[J.shapes[Z]];$.push(H)}let W=J.options.extrudePath;if(W!==void 0)J.options.extrudePath=new t6[W.type]().fromJSON(W);return new U6($,J.options)}}var bH={generateTopUV:function(J,Q,$,W,Z){let K=Q[$*3],H=Q[$*3+1],Y=Q[W*3],X=Q[W*3+1],U=Q[Z*3],E=Q[Z*3+1];return[new U0(K,H),new U0(Y,X),new U0(U,E)]},generateSideWallUV:function(J,Q,$,W,Z,K){let H=Q[$*3],Y=Q[$*3+1],X=Q[$*3+2],U=Q[W*3],E=Q[W*3+1],q=Q[W*3+2],N=Q[Z*3],O=Q[Z*3+1],M=Q[Z*3+2],I=Q[K*3],D=Q[K*3+1],F=Q[K*3+2];if(Math.abs(Y-E)<Math.abs(H-U))return[new U0(H,1-X),new U0(U,1-q),new U0(N,1-M),new U0(I,1-F)];else return[new U0(Y,1-X),new U0(E,1-q),new U0(O,1-M),new U0(D,1-F)]}};function xH(J,Q,$){if($.shapes=[],Array.isArray(J))for(let W=0,Z=J.length;W<Z;W++){let K=J[W];$.shapes.push(K.uuid)}else $.shapes.push(J.uuid);if($.options=Object.assign({},Q),Q.extrudePath!==void 0)$.options.extrudePath=Q.extrudePath.toJSON();return $}class G6 extends W6{constructor(J=1,Q=0){let $=(1+Math.sqrt(5))/2,W=[-1,$,0,1,$,0,-1,-$,0,1,-$,0,0,-1,$,0,1,$,0,-1,-$,0,1,-$,$,0,-1,$,0,1,-$,0,-1,-$,0,1],Z=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(W,Z,J,Q);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Q}}static fromJSON(J){return new G6(J.radius,J.detail)}}class _8 extends gJ{constructor(J=1,Q=1,$=1,W=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:$,heightSegments:W};let Z=J/2,K=Q/2,H=Math.floor($),Y=Math.floor(W),X=H+1,U=Y+1,E=J/H,q=Q/Y,N=[],O=[],M=[],I=[];for(let D=0;D<U;D++){let F=D*q-K;for(let z=0;z<X;z++){let B=z*E-Z;O.push(B,-F,0),M.push(0,0,1),I.push(z/H),I.push(1-D/Y)}}for(let D=0;D<Y;D++)for(let F=0;F<H;F++){let z=F+X*D,B=F+X*(D+1),V=F+1+X*(D+1),_=F+1+X*D;N.push(z,B,_),N.push(B,V,_)}this.setIndex(N),this.setAttribute("position",new OJ(O,3)),this.setAttribute("normal",new OJ(M,3)),this.setAttribute("uv",new OJ(I,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _8(J.width,J.height,J.widthSegments,J.heightSegments)}}class N6 extends gJ{constructor(J=1,Q=32,$=16,W=0,Z=Math.PI*2,K=0,H=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Q,heightSegments:$,phiStart:W,phiLength:Z,thetaStart:K,thetaLength:H},Q=Math.max(3,Math.floor(Q)),$=Math.max(2,Math.floor($));let Y=Math.min(K+H,Math.PI),X=0,U=[],E=new v,q=new v,N=[],O=[],M=[],I=[];for(let D=0;D<=$;D++){let F=[],z=D/$,B=K+z*H,V=J*Math.cos(B),_=Math.sqrt(J*J-V*V),P=0;if(D===0&&K===0)P=0.5/Q;else if(D===$&&Y===Math.PI)P=-0.5/Q;for(let G=0;G<=Q;G++){let L=G/Q,C=W+L*Z;E.x=-_*Math.cos(C),E.y=V,E.z=_*Math.sin(C),O.push(E.x,E.y,E.z),q.copy(E).normalize(),M.push(q.x,q.y,q.z),I.push(L+P,1-z),F.push(X++)}U.push(F)}for(let D=0;D<$;D++)for(let F=0;F<Q;F++){let z=U[D][F+1],B=U[D][F],V=U[D+1][F],_=U[D+1][F+1];if(D!==0||K>0)N.push(z,B,_);if(D!==$-1||Y<Math.PI)N.push(B,V,_)}this.setIndex(N),this.setAttribute("position",new OJ(O,3)),this.setAttribute("normal",new OJ(M,3)),this.setAttribute("uv",new OJ(I,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new N6(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}function J8(J){let Q={};for(let $ in J){Q[$]={};for(let W in J[$]){let Z=J[$][W];if(SW(Z))if(Z.isRenderTargetTexture)g0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[$][W]=null;else Q[$][W]=Z.clone();else if(Array.isArray(Z))if(SW(Z[0])){let K=[];for(let H=0,Y=Z.length;H<Y;H++)K[H]=Z[H].clone();Q[$][W]=K}else Q[$][W]=Z.slice();else Q[$][W]=Z}}return Q}function SJ(J){let Q={};for(let $=0;$<J.length;$++){let W=J8(J[$]);for(let Z in W)Q[Z]=W[Z]}return Q}function SW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function gH(J){let Q=[];for(let $=0;$<J.length;$++)Q.push(J[$].clone());return Q}function V$(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return JJ.workingColorSpace}var dZ={clone:J8,merge:SJ},pH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class I9 extends j9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pH,this.fragmentShader=mH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=J8(J.uniforms),this.uniformsGroups=gH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.linewidth=J.linewidth,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let W in this.uniforms){let K=this.uniforms[W].value;if(K&&K.isTexture)Q.uniforms[W]={type:"t",value:K.toJSON(J).uuid};else if(K&&K.isColor)Q.uniforms[W]={type:"c",value:K.getHex()};else if(K&&K.isVector2)Q.uniforms[W]={type:"v2",value:K.toArray()};else if(K&&K.isVector3)Q.uniforms[W]={type:"v3",value:K.toArray()};else if(K&&K.isVector4)Q.uniforms[W]={type:"v4",value:K.toArray()};else if(K&&K.isMatrix3)Q.uniforms[W]={type:"m3",value:K.toArray()};else if(K&&K.isMatrix4)Q.uniforms[W]={type:"m4",value:K.toArray()};else Q.uniforms[W]={value:K}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let $={};for(let W in this.extensions)if(this.extensions[W]===!0)$[W]=!0;if(Object.keys($).length>0)Q.extensions=$;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let $ in J.uniforms){let W=J.uniforms[$];switch(this.uniforms[$]={},W.type){case"t":this.uniforms[$].value=Q[W.value]||null;break;case"c":this.uniforms[$].value=new c0().setHex(W.value);break;case"v2":this.uniforms[$].value=new U0().fromArray(W.value);break;case"v3":this.uniforms[$].value=new v().fromArray(W.value);break;case"v4":this.uniforms[$].value=new qJ().fromArray(W.value);break;case"m3":this.uniforms[$].value=new l0().fromArray(W.value);break;case"m4":this.uniforms[$].value=new XJ().fromArray(W.value);break;default:this.uniforms[$].value=W.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let $ in J.extensions)this.extensions[$]=J.extensions[$];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class B$ extends I9{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class z$ extends j9{constructor(J){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new c0(16777215),this.specular=new c0(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new c0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new H9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.specular.copy(J.specular),this.shininess=J.shininess,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class I$ extends j9{constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new c0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new c0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new H9,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.envMapIntensity=J.envMapIntensity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class A$ extends j9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class P$ extends j9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function D8(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function C7(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class Q8{constructor(J,Q,$,W){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=W!==void 0?W:new Q.constructor($),this.sampleValues=Q,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,$=this._cachedIndex,W=Q[$],Z=Q[$-1];$:{J:{let K;Q:{W:if(!(J<W)){for(let H=$+2;;){if(W===void 0){if(J<Z)break W;return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===H)break;if(Z=W,W=Q[++$],J<W)break J}K=Q.length;break Q}if(!(J>=Z)){let H=Q[1];if(J<H)$=2,Z=H;for(let Y=$-2;;){if(Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===Y)break;if(W=Z,Z=Q[--$-1],J>=Z)break J}K=$,$=0;break Q}break $}while($<K){let H=$+K>>>1;if(J<Q[H])K=H;else $=H+1}if(W=Q[$],Z=Q[$-1],Z===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(W===void 0)return $=Q.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,Z,W)}return this.interpolate_($,Z,J,W)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,$=this.sampleValues,W=this.valueSize,Z=J*W;for(let K=0;K!==W;++K)Q[K]=$[Z+K];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class _$ extends Q8{constructor(J,Q,$,W){super(J,Q,$,W);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,$){let W=this.parameterPositions,Z=J-2,K=J+1,H=W[Z],Y=W[K];if(H===void 0)switch(this.getSettings_().endingStart){case 2401:Z=J,H=2*Q-$;break;case 2402:Z=W.length-2,H=Q+W[Z]-W[Z+1];break;default:Z=J,H=$}if(Y===void 0)switch(this.getSettings_().endingEnd){case 2401:K=J,Y=2*$-Q;break;case 2402:K=1,Y=$+W[1]-W[0];break;default:K=J-1,Y=Q}let X=($-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-H),this._weightNext=X/(Y-$),this._offsetPrev=Z*U,this._offsetNext=K*U}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this._offsetPrev,E=this._offsetNext,q=this._weightPrev,N=this._weightNext,O=($-Q)/(W-Q),M=O*O,I=M*O,D=-q*I+2*q*M-q*O,F=(1+q)*I+(-1.5-2*q)*M+(-0.5+q)*O+1,z=(-1-N)*I+(1.5+N)*M+0.5*O,B=N*I-N*M;for(let V=0;V!==H;++V)Z[V]=D*K[U+V]+F*K[X+V]+z*K[Y+V]+B*K[E+V];return Z}}class C$ extends Q8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=($-Q)/(W-Q),E=1-U;for(let q=0;q!==H;++q)Z[q]=K[X+q]*E+K[Y+q]*U;return Z}}class w$ extends Q8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J){return this.copySampleValue_(J-1)}}class T$ extends Q8{interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=J*H,X=Y-H,U=this.inTangents,E=this.outTangents;if(!U||!E){let O=($-Q)/(W-Q),M=1-O;for(let I=0;I!==H;++I)Z[I]=K[X+I]*M+K[Y+I]*O;return Z}let q=H*2,N=J-1;for(let O=0;O!==H;++O){let M=K[X+O],I=K[Y+O],D=N*q+O*2,F=E[D],z=E[D+1],B=J*q+O*2,V=U[B],_=U[B+1],P=dH($,Q,F,V,W);Z[O]=uZ(P,M,z,_,I)}return Z}}function uZ(J,Q,$,W,Z){let K=1-J;return K*K*K*Q+3*K*K*J*$+3*K*J*J*W+J*J*J*Z}function lH(J,Q,$,W,Z){let K=1-J;return 3*K*K*($-Q)+6*K*J*(W-$)+3*J*J*(Z-W)}function dH(J,Q,$,W,Z){let K=(J-Q)/(Z-Q);for(let H=0;H<8;H++){let Y=uZ(K,Q,$,W,Z)-J;if(Math.abs(Y)<0.0000000001)break;let X=lH(K,Q,$,W,Z);if(Math.abs(X)<0.0000000001)break;K=Math.max(0,Math.min(1,K-Y/X))}return K}class nJ{constructor(J,Q,$,W){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=D8(Q,this.TimeBufferType),this.values=D8($,this.ValueBufferType),this.setInterpolation(W||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,$;if(Q.toJSON!==this.toJSON)$=Q.toJSON(J);else{$={name:J.name,times:D8(J.times,Array),values:D8(J.values,Array)};let W=J.getInterpolation();if(W!==J.DefaultInterpolation)$.interpolation=W;if(C7(J.settings))$.settings={inTangents:D8(J.settings.inTangents,Array),outTangents:D8(J.settings.outTangents,Array)}}return $.type=J.ValueTypeName,$}InterpolantFactoryMethodDiscrete(J){return new w$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new C$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new _$(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new T$(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error($);return g0("KeyframeTrack:",$),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]+=J;if(C7(this.settings))jW(this.settings.inTangents,J),jW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let $=0,W=Q.length;$!==W;++$)Q[$]*=J;if(C7(this.settings))yW(this.settings.inTangents,J),yW(this.settings.outTangents,J)}return this}trim(J,Q){let $=this.times,W=$.length,Z=0,K=W-1;while(Z!==W&&$[Z]<J)++Z;while(K!==-1&&$[K]>Q)--K;if(++K,Z!==0||K!==W){if(Z>=K)K=Math.max(K,1),Z=K-1;let H=this.getValueSize();this.times=$.slice(Z,K),this.values=this.values.slice(Z*H,K*H)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)x0("KeyframeTrack: Invalid value size in track.",this),J=!1;let $=this.times,W=this.values,Z=$.length;if(Z===0)x0("KeyframeTrack: Track is empty.",this),J=!1;let K=null;for(let H=0;H!==Z;H++){let Y=$[H];if(typeof Y==="number"&&isNaN(Y)){x0("KeyframeTrack: Time is not a valid number.",this,H,Y),J=!1;break}if(K!==null&&K>Y){x0("KeyframeTrack: Out of order keys.",this,H,Y,K),J=!1;break}K=Y}if(W!==void 0){if(dK(W))for(let H=0,Y=W.length;H!==Y;++H){let X=W[H];if(isNaN(X)){x0("KeyframeTrack: Value is not a valid number.",this,H,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),$=this.getValueSize(),W=this.getInterpolation()===2302,Z=J.length-1,K=1;for(let H=1;H<Z;++H){let Y=!1,X=J[H],U=J[H+1];if(X!==U&&(H!==1||X!==J[0]))if(!W){let E=H*$,q=E-$,N=E+$;for(let O=0;O!==$;++O){let M=Q[E+O];if(M!==Q[q+O]||M!==Q[N+O]){Y=!0;break}}}else Y=!0;if(Y){if(H!==K){J[K]=J[H];let E=H*$,q=K*$;for(let N=0;N!==$;++N)Q[q+N]=Q[E+N]}++K}}if(Z>0){J[K]=J[Z];for(let H=Z*$,Y=K*$,X=0;X!==$;++X)Q[Y+X]=Q[H+X];++K}if(K!==J.length)this.times=J.slice(0,K),this.values=Q.slice(0,K*$);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),W=new this.constructor(this.name,J,Q);if(W.createInterpolant=this.createInterpolant,C7(this.settings))W.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return W}}function jW(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]+=Q}function yW(J,Q){for(let $=0,W=J.length;$!==W;$+=2)J[$]*=Q}nJ.prototype.ValueTypeName="";nJ.prototype.TimeBufferType=Float32Array;nJ.prototype.ValueBufferType=Float32Array;nJ.prototype.DefaultInterpolation=2301;class $8 extends nJ{constructor(J,Q,$){super(J,Q,$)}}$8.prototype.ValueTypeName="bool";$8.prototype.ValueBufferType=Array;$8.prototype.DefaultInterpolation=2300;$8.prototype.InterpolantFactoryMethodLinear=void 0;$8.prototype.InterpolantFactoryMethodSmooth=void 0;class S$ extends nJ{constructor(J,Q,$,W){super(J,Q,$,W)}}S$.prototype.ValueTypeName="color";class j$ extends nJ{constructor(J,Q,$,W){super(J,Q,$,W)}}j$.prototype.ValueTypeName="number";class y$ extends Q8{constructor(J,Q,$,W){super(J,Q,$,W)}interpolate_(J,Q,$,W){let Z=this.resultBuffer,K=this.sampleValues,H=this.valueSize,Y=($-Q)/(W-Q),X=J*H;for(let U=X+H;X!==U;X+=4)B9.slerpFlat(Z,0,K,X-H,K,X,Y);return Z}}class E6 extends nJ{constructor(J,Q,$,W){super(J,Q,$,W)}InterpolantFactoryMethodLinear(J){return new y$(this.times,this.values,this.getValueSize(),J)}}E6.prototype.ValueTypeName="quaternion";E6.prototype.InterpolantFactoryMethodSmooth=void 0;class W8 extends nJ{constructor(J,Q,$){super(J,Q,$)}}W8.prototype.ValueTypeName="string";W8.prototype.ValueBufferType=Array;W8.prototype.DefaultInterpolation=2300;W8.prototype.InterpolantFactoryMethodLinear=void 0;W8.prototype.InterpolantFactoryMethodSmooth=void 0;class v$ extends nJ{constructor(J,Q,$,W){super(J,Q,$,W)}}v$.prototype.ValueTypeName="vector";class f${constructor(J,Q,$){let W=this,Z=!1,K=0,H=0,Y=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=$,this._abortController=null,this.itemStart=function(U){if(H++,Z===!1){if(W.onStart!==void 0)W.onStart(U,K,H)}Z=!0},this.itemEnd=function(U){if(K++,W.onProgress!==void 0)W.onProgress(U,K,H);if(K===H){if(Z=!1,W.onLoad!==void 0)W.onLoad()}},this.itemError=function(U){if(W.onError!==void 0)W.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),Y)return Y(U);return U},this.setURLModifier=function(U){return Y=U,this},this.addHandler=function(U,E){return X.push(U,E),this},this.removeHandler=function(U){let E=X.indexOf(U);if(E!==-1)X.splice(E,2);return this},this.getHandler=function(U){for(let E=0,q=X.length;E<q;E+=2){let N=X[E],O=X[E+1];if(N.global)N.lastIndex=0;if(N.test(U))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var cZ=new f$;class h${constructor(J){if(this.manager=J!==void 0?J:cZ,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let $=this;return new Promise(function(W,Z){$.load(J,W,Q,Z)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}h$.DEFAULT_MATERIAL_NAME="__DEFAULT";class q6 extends yJ{static registerNode(J){this.prototype._lightNode=J}constructor(J,Q=1){super();this.isLight=!0,this.type="Light",this.color=new c0(J),this.intensity=Q}copy(J,Q){return super.copy(J,Q),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Q=super.toJSON(J);return Q.object.color=this.color.getHex(),Q.object.intensity=this.intensity,Q}}class b$ extends q6{constructor(J,Q,$){super(J,$);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new c0(Q)}copy(J,Q){return super.copy(J,Q),this.groundColor.copy(J.groundColor),this}toJSON(J){let Q=super.toJSON(J);return Q.object.groundColor=this.groundColor.getHex(),Q}}var r6=new XJ,vW=new v,fW=new v;class x${constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U0(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new XJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new u9,this._frameExtents=new U0(1,1),this._viewportCount=1,this._viewports=[new qJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(J){let Q=this.camera;vW.setFromMatrixPosition(J.matrixWorld),Q.position.copy(vW),fW.setFromMatrixPosition(J.target.matrixWorld),Q.lookAt(fW),Q.updateMatrixWorld(),this._updateMatrix(Q,this.matrix,this._frustum)}_updateMatrix(J,Q,$,W){r6.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),$.setFromProjectionMatrix(r6,J.coordinateSystem,J.reversedDepth);let Z=this._frameExtents,K=W?W.z/Z.x:1,H=W?W.w/Z.y:1,Y=W?W.x/Z.x:0,X=W?W.y/Z.y:0;if(J.coordinateSystem===2001||J.reversedDepth)Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,1,0,0,0,0,1);else Q.set(0.5*K,0,0,0.5*K+Y,0,0.5*H,0,0.5*H+X,0,0,0.5,0.5,0,0,0,1);Q.multiply(r6)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.autoUpdate=J.autoUpdate,this.needsUpdate=J.needsUpdate,this.normalBias=J.normalBias,this.blurSamples=J.blurSamples,this.mapSize.copy(J.mapSize),this.mapType=J.mapType,this.biasNode=J.biasNode,this.filterNode=J.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};return J.intensity=this.intensity,J.bias=this.bias,J.normalBias=this.normalBias,J.radius=this.radius,J.autoUpdate=this.autoUpdate,J.blurSamples=this.blurSamples,J.mapSize=this.mapSize.toArray(),J.mapType=this.mapType,J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var w7=new v,T7=new B9,W9=new v;class F6 extends yJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new XJ,this.projectionMatrix=new XJ,this.projectionMatrixInverse=new XJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(w7,T7,W9),W9.x===1&&W9.y===1&&W9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(w7,T7,W9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,$=!1){let W=super.updateWorldMatrix(J,Q,$);if(this.matrixWorld.decompose(w7,T7,W9),W9.x===1&&W9.y===1&&W9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(w7,T7,W9.set(1,1,1)).invert();return W}clone(){return new this.constructor().copy(this)}}var w9=new v,hW=new U0,bW=new U0;class bJ extends F6{constructor(J=50,Q=1,$=0.1,W=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=$,this.far=W,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=j7*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(A6*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return j7*2*Math.atan(Math.tan(A6*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,$){w9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(w9.x,w9.y).multiplyScalar(-J/w9.z),w9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),$.set(w9.x,w9.y).multiplyScalar(-J/w9.z)}getViewSize(J,Q){return this.getViewBounds(J,hW,bW),Q.subVectors(bW,hW)}setViewOffset(J,Q,$,W,Z,K){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(A6*0.5*this.fov)/this.zoom,$=2*Q,W=this.aspect*$,Z=-0.5*W,K=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Y,fullHeight:X}=K;Z+=K.offsetX*W/Y,Q-=K.offsetY*$/X,W*=K.width/Y,$*=K.height/X}let H=this.filmOffset;if(H!==0)Z+=J*H/this.getFilmWidth();this.projectionMatrix.makePerspective(Z,Z+W,Q,Q-$,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class D6 extends F6{constructor(J=-1,Q=1,$=1,W=-1,Z=0.1,K=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=$,this.bottom=W,this.near=Z,this.far=K,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,$,W,Z,K){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=$,this.view.offsetY=W,this.view.width=Z,this.view.height=K,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,W=(this.top+this.bottom)/2,Z=$-J,K=$+J,H=W+Q,Y=W-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Z+=X*this.view.offsetX,K=Z+X*this.view.width,H-=U*this.view.offsetY,Y=H-U*this.view.height}this.projectionMatrix.makeOrthographic(Z,K,H,Y,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}class nZ extends x${constructor(){super(new D6(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class g$ extends q6{constructor(J,Q){super(J,Q);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yJ.DEFAULT_UP),this.updateMatrix(),this.target=new yJ,this.shadow=new nZ}dispose(){super.dispose(),this.shadow.dispose()}copy(J,Q){return super.copy(J,Q),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}toJSON(J){let Q=super.toJSON(J);return Q.object.shadow=this.shadow.toJSON(),Q.object.target=this.target.uuid,Q}}var O8=-90,R8=1;class t8 extends yJ{constructor(J,Q,$){super();this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let W=new bJ(O8,R8,J,Q);W.layers=this.layers,this.add(W);let Z=new bJ(O8,R8,J,Q);Z.layers=this.layers,this.add(Z);let K=new bJ(O8,R8,J,Q);K.layers=this.layers,this.add(K);let H=new bJ(O8,R8,J,Q);H.layers=this.layers,this.add(H);let Y=new bJ(O8,R8,J,Q);Y.layers=this.layers,this.add(Y);let X=new bJ(O8,R8,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[$,W,Z,K,H,Y]=Q;for(let X of Q)this.remove(X);if(J===2000)$.up.set(0,1,0),$.lookAt(1,0,0),W.up.set(0,1,0),W.lookAt(-1,0,0),Z.up.set(0,0,-1),Z.lookAt(0,1,0),K.up.set(0,0,1),K.lookAt(0,-1,0),H.up.set(0,1,0),H.lookAt(0,0,1),Y.up.set(0,1,0),Y.lookAt(0,0,-1);else if(J===2001)$.up.set(0,-1,0),$.lookAt(-1,0,0),W.up.set(0,-1,0),W.lookAt(1,0,0),Z.up.set(0,0,1),Z.lookAt(0,1,0),K.up.set(0,0,-1),K.lookAt(0,-1,0),H.up.set(0,-1,0),H.lookAt(0,0,1),Y.up.set(0,-1,0),Y.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:W}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[Z,K,H,Y,X,U]=this.children,E=J.getRenderTarget(),q=J.getActiveCubeFace(),N=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let M=$.texture.mipmapsAutoUpdate;$.texture.mipmapsAutoUpdate=!1;let I=!1;if(J.isWebGLRenderer===!0)I=J.state.buffers.depth.getReversed();else I=J.reversedDepthBuffer;if(J.setRenderTarget($,0,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Z),J.setRenderTarget($,1,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,K),J.setRenderTarget($,2,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget($,3,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget($,4,W),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),$.texture.mipmapsAutoUpdate=M,J.setRenderTarget($,5,W),I&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(E,q,N),J.xr.enabled=O,$.texture.needsPMREMUpdate=!0}}class p$ extends bJ{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var m$="\\[\\]\\.:\\/",uH=new RegExp("["+m$+"]","g"),l$="[^"+m$+"]",cH="[^"+m$.replace("\\.","")+"]",nH=/((?:WC+[\/:])*)/.source.replace("WC",l$),sH=/(WCOD+)?/.source.replace("WCOD",cH),iH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",l$),oH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",l$),aH=new RegExp("^"+nH+sH+iH+oH+"$"),rH=["material","materials","bones","map"],S7=["__proto__","constructor","prototype"];class sZ{constructor(J,Q,$){let W=$||YJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,W)}getValue(J,Q){this.bind();let $=this._targetGroup.nCachedObjects_,W=this._bindings[$];if(W!==void 0)W.getValue(J,Q)}setValue(J,Q){let $=this._bindings;for(let W=this._targetGroup.nCachedObjects_,Z=$.length;W!==Z;++W)$[W].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,$=J.length;Q!==$;++Q)J[Q].unbind()}}class YJ{constructor(J,Q,$){this.path=Q,this.parsedPath=$||YJ.parseTrackName(Q),this.node=YJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,$){if(!(J&&J.isAnimationObjectGroup))return new YJ(J,Q,$);else return new YJ.Composite(J,Q,$)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(uH,"")}static parseTrackName(J){let Q=aH.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let $={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},W=$.nodeName&&$.nodeName.lastIndexOf(".");if(W!==void 0&&W!==-1){let Z=$.nodeName.substring(W+1);if(rH.indexOf(Z)!==-1)$.nodeName=$.nodeName.substring(0,W),$.objectName=Z}if($.propertyName===null||$.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return $}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let $=J.skeleton.getBoneByName(Q);if($!==void 0)return $}if(J.children){let $=function(Z){for(let K=0;K<Z.length;K++){let H=Z[K];if(H.name===Q||H.uuid===Q)return H;let Y=$(H.children);if(Y)return Y}return null},W=$(J.children);if(W)return W}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)J[Q++]=$[W]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let $=this.resolvedProperty;for(let W=0,Z=$.length;W!==Z;++W)$[W]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,$=Q.objectName,W=Q.propertyName,Z=Q.propertyIndex;if(!J)J=YJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){g0("PropertyBinding: No target node found for track: "+this.path+".");return}if(S7.includes($)||S7.includes(Q.objectIndex)||S7.includes(W)||S7.includes(Z)){x0("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if($){let X=Q.objectIndex;switch($){case"materials":if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){x0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){x0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){x0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){x0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[$]===void 0){x0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[$]}if(X!==void 0){if(J[X]===void 0){x0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let K=J[W];if(K===void 0){let X=Q.nodeName;x0("PropertyBinding: Trying to update property for track: "+X+"."+W+" but it wasn't found.",J);return}let H=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)H=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)H=this.Versioning.MatrixWorldNeedsUpdate;let Y=this.BindingType.Direct;if(Z!==void 0){if(W==="morphTargetInfluences"){if(!J.geometry){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){x0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[Z]!==void 0)Z=J.morphTargetDictionary[Z]}if(K[Z]===void 0){x0("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",J);return}Y=this.BindingType.ArrayElement,this.resolvedProperty=K,this.propertyIndex=Z}else if(K.fromArray!==void 0&&K.toArray!==void 0)Y=this.BindingType.HasFromToArray,this.resolvedProperty=K;else if(Array.isArray(K))Y=this.BindingType.EntireArray,this.resolvedProperty=K;else this.propertyName=W;this.getValue=this.GetterByBindingType[Y],this.setValue=this.SetterByBindingTypeAndVersioning[Y][H]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}YJ.Composite=sZ;YJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};YJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};YJ.prototype.GetterByBindingType=[YJ.prototype._getValue_direct,YJ.prototype._getValue_array,YJ.prototype._getValue_arrayElement,YJ.prototype._getValue_toArray];YJ.prototype.SetterByBindingTypeAndVersioning=[[YJ.prototype._setValue_direct,YJ.prototype._setValue_direct_setNeedsUpdate,YJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_array,YJ.prototype._setValue_array_setNeedsUpdate,YJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_arrayElement,YJ.prototype._setValue_arrayElement_setNeedsUpdate,YJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[YJ.prototype._setValue_fromArray,YJ.prototype._setValue_fromArray_setNeedsUpdate,YJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mN=new Float32Array(1);class iZ{static{this.prototype.isMatrix2=!0}constructor(J,Q,$,W){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,$,W)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let $=0;$<4;$++)this.elements[$]=J[$+Q];return this}set(J,Q,$,W){let Z=this.elements;return Z[0]=J,Z[2]=Q,Z[1]=$,Z[3]=W,this}}function d$(J,Q,$,W){let Z=tH(W);switch($){case 1021:return J*Q;case 1028:return J*Q/Z.components*Z.byteLength;case 1029:return J*Q/Z.components*Z.byteLength;case 1030:return J*Q*2/Z.components*Z.byteLength;case 1031:return J*Q*2/Z.components*Z.byteLength;case 1022:return J*Q*3/Z.components*Z.byteLength;case 1023:return J*Q*4/Z.components*Z.byteLength;case 1033:return J*Q*4/Z.components*Z.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${$} format.`)}function tH(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)g0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function OK(){let J=null,Q=!1,$=null,W=null;function Z(K,H){W=J.requestAnimationFrame(Z),$(K,H)}return{start:function(){if(Q===!0)return;if($===null)return;if(J===null)return;W=J.requestAnimationFrame(Z),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(W);Q=!1},setAnimationLoop:function(K){$=K},setContext:function(K){J=K}}}function eH(J){let Q=new WeakMap;function $(X,U){let{array:E,usage:q}=X,N=E.byteLength,O=J.createBuffer();J.bindBuffer(U,O),J.bufferData(U,E,q),X.onUploadCallback();let M;if(E instanceof Float32Array)M=J.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)M=J.HALF_FLOAT;else if(E instanceof Uint16Array)M=J.UNSIGNED_SHORT;else if(E instanceof Int16Array)M=J.SHORT;else if(E instanceof Uint32Array)M=J.UNSIGNED_INT;else if(E instanceof Int32Array)M=J.INT;else if(E instanceof Int8Array)M=J.BYTE;else if(E instanceof Uint8Array)M=J.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)M=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:O,type:M,bytesPerElement:E.BYTES_PER_ELEMENT,version:X.version,size:N}}function W(X,U,E){let{array:q,updateRanges:N}=U;if(J.bindBuffer(E,X),N.length===0)J.bufferSubData(E,0,q);else{N.sort(Z);let O=0;for(let M=1;M<N.length;M++){let I=N[O],D=N[M];if(D.start<=I.start+I.count+1)I.count=Math.max(I.count,D.start+D.count-I.start);else++O,N[O]=D}N.length=O+1;for(let M=0,I=N.length;M<I;M++){let D=N[M];J.bufferSubData(E,D.start*q.BYTES_PER_ELEMENT,q,D.start,D.count)}U.clearUpdateRanges()}U.onUploadCallback()}function Z(X,U){return X.start-U.start}function K(X){if(X.isInterleavedBufferAttribute)X=X.data;return Q.get(X)}function H(X){if(X.isInterleavedBufferAttribute)X=X.data;let U=Q.get(X);if(U)J.deleteBuffer(U.buffer),Q.delete(X)}function Y(X,U){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let q=Q.get(X);if(!q||q.version<X.version)Q.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let E=Q.get(X);if(E===void 0)Q.set(X,$(X,U));else if(E.version<X.version){if(E.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");W(E.buffer,X,U),E.version=X.version}}return{get:K,remove:H,update:Y}}var JY=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QY=`#ifdef USE_ALPHAHASH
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
#endif`,$Y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WY=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZY=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KY=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HY=`#ifdef USE_AOMAP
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
#endif`,YY=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XY=`#ifdef USE_BATCHING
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
#endif`,UY=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GY=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,NY=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,EY=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qY=`#ifdef USE_IRIDESCENCE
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
#endif`,FY=`#ifdef USE_BUMPMAP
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
#endif`,DY=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RY=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MY=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BY=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zY=`#define PI 3.141592653589793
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
} // validated`,IY=`vec3 transformedNormal = objectNormal;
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
#endif`,AY=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,PY=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_Y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CY=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wY="gl_FragColor = linearToOutputTexel( gl_FragColor );",TY=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,SY=`#ifdef USE_ENVMAP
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
#endif`,jY=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yY=`#ifdef USE_ENVMAP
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
#endif`,vY=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fY=`#ifdef USE_ENVMAP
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
#endif`,hY=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bY=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xY=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gY=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pY=`#ifdef USE_GRADIENTMAP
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
}`,mY=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lY=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uY=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cY=`#ifdef USE_ANISOTROPY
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
#endif`,nY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aY=`PhysicalMaterial material;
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
#endif`,rY=`uniform sampler2D dfgLUT;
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
}`,tY=`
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
#endif`,eY=`#if defined( RE_IndirectDiffuse )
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
#endif`,JX=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QX=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$X=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YX=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XX=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UX=`#if defined( USE_POINTS_UV )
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
#endif`,GX=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NX=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,EX=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qX=`#if defined( USE_MORPHCOLORS )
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
#endif`,FX=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DX=`#ifdef USE_MORPHTARGETS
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
#endif`,OX=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RX=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MX=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LX=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VX=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BX=`#ifdef USE_NORMALMAP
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
#endif`,zX=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IX=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AX=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PX=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_X=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CX=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wX=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TX=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SX=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jX=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yX=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vX=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hX=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bX=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xX=`float getShadowMask() {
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
}`,gX=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pX=`#ifdef USE_SKINNING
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
#endif`,mX=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lX=`#ifdef USE_SKINNING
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
#endif`,dX=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uX=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cX=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nX=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sX=`#ifdef USE_TRANSMISSION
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
#endif`,iX=`#ifdef USE_TRANSMISSION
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
#endif`,oX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JU=`uniform sampler2D t2D;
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
}`,QU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$U=`uniform float backgroundBlurriness;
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
}`,WU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KU=`#include <common>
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
}`,HU=`#if DEPTH_PACKING == 3200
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
}`,YU=`#define DISTANCE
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
}`,XU=`#define DISTANCE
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
}`,UU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NU=`uniform float scale;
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
}`,EU=`uniform vec3 diffuse;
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
}`,qU=`#include <common>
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
}`,FU=`uniform vec3 diffuse;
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
}`,DU=`#define LAMBERT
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
}`,OU=`#define LAMBERT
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
}`,RU=`#define MATCAP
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
}`,MU=`#define MATCAP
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
}`,kU=`#define NORMAL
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
}`,LU=`#define NORMAL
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
}`,VU=`#define PHONG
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
}`,BU=`#define PHONG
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
}`,zU=`#define STANDARD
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
}`,IU=`#define STANDARD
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
}`,AU=`#define TOON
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
}`,PU=`#define TOON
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
}`,_U=`uniform float size;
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
}`,CU=`uniform vec3 diffuse;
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
}`,wU=`#include <common>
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
}`,TU=`uniform vec3 color;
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
}`,SU=`uniform float rotation;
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
}`,jU=`uniform vec3 diffuse;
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
}`,s0={alphahash_fragment:JY,alphahash_pars_fragment:QY,alphamap_fragment:$Y,alphamap_pars_fragment:WY,alphatest_fragment:ZY,alphatest_pars_fragment:KY,aomap_fragment:HY,aomap_pars_fragment:YY,batching_pars_vertex:XY,batching_vertex:UY,begin_vertex:GY,beginnormal_vertex:NY,bsdfs:EY,iridescence_fragment:qY,bumpmap_pars_fragment:FY,clipping_planes_fragment:DY,clipping_planes_pars_fragment:OY,clipping_planes_pars_vertex:RY,clipping_planes_vertex:MY,color_fragment:kY,color_pars_fragment:LY,color_pars_vertex:VY,color_vertex:BY,common:zY,defaultnormal_vertex:IY,displacementmap_pars_vertex:AY,displacementmap_vertex:PY,emissivemap_fragment:_Y,emissivemap_pars_fragment:CY,colorspace_fragment:wY,colorspace_pars_fragment:TY,envmap_fragment:SY,envmap_common_pars_fragment:jY,envmap_pars_fragment:yY,envmap_pars_vertex:vY,envmap_physical_pars_fragment:cY,envmap_vertex:fY,fog_vertex:hY,fog_pars_vertex:bY,fog_fragment:xY,fog_pars_fragment:gY,gradientmap_pars_fragment:pY,lightmap_pars_fragment:mY,lights_lambert_fragment:lY,lights_lambert_pars_fragment:dY,lights_pars_begin:uY,lights_toon_fragment:nY,lights_toon_pars_fragment:sY,lights_phong_fragment:iY,lights_phong_pars_fragment:oY,lights_physical_fragment:aY,lights_physical_pars_fragment:rY,lights_fragment_begin:tY,lights_fragment_maps:eY,lights_fragment_end:JX,lightprobes_pars_fragment:QX,logdepthbuf_fragment:$X,logdepthbuf_pars_fragment:WX,logdepthbuf_pars_vertex:ZX,logdepthbuf_vertex:KX,map_fragment:HX,map_pars_fragment:YX,map_particle_fragment:XX,map_particle_pars_fragment:UX,metalnessmap_fragment:GX,metalnessmap_pars_fragment:NX,morphinstance_vertex:EX,morphcolor_vertex:qX,morphnormal_vertex:FX,morphtarget_pars_vertex:DX,morphtarget_vertex:OX,normal_fragment_begin:RX,normal_fragment_maps:MX,normal_pars_fragment:kX,normal_pars_vertex:LX,normal_vertex:VX,normalmap_pars_fragment:BX,clearcoat_normal_fragment_begin:zX,clearcoat_normal_fragment_maps:IX,clearcoat_pars_fragment:AX,iridescence_pars_fragment:PX,opaque_fragment:_X,packing:CX,premultiplied_alpha_fragment:wX,project_vertex:TX,dithering_fragment:SX,dithering_pars_fragment:jX,roughnessmap_fragment:yX,roughnessmap_pars_fragment:vX,shadowmap_pars_fragment:fX,shadowmap_pars_vertex:hX,shadowmap_vertex:bX,shadowmask_pars_fragment:xX,skinbase_vertex:gX,skinning_pars_vertex:pX,skinning_vertex:mX,skinnormal_vertex:lX,specularmap_fragment:dX,specularmap_pars_fragment:uX,tonemapping_fragment:cX,tonemapping_pars_fragment:nX,transmission_fragment:sX,transmission_pars_fragment:iX,uv_pars_fragment:oX,uv_pars_vertex:aX,uv_vertex:rX,worldpos_vertex:tX,background_vert:eX,background_frag:JU,backgroundCube_vert:QU,backgroundCube_frag:$U,cube_vert:WU,cube_frag:ZU,depth_vert:KU,depth_frag:HU,distance_vert:YU,distance_frag:XU,equirect_vert:UU,equirect_frag:GU,linedashed_vert:NU,linedashed_frag:EU,meshbasic_vert:qU,meshbasic_frag:FU,meshlambert_vert:DU,meshlambert_frag:OU,meshmatcap_vert:RU,meshmatcap_frag:MU,meshnormal_vert:kU,meshnormal_frag:LU,meshphong_vert:VU,meshphong_frag:BU,meshphysical_vert:zU,meshphysical_frag:IU,meshtoon_vert:AU,meshtoon_frag:PU,points_vert:_U,points_frag:CU,shadow_vert:wU,shadow_frag:TU,sprite_vert:SU,sprite_frag:jU};class L6 extends dJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let $={width:J,height:J,depth:1},W=[$,$,$,$,$,$];this.texture=new e7(W),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},W=new e9(5,5,5),Z=new I9({name:"CubemapFromEquirect",uniforms:J8($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:vJ,blending:n9});Z.uniforms.tEquirect.value=Q;let K=new uJ(W,Z),H=Q.minFilter;if(Q.minFilter===A8)Q.minFilter=lJ;return new t8(1,10,this).update(J,K),Q.minFilter=H,K.geometry.dispose(),K.material.dispose(),this}clear(J,Q=!0,$=!0,W=!0){let Z=J.getRenderTarget();for(let K=0;K<6;K++)J.setRenderTarget(this,K),J.clear(Q,$,W);J.setRenderTarget(Z)}}class s${constructor(J,Q){this._renderer=J,this._name=Q,this._cubeCamera=new t8(1,10,null),this._boxMesh=new uJ(new e9(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(J,Q){let $;if(J.mapping===s9||J.mapping===T9){if(this._cubemapMaterial===null)this._cubemapMaterial=aZ(this._name);$=this._cubemapMaterial,$.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=oZ(this._name);$=this._equirectMaterial}return $.uniforms.envMap.value=J,this.render(Q,0,$),Q}render(J,Q,$){let W=this._boxMesh,Z=this._cubeCamera;W.material=$,Z.renderTarget=J,Z.activeMipmapLevel=Q;let K=J.width>>Q;J.viewport.set(0,0,K,K),Z.update(this._renderer,W),J.viewport.set(0,0,J.width,J.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=aZ(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=oZ(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function M6(J,Q,$){return new L6(J,{minFilter:A8,generateMipmaps:Q,type:U9,colorSpace:tQ,depthBuffer:$})}function C8(J,Q,$){return new I9({name:J,uniforms:Q,vertexShader:s0.cube_vert,fragmentShader:$,side:vJ,blending:n9,depthTest:!1,depthWrite:!1})}function oZ(J){return C8(J+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function aZ(J){return C8(J+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yU=256,rZ=256,vU=512;class RK{constructor(J){this._cubeMapGenerator=new s$(J,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(J,Q,$=null){let W=Q*9-1,Z=(W<0?Math.max(W+1,0):Math.pow(2,W))/64,K=Math.min(Math.max(u7(6/Z),16),yU),H=Math.min(2*K,rZ),Y=2/H,X=2/K,U=Math.max(Math.sqrt(Math.max(Z*Z-X*X/3-Y*Y/6,0)),0.25*X);if($!==null&&$.width!==K)$.dispose(),$=null;if($===null)$=M6(K,!1,!1),$.texture.minFilter=lJ;let E=this._getSourceTarget(J);if(this._blurMaterial===null)this._blurMaterial=fU();let q=this._blurMaterial.uniforms;return q.envMap.value=E.texture,q.falloff.value=-0.5/(U*U),q.level.value=Math.log2(E.width/H),q.sourceSize.value=H,q.radius.value=K>16?Math.ceil(4*U/Y):0,this._cubeMapGenerator.render($,0,this._blurMaterial),$}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(J){let Q=J.image,W=J.mapping===s9||J.mapping===T9?Q[0].width||Q[0].image.width:Q.width/8,Z=Math.min(Math.max(u7(W),rZ),vU);if(this._sourceTarget!==null&&this._sourceTarget.width!==Z)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=M6(Z,!0,!1);return this._cubeMapGenerator.fromTexture(J,this._sourceTarget),this._sourceTarget}}function fU(){return C8("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var O0={common:{diffuse:{value:new c0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new l0}},envmap:{envMap:{value:null},envMapRotation:{value:new l0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new l0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new l0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new l0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new l0},normalScale:{value:new U0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new l0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new l0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new l0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new l0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new c0(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new c0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0},uvTransform:{value:new l0}},sprite:{diffuse:{value:new c0(16777215)},opacity:{value:1},center:{value:new U0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new l0},alphaMap:{value:null},alphaMapTransform:{value:new l0},alphaTest:{value:0}}},N9={basic:{uniforms:SJ([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:s0.meshbasic_vert,fragmentShader:s0.meshbasic_frag},lambert:{uniforms:SJ([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new c0(0)},envMapIntensity:{value:1}}]),vertexShader:s0.meshlambert_vert,fragmentShader:s0.meshlambert_frag},phong:{uniforms:SJ([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new c0(0)},specular:{value:new c0(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:s0.meshphong_vert,fragmentShader:s0.meshphong_frag},standard:{uniforms:SJ([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new c0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag},toon:{uniforms:SJ([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new c0(0)}}]),vertexShader:s0.meshtoon_vert,fragmentShader:s0.meshtoon_frag},matcap:{uniforms:SJ([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:s0.meshmatcap_vert,fragmentShader:s0.meshmatcap_frag},points:{uniforms:SJ([O0.points,O0.fog]),vertexShader:s0.points_vert,fragmentShader:s0.points_frag},dashed:{uniforms:SJ([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:s0.linedashed_vert,fragmentShader:s0.linedashed_frag},depth:{uniforms:SJ([O0.common,O0.displacementmap]),vertexShader:s0.depth_vert,fragmentShader:s0.depth_frag},normal:{uniforms:SJ([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:s0.meshnormal_vert,fragmentShader:s0.meshnormal_frag},sprite:{uniforms:SJ([O0.sprite,O0.fog]),vertexShader:s0.sprite_vert,fragmentShader:s0.sprite_frag},background:{uniforms:{uvTransform:{value:new l0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:s0.background_vert,fragmentShader:s0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new l0}},vertexShader:s0.backgroundCube_vert,fragmentShader:s0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:s0.cube_vert,fragmentShader:s0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:s0.equirect_vert,fragmentShader:s0.equirect_frag},distance:{uniforms:SJ([O0.common,O0.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:s0.distance_vert,fragmentShader:s0.distance_frag},shadow:{uniforms:SJ([O0.lights,O0.fog,{color:{value:new c0(0)},opacity:{value:1}}]),vertexShader:s0.shadow_vert,fragmentShader:s0.shadow_frag}};N9.physical={uniforms:SJ([N9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new l0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new l0},clearcoatNormalScale:{value:new U0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new l0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new l0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new l0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new l0},sheen:{value:0},sheenColor:{value:new c0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new l0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new l0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new l0},transmissionSamplerSize:{value:new U0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new l0},attenuationDistance:{value:0},attenuationColor:{value:new c0(0)},specularColor:{value:new c0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new l0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new l0},anisotropyVector:{value:new U0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new l0}}]),vertexShader:s0.meshphysical_vert,fragmentShader:s0.meshphysical_frag};var O6={r:0,b:0,g:0},hU=new XJ,MK=new l0;MK.set(-1,0,0,0,1,0,0,0,1);function bU(J,Q,$,W,Z,K){let H=new c0(0),Y=Z===!0?0:1,X,U,E=null,q=0,N=null,O=new WeakMap,M=null;function I(_){let P=_.isScene===!0?_.background:null;if(P&&P.isTexture){let G=P.mapping;if((G===s9||G===T9||G===c8||G===n8)&&_.backgroundBlurriness>0&&P.isPMREMTexture===!1)P=D(_);else P=Q.get(P)}return P}function D(_){let P=_.background,G=O.get(_);if(G===void 0)G={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){G.texture.removeEventListener("dispose",G.onTextureDispose),G.texture=null,G.renderTarget.dispose(),G.renderTarget=null}},O.set(_,G);let L=_.backgroundBlurriness;if(G.texture!==P||G.version!==P.pmremVersion||G.blurriness!==L){let C=P.image;if(!(C&&(P.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;if(M===null)M=new RK(J);if(G.renderTarget=M.fromTexture(P,L,G.renderTarget),G.texture!==P){if(G.texture!==null)G.texture.removeEventListener("dispose",G.onTextureDispose);P.addEventListener("dispose",G.onTextureDispose),G.texture=P}G.version=P.pmremVersion,G.blurriness=L}return G.renderTarget.texture}function F(_){let P=!1,G=I(_);if(G===null)B(H,Y);else if(G&&G.isColor)B(G,1),P=!0;let L=J.xr.getEnvironmentBlendMode();if(L==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(L==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||P)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function z(_,P){let G=I(P);if(G&&G.isCubeTexture){if(U===void 0)U=new uJ(new e9(1,1,1),new I9({name:"BackgroundCubeMaterial",uniforms:J8(N9.backgroundCube.uniforms),vertexShader:N9.backgroundCube.vertexShader,fragmentShader:N9.backgroundCube.fragmentShader,side:vJ,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(L,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(U);if(U.material.uniforms.envMap.value=G,U.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(hU.makeRotationFromEuler(P.backgroundRotation)).transpose(),G.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(MK);if(U.material.toneMapped=JJ.getTransfer(G.colorSpace)!==GJ,E!==G||q!==G.version||N!==J.toneMapping)U.material.needsUpdate=!0,E=G,q=G.version,N=J.toneMapping;U.layers.enableAll(),_.unshift(U,U.geometry,U.material,0,0,null)}else if(G&&G.isTexture){if(X===void 0)X=new uJ(new _8(2,2),new I9({name:"BackgroundMaterial",uniforms:J8(N9.background.uniforms),vertexShader:N9.background.vertexShader,fragmentShader:N9.background.fragmentShader,side:z8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(X);if(X.material.uniforms.t2D.value=G,X.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,X.material.toneMapped=JJ.getTransfer(G.colorSpace)!==GJ,G.matrixAutoUpdate===!0)G.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(G.matrix),E!==G||q!==G.version||N!==J.toneMapping)X.material.needsUpdate=!0,E=G,q=G.version,N=J.toneMapping;X.layers.enableAll(),_.unshift(X,X.geometry,X.material,0,0,null)}}function B(_,P){_.getRGB(O6,V$(J)),$.buffers.color.setClear(O6.r,O6.g,O6.b,P,K)}function V(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0;if(O=new WeakMap,M!==null)M.dispose(),M=null}return{getClearColor:function(){return H},setClearColor:function(_,P=1){H.set(_),Y=P,B(H,Y)},getClearAlpha:function(){return Y},setClearAlpha:function(_){Y=_,B(H,Y)},render:F,addToRenderList:z,dispose:V}}function xU(J,Q){let $=J.getParameter(J.MAX_VERTEX_ATTRIBS),W={},Z=N(null),K=Z,H=!1;function Y(j,m,h,f,u){let o=!1,g=q(j,f,h,m);if(K!==g)K=g,U(K.object);if(o=O(j,f,h,u),o)M(j,f,h,u);if(u!==null)Q.update(u,J.ELEMENT_ARRAY_BUFFER);if(o||H){if(H=!1,V(j,m,h,f),u!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(u).buffer)}}function X(){return J.createVertexArray()}function U(j){return J.bindVertexArray(j)}function E(j){return J.deleteVertexArray(j)}function q(j,m,h,f){let u=f.wireframe===!0,o=W[m.id];if(o===void 0)o={},W[m.id]=o;let g=j.isInstancedMesh===!0?j.id:0,t=o[g];if(t===void 0)t={},o[g]=t;let c=t[h.id];if(c===void 0)c={},t[h.id]=c;let i=c[u];if(i===void 0)i=N(X()),c[u]=i;return i}function N(j){let m=[],h=[],f=[];for(let u=0;u<$;u++)m[u]=0,h[u]=0,f[u]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:h,attributeDivisors:f,object:j,attributes:{},index:null}}function O(j,m,h,f){let u=K.attributes,o=m.attributes,g=0,t=h.getAttributes();for(let c in t)if(t[c].location>=0){let I0=u[c],k0=o[c];if(k0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)k0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)k0=j.instanceColor}if(I0===void 0)return!0;if(I0.attribute!==k0)return!0;if(k0&&I0.data!==k0.data)return!0;g++}if(K.attributesNum!==g)return!0;if(K.index!==f)return!0;return!1}function M(j,m,h,f){let u={},o=m.attributes,g=0,t=h.getAttributes();for(let c in t)if(t[c].location>=0){let I0=o[c];if(I0===void 0){if(c==="instanceMatrix"&&j.instanceMatrix)I0=j.instanceMatrix;if(c==="instanceColor"&&j.instanceColor)I0=j.instanceColor}let k0={};if(k0.attribute=I0,I0&&I0.data)k0.data=I0.data;u[c]=k0,g++}K.attributes=u,K.attributesNum=g,K.index=f}function I(){let j=K.newAttributes;for(let m=0,h=j.length;m<h;m++)j[m]=0}function D(j){F(j,0)}function F(j,m){let{newAttributes:h,enabledAttributes:f,attributeDivisors:u}=K;if(h[j]=1,f[j]===0)J.enableVertexAttribArray(j),f[j]=1;if(u[j]!==m)J.vertexAttribDivisor(j,m),u[j]=m}function z(){let{newAttributes:j,enabledAttributes:m}=K;for(let h=0,f=m.length;h<f;h++)if(m[h]!==j[h])J.disableVertexAttribArray(h),m[h]=0}function B(j,m,h,f,u,o,g){if(g===!0)J.vertexAttribIPointer(j,m,h,u,o);else J.vertexAttribPointer(j,m,h,f,u,o)}function V(j,m,h,f){I();let u=f.attributes,o=h.getAttributes(),g=m.defaultAttributeValues;for(let t in o){let c=o[t];if(c.location>=0){let i=u[t];if(i===void 0){if(t==="instanceMatrix"&&j.instanceMatrix)i=j.instanceMatrix;if(t==="instanceColor"&&j.instanceColor)i=j.instanceColor}if(i!==void 0){let{normalized:I0,itemSize:k0}=i,a=Q.get(i);if(a===void 0)continue;let{buffer:$0,type:A0,bytesPerElement:j0}=a,S0=A0===J.INT||A0===J.UNSIGNED_INT||i.gpuType===FQ;if(i.isInterleavedBufferAttribute){let L0=i.data,$J=L0.isInterleavedBuffer===!0?L0.stride:L0.itemSize,n0=i.offset;if(L0.isInstancedInterleavedBuffer||L0.isInstancedBufferAttribute){for(let h0=0;h0<c.locationSize;h0++)F(c.location+h0,L0.meshPerAttribute);if(j.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=L0.meshPerAttribute*L0.count}else for(let h0=0;h0<c.locationSize;h0++)D(c.location+h0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let h0=0;h0<c.locationSize;h0++)B(c.location+h0,k0/c.locationSize,A0,I0,$J*j0,(n0+k0/c.locationSize*h0)*j0,S0)}else{if(i.isInstancedBufferAttribute){for(let L0=0;L0<c.locationSize;L0++)F(c.location+L0,i.meshPerAttribute);if(j.isInstancedMesh!==!0&&f._maxInstanceCount===void 0)f._maxInstanceCount=i.meshPerAttribute*i.count}else for(let L0=0;L0<c.locationSize;L0++)D(c.location+L0);J.bindBuffer(J.ARRAY_BUFFER,$0);for(let L0=0;L0<c.locationSize;L0++)B(c.location+L0,k0/c.locationSize,A0,I0,k0*j0,k0/c.locationSize*L0*j0,S0)}}else if(g!==void 0){let I0=g[t];if(I0!==void 0)switch(I0.length){case 2:J.vertexAttrib2fv(c.location,I0);break;case 3:J.vertexAttrib3fv(c.location,I0);break;case 4:J.vertexAttrib4fv(c.location,I0);break;default:J.vertexAttrib1fv(c.location,I0)}}}}z()}function _(){C();for(let j in W){let m=W[j];for(let h in m){let f=m[h];for(let u in f){let o=f[u];for(let g in o)E(o[g].object),delete o[g];delete f[u]}}delete W[j]}}function P(j){if(W[j.id]===void 0)return;let m=W[j.id];for(let h in m){let f=m[h];for(let u in f){let o=f[u];for(let g in o)E(o[g].object),delete o[g];delete f[u]}}delete W[j.id]}function G(j){for(let m in W){let h=W[m];for(let f in h){let u=h[f];if(u[j.id]===void 0)continue;let o=u[j.id];for(let g in o)E(o[g].object),delete o[g];delete u[j.id]}}}function L(j){for(let m in W){let h=W[m],f=j.isInstancedMesh===!0?j.id:0,u=h[f];if(u===void 0)continue;for(let o in u){let g=u[o];for(let t in g)E(g[t].object),delete g[t];delete u[o]}if(delete h[f],Object.keys(h).length===0)delete W[m]}}function C(){if(y(),H=!0,K===Z)return;K=Z,U(K.object)}function y(){Z.geometry=null,Z.program=null,Z.wireframe=!1}return{setup:Y,reset:C,resetDefaultState:y,dispose:_,releaseStatesOfGeometry:P,releaseStatesOfObject:L,releaseStatesOfProgram:G,initAttributes:I,enableAttribute:D,disableUnusedAttributes:z}}function gU(J,Q,$){let W;function Z(X){W=X}function K(X,U){J.drawArrays(W,X,U),$.update(U,W,1)}function H(X,U,E){if(E===0)return;J.drawArraysInstanced(W,X,U,E),$.update(U,W,E)}function Y(X,U,E){if(E===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(W,X,0,U,0,E);let N=0;for(let O=0;O<E;O++)N+=U[O];$.update(N,W,1)}this.setMode=Z,this.render=K,this.renderInstances=H,this.renderMultiDraw=Y}function pU(J,Q,$,W){let Z;function K(){if(Z!==void 0)return Z;if(Q.has("EXT_texture_filter_anisotropic")===!0){let G=Q.get("EXT_texture_filter_anisotropic");Z=J.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Z=0;return Z}function H(G){if(G!==k9&&W.convert(G)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Y(G){let L=G===U9&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(G!==J9&&G!==X9&&!L&&W.convert(G)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(G){if(G==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";G="mediump"}if(G==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=$.precision!==void 0?$.precision:"highp",E=X(U);if(E!==U)g0("WebGLRenderer:",U,"not supported, using",E,"instead."),U=E;let q=$.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),N=$.logarithmicDepthBuffer===!0&&q===!1;if($.reversedDepthBuffer===!0&&q===!1)g0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if($.logarithmicDepthBuffer===!0&&q===!0)g0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),M=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),z=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),B=J.getParameter(J.MAX_VARYING_VECTORS),V=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),_=J.getParameter(J.MAX_SAMPLES),P=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:K,getMaxPrecision:X,textureFormatReadable:H,textureTypeReadable:Y,precision:U,logarithmicDepthBuffer:N,reversedDepthBuffer:q,maxTextures:O,maxVertexTextures:M,maxTextureSize:I,maxCubemapSize:D,maxAttributes:F,maxVertexUniforms:z,maxVaryings:B,maxFragmentUniforms:V,maxSamples:_,samples:P}}function mU(J){let Q=this,$=null,W=0,Z=!1,K=!1,H=new Z9,Y=new l0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(q,N){let O=q.length!==0||N||W!==0||Z;return Z=N,W=q.length,O},this.beginShadows=function(){K=!0,E(null)},this.endShadows=function(){K=!1},this.setGlobalState=function(q,N){$=E(q,N,0)},this.setState=function(q,N,O){let{clippingPlanes:M,clipIntersection:I,clipShadows:D}=q,F=J.get(q);if(!Z||M===null||M.length===0||K&&!D)if(K)E(null);else U();else{let z=K?0:W,B=z*4,V=F.clippingState||null;X.value=V,V=E(M,N,B,O);for(let _=0;_!==B;++_)V[_]=$[_];F.clippingState=V,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=z}};function U(){if(X.value!==$)X.value=$,X.needsUpdate=W>0;Q.numPlanes=W,Q.numIntersection=0}function E(q,N,O,M){let I=q!==null?q.length:0,D=null;if(I!==0){if(D=X.value,M!==!0||D===null){let F=O+I*4,z=N.matrixWorldInverse;if(Y.getNormalMatrix(z),D===null||D.length<F)D=new Float32Array(F);for(let B=0,V=O;B!==I;++B,V+=4)H.copy(q[B]).applyMatrix4(z,Y),H.normal.toArray(D,V),D[V+3]=H.constant}X.value=D,X.needsUpdate=!0}return Q.numPlanes=I,Q.numIntersection=0,D}}var tZ=256,lU=3,dU=20,kK=256,LK=16,uU=3,cU=new v,nU=new c0;class k6{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new s$(J,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,$=0.1,W=100,Z={}){let{size:K=256,position:H=cU}=Z,Y=this._renderer;this._setSize(K);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:E,autoClearColor:q,autoClearDepth:N,autoClearStencil:O}=Y,M=J.background;if(Y.autoClear=!0,Y.autoClearColor=!0,Y.autoClearDepth=!0,Y.autoClearStencil=!0,M===null)J.background=Y.getClearColor(nU);let I=new t8($,W,U);if(I.position.copy(H),I.update(Y,J),Y.autoClear=E,Y.autoClearColor=q,Y.autoClearDepth=N,Y.autoClearStencil=O,J.background=M,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(tZ,u7(J))}_fromTexture(J,Q){if(J.mapping===s9||J.mapping===T9)this._setSize(J.image.length===0?tZ:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let $=Q||this._allocateTarget();return this._cubeMapGenerator.fromTexture(J,this._getSourceTarget()),this._applyPMREM($),$}_allocateTarget(){let J=this._cubeSize,Q=M6(J,!1,!1),$=Math.log2(J)-lU;for(let W=0;W<=$;W++)Q.texture.mipmaps.push({width:J>>W,height:J>>W});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,$=this._sourceTarget;if($===null||$.width!==Q||J&&$.depthBuffer===!1){if($!==null)$.dispose();this._sourceTarget=M6(Q,!0,J)}return this._sourceTarget}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=sU(),this._integrationMaterial=iU();let Q=this._cubeSize,$=J.texture.mipmaps.length-1,W=this._ggxMaterial.uniforms;W.envMap.value=this._sourceTarget.texture;let Z=this._integrationMaterial.uniforms;Z.envMap.value=this._sourceTarget.texture,Z.sourceLod.value=Math.log2(Q/LK);for(let K=0;K<=$;K++){let H=k6.lodToRoughness(K,$);if(K>$-uU)Z.roughness.value=H,this._cubeMapGenerator.render(J,K,this._integrationMaterial);else{let Y=H>0?Math.log2(Q)+0.5*Math.log2(6/(kK*Math.pow(H,4)))+0.5:0;W.roughness.value=H,W.lodBias.value=Y,this._cubeMapGenerator.render(J,K,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=oU();let $=this._blurMaterial,W=$.uniforms,Z=this._sourceTarget;W.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,W.envMap.value=Z.texture,this._cubeMapGenerator.render(J,0,$),W.envMap.value=J.texture,this._cubeMapGenerator.render(Z,0,$)}}function sU(){return C8("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kK}u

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
	`)}function iU(){return C8("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:LK}},`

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
	`)}function oU(){return C8("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dU}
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
	`)}function aU(J){let Q=new WeakMap,$=new WeakMap,W=null;function Z(N,O=!1){if(N===null||N===void 0)return null;if(O)return H(N);return K(N)}function K(N){if(N&&N.isTexture){let O=N.mapping;if(O===c8||O===n8)if(Q.has(N)){let M=Q.get(N).texture;return Y(M,N.mapping)}else{let M=N.image;if(M&&M.height>0){let I=new L6(M.height);return I.fromEquirectangularTexture(J,N),Q.set(N,I),N.addEventListener("dispose",U),Y(I.texture,N.mapping)}else return null}}return N}function H(N){if(N&&N.isTexture&&N.isPMREMTexture!==!0){let O=N.mapping,M=O===c8||O===n8,I=O===s9||O===T9;if(M||I){let D=$.get(N),F=D!==void 0?D.texture.pmremVersion:0;if(N.isRenderTargetTexture&&N.pmremVersion!==F){if(W===null)W=new k6(J);return D=M?W.fromEquirectangular(N,D):W.fromCubemap(N,D),D.texture.pmremVersion=N.pmremVersion,$.set(N,D),D.texture}else if(D!==void 0)return D.texture;else{let z=N.image;if(M&&z&&z.height>0||I&&z&&X(z)){if(W===null)W=new k6(J);return D=M?W.fromEquirectangular(N):W.fromCubemap(N),D.texture.pmremVersion=N.pmremVersion,$.set(N,D),N.addEventListener("dispose",E),D.texture}else return null}}}return N}function Y(N,O){if(O===c8)N.mapping=s9;else if(O===n8)N.mapping=T9;return N}function X(N){let O=0,M=6;for(let I=0;I<M;I++)if(N[I]!==void 0)O++;return O===M}function U(N){let O=N.target;O.removeEventListener("dispose",U);let M=Q.get(O);if(M!==void 0)Q.delete(O),M.dispose()}function E(N){let O=N.target;O.removeEventListener("dispose",E);let M=$.get(O);if(M!==void 0)$.delete(O),M.dispose()}function q(){if(Q=new WeakMap,$=new WeakMap,W!==null)W.dispose(),W=null}return{get:Z,dispose:q}}function rU(J){let Q={};function $(W){if(Q[W]!==void 0)return Q[W];let Z=J.getExtension(W);return Q[W]=Z,Z}return{has:function(W){return $(W)!==null},init:function(){$("EXT_color_buffer_float"),$("WEBGL_clip_cull_distance"),$("OES_texture_float_linear"),$("EXT_color_buffer_half_float"),$("WEBGL_multisampled_render_to_texture"),$("WEBGL_render_shared_exponent")},get:function(W){let Z=$(W);if(Z===null)K9("WebGLRenderer: "+W+" extension not supported.");return Z}}}function tU(J,Q,$,W){let Z={},K=new WeakMap,H=new FinalizationRegistry((M)=>delete Z[M]);function Y(M){X(M.target)}function X(M){if(M.index!==null)Q.remove(M.index);for(let D in M.attributes)Q.remove(M.attributes[D]);M.removeEventListener("dispose",Y),delete Z[M.id],H.unregister(M);let I=K.get(M);if(I)Q.remove(I),K.delete(M);if(W.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0)delete M._maxInstanceCount;$.memory.geometries--}function U(M,I){if(Z[I.id]!==void 0)return I;return I.addEventListener("dispose",Y),Z[I.id]=new WeakRef(I),H.register(I,I.id,I),$.memory.geometries++,I}function E(M){let I=M.attributes;for(let D in I)Q.update(I[D],J.ARRAY_BUFFER)}function q(M){let I=M.index,D=M.attributes.position,F=0;if(D===void 0)return;let z=I!==null?I.count:D.count-1,V=new(D.count>=65535?o7:i7)(Math.ceil(z/3)*6,1),_=V.array;if(I!==null){let G=I.array;F=I.version;for(let L=0,C=0;L<z;L+=3){let y=G[L+0],j=G[L+1],m=G[L+2];_[C++]=y,_[C++]=j,_[C++]=j,_[C++]=m,_[C++]=m,_[C++]=y}}else{F=D.version;for(let G=0,L=0;G<z;G+=3){let C=G+0,y=G+1,j=G+2;_[L++]=C,_[L++]=y,_[L++]=y,_[L++]=j,_[L++]=j,_[L++]=C}}V.version=F;let P=K.get(M);if(P)Q.remove(P);K.set(M,V)}function N(M){let I=K.get(M);if(I){let D=M.index;if(D!==null){if(I.version<D.version)q(M)}}else q(M);return K.get(M)}function O(){for(let M in Z){let I=Z[M].deref();if(I!==void 0)X(I)}}return{get:U,update:E,getWireframeAttribute:N,dispose:O}}function eU(J,Q,$){let W;function Z(q){W=q}let K,H;function Y(q){K=q.type,H=q.bytesPerElement}function X(q,N){J.drawElements(W,N,K,q*H),$.update(N,W,1)}function U(q,N,O){if(O===0)return;J.drawElementsInstanced(W,N,K,q*H,O),$.update(N,W,O)}function E(q,N,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(W,N,0,K,q,0,O);let I=0;for(let D=0;D<O;D++)I+=N[D];$.update(I,W,1)}this.setMode=Z,this.setIndex=Y,this.render=X,this.renderInstances=U,this.renderMultiDraw=E}function JG(J){let Q={geometries:0,textures:0},$={frame:0,calls:0,triangles:0,points:0,lines:0};function W(K,H,Y){switch($.calls++,H){case J.TRIANGLES:$.triangles+=Y*(K/3);break;case J.LINES:$.lines+=Y*(K/2);break;case J.LINE_STRIP:$.lines+=Y*(K-1);break;case J.LINE_LOOP:$.lines+=Y*K;break;case J.POINTS:$.points+=Y*K;break;default:x0("WebGLInfo: Unknown draw mode:",H);break}}function Z(){$.calls=0,$.triangles=0,$.points=0,$.lines=0}return{memory:Q,render:$,programs:null,autoReset:!0,reset:Z,update:W}}function QG(J,Q,$){let W=new WeakMap,Z=new qJ;function K(H,Y,X){let U=H.morphTargetInfluences,E=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=E!==void 0?E.length:0,N=W.get(Y);if(N===void 0||N.count!==q){let C=function(){G.dispose(),W.delete(Y),Y.removeEventListener("dispose",C)};if(N!==void 0)N.texture.dispose();let O=Y.morphAttributes.position!==void 0,M=Y.morphAttributes.normal!==void 0,I=Y.morphAttributes.color!==void 0,D=Y.morphAttributes.position||[],F=Y.morphAttributes.normal||[],z=Y.morphAttributes.color||[],B=0;if(O===!0)B=1;if(M===!0)B=2;if(I===!0)B=3;let V=Y.attributes.position.count*B,_=1;if(V>Q.maxTextureSize)_=Math.ceil(V/Q.maxTextureSize),V=Q.maxTextureSize;let P=new Float32Array(V*_*4*q),G=new c7(P,V,_,q);G.type=X9,G.needsUpdate=!0;let L=B*4;for(let y=0;y<q;y++){let j=D[y],m=F[y],h=z[y],f=V*_*4*y;for(let u=0;u<j.count;u++){let o=u*L;if(O===!0)Z.fromBufferAttribute(j,u),P[f+o+0]=Z.x,P[f+o+1]=Z.y,P[f+o+2]=Z.z,P[f+o+3]=0;if(M===!0)Z.fromBufferAttribute(m,u),P[f+o+4]=Z.x,P[f+o+5]=Z.y,P[f+o+6]=Z.z,P[f+o+7]=0;if(I===!0)Z.fromBufferAttribute(h,u),P[f+o+8]=Z.x,P[f+o+9]=Z.y,P[f+o+10]=Z.z,P[f+o+11]=h.itemSize===4?Z.w:1}}N={count:q,texture:G,size:new U0(V,_)},W.set(Y,N),Y.addEventListener("dispose",C)}if(H.isInstancedMesh===!0&&H.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",H.morphTexture,$);else{let O=0;for(let I=0;I<U.length;I++)O+=U[I];let M=Y.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",M),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",N.texture,$),X.getUniforms().setValue(J,"morphTargetsTextureSize",N.size)}return{update:K}}function $G(J,Q,$,W,Z){let K=new WeakMap;function H(U){let E=Z.render.frame,q=U.geometry,N=Q.get(U,q);if(K.get(N)!==E)Q.update(N),K.set(N,E);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(K.get(U)!==E){if($.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)$.update(U.instanceColor,J.ARRAY_BUFFER);K.set(U,E)}}if(U.isSkinnedMesh){let O=U.skeleton;if(K.get(O)!==E)O.update(),K.set(O,E)}return N}function Y(){K=new WeakMap}function X(U){let E=U.target;if(E.removeEventListener("dispose",X),W.releaseStatesOfObject(E),$.remove(E.instanceMatrix),E.instanceColor!==null)$.remove(E.instanceColor)}return{update:H,dispose:Y}}var WG={[HQ]:"LINEAR_TONE_MAPPING",[YQ]:"REINHARD_TONE_MAPPING",[XQ]:"CINEON_TONE_MAPPING",[f7]:"ACES_FILMIC_TONE_MAPPING",[GQ]:"AGX_TONE_MAPPING",[NQ]:"NEUTRAL_TONE_MAPPING",[UQ]:"CUSTOM_TONE_MAPPING"};function ZG(J,Q,$,W,Z,K){let H=new dJ(Q,$,{type:J,depthBuffer:Z,stencilBuffer:K,samples:W?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),Y=null,X=null,U=null,E=new gJ;E.setAttribute("position",new OJ([-1,3,0,-1,-1,0,3,-1,0],3)),E.setAttribute("uv",new OJ([0,2,0,0,2,0],2));let q=new B$({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),N=new uJ(E,q),O=new D6(-1,1,1,-1,0,1),M=null,I=null,D=!1,F,z=null,B=[],V=!1,_=performance.now();this.setSize=function(P,G){if(H.setSize(P,G),Y!==null)Y.setSize(P,G);if(X!==null)X.setSize(P,G);for(let L=0;L<B.length;L++){let C=B[L];if(C.setSize)C.setSize(P,G)}},this.setEffects=function(P){B=P,V=B.length>0&&B[0].isRenderPass===!0;let{width:G,height:L}=H;if(B.length>0&&Y===null)Y=new dJ(G,L,{type:U9,depthBuffer:!1,stencilBuffer:!1}),X=new dJ(G,L,{type:U9,depthBuffer:!1,stencilBuffer:!1});let C=Z===!0&&B.some((y)=>y.needsDepthTexture===!0);if(C!==(H.depthTexture!==null)){if(C===!0&&U===null){if(U=new y9(G,L),K===!0)U.format=L9,U.type=i9}H.dispose(),H.depthTexture=C?U:null,H.resolveDepthBuffer=C,H.storeMultisampledDepthBuffer=C}for(let y=0;y<B.length;y++){let j=B[y];if(j.setSize)j.setSize(G,L);if(C&&j.needsDepthTexture===!0&&j.setDepthTexture)j.setDepthTexture(U)}},this.begin=function(P,G){if(D)return!1;if(P.toneMapping===Y9&&B.length===0)return!1;if(z=G,G!==null){let{width:L,height:C}=G;if(H.width!==L||H.height!==C)this.setSize(L,C)}if(V===!1)P.setRenderTarget(H);return F=P.toneMapping,P.toneMapping=Y9,!0},this.hasRenderPass=function(){return V},this.end=function(P){P.toneMapping=F,D=!0;let G=performance.now(),L=(G-_)/1000;_=G;let C=H,y=Y;for(let j=0;j<B.length;j++){let m=B[j];if(m.enabled===!1)continue;if(m.render(P,y,C,L),m.needsSwap!==!1)C=y,y=y===Y?X:Y}if(M!==P.outputColorSpace||I!==P.toneMapping){if(M=P.outputColorSpace,I=P.toneMapping,q.defines={},JJ.getTransfer(M)===GJ)q.defines.SRGB_TRANSFER="";let j=WG[I];if(j)q.defines[j]="";q.needsUpdate=!0}q.uniforms.tDiffuse.value=C.texture,P.setRenderTarget(z),P.render(N,O),z=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){if(H.dispose(),Y!==null)Y.dispose();if(X!==null)X.dispose();if(U!==null)U.dispose();E.dispose(),q.dispose()}}var VK=new PJ,BK=new y9(1,1),zK=new J6(1),IK=new c7,AK=new U$,PK=new e7,eZ=[],JK=[],QK=new Float32Array(16),$K=new Float32Array(9),WK=new Float32Array(4);function w8(J,Q,$){let W=J[0];if(W<=0||W>0)return J;let Z=Q*$,K=eZ[Z];if(K===void 0)K=new Float32Array(Z),eZ[Z]=K;if(Q!==0){W.toArray(K,0);for(let H=1,Y=0;H!==Q;++H)Y+=$,J[H].toArray(K,Y)}return K}function zJ(J,Q){if(J.length!==Q.length)return!1;for(let $=0,W=J.length;$<W;$++)if(J[$]!==Q[$])return!1;return!0}function IJ(J,Q){for(let $=0,W=Q.length;$<W;$++)J[$]=Q[$]}function V6(J,Q){let $=JK[Q];if($===void 0)$=new Int32Array(Q),JK[Q]=$;for(let W=0;W!==Q;++W)$[W]=J.allocateTextureUnit();return $}function KG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1f(this.addr,Q),$[0]=Q}function HG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(zJ($,Q))return;J.uniform2fv(this.addr,Q),IJ($,Q)}}function YG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else if(Q.r!==void 0){if($[0]!==Q.r||$[1]!==Q.g||$[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),$[0]=Q.r,$[1]=Q.g,$[2]=Q.b}else{if(zJ($,Q))return;J.uniform3fv(this.addr,Q),IJ($,Q)}}function XG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(zJ($,Q))return;J.uniform4fv(this.addr,Q),IJ($,Q)}}function UG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(zJ($,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),IJ($,Q)}else{if(zJ($,W))return;WK.set(W),J.uniformMatrix2fv(this.addr,!1,WK),IJ($,W)}}function GG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(zJ($,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),IJ($,Q)}else{if(zJ($,W))return;$K.set(W),J.uniformMatrix3fv(this.addr,!1,$K),IJ($,W)}}function NG(J,Q){let $=this.cache,W=Q.elements;if(W===void 0){if(zJ($,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),IJ($,Q)}else{if(zJ($,W))return;QK.set(W),J.uniformMatrix4fv(this.addr,!1,QK),IJ($,W)}}function EG(J,Q){let $=this.cache;if(Q=Number(Q),$[0]===Q)return;J.uniform1i(this.addr,Q),$[0]=Q}function qG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(zJ($,Q))return;J.uniform2iv(this.addr,Q),IJ($,Q)}}function FG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(zJ($,Q))return;J.uniform3iv(this.addr,Q),IJ($,Q)}}function DG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(zJ($,Q))return;J.uniform4iv(this.addr,Q),IJ($,Q)}}function OG(J,Q){let $=this.cache;if($[0]===Q)return;J.uniform1ui(this.addr,Q),$[0]=Q}function RG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),$[0]=Q.x,$[1]=Q.y}else{if(zJ($,Q))return;J.uniform2uiv(this.addr,Q),IJ($,Q)}}function MG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z}else{if(zJ($,Q))return;J.uniform3uiv(this.addr,Q),IJ($,Q)}}function kG(J,Q){let $=this.cache;if(Q.x!==void 0){if($[0]!==Q.x||$[1]!==Q.y||$[2]!==Q.z||$[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),$[0]=Q.x,$[1]=Q.y,$[2]=Q.z,$[3]=Q.w}else{if(zJ($,Q))return;J.uniform4uiv(this.addr,Q),IJ($,Q)}}function B6(J){if(J.version===0)J.compareFunction=$$,J.needsUpdate=!0;return J}function LG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_2D_SHADOW)K=B6(BK);else K=VK;$.setTexture2D(Q||K,Z)}function VG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture3D(Q||AK,Z)}function BG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;let K;if(this.type===J.SAMPLER_CUBE_SHADOW)K=B6(zK);else K=PK;$.setTextureCube(Q||K,Z)}function zG(J,Q,$){let W=this.cache,Z=$.allocateTextureUnit();if(W[0]!==Z)J.uniform1i(this.addr,Z),W[0]=Z;$.setTexture2DArray(Q||IK,Z)}function IG(J){switch(J){case 5126:return KG;case 35664:return HG;case 35665:return YG;case 35666:return XG;case 35674:return UG;case 35675:return GG;case 35676:return NG;case 5124:case 35670:return EG;case 35667:case 35671:return qG;case 35668:case 35672:return FG;case 35669:case 35673:return DG;case 5125:return OG;case 36294:return RG;case 36295:return MG;case 36296:return kG;case 35678:case 36198:case 36298:case 36306:case 35682:return LG;case 35679:case 36299:case 36307:return VG;case 35680:case 36300:case 36308:case 36293:return BG;case 36289:case 36303:case 36311:case 36292:return zG}}function AG(J,Q){J.uniform1fv(this.addr,Q)}function PG(J,Q){let $=w8(Q,this.size,2);J.uniform2fv(this.addr,$)}function _G(J,Q){let $=w8(Q,this.size,3);J.uniform3fv(this.addr,$)}function CG(J,Q){let $=w8(Q,this.size,4);J.uniform4fv(this.addr,$)}function wG(J,Q){let $=w8(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,$)}function TG(J,Q){let $=w8(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,$)}function SG(J,Q){let $=w8(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,$)}function jG(J,Q){J.uniform1iv(this.addr,Q)}function yG(J,Q){J.uniform2iv(this.addr,Q)}function vG(J,Q){J.uniform3iv(this.addr,Q)}function fG(J,Q){J.uniform4iv(this.addr,Q)}function hG(J,Q){J.uniform1uiv(this.addr,Q)}function bG(J,Q){J.uniform2uiv(this.addr,Q)}function xG(J,Q){J.uniform3uiv(this.addr,Q)}function gG(J,Q){J.uniform4uiv(this.addr,Q)}function pG(J,Q,$){let W=this.cache,Z=Q.length,K=V6($,Z);if(!zJ(W,K))J.uniform1iv(this.addr,K),IJ(W,K);let H;if(this.type===J.SAMPLER_2D_SHADOW)H=B6(BK);else H=VK;for(let Y=0;Y!==Z;++Y)$.setTexture2D(Q[Y]||H,K[Y])}function mG(J,Q,$){let W=this.cache,Z=Q.length,K=V6($,Z);if(!zJ(W,K))J.uniform1iv(this.addr,K),IJ(W,K);for(let H=0;H!==Z;++H)$.setTexture3D(Q[H]||AK,K[H])}function lG(J,Q,$){let W=this.cache,Z=Q.length,K=V6($,Z);if(!zJ(W,K))J.uniform1iv(this.addr,K),IJ(W,K);let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=B6(zK);else H=PK;for(let Y=0;Y!==Z;++Y)$.setTextureCube(Q[Y]||H,K[Y])}function dG(J,Q,$){let W=this.cache,Z=Q.length,K=V6($,Z);if(!zJ(W,K))J.uniform1iv(this.addr,K),IJ(W,K);for(let H=0;H!==Z;++H)$.setTexture2DArray(Q[H]||IK,K[H])}function uG(J){switch(J){case 5126:return AG;case 35664:return PG;case 35665:return _G;case 35666:return CG;case 35674:return wG;case 35675:return TG;case 35676:return SG;case 5124:case 35670:return jG;case 35667:case 35671:return yG;case 35668:case 35672:return vG;case 35669:case 35673:return fG;case 5125:return hG;case 36294:return bG;case 36295:return xG;case 36296:return gG;case 35678:case 36198:case 36298:case 36306:case 35682:return pG;case 35679:case 36299:case 36307:return mG;case 35680:case 36300:case 36308:case 36293:return lG;case 36289:case 36303:case 36311:case 36292:return dG}}class _K{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.setValue=IG(Q.type)}}class CK{constructor(J,Q,$){this.id=J,this.addr=$,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=uG(Q.type)}}class wK{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,$){let W=this.seq;for(let Z=0,K=W.length;Z!==K;++Z){let H=W[Z];H.setValue(J,Q[H.id],$)}}}var u$=/(\w+)(\])?(\[|\.)?/g;function ZK(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function cG(J,Q,$){let W=J.name,Z=W.length;u$.lastIndex=0;while(!0){let K=u$.exec(W),H=u$.lastIndex,Y=K[1],X=K[2]==="]",U=K[3];if(X)Y=Y|0;if(U===void 0||U==="["&&H+2===Z){ZK($,U===void 0?new _K(Y,J,Q):new CK(Y,J,Q));break}else{let q=$.map[Y];if(q===void 0)q=new wK(Y),ZK($,q);$=q}}}class Q7{constructor(J,Q){this.seq=[],this.map={};let $=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let K=0;K<$;++K){let H=J.getActiveUniform(Q,K),Y=J.getUniformLocation(Q,H.name);cG(H,Y,this)}let W=[],Z=[];for(let K of this.seq)if(K.type===J.SAMPLER_2D_SHADOW||K.type===J.SAMPLER_CUBE_SHADOW||K.type===J.SAMPLER_2D_ARRAY_SHADOW)W.push(K);else Z.push(K);if(W.length>0)this.seq=W.concat(Z)}setValue(J,Q,$,W){let Z=this.map[Q];if(Z!==void 0)Z.setValue(J,$,W)}setOptional(J,Q,$){let W=Q[$];if(W!==void 0)this.setValue(J,$,W)}static upload(J,Q,$,W){for(let Z=0,K=Q.length;Z!==K;++Z){let H=Q[Z],Y=$[H.id];if(Y.needsUpdate!==!1)H.setValue(J,Y.value,W)}}static seqWithValue(J,Q){let $=[];for(let W=0,Z=J.length;W!==Z;++W){let K=J[W];if(K.id in Q)$.push(K)}return $}}function KK(J,Q,$){let W=J.createShader(Q);return J.shaderSource(W,$),J.compileShader(W),W}var nG=37297,sG=0;function iG(J,Q){let $=J.split(`
`),W=[],Z=Math.max(Q-6,0),K=Math.min(Q+6,$.length);for(let H=Z;H<K;H++){let Y=H+1;W.push(`${Y===Q?">":" "} ${Y}: ${$[H]}`)}return W.join(`
`)}var HK=new l0;function oG(J){JJ._getMatrix(HK,JJ.workingColorSpace,J);let Q=`mat3( ${HK.elements.map(($)=>$.toFixed(4))} )`;switch(JJ.getTransfer(J)){case eQ:return[Q,"LinearTransferOETF"];case GJ:return[Q,"sRGBTransferOETF"];default:return g0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function YK(J,Q,$){let W=J.getShaderParameter(Q,J.COMPILE_STATUS),K=(J.getShaderInfoLog(Q)||"").trim();if(W&&K==="")return"";let H=/ERROR: 0:(\d+)/.exec(K);if(H){let Y=parseInt(H[1]);return $.toUpperCase()+`

`+K+`

`+iG(J.getShaderSource(Q),Y)}else return K}function aG(J,Q){let $=oG(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${$[1]}( vec4( ${$[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rG={[HQ]:"Linear",[YQ]:"Reinhard",[XQ]:"Cineon",[f7]:"ACESFilmic",[GQ]:"AgX",[NQ]:"Neutral",[UQ]:"Custom"};function tG(J,Q){let $=rG[Q];if($===void 0)return g0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+$+"ToneMapping( color ); }"}var R6=new v;function eG(){JJ.getLuminanceCoefficients(R6);let J=R6.x.toFixed(4),Q=R6.y.toFixed(4),$=R6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${$} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function JN(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(J7).join(`
`)}function QN(J){let Q=[];for(let $ in J){let W=J[$];if(W===!1)continue;Q.push("#define "+$+" "+W)}return Q.join(`
`)}function $N(J,Q){let $={},W=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let Z=0;Z<W;Z++){let K=J.getActiveAttrib(Q,Z),H=K.name,Y=1;if(K.type===J.FLOAT_MAT2)Y=2;if(K.type===J.FLOAT_MAT3)Y=3;if(K.type===J.FLOAT_MAT4)Y=4;$[H]={type:K.type,location:J.getAttribLocation(Q,H),locationSize:Y}}return $}function J7(J){return J!==""}function XK(J,Q){let $=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,$).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function UK(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var WN=/^[ \t]*#include +<([\w\d./]+)>/gm;function n$(J){return J.replace(WN,ZN)}function ZN(J,Q){let $=s0[Q];if($===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return n$($)}var KN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function GK(J){return J.replace(KN,HN)}function HN(J,Q,$,W){let Z="";for(let K=parseInt(Q);K<parseInt($);K++)Z+=W.replace(/\[\s*i\s*\]/g,"[ "+K+" ]").replace(/UNROLLED_LOOP_INDEX/g,K);return Z}function NK(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var YN={[V8]:"SHADOWMAP_TYPE_PCF",[B8]:"SHADOWMAP_TYPE_VSM"};function XN(J){return YN[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var UN={[T9]:"ENVMAP_MODE_REFRACTION"};function GN(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return UN[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NN={[DZ]:"ENVMAP_BLENDING_MULTIPLY",[OZ]:"ENVMAP_BLENDING_MIX",[RZ]:"ENVMAP_BLENDING_ADD"};function EN(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return NN[J.combine]||"ENVMAP_BLENDING_NONE"}function qN(J,Q,$,W){let Z=J.getContext(),K=$.defines,H=$.vertexShader,Y=$.fragmentShader,X=XN($),U=$.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",E=GN($),q=EN($),N=JN($),O=QN(K),M=Z.createProgram(),I,D,F=$.glslVersion?"#version "+$.glslVersion+`
`:"";if($.isRawShaderMaterial){if(I=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(J7).join(`
`),I.length>0)I+=`
`;if(D=["#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O].filter(J7).join(`
`),D.length>0)D+=`
`}else I=[NK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",$.batching?"#define USE_BATCHING":"",$.batchingColor?"#define USE_BATCHING_COLOR":"",$.instancing?"#define USE_INSTANCING":"",$.instancingColor?"#define USE_INSTANCING_COLOR":"",$.instancingMorph?"#define USE_INSTANCING_MORPH":"",$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.map?"#define USE_MAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+E:"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.displacementMap?"#define USE_DISPLACEMENTMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.mapUv?"#define MAP_UV "+$.mapUv:"",$.alphaMapUv?"#define ALPHAMAP_UV "+$.alphaMapUv:"",$.lightMapUv?"#define LIGHTMAP_UV "+$.lightMapUv:"",$.aoMapUv?"#define AOMAP_UV "+$.aoMapUv:"",$.emissiveMapUv?"#define EMISSIVEMAP_UV "+$.emissiveMapUv:"",$.bumpMapUv?"#define BUMPMAP_UV "+$.bumpMapUv:"",$.normalMapUv?"#define NORMALMAP_UV "+$.normalMapUv:"",$.displacementMapUv?"#define DISPLACEMENTMAP_UV "+$.displacementMapUv:"",$.metalnessMapUv?"#define METALNESSMAP_UV "+$.metalnessMapUv:"",$.roughnessMapUv?"#define ROUGHNESSMAP_UV "+$.roughnessMapUv:"",$.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+$.anisotropyMapUv:"",$.clearcoatMapUv?"#define CLEARCOATMAP_UV "+$.clearcoatMapUv:"",$.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+$.clearcoatNormalMapUv:"",$.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+$.clearcoatRoughnessMapUv:"",$.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+$.diffuseRoughnessMapUv:"",$.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+$.iridescenceMapUv:"",$.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+$.iridescenceThicknessMapUv:"",$.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+$.sheenColorMapUv:"",$.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+$.sheenRoughnessMapUv:"",$.specularMapUv?"#define SPECULARMAP_UV "+$.specularMapUv:"",$.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+$.specularColorMapUv:"",$.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+$.specularIntensityMapUv:"",$.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+$.transmissionMapUv:"",$.thicknessMapUv?"#define THICKNESSMAP_UV "+$.thicknessMapUv:"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexNormals?"#define HAS_NORMAL":"",$.vertexColors?"#define USE_COLOR":"",$.vertexAlphas?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.flatShading?"#define FLAT_SHADED":"",$.skinning?"#define USE_SKINNING":"",$.morphTargets?"#define USE_MORPHTARGETS":"",$.morphNormals&&$.flatShading===!1?"#define USE_MORPHNORMALS":"",$.morphColors?"#define USE_MORPHCOLORS":"",$.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+$.morphTextureStride:"",$.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+$.morphTargetsCount:"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.sizeAttenuation?"#define USE_SIZEATTENUATION":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(J7).join(`
`),D=[NK($),"#define SHADER_TYPE "+$.shaderType,"#define SHADER_NAME "+$.shaderName,O,$.useFog&&$.fog?"#define USE_FOG":"",$.useFog&&$.fogExp2?"#define FOG_EXP2":"",$.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",$.map?"#define USE_MAP":"",$.matcap?"#define USE_MATCAP":"",$.envMap?"#define USE_ENVMAP":"",$.envMap?"#define "+U:"",$.envMap?"#define "+E:"",$.envMap?"#define "+q:"",$.envMapPMREM?"#define ENVMAP_MAX_LOD "+$.envMapMaxLod+".0":"",$.envMapPMREM?"#define ENVMAP_SIZE "+$.envMapSize+".0":"",$.lightMap?"#define USE_LIGHTMAP":"",$.aoMap?"#define USE_AOMAP":"",$.bumpMap?"#define USE_BUMPMAP":"",$.normalMap?"#define USE_NORMALMAP":"",$.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",$.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",$.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",$.emissiveMap?"#define USE_EMISSIVEMAP":"",$.anisotropy?"#define USE_ANISOTROPY":"",$.anisotropyMap?"#define USE_ANISOTROPYMAP":"",$.clearcoat?"#define USE_CLEARCOAT":"",$.clearcoatMap?"#define USE_CLEARCOATMAP":"",$.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",$.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",$.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",$.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",$.dispersion?"#define USE_DISPERSION":"",$.retroreflection?"#define USE_RETROREFLECTION":"",$.iridescence?"#define USE_IRIDESCENCE":"",$.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",$.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",$.specularMap?"#define USE_SPECULARMAP":"",$.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",$.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",$.roughnessMap?"#define USE_ROUGHNESSMAP":"",$.metalnessMap?"#define USE_METALNESSMAP":"",$.alphaMap?"#define USE_ALPHAMAP":"",$.alphaTest?"#define USE_ALPHATEST":"",$.alphaHash?"#define USE_ALPHAHASH":"",$.sheen?"#define USE_SHEEN":"",$.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",$.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",$.transmission?"#define USE_TRANSMISSION":"",$.transmissionMap?"#define USE_TRANSMISSIONMAP":"",$.thicknessMap?"#define USE_THICKNESSMAP":"",$.vertexTangents&&$.flatShading===!1?"#define USE_TANGENT":"",$.vertexColors||$.instancingColor?"#define USE_COLOR":"",$.vertexAlphas||$.batchingColor?"#define USE_COLOR_ALPHA":"",$.vertexUv1s?"#define USE_UV1":"",$.vertexUv2s?"#define USE_UV2":"",$.vertexUv3s?"#define USE_UV3":"",$.pointsUvs?"#define USE_POINTS_UV":"",$.gradientMap?"#define USE_GRADIENTMAP":"",$.flatShading?"#define FLAT_SHADED":"",$.doubleSided?"#define DOUBLE_SIDED":"",$.flipSided?"#define FLIP_SIDED":"",$.shadowMapEnabled?"#define USE_SHADOWMAP":"",$.shadowMapEnabled?"#define "+X:"",$.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",$.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",$.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",$.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",$.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",$.toneMapping!==Y9?"#define TONE_MAPPING":"",$.toneMapping!==Y9?s0.tonemapping_pars_fragment:"",$.toneMapping!==Y9?tG("toneMapping",$.toneMapping):"",$.dithering?"#define DITHERING":"",$.opaque?"#define OPAQUE":"",s0.colorspace_pars_fragment,aG("linearToOutputTexel",$.outputColorSpace),eG(),$.useDepthPacking?"#define DEPTH_PACKING "+$.depthPacking:"",`
`].filter(J7).join(`
`);if(H=n$(H),H=XK(H,$),H=UK(H,$),Y=n$(Y),Y=XK(Y,$),Y=UK(Y,$),H=GK(H),Y=GK(Y),$.isRawShaderMaterial!==!0)F=`#version 300 es
`,I=[N,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,D=["#define varying in",$.glslVersion===W$?"":"layout(location = 0) out highp vec4 pc_fragColor;",$.glslVersion===W$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D;let z=F+I+H,B=F+D+Y,V=KK(Z,Z.VERTEX_SHADER,z),_=KK(Z,Z.FRAGMENT_SHADER,B);if(Z.attachShader(M,V),Z.attachShader(M,_),$.index0AttributeName!==void 0)Z.bindAttribLocation(M,0,$.index0AttributeName);else if($.hasPositionAttribute===!0)Z.bindAttribLocation(M,0,"position");Z.linkProgram(M);function P(y){if(J.debug.checkShaderErrors){let j=Z.getProgramInfoLog(M)||"",m=Z.getShaderInfoLog(V)||"",h=Z.getShaderInfoLog(_)||"",f=j.trim(),u=m.trim(),o=h.trim(),g=!0,t=!0;if(Z.getProgramParameter(M,Z.LINK_STATUS)===!1)if(g=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(Z,M,V,_);else{let c=YK(Z,V,"vertex"),i=YK(Z,_,"fragment");x0("WebGLProgram: Shader Error "+Z.getError()+" - VALIDATE_STATUS "+Z.getProgramParameter(M,Z.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+f+`
`+c+`
`+i)}else if(f!=="")g0("WebGLProgram: Program Info Log:",f);else if(u===""||o==="")t=!1;if(t)y.diagnostics={runnable:g,programLog:f,vertexShader:{log:u,prefix:I},fragmentShader:{log:o,prefix:D}}}Z.deleteShader(V),Z.deleteShader(_),G=new Q7(Z,M),L=$N(Z,M)}let G;this.getUniforms=function(){if(G===void 0)P(this);return G};let L;this.getAttributes=function(){if(L===void 0)P(this);return L};let C=$.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(C===!1)C=Z.getProgramParameter(M,nG);return C},this.destroy=function(){W.releaseStatesOfProgram(this),Z.deleteProgram(M),this.program=void 0},this.type=$.shaderType,this.name=$.shaderName,this.id=sG++,this.cacheKey=Q,this.usedTimes=1,this.program=M,this.vertexShader=V,this.fragmentShader=_,this}var FN=0;class TK{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,$){let W=this._getShaderCacheForMaterial(J);if(W.has(Q)===!1)W.add(Q),Q.usedTimes++;if(W.has($)===!1)W.add($),$.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let $ of Q)if($.usedTimes--,$.usedTimes===0)this.shaderCache.delete($.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,$=Q.get(J);if($===void 0)$=new Set,Q.set(J,$);return $}_getShaderStage(J){let Q=this.shaderCache,$=Q.get(J);if($===void 0)$=new SK(J),Q.set(J,$);return $}}class SK{constructor(J){this.id=FN++,this.code=J,this.usedTimes=0}}function DN(J){return J===a9||J===l7||J===d7}function ON(J,Q,$,W,Z,K){let H=new n7,Y=new TK,X=new Set,U=[],E=new Map,q=W.logarithmicDepthBuffer,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(G){if(X.add(G),G===0)return"uv";return`uv${G}`}function M(G,L,C,y,j,m){let h=y.fog,f=j.geometry,u=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?y.environment:null,o=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,g=Q.get(G.envMap||u,o),t=N[G.type],c=W.precision;if(G.precision!==null){if(c=W.getMaxPrecision(G.precision),c!==G.precision)g0("WebGLProgram.getParameters:",G.precision,"not supported, using",c,"instead.")}let i=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,I0=i!==void 0?i.length:0,k0=0;if(f.morphAttributes.position!==void 0)k0=1;if(f.morphAttributes.normal!==void 0)k0=2;if(f.morphAttributes.color!==void 0)k0=3;let a,$0,A0,j0;if(t){let D0=N9[t];a=D0.vertexShader,$0=D0.fragmentShader}else{a=G.vertexShader,$0=G.fragmentShader;let D0=Y.getVertexShaderStage(G),o0=Y.getFragmentShaderStage(G);Y.update(G,D0,o0),A0=D0.id,j0=o0.id}let S0=J.getRenderTarget(),L0=J.state.buffers.depth.getReversed(),$J=j.isInstancedMesh===!0,n0=j.isBatchedMesh===!0,h0=!!G.map,QJ=!!G.matcap,e=!!g,Z0=e&&g.isPMREMTexture===!0,H0=!!G.aoMap,V0=!!G.lightMap,B0=!!G.bumpMap&&G.wireframe===!1,y0=!!G.normalMap,T0=!!G.displacementMap,a0=!!G.emissiveMap,i0=!!G.metalnessMap,ZJ=!!G.roughnessMap,S=G.anisotropy>0,LJ=G.clearcoat>0,d0=G.diffuseRoughness>0,RJ=G.dispersion>0,G0=G.retroreflectivity>0,HJ=G.iridescence>0,b0=G.sheen>0,m0=G.transmission>0,VJ=S&&!!G.anisotropyMap,A=LJ&&!!G.clearcoatMap,R=LJ&&!!G.clearcoatNormalMap,b=LJ&&!!G.clearcoatRoughnessMap,Q0=d0&&!!G.diffuseRoughnessMap,r=HJ&&!!G.iridescenceMap,K0=HJ&&!!G.iridescenceThicknessMap,N0=b0&&!!G.sheenColorMap,d=b0&&!!G.sheenRoughnessMap,s=!!G.specularMap,X0=!!G.specularColorMap,v0=!!G.specularIntensityMap,w=m0&&!!G.transmissionMap,n=m0&&!!G.thicknessMap,J0=!!G.gradientMap,W0=!!G.alphaMap,F0=G.alphaTest>0,R0=!!G.alphaHash,z0=!!G.extensions,Y0=Y9;if(G.toneMapped){if(S0===null||S0.isXRRenderTarget===!0)Y0=J.toneMapping}let u0=Z0?g.isCompressedCubeTexture?g.image[0].mipmaps:g.mipmaps:null,w0={shaderID:t,shaderType:G.type,shaderName:G.name,vertexShader:a,fragmentShader:$0,defines:G.defines,customVertexShaderID:A0,customFragmentShaderID:j0,isRawShaderMaterial:G.isRawShaderMaterial===!0,glslVersion:G.glslVersion,precision:c,batching:n0,batchingColor:n0&&j._colorsTexture!==null,instancing:$J,instancingColor:$J&&j.instanceColor!==null,instancingMorph:$J&&j.morphTexture!==null,outputColorSpace:S0===null?J.outputColorSpace:S0.isXRRenderTarget===!0?S0.texture.colorSpace:JJ.workingColorSpace,alphaToCoverage:!!G.alphaToCoverage,map:h0,matcap:QJ,envMap:e,envMapMode:e&&g.mapping,envMapPMREM:Z0,envMapMaxLod:Z0?u0.length-1:null,envMapSize:Z0?u0[0].width:null,aoMap:H0,lightMap:V0,bumpMap:B0,normalMap:y0,displacementMap:T0,emissiveMap:a0,normalMapObjectSpace:y0&&G.normalMapType===_Z,normalMapTangentSpace:y0&&G.normalMapType===aQ,packedNormalMap:y0&&G.normalMapType===aQ&&DN(G.normalMap.format),metalnessMap:i0,roughnessMap:ZJ,anisotropy:S,anisotropyMap:VJ,clearcoat:LJ,clearcoatMap:A,clearcoatNormalMap:R,clearcoatRoughnessMap:b,diffuseRoughness:d0,diffuseRoughnessMap:Q0,dispersion:RJ,retroreflection:G0,iridescence:HJ,iridescenceMap:r,iridescenceThicknessMap:K0,sheen:b0,sheenColorMap:N0,sheenRoughnessMap:d,specularMap:s,specularColorMap:X0,specularIntensityMap:v0,transmission:m0,transmissionMap:w,thicknessMap:n,gradientMap:J0,opaque:G.transparent===!1&&G.blending===u8&&G.alphaToCoverage===!1,alphaMap:W0,alphaTest:F0,alphaHash:R0,combine:G.combine,mapUv:h0&&O(G.map.channel),aoMapUv:H0&&O(G.aoMap.channel),lightMapUv:V0&&O(G.lightMap.channel),bumpMapUv:B0&&O(G.bumpMap.channel),normalMapUv:y0&&O(G.normalMap.channel),displacementMapUv:T0&&O(G.displacementMap.channel),emissiveMapUv:a0&&O(G.emissiveMap.channel),metalnessMapUv:i0&&O(G.metalnessMap.channel),roughnessMapUv:ZJ&&O(G.roughnessMap.channel),anisotropyMapUv:VJ&&O(G.anisotropyMap.channel),clearcoatMapUv:A&&O(G.clearcoatMap.channel),clearcoatNormalMapUv:R&&O(G.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&O(G.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q0&&O(G.diffuseRoughnessMap.channel),iridescenceMapUv:r&&O(G.iridescenceMap.channel),iridescenceThicknessMapUv:K0&&O(G.iridescenceThicknessMap.channel),sheenColorMapUv:N0&&O(G.sheenColorMap.channel),sheenRoughnessMapUv:d&&O(G.sheenRoughnessMap.channel),specularMapUv:s&&O(G.specularMap.channel),specularColorMapUv:X0&&O(G.specularColorMap.channel),specularIntensityMapUv:v0&&O(G.specularIntensityMap.channel),transmissionMapUv:w&&O(G.transmissionMap.channel),thicknessMapUv:n&&O(G.thicknessMap.channel),alphaMapUv:W0&&O(G.alphaMap.channel),vertexTangents:!!f.attributes.tangent&&(y0||S),vertexNormals:!!f.attributes.normal,vertexColors:G.vertexColors,vertexAlphas:G.vertexColors===!0&&!!f.attributes.color&&f.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!f.attributes.uv&&(h0||W0),fog:!!h,useFog:G.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:G.wireframe===!1&&(G.flatShading===!0||f.attributes.normal===void 0&&y0===!1&&(G.isMeshLambertMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isMeshPhysicalMaterial)),sizeAttenuation:G.sizeAttenuation===!0,logarithmicDepthBuffer:q,reversedDepthBuffer:L0,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:f.attributes.position!==void 0,morphTargets:f.morphAttributes.position!==void 0,morphNormals:f.morphAttributes.normal!==void 0,morphColors:f.morphAttributes.color!==void 0,morphTargetsCount:I0,morphTextureStride:k0,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbeGrids:m.filter((D0)=>D0.texture!==null).length,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:G.dithering,shadowMapEnabled:J.shadowMap.enabled&&C.length>0,shadowMapType:J.shadowMap.type,toneMapping:Y0,decodeVideoTexture:h0&&G.map.isVideoTexture===!0&&JJ.getTransfer(G.map.colorSpace)===GJ,decodeVideoTextureEmissive:a0&&G.emissiveMap.isVideoTexture===!0&&JJ.getTransfer(G.emissiveMap.colorSpace)===GJ,premultipliedAlpha:G.premultipliedAlpha,doubleSided:G.side===eJ,flipSided:G.side===vJ,useDepthPacking:G.depthPacking>=0,depthPacking:G.depthPacking||0,index0AttributeName:G.index0AttributeName,extensionClipCullDistance:z0&&G.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z0&&G.extensions.multiDraw===!0||n0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:G.customProgramCacheKey()};return w0.vertexUv1s=X.has(1),w0.vertexUv2s=X.has(2),w0.vertexUv3s=X.has(3),X.clear(),w0}function I(G){let L=[];if(G.shaderID)L.push(G.shaderID);else L.push(G.customVertexShaderID),L.push(G.customFragmentShaderID);if(G.defines!==void 0)for(let C in G.defines)L.push(C),L.push(G.defines[C]);if(G.isRawShaderMaterial===!1)D(L,G),F(L,G);return L.push(G.customProgramCacheKey),L.join()}function D(G,L){G.push(L.precision),G.push(L.outputColorSpace),G.push(L.envMapMode),G.push(L.envMapPMREM),G.push(L.envMapMaxLod),G.push(L.envMapSize),G.push(L.mapUv),G.push(L.alphaMapUv),G.push(L.lightMapUv),G.push(L.aoMapUv),G.push(L.bumpMapUv),G.push(L.normalMapUv),G.push(L.displacementMapUv),G.push(L.emissiveMapUv),G.push(L.metalnessMapUv),G.push(L.roughnessMapUv),G.push(L.anisotropyMapUv),G.push(L.clearcoatMapUv),G.push(L.clearcoatNormalMapUv),G.push(L.clearcoatRoughnessMapUv),G.push(L.diffuseRoughnessMapUv),G.push(L.iridescenceMapUv),G.push(L.iridescenceThicknessMapUv),G.push(L.sheenColorMapUv),G.push(L.sheenRoughnessMapUv),G.push(L.specularMapUv),G.push(L.specularColorMapUv),G.push(L.specularIntensityMapUv),G.push(L.transmissionMapUv),G.push(L.thicknessMapUv),G.push(L.combine),G.push(L.fogExp2),G.push(L.sizeAttenuation),G.push(L.morphTargetsCount),G.push(L.numSunLights),G.push(L.numDirLights),G.push(L.numPointLights),G.push(L.numSpotLights),G.push(L.numSpotLightMaps),G.push(L.numHemiLights),G.push(L.numRectAreaLights),G.push(L.numSunLightShadows),G.push(L.numDirLightShadows),G.push(L.numPointLightShadows),G.push(L.numSpotLightShadows),G.push(L.numSpotLightShadowsWithMaps),G.push(L.numLightProbeGrids),G.push(L.shadowMapType),G.push(L.toneMapping),G.push(L.numClippingPlanes),G.push(L.numClipIntersection),G.push(L.depthPacking)}function F(G,L){if(H.disableAll(),L.instancing)H.enable(0);if(L.instancingColor)H.enable(1);if(L.instancingMorph)H.enable(2);if(L.matcap)H.enable(3);if(L.envMap)H.enable(4);if(L.normalMapObjectSpace)H.enable(5);if(L.normalMapTangentSpace)H.enable(6);if(L.clearcoat)H.enable(7);if(L.iridescence)H.enable(8);if(L.alphaTest)H.enable(9);if(L.vertexColors)H.enable(10);if(L.vertexAlphas)H.enable(11);if(L.vertexUv1s)H.enable(12);if(L.vertexUv2s)H.enable(13);if(L.vertexUv3s)H.enable(14);if(L.vertexTangents)H.enable(15);if(L.anisotropy)H.enable(16);if(L.alphaHash)H.enable(17);if(L.batching)H.enable(18);if(L.dispersion)H.enable(19);if(L.retroreflection)H.enable(24);if(L.diffuseRoughness)H.enable(25);if(L.batchingColor)H.enable(20);if(L.gradientMap)H.enable(21);if(L.packedNormalMap)H.enable(22);if(L.vertexNormals)H.enable(23);if(G.push(H.mask),H.disableAll(),L.fog)H.enable(0);if(L.useFog)H.enable(1);if(L.flatShading)H.enable(2);if(L.logarithmicDepthBuffer)H.enable(3);if(L.reversedDepthBuffer)H.enable(4);if(L.skinning)H.enable(5);if(L.morphTargets)H.enable(6);if(L.morphNormals)H.enable(7);if(L.morphColors)H.enable(8);if(L.premultipliedAlpha)H.enable(9);if(L.shadowMapEnabled)H.enable(10);if(L.doubleSided)H.enable(11);if(L.flipSided)H.enable(12);if(L.useDepthPacking)H.enable(13);if(L.dithering)H.enable(14);if(L.transmission)H.enable(15);if(L.sheen)H.enable(16);if(L.opaque)H.enable(17);if(L.pointsUvs)H.enable(18);if(L.decodeVideoTexture)H.enable(19);if(L.decodeVideoTextureEmissive)H.enable(20);if(L.alphaToCoverage)H.enable(21);if(L.numLightProbeGrids>0)H.enable(22);if(L.hasPositionAttribute)H.enable(23);G.push(H.mask)}function z(G){let L=N[G.type],C;if(L){let y=N9[L];C=dZ.clone(y.uniforms)}else C=G.uniforms;return C}function B(G,L){let C=E.get(L);if(C!==void 0)++C.usedTimes;else C=new qN(J,L,G,Z),U.push(C),E.set(L,C);return C}function V(G){if(--G.usedTimes===0){let L=U.indexOf(G);U[L]=U[U.length-1],U.pop(),E.delete(G.cacheKey),G.destroy()}}function _(G){Y.remove(G)}function P(){Y.dispose()}return{getParameters:M,getProgramCacheKey:I,getUniforms:z,acquireProgram:B,releaseProgram:V,releaseShaderCache:_,programs:U,dispose:P}}function RN(){let J=new WeakMap;function Q(H){return J.has(H)}function $(H){let Y=J.get(H);if(Y===void 0)Y={},J.set(H,Y);return Y}function W(H){J.delete(H)}function Z(H,Y,X){J.get(H)[Y]=X}function K(){J=new WeakMap}return{has:Q,get:$,remove:W,update:Z,dispose:K}}function MN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function EK(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function qK(){let J=[],Q=0,$=[],W=[],Z=[];function K(){Q=0,$.length=0,W.length=0,Z.length=0}function H(N){let O=0;if(N.isInstancedMesh)O+=2;if(N.isSkinnedMesh)O+=1;return O}function Y(N,O,M,I,D,F){let z=J[Q];if(z===void 0)z={id:N.id,object:N,geometry:O,material:M,materialVariant:H(N),groupOrder:I,renderOrder:N.renderOrder,z:D,group:F},J[Q]=z;else z.id=N.id,z.object=N,z.geometry=O,z.material=M,z.materialVariant=H(N),z.groupOrder=I,z.renderOrder=N.renderOrder,z.z=D,z.group=F;return Q++,z}function X(N,O,M,I,D,F,z){if(z.reversedDepth===!0)D=-D;let B=Y(N,O,M,I,D,F);if(M.transmission>0)W.push(B);else if(M.transparent===!0)Z.push(B);else $.push(B)}function U(N,O,M,I,D,F){let z=Y(N,O,M,I,D,F);if(M.transmission>0)W.unshift(z);else if(M.transparent===!0)Z.unshift(z);else $.unshift(z)}function E(N,O){if($.length>1)$.sort(N||MN);if(W.length>1)W.sort(O||EK);if(Z.length>1)Z.sort(O||EK)}function q(){for(let N=Q,O=J.length;N<O;N++){let M=J[N];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:$,transmissive:W,transparent:Z,init:K,push:X,unshift:U,finish:q,sort:E}}function kN(){let J=new WeakMap;function Q(W,Z){let K=J.get(W),H;if(K===void 0)H=new qK,J.set(W,[H]);else if(Z>=K.length)H=new qK,K.push(H);else H=K[Z];return H}function $(){J=new WeakMap}return{get:Q,dispose:$}}function LN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={direction:new v,color:new c0};break;case"SpotLight":$={position:new v,direction:new v,color:new c0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":$={position:new v,color:new c0,distance:0,decay:0};break;case"HemisphereLight":$={direction:new v,skyColor:new c0,groundColor:new c0};break;case"RectAreaLight":$={color:new c0,position:new v,halfWidth:new v,halfHeight:new v};break}return J[Q.id]=$,$}}}function VN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let $;switch(Q.type){case"SunLight":case"DirectionalLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0};break;case"SpotLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0};break;case"PointLight":$={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=$,$}}}var BN=0;function zN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function IN(J){let Q=new LN,$=VN(),W={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},Z=new v,K=new XJ,H=new XJ;function Y(U){let E=0,q=0,N=0,O=0,M=0,I=0,D=0,F=0,z=0,B=0,V=0,_=0,P=0,G=0,L=0,C=0;U.sort(zN);for(let j=0,m=U.length;j<m;j++){let h=U[j],f=h.color,u=h.intensity,o=h.distance,g=null;if(h.shadow&&h.shadow.map)if(h.shadow.map.texture.format===a9)g=h.shadow.map.texture;else g=h.shadow.map.depthTexture||h.shadow.map.texture;if(h.isAmbientLight)E+=f.r*u,q+=f.g*u,N+=f.b*u;else if(h.isSunLight){let t=Q.get(h);if(t.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let c=h.shadow,i=$.get(h);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize.copy(c.mapSize).multiply(c.getFrameExtents()),W.sunShadow[M]=i,W.sunShadowMap[M]=g;let I0=c.getViewportCount();for(let k0=0;k0<I0;k0++)W.sunShadowMatrix[I+k0]=c.getMatrix(k0),W.sunShadowCascade[I+k0]=c._cascadeData[k0];I+=I0,M++}W.sun[O]=t,O++}else if(h.isDirectionalLight){let t=Q.get(h);if(t.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let c=h.shadow,i=$.get(h);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize=c.mapSize,W.directionalShadow[D]=i,W.directionalShadowMap[D]=g,W.directionalShadowMatrix[D]=h.shadow.matrix,_++}W.directional[D]=t,D++}else if(h.isSpotLight){let t=Q.get(h);t.position.setFromMatrixPosition(h.matrixWorld),t.color.copy(f).multiplyScalar(u),t.distance=o,t.coneCos=Math.cos(h.angle),t.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),t.decay=h.decay,W.spot[z]=t;let c=h.shadow;if(h.map){if(W.spotLightMap[L]=h.map,L++,c.updateMatrices(h),h.castShadow)C++}if(W.spotLightMatrix[z]=c.matrix,h.castShadow){let i=$.get(h);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize=c.mapSize,W.spotShadow[z]=i,W.spotShadowMap[z]=g,G++}z++}else if(h.isRectAreaLight){let t=Q.get(h);t.color.copy(f).multiplyScalar(u),t.halfWidth.set(h.width*0.5,0,0),t.halfHeight.set(0,h.height*0.5,0),W.rectArea[B]=t,B++}else if(h.isPointLight){let t=Q.get(h);if(t.color.copy(h.color).multiplyScalar(h.intensity),t.distance=h.distance,t.decay=h.decay,h.castShadow){let c=h.shadow,i=$.get(h);i.shadowIntensity=c.intensity,i.shadowBias=c.bias,i.shadowNormalBias=c.normalBias,i.shadowRadius=c.radius,i.shadowMapSize=c.mapSize,i.shadowCameraNear=c.camera.near,i.shadowCameraFar=c.camera.far,W.pointShadow[F]=i,W.pointShadowMap[F]=g,W.pointShadowMatrix[F]=h.shadow.matrix,P++}W.point[F]=t,F++}else if(h.isHemisphereLight){let t=Q.get(h);t.skyColor.copy(h.color).multiplyScalar(u),t.groundColor.copy(h.groundColor).multiplyScalar(u),W.hemi[V]=t,V++}}if(B>0)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=O0.LTC_FLOAT_1,W.rectAreaLTC2=O0.LTC_FLOAT_2;else W.rectAreaLTC1=O0.LTC_HALF_1,W.rectAreaLTC2=O0.LTC_HALF_2;W.ambient[0]=E,W.ambient[1]=q,W.ambient[2]=N;let y=W.hash;if(y.sunLength!==O||y.directionalLength!==D||y.pointLength!==F||y.spotLength!==z||y.rectAreaLength!==B||y.hemiLength!==V||y.numSunShadows!==M||y.numDirectionalShadows!==_||y.numPointShadows!==P||y.numSpotShadows!==G||y.numSpotMaps!==L)W.sun.length=O,W.directional.length=D,W.spot.length=z,W.rectArea.length=B,W.point.length=F,W.hemi.length=V,W.sunShadow.length=M,W.sunShadowMap.length=M,W.sunShadowMatrix.length=I,W.sunShadowCascade.length=I,W.directionalShadow.length=_,W.directionalShadowMap.length=_,W.directionalShadowMatrix.length=_,W.pointShadow.length=P,W.pointShadowMap.length=P,W.pointShadowMatrix.length=P,W.spotShadow.length=G,W.spotShadowMap.length=G,W.spotLightMatrix.length=G+L-C,W.spotLightMap.length=L,W.numSpotLightShadowsWithMaps=C,y.sunLength=O,y.directionalLength=D,y.pointLength=F,y.spotLength=z,y.rectAreaLength=B,y.hemiLength=V,y.numSunShadows=M,y.numDirectionalShadows=_,y.numPointShadows=P,y.numSpotShadows=G,y.numSpotMaps=L,W.version=BN++}function X(U,E){let q=0,N=0,O=0,M=0,I=0,D=0,F=E.matrixWorldInverse;for(let z=0,B=U.length;z<B;z++){let V=U[z];if(V.isSunLight){let _=W.sun[q];_.direction.setFromMatrixPosition(V.matrixWorld),_.direction.transformDirection(F),q++}else if(V.isDirectionalLight){let _=W.directional[N];_.direction.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(V.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(F),N++}else if(V.isSpotLight){let _=W.spot[M];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(F),_.direction.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(V.target.matrixWorld),_.direction.sub(Z),_.direction.transformDirection(F),M++}else if(V.isRectAreaLight){let _=W.rectArea[I];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(F),H.identity(),K.copy(V.matrixWorld),K.premultiply(F),H.extractRotation(K),_.halfWidth.set(V.width*0.5,0,0),_.halfHeight.set(0,V.height*0.5,0),_.halfWidth.applyMatrix4(H),_.halfHeight.applyMatrix4(H),I++}else if(V.isPointLight){let _=W.point[O];_.position.setFromMatrixPosition(V.matrixWorld),_.position.applyMatrix4(F),O++}else if(V.isHemisphereLight){let _=W.hemi[D];_.direction.setFromMatrixPosition(V.matrixWorld),_.direction.transformDirection(F),D++}}}return{setup:Y,setupView:X,state:W}}function FK(J){let Q=new IN(J),$=[],W=[],Z=[];function K(q){E.camera=q,$.length=0,W.length=0,Z.length=0}function H(q){if(q.isLightProbeGrid)Z.push(q);else $.push(q)}function Y(q){W.push(q)}function X(){Q.setup($),Z.sort((q,N)=>q.priority-N.priority||q.id-N.id)}function U(q){Q.setupView($,q)}let E={lightsArray:$,shadowsArray:W,lightProbeGridArray:Z,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:K,state:E,setupLights:X,setupLightsView:U,pushLight:H,pushShadow:Y}}function AN(J){let Q=new WeakMap;function $(Z,K=0){let H=Q.get(Z),Y;if(H===void 0)Y=new FK(J),Q.set(Z,[Y]);else if(K>=H.length)Y=new FK(J),H.push(Y);else Y=H[K];return Y}function W(){Q=new WeakMap}return{get:$,dispose:W}}var PN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_N=`uniform sampler2D shadow_pass;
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
}`,CN=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],wN=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],DK=new XJ,e8=new v,c$=new v;function TN(J,Q,$){let W=new u9,Z=new U0,K=new U0,H=new qJ,Y=new A$,X=new P$,U={},E=$.maxTextureSize,q={[z8]:vJ,[vJ]:z8,[eJ]:eJ},N=new I9({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U0},radius:{value:4}},vertexShader:PN,fragmentShader:_N}),O=N.clone();O.defines.HORIZONTAL_PASS=1;let M=new gJ;M.setAttribute("position",new tJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let I=new uJ(M,N),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=V8;let F=this.type;this.render=function(P,G,L){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(P.length===0)return;if(this.type===mW)g0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=V8;let C=J.getRenderTarget(),y=J.getActiveCubeFace(),j=J.getActiveMipmapLevel(),m=J.state;if(m.setBlending(n9),m.buffers.depth.getReversed()===!0)m.buffers.color.setClear(0,0,0,0);else m.buffers.color.setClear(1,1,1,1);m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=F!==this.type;if(h)G.traverse(function(f){if(f.material)if(Array.isArray(f.material))f.material.forEach((u)=>u.needsUpdate=!0);else f.material.needsUpdate=!0});for(let f=0,u=P.length;f<u;f++){let o=P[f],g=o.shadow;if(g===void 0){g0("WebGLShadowMap:",o,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;Z.copy(g.mapSize);let t=g.getFrameExtents();if(Z.multiply(t),K.copy(g.mapSize),Z.x>E||Z.y>E){if(Z.x>E)K.x=Math.floor(E/t.x),Z.x=K.x*t.x,g.mapSize.x=K.x;if(Z.y>E)K.y=Math.floor(E/t.y),Z.y=K.y*t.y,g.mapSize.y=K.y}let c=J.state.buffers.depth.getReversed();if(g.camera._reversedDepth=c,g.map===null||h===!0){if(g.map!==null){if(g.map.depthTexture!==null)g.map.depthTexture.dispose(),g.map.depthTexture=null;g.map.dispose()}if(this.type===B8){if(o.isPointLight){g0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}g.map=new dJ(Z.x,Z.y,{format:a9,type:U9,minFilter:lJ,magFilter:lJ,generateMipmaps:!1}),g.map.texture.name=o.name+".shadowMap",g.map.depthTexture=new y9(Z.x,Z.y,X9),g.map.depthTexture.name=o.name+".shadowMapDepth",g.map.depthTexture.format=o9,g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=xJ,g.map.depthTexture.magFilter=xJ}else{if(o.isPointLight)g.map=new L6(Z.x),g.map.depthTexture=new J6(Z.x,S9);else g.map=new dJ(Z.x,Z.y),g.map.depthTexture=new y9(Z.x,Z.y,S9);if(g.map.depthTexture.name=o.name+".shadowMap",g.map.depthTexture.format=o9,this.type===V8)g.map.depthTexture.compareFunction=c?Q$:J$,g.map.depthTexture.minFilter=lJ,g.map.depthTexture.magFilter=lJ;else g.map.depthTexture.compareFunction=null,g.map.depthTexture.minFilter=xJ,g.map.depthTexture.magFilter=xJ}g.camera.updateProjectionMatrix()}if(g.map.isWebGLCubeRenderTarget!==!0&&(g.map.width!==Z.x||g.map.height!==Z.y))g.map.setSize(Z.x,Z.y);let i=g.map.isWebGLCubeRenderTarget?6:g.getViewportCount();if(o.isPointLight!==!0)g.updateMatrices(o,L);let I0=(g.camera.layers.mask&4294967294)!==0?g.camera.layers:L.layers;for(let k0=0;k0<i;k0++){let a=g.getCamera(k0);if(o.isPointLight){let{camera:$0,matrix:A0}=g,j0=o.distance||$0.far;if(j0!==$0.far)$0.far=j0,$0.updateProjectionMatrix();e8.setFromMatrixPosition(o.matrixWorld),$0.position.copy(e8),c$.copy($0.position),c$.add(CN[k0]),$0.up.copy(wN[k0]),$0.lookAt(c$),$0.updateMatrixWorld(),A0.makeTranslation(-e8.x,-e8.y,-e8.z),DK.multiplyMatrices($0.projectionMatrix,$0.matrixWorldInverse),g._frustum.setFromProjectionMatrix(DK,$0.coordinateSystem,$0.reversedDepth)}if(g.map.isWebGLCubeRenderTarget)J.setRenderTarget(g.map,k0),J.clear();else{if(k0===0)J.setRenderTarget(g.map),J.clear();let $0=g.getViewport(k0);H.set(K.x*$0.x,K.y*$0.y,K.x*$0.z,K.y*$0.w),m.viewport(H)}W=g.getFrustum(k0),V(G,L,a,o,I0,this.type)}if(g.isPointLightShadow!==!0&&this.type===B8)z(g,L);g.needsUpdate=!1}F=this.type,D.needsUpdate=!1,J.setRenderTarget(C,y,j)};function z(P,G){let L=Q.update(I);if(N.defines.VSM_SAMPLES!==P.blurSamples)N.defines.VSM_SAMPLES=P.blurSamples,O.defines.VSM_SAMPLES=P.blurSamples,N.needsUpdate=!0,O.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new dJ(Z.x,Z.y,{format:a9,type:U9});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);N.uniforms.shadow_pass.value=P.map.depthTexture,N.uniforms.resolution.value.set(P.map.width,P.map.height),N.uniforms.radius.value=P.radius,J.setRenderTarget(P.mapPass),J.clear(),J.renderBufferDirect(G,null,L,N,I,null),O.uniforms.shadow_pass.value=P.mapPass.texture,O.uniforms.resolution.value.set(P.map.width,P.map.height),O.uniforms.radius.value=P.radius,J.setRenderTarget(P.map),J.clear(),J.renderBufferDirect(G,null,L,O,I,null)}function B(P,G,L,C){let y=null,j=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(j!==void 0)y=j;else if(y=L.isPointLight===!0?X:Y,J.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let m=y.uuid,h=G.uuid,f=U[m];if(f===void 0)f={},U[m]=f;let u=f[h];if(u===void 0)u=y.clone(),f[h]=u,G.addEventListener("dispose",_);y=u}if(y.visible=G.visible,y.wireframe=G.wireframe,C===B8)y.side=G.shadowSide!==null?G.shadowSide:G.side;else y.side=G.shadowSide!==null?G.shadowSide:q[G.side];if(y.alphaMap=G.alphaMap,y.alphaTest=G.alphaToCoverage===!0?0.5:G.alphaTest,y.map=G.map,y.clipShadows=G.clipShadows,y.clippingPlanes=G.clippingPlanes,y.clipIntersection=G.clipIntersection,y.displacementMap=G.displacementMap,y.displacementScale=G.displacementScale,y.displacementBias=G.displacementBias,y.wireframeLinewidth=G.wireframeLinewidth,y.linewidth=G.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let m=J.properties.get(y);m.light=L}return y}function V(P,G,L,C,y,j){if(P.visible===!1)return;if(P.layers.test(y)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&j===B8)&&(!P.frustumCulled||P.intersectsFrustum(W))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);let f=Q.update(P),u=P.material;if(Array.isArray(u)){let o=f.groups;for(let g=0,t=o.length;g<t;g++){let c=o[g],i=u[c.materialIndex];if(i&&i.visible){let I0=B(P,i,C,j);P.onBeforeShadow(J,P,G,L,f,I0,c),J.renderBufferDirect(L,null,f,I0,P,c),P.onAfterShadow(J,P,G,L,f,I0,c)}}}else if(u.visible){let o=B(P,u,C,j);P.onBeforeShadow(J,P,G,L,f,o,null),J.renderBufferDirect(L,null,f,o,P,null),P.onAfterShadow(J,P,G,L,f,o,null)}}}let h=P.children;for(let f=0,u=h.length;f<u;f++)V(h[f],G,L,C,y,j)}function _(P){P.target.removeEventListener("dispose",_);for(let L in U){let C=U[L],y=P.target.uuid;if(y in C)C[y].dispose(),delete C[y]}}}function SN(J,Q){function $(){let w=!1,n=new qJ,J0=null,W0=new qJ(0,0,0,0);return{setMask:function(F0){if(J0!==F0&&!w)J.colorMask(F0,F0,F0,F0),J0=F0},setLocked:function(F0){w=F0},setClear:function(F0,R0,z0,Y0,u0){if(u0===!0)F0*=Y0,R0*=Y0,z0*=Y0;if(n.set(F0,R0,z0,Y0),W0.equals(n)===!1)J.clearColor(F0,R0,z0,Y0),W0.copy(n)},reset:function(){w=!1,J0=null,W0.set(-1,0,0,0)}}}function W(){let w=!1,n=!1,J0=null,W0=null,F0=null;return{setReversed:function(R0){if(n!==R0){let z0=Q.get("EXT_clip_control");if(R0)z0.clipControlEXT(z0.LOWER_LEFT_EXT,z0.ZERO_TO_ONE_EXT);else z0.clipControlEXT(z0.LOWER_LEFT_EXT,z0.NEGATIVE_ONE_TO_ONE_EXT);n=R0;let Y0=F0;F0=null,this.setClear(Y0)}},getReversed:function(){return n},setTest:function(R0){if(R0)L0(J.DEPTH_TEST);else $J(J.DEPTH_TEST)},setMask:function(R0){if(J0!==R0&&!w)J.depthMask(R0),J0=R0},setFunc:function(R0){if(n)R0=hZ[R0];if(W0!==R0){switch(R0){case XZ:J.depthFunc(J.NEVER);break;case UZ:J.depthFunc(J.ALWAYS);break;case GZ:J.depthFunc(J.LESS);break;case KQ:J.depthFunc(J.LEQUAL);break;case NZ:J.depthFunc(J.EQUAL);break;case EZ:J.depthFunc(J.GEQUAL);break;case qZ:J.depthFunc(J.GREATER);break;case FZ:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}W0=R0}},setLocked:function(R0){w=R0},setClear:function(R0){if(F0!==R0){if(F0=R0,n)R0=1-R0;J.clearDepth(R0)}},reset:function(){w=!1,J0=null,W0=null,F0=null,n=!1}}}function Z(){let w=!1,n=null,J0=null,W0=null,F0=null,R0=null,z0=null,Y0=null,u0=null;return{setTest:function(w0){if(!w)if(w0)L0(J.STENCIL_TEST);else $J(J.STENCIL_TEST)},setMask:function(w0){if(n!==w0&&!w)J.stencilMask(w0),n=w0},setFunc:function(w0,D0,o0){if(J0!==w0||W0!==D0||F0!==o0)J.stencilFunc(w0,D0,o0),J0=w0,W0=D0,F0=o0},setOp:function(w0,D0,o0){if(R0!==w0||z0!==D0||Y0!==o0)J.stencilOp(w0,D0,o0),R0=w0,z0=D0,Y0=o0},setLocked:function(w0){w=w0},setClear:function(w0){if(u0!==w0)J.clearStencil(w0),u0=w0},reset:function(){w=!1,n=null,J0=null,W0=null,F0=null,R0=null,z0=null,Y0=null,u0=null}}}let K=new $,H=new W,Y=new Z,X={},U=new WeakMap,E={},q={},N={},O=new WeakMap,M=[],I=null,D=!1,F=null,z=null,B=null,V=null,_=null,P=null,G=null,L=new c0(0,0,0),C=0,y=!1,j=null,m=null,h=null,f=null,u=null,o=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),g=!1,t=0,c=J.getParameter(J.VERSION);if(c.indexOf("WebGL")!==-1)t=parseFloat(/^WebGL (\d)/.exec(c)[1]),g=t>=1;else if(c.indexOf("OpenGL ES")!==-1)t=parseFloat(/^OpenGL ES (\d)/.exec(c)[1]),g=t>=2;let i=null,I0={},k0=J.getParameter(J.SCISSOR_BOX),a=J.getParameter(J.VIEWPORT),$0=new qJ().fromArray(k0),A0=new qJ().fromArray(a);function j0(w,n,J0,W0){let F0=new Uint8Array(4),R0=J.createTexture();J.bindTexture(w,R0),J.texParameteri(w,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(w,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let z0=0;z0<J0;z0++)if(w===J.TEXTURE_3D||w===J.TEXTURE_2D_ARRAY)J.texImage3D(n,0,J.RGBA,1,1,W0,0,J.RGBA,J.UNSIGNED_BYTE,F0);else J.texImage2D(n+z0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,F0);return R0}let S0={};S0[J.TEXTURE_2D]=j0(J.TEXTURE_2D,J.TEXTURE_2D,1),S0[J.TEXTURE_CUBE_MAP]=j0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),S0[J.TEXTURE_2D_ARRAY]=j0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),S0[J.TEXTURE_3D]=j0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),K.setClear(0,0,0,1),H.setClear(1),Y.setClear(0),L0(J.DEPTH_TEST),H.setFunc(KQ),y0(!1),T0(QQ),L0(J.CULL_FACE),V0(n9);function L0(w){if(E[w]!==!0)J.enable(w),E[w]=!0}function $J(w){if(E[w]!==!1)J.disable(w),E[w]=!1}function n0(w,n){if(w===J.FRAMEBUFFER){if(N[J.DRAW_FRAMEBUFFER]===n&&N[J.READ_FRAMEBUFFER]===n)return!1;return J.bindFramebuffer(J.FRAMEBUFFER,n),N[J.DRAW_FRAMEBUFFER]=n,N[J.READ_FRAMEBUFFER]=n,!0}if(N[w]===n)return!1;return J.bindFramebuffer(w,n),N[w]=n,!0}function h0(w){if(w===J.FRAMEBUFFER)w=J.DRAW_FRAMEBUFFER;return N[w]||null}function QJ(w,n){let J0=M,W0=!1;if(w){if(J0=O.get(n),J0===void 0)J0=[],O.set(n,J0);let F0=w.textures;if(J0.length!==F0.length||J0[0]!==J.COLOR_ATTACHMENT0){for(let R0=0,z0=F0.length;R0<z0;R0++)J0[R0]=J.COLOR_ATTACHMENT0+R0;J0.length=F0.length,W0=!0}}else if(J0[0]!==J.BACK)J0[0]=J.BACK,W0=!0;if(W0)J.drawBuffers(J0)}function e(w){if(I!==w)return J.useProgram(w),I=w,!0;return!1}let Z0={[I8]:J.FUNC_ADD,[dW]:J.FUNC_SUBTRACT,[uW]:J.FUNC_REVERSE_SUBTRACT};Z0[cW]=J.MIN,Z0[nW]=J.MAX;let H0={[sW]:J.ZERO,[iW]:J.ONE,[oW]:J.SRC_COLOR,[rW]:J.SRC_ALPHA,[WZ]:J.SRC_ALPHA_SATURATE,[QZ]:J.DST_COLOR,[eW]:J.DST_ALPHA,[aW]:J.ONE_MINUS_SRC_COLOR,[tW]:J.ONE_MINUS_SRC_ALPHA,[$Z]:J.ONE_MINUS_DST_COLOR,[JZ]:J.ONE_MINUS_DST_ALPHA,[ZZ]:J.CONSTANT_COLOR,[KZ]:J.ONE_MINUS_CONSTANT_COLOR,[HZ]:J.CONSTANT_ALPHA,[YZ]:J.ONE_MINUS_CONSTANT_ALPHA};function V0(w,n,J0,W0,F0,R0,z0,Y0,u0,w0){if(w===n9){if(D===!0)$J(J.BLEND),D=!1;return}if(D===!1)L0(J.BLEND),D=!0;if(w!==lW){if(w!==F||w0!==y){if(z!==I8||_!==I8)J.blendEquation(J.FUNC_ADD),z=I8,_=I8;if(w0)switch(w){case u8:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case $Q:J.blendFunc(J.ONE,J.ONE);break;case WQ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case ZQ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:x0("WebGLState: Invalid blending: ",w);break}else switch(w){case u8:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case $Q:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case WQ:x0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ZQ:x0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:x0("WebGLState: Invalid blending: ",w);break}B=null,V=null,P=null,G=null,L.set(0,0,0),C=0,F=w,y=w0}return}if(F0=F0||n,R0=R0||J0,z0=z0||W0,n!==z||F0!==_)J.blendEquationSeparate(Z0[n],Z0[F0]),z=n,_=F0;if(J0!==B||W0!==V||R0!==P||z0!==G)J.blendFuncSeparate(H0[J0],H0[W0],H0[R0],H0[z0]),B=J0,V=W0,P=R0,G=z0;if(Y0.equals(L)===!1||u0!==C)J.blendColor(Y0.r,Y0.g,Y0.b,u0),L.copy(Y0),C=u0;F=w,y=!1}function B0(w,n){w.side===eJ?$J(J.CULL_FACE):L0(J.CULL_FACE);let J0=w.side===vJ;if(n)J0=!J0;y0(J0),w.blending===u8&&w.transparent===!1?V0(n9):V0(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),H.setFunc(w.depthFunc),H.setTest(w.depthTest),H.setMask(w.depthWrite),K.setMask(w.colorWrite);let W0=w.stencilWrite;if(Y.setTest(W0),W0)Y.setMask(w.stencilWriteMask),Y.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),Y.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass);i0(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?L0(J.SAMPLE_ALPHA_TO_COVERAGE):$J(J.SAMPLE_ALPHA_TO_COVERAGE)}function y0(w){if(j!==w){if(w)J.frontFace(J.CW);else J.frontFace(J.CCW);j=w}}function T0(w){if(w!==gW){if(L0(J.CULL_FACE),w!==m)if(w===QQ)J.cullFace(J.BACK);else if(w===pW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else $J(J.CULL_FACE);m=w}function a0(w){if(w!==h){if(g)J.lineWidth(w);h=w}}function i0(w,n,J0){if(w){if(L0(J.POLYGON_OFFSET_FILL),f!==n||u!==J0){if(f=n,u=J0,H.getReversed())n=-n,J0=-J0;J.polygonOffset(n,J0)}}else $J(J.POLYGON_OFFSET_FILL)}function ZJ(w){if(w)L0(J.SCISSOR_TEST);else $J(J.SCISSOR_TEST)}function S(w){if(w===void 0)w=J.TEXTURE0+o-1;if(i!==w)J.activeTexture(w),i=w}function LJ(w,n,J0){if(J0===void 0)if(i===null)J0=J.TEXTURE0+o-1;else J0=i;let W0=I0[J0];if(W0===void 0)W0={type:void 0,texture:void 0},I0[J0]=W0;if(W0.type!==w||W0.texture!==n){if(i!==J0)J.activeTexture(J0),i=J0;J.bindTexture(w,n||S0[w]),W0.type=w,W0.texture=n}}function d0(){let w=I0[i];if(w!==void 0&&w.type!==void 0)J.bindTexture(w.type,null),w.type=void 0,w.texture=void 0}function RJ(){try{J.compressedTexImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function G0(){try{J.compressedTexImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function HJ(){try{J.texSubImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function b0(){try{J.texSubImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function m0(){try{J.compressedTexSubImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function VJ(){try{J.compressedTexSubImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function A(){try{J.texStorage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function R(){try{J.texStorage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function b(){try{J.texImage2D(...arguments)}catch(w){x0("WebGLState:",w)}}function Q0(){try{J.texImage3D(...arguments)}catch(w){x0("WebGLState:",w)}}function r(w){if(q[w]!==void 0)return q[w];else return J.getParameter(w)}function K0(w,n){if(q[w]!==n)J.pixelStorei(w,n),q[w]=n}function N0(w){if($0.equals(w)===!1)J.scissor(w.x,w.y,w.z,w.w),$0.copy(w)}function d(w){if(A0.equals(w)===!1)J.viewport(w.x,w.y,w.z,w.w),A0.copy(w)}function s(w,n){let J0=U.get(n);if(J0===void 0)J0=new WeakMap,U.set(n,J0);let W0=J0.get(w);if(W0===void 0)W0=J.getUniformBlockIndex(n,w.name),J.uniformBlockBinding(n,W0,W0),J0.set(w,W0)}function X0(w,n,J0){let F0=U.get(n).get(w);if(X[F0]!==J0)J.bindBufferBase(J.UNIFORM_BUFFER,F0,J0),X[F0]=J0}function v0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),H.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),E={},q={},i=null,I0={},N={},X={},O=new WeakMap,M=[],I=null,D=!1,F=null,z=null,B=null,V=null,_=null,P=null,G=null,L=new c0(0,0,0),C=0,y=!1,j=null,m=null,h=null,f=null,u=null,$0.set(0,0,J.canvas.width,J.canvas.height),A0.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),Y.reset()}return{buffers:{color:K,depth:H,stencil:Y},enable:L0,disable:$J,bindFramebuffer:n0,getBoundFramebuffer:h0,drawBuffers:QJ,useProgram:e,setBlending:V0,setMaterial:B0,setFlipSided:y0,setCullFace:T0,setLineWidth:a0,setPolygonOffset:i0,setScissorTest:ZJ,activeTexture:S,bindTexture:LJ,unbindTexture:d0,compressedTexImage2D:RJ,compressedTexImage3D:G0,texImage2D:b,texImage3D:Q0,pixelStorei:K0,getParameter:r,updateUBOMapping:s,uniformBlockBinding:X0,texStorage2D:A,texStorage3D:R,texSubImage2D:HJ,texSubImage3D:b0,compressedTexSubImage2D:m0,compressedTexSubImage3D:VJ,scissor:N0,viewport:d,reset:v0}}function jN(J,Q,$,W,Z,K,H){let Y=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new U0,E=new WeakMap,q=new Set,N,O=new WeakMap,M=new Set,I=new FinalizationRegistry((A)=>M.delete(A)),D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function F(A,R){return D?new OffscreenCanvas(A,R):p8("canvas")}function z(A,R,b){let Q0=1,r=VJ(A);if(r.width>b||r.height>b)Q0=b/Math.max(r.width,r.height);if(Q0<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K0=Math.floor(Q0*r.width),N0=Math.floor(Q0*r.height);if(N===void 0)N=F(K0,N0);let d=R?F(K0,N0):N;return d.width=K0,d.height=N0,d.getContext("2d").drawImage(A,0,0,K0,N0),g0("WebGLRenderer: Texture has been resized from ("+r.width+"x"+r.height+") to ("+K0+"x"+N0+")."),d}else{if("data"in A)g0("WebGLRenderer: Image in DataTexture is too big ("+r.width+"x"+r.height+").");return A}return A}function B(A){if(A.type===X9&&(Q.has("OES_texture_float_linear")===!1||Q.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function V(A){J.generateMipmap(A)}function _(A){if(A.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function P(A,R,b,Q0,r,K0=!1){if(A!==null){if(J[A]!==void 0)return J[A];g0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let N0;if(Q0){if(N0=Q.get("EXT_texture_norm16"),!N0)g0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let d=R;if(R===J.RED){if(b===J.FLOAT)d=J.R32F;if(b===J.HALF_FLOAT)d=J.R16F;if(b===J.UNSIGNED_BYTE)d=J.R8;if(b===J.UNSIGNED_SHORT&&N0)d=N0.R16_EXT;if(b===J.SHORT&&N0)d=N0.R16_SNORM_EXT}if(R===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)d=J.R8UI;if(b===J.UNSIGNED_SHORT)d=J.R16UI;if(b===J.UNSIGNED_INT)d=J.R32UI;if(b===J.BYTE)d=J.R8I;if(b===J.SHORT)d=J.R16I;if(b===J.INT)d=J.R32I}if(R===J.RG){if(b===J.FLOAT)d=J.RG32F;if(b===J.HALF_FLOAT)d=J.RG16F;if(b===J.UNSIGNED_BYTE)d=J.RG8;if(b===J.UNSIGNED_SHORT&&N0)d=N0.RG16_EXT;if(b===J.SHORT&&N0)d=N0.RG16_SNORM_EXT}if(R===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)d=J.RG8UI;if(b===J.UNSIGNED_SHORT)d=J.RG16UI;if(b===J.UNSIGNED_INT)d=J.RG32UI;if(b===J.BYTE)d=J.RG8I;if(b===J.SHORT)d=J.RG16I;if(b===J.INT)d=J.RG32I}if(R===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)d=J.RGB8UI;if(b===J.UNSIGNED_SHORT)d=J.RGB16UI;if(b===J.UNSIGNED_INT)d=J.RGB32UI;if(b===J.BYTE)d=J.RGB8I;if(b===J.SHORT)d=J.RGB16I;if(b===J.INT)d=J.RGB32I}if(R===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)d=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)d=J.RGBA16UI;if(b===J.UNSIGNED_INT)d=J.RGBA32UI;if(b===J.BYTE)d=J.RGBA8I;if(b===J.SHORT)d=J.RGBA16I;if(b===J.INT)d=J.RGBA32I}if(R===J.RGB){if(b===J.UNSIGNED_SHORT&&N0)d=N0.RGB16_EXT;if(b===J.SHORT&&N0)d=N0.RGB16_SNORM_EXT;if(b===J.UNSIGNED_INT_5_9_9_9_REV)d=J.RGB9_E5;if(b===J.UNSIGNED_INT_10F_11F_11F_REV)d=J.R11F_G11F_B10F}if(R===J.RGBA){let s=K0?eQ:JJ.getTransfer(r);if(b===J.FLOAT)d=J.RGBA32F;if(b===J.HALF_FLOAT)d=J.RGBA16F;if(b===J.UNSIGNED_BYTE)d=s===GJ?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT&&N0)d=N0.RGBA16_EXT;if(b===J.SHORT&&N0)d=N0.RGBA16_SNORM_EXT;if(b===J.UNSIGNED_SHORT_4_4_4_4)d=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)d=J.RGB5_A1}if(d===J.R16F||d===J.R32F||d===J.RG16F||d===J.RG32F||d===J.RGBA16F||d===J.RGBA32F)Q.get("EXT_color_buffer_float");return d}function G(A,R){let b;if(A){if(R===null||R===S9||R===i9)b=J.DEPTH24_STENCIL8;else if(R===X9)b=J.DEPTH32F_STENCIL8;else if(R===s8)b=J.DEPTH24_STENCIL8,g0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(R===null||R===S9||R===i9)b=J.DEPTH_COMPONENT24;else if(R===X9)b=J.DEPTH_COMPONENT32F;else if(R===s8)b=J.DEPTH_COMPONENT16;return b}function L(A,R){if(B(A)===!0||A.isFramebufferTexture&&A.minFilter!==xJ&&A.minFilter!==lJ)return Math.log2(Math.max(R.width,R.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return R.mipmaps.length;else return 1}function C(A){let R=new WeakRef(A);W.get(A).__ref=R,M.add(R),I.register(A,R,R)}function y(A){let R=W.get(A).__ref;if(R===void 0)return;M.delete(R),I.unregister(R)}function j(A){h(A.target)}function m(A){f(A.target)}function h(A){if(A.removeEventListener("dispose",j),y(A),o(A),A.isVideoTexture)E.delete(A);if(A.isHTMLTexture)q.delete(A)}function f(A){A.removeEventListener("dispose",m),y(A),t(A)}function u(){for(let A of M){let R=A.deref();if(R===void 0)continue;if(R.isRenderTarget===!0)f(R);else h(R)}M.clear(),q.clear()}function o(A){let R=W.get(A);if(R.__webglInit===void 0)return;let b=A.source,Q0=O.get(b);if(Q0){let r=Q0[R.__cacheKey];if(r.usedTimes--,r.usedTimes===0)g(A);if(Object.keys(Q0).length===0)O.delete(b)}W.remove(A)}function g(A){let R=W.get(A);J.deleteTexture(R.__webglTexture);let b=A.source,Q0=O.get(b);delete Q0[R.__cacheKey],H.memory.textures--}function t(A){let R=W.get(A);if(R.__depthDisposeCallback)R.__depthDisposeCallback();let b=A.depthTexture;if(b&&b.renderTarget===A)h(b);if(A.isWebGLCubeRenderTarget)for(let r=0;r<6;r++){if(Array.isArray(R.__webglFramebuffer[r]))for(let K0=0;K0<R.__webglFramebuffer[r].length;K0++)J.deleteFramebuffer(R.__webglFramebuffer[r][K0]);else J.deleteFramebuffer(R.__webglFramebuffer[r]);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer[r])}else{if(Array.isArray(R.__webglFramebuffer))for(let r=0;r<R.__webglFramebuffer.length;r++)J.deleteFramebuffer(R.__webglFramebuffer[r]);else J.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer)J.deleteRenderbuffer(R.__webglDepthbuffer);if(R.__webglMultisampledFramebuffer)J.deleteFramebuffer(R.__webglMultisampledFramebuffer);if(R.__webglColorRenderbuffer){for(let r=0;r<R.__webglColorRenderbuffer.length;r++)if(R.__webglColorRenderbuffer[r])J.deleteRenderbuffer(R.__webglColorRenderbuffer[r])}if(R.__webglDepthRenderbuffer)J.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Q0=A.textures;for(let r=0,K0=Q0.length;r<K0;r++){let N0=W.get(Q0[r]);if(N0.__webglTexture)J.deleteTexture(N0.__webglTexture),H.memory.textures--;W.remove(Q0[r])}W.remove(A)}let c=0;function i(){c=0}function I0(){return c}function k0(A){c=A}function a(){let A=c;if(A>=Z.maxTextures)g0("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+Z.maxTextures);return c+=1,A}function $0(A){let R=[];return R.push(A.wrapS),R.push(A.wrapT),R.push(A.wrapR||0),R.push(A.magFilter),R.push(A.minFilter),R.push(A.anisotropy),R.push(A.internalFormat),R.push(A.format),R.push(A.type),R.push(A.generateMipmaps),R.push(A.mipmapsAutoUpdate),R.push(A.premultiplyAlpha),R.push(A.flipY),R.push(A.unpackAlignment),R.push(A.colorSpace),R.join()}function A0(A,R){let b=W.get(A);if(A.isVideoTexture)b0(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&b.__version!==A.version){let Q0=A.image;if(Q0===null)g0("WebGLRenderer: Texture marked for update but no image data found.");else if(Q0.complete===!1)g0("WebGLRenderer: Texture marked for update but image is incomplete");else{V0(b,A,R);return}}else if(A.isExternalTexture)b.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+R)}function j0(A,R){let b=W.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&b.__version!==A.version){V0(b,A,R);return}else if(A.isExternalTexture)b.__webglTexture=A.sourceTexture?A.sourceTexture:null;$.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+R)}function S0(A,R){let b=W.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&b.__version!==A.version){V0(b,A,R);return}$.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+R)}function L0(A,R){let b=W.get(A);if(A.version>0&&b.__version!==A.version){B0(b,A,R);return}$.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+R)}let $J={[EQ]:J.REPEAT,[h7]:J.CLAMP_TO_EDGE,[MZ]:J.MIRRORED_REPEAT},n0={[xJ]:J.NEAREST,[b7]:J.NEAREST_MIPMAP_NEAREST,[qQ]:J.NEAREST_MIPMAP_LINEAR,[lJ]:J.LINEAR,[kZ]:J.LINEAR_MIPMAP_NEAREST,[A8]:J.LINEAR_MIPMAP_LINEAR},h0={[CZ]:J.NEVER,[$$]:J.ALWAYS,[wZ]:J.LESS,[J$]:J.LEQUAL,[TZ]:J.EQUAL,[Q$]:J.GEQUAL,[SZ]:J.GREATER,[jZ]:J.NOTEQUAL};function QJ(A,R){let{magFilter:b,minFilter:Q0}=R;if(R.type===X9&&R.format!==o9&&R.format!==L9&&Q.has("OES_texture_float_linear")===!1){if(b!==xJ||Q0!==xJ&&Q0!==b7)K9("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");b=xJ,Q0=Q0!==xJ&&Q0!==lJ&&R.mipmaps.length>0?b7:xJ}if(J.texParameteri(A,J.TEXTURE_WRAP_S,$J[R.wrapS]),J.texParameteri(A,J.TEXTURE_WRAP_T,$J[R.wrapT]),A===J.TEXTURE_3D||A===J.TEXTURE_2D_ARRAY)J.texParameteri(A,J.TEXTURE_WRAP_R,$J[R.wrapR]);if(J.texParameteri(A,J.TEXTURE_MAG_FILTER,n0[b]),J.texParameteri(A,J.TEXTURE_MIN_FILTER,n0[Q0]),R.compareFunction)J.texParameteri(A,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(A,J.TEXTURE_COMPARE_FUNC,h0[R.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xJ)return;if(R.minFilter!==qQ&&R.minFilter!==A8)return;if(R.type===X9&&Q.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||W.get(R).__currentAnisotropy){let r=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(A,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,Z.getMaxAnisotropy())),W.get(R).__currentAnisotropy=R.anisotropy}}}function e(A,R){let b=!1;if(A.__webglInit===void 0)A.__webglInit=!0,R.addEventListener("dispose",j),C(R);let Q0=R.source,r=O.get(Q0);if(r===void 0)r={},O.set(Q0,r);let K0=$0(R);if(K0!==A.__cacheKey){if(r[K0]===void 0)r[K0]={texture:J.createTexture(),usedTimes:0},H.memory.textures++,b=!0;r[K0].usedTimes++;let N0=r[A.__cacheKey];if(N0!==void 0){if(r[A.__cacheKey].usedTimes--,N0.usedTimes===0)g(R)}A.__cacheKey=K0,A.__webglTexture=r[K0].texture}return b}function Z0(A,R,b){return Math.floor(Math.floor(A/b)/R)}function H0(A,R,b,Q0){let K0=A.updateRanges;if(K0.length===0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,R.width,R.height,b,Q0,R.data);else{K0.sort((v0,w)=>v0.start-w.start);let N0=0;for(let v0=1;v0<K0.length;v0++){let w=K0[N0],n=K0[v0],J0=w.start+w.count,W0=Z0(n.start,R.width,4),F0=Z0(w.start,R.width,4);if(n.start<=J0+1&&W0===F0&&Z0(n.start+n.count-1,R.width,4)===W0)w.count=Math.max(w.count,n.start+n.count-w.start);else++N0,K0[N0]=n}K0.length=N0+1;let d=$.getParameter(J.UNPACK_ROW_LENGTH),s=$.getParameter(J.UNPACK_SKIP_PIXELS),X0=$.getParameter(J.UNPACK_SKIP_ROWS);$.pixelStorei(J.UNPACK_ROW_LENGTH,R.width);for(let v0=0,w=K0.length;v0<w;v0++){let n=K0[v0],J0=Math.floor(n.start/4),W0=Math.ceil(n.count/4),F0=J0%R.width,R0=Math.floor(J0/R.width),z0=W0,Y0=1;$.pixelStorei(J.UNPACK_SKIP_PIXELS,F0),$.pixelStorei(J.UNPACK_SKIP_ROWS,R0),$.texSubImage2D(J.TEXTURE_2D,0,F0,R0,z0,1,b,Q0,R.data)}A.clearUpdateRanges(),$.pixelStorei(J.UNPACK_ROW_LENGTH,d),$.pixelStorei(J.UNPACK_SKIP_PIXELS,s),$.pixelStorei(J.UNPACK_SKIP_ROWS,X0)}}function V0(A,R,b){let Q0=J.TEXTURE_2D;if(R.isDataArrayTexture||R.isCompressedArrayTexture)Q0=J.TEXTURE_2D_ARRAY;if(R.isData3DTexture)Q0=J.TEXTURE_3D;let r=e(A,R),K0=R.source;$.bindTexture(Q0,A.__webglTexture,J.TEXTURE0+b);let N0=W.get(K0);if(K0.version!==N0.__version||r===!0){if($.activeTexture(J.TEXTURE0+b),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Y0=JJ.getPrimaries(JJ.workingColorSpace),u0=R.colorSpace===r9?null:JJ.getPrimaries(R.colorSpace),w0=R.colorSpace===r9||Y0===u0?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,w0)}$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment);let s=z(R.image,!1,Z.maxTextureSize);s=m0(R,s);let X0=K.convert(R.format,R.colorSpace),v0=K.convert(R.type),w=P(R.internalFormat,X0,v0,R.normalized,R.colorSpace,R.isVideoTexture);QJ(Q0,R);let n,J0=R.mipmaps,W0=R.isVideoTexture!==!0,F0=N0.__version===void 0||r===!0,R0=K0.dataReady,z0=L(R,s);if(R.isDepthTexture){if(w=G(R.format===L9,R.type),F0)if(W0)$.texStorage2D(J.TEXTURE_2D,1,w,s.width,s.height);else $.texImage2D(J.TEXTURE_2D,0,w,s.width,s.height,0,X0,v0,null)}else if(R.isDataTexture)if(J0.length>0){if(W0&&F0)$.texStorage2D(J.TEXTURE_2D,z0,w,J0[0].width,J0[0].height);for(let Y0=0,u0=J0.length;Y0<u0;Y0++)if(n=J0[Y0],W0){if(R0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,n.width,n.height,X0,v0,n.data)}else $.texImage2D(J.TEXTURE_2D,Y0,w,n.width,n.height,0,X0,v0,n.data);R.generateMipmaps=!1}else if(W0){if(F0)$.texStorage2D(J.TEXTURE_2D,z0,w,s.width,s.height);if(R0)H0(R,s,X0,v0)}else $.texImage2D(J.TEXTURE_2D,0,w,s.width,s.height,0,X0,v0,s.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){if(W0&&F0)$.texStorage3D(J.TEXTURE_2D_ARRAY,z0,w,J0[0].width,J0[0].height,s.depth);for(let Y0=0,u0=J0.length;Y0<u0;Y0++)if(n=J0[Y0],R.format!==k9)if(X0!==null)if(W0){if(R0)if(R.layerUpdates.size>0){let w0=d$(n.width,n.height,R.format,R.type);for(let D0 of R.layerUpdates){let o0=n.data.subarray(D0*w0/n.data.BYTES_PER_ELEMENT,(D0+1)*w0/n.data.BYTES_PER_ELEMENT);$.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,D0,n.width,n.height,1,X0,o0)}}else $.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,n.width,n.height,s.depth,X0,n.data)}else $.compressedTexImage3D(J.TEXTURE_2D_ARRAY,Y0,w,n.width,n.height,s.depth,0,n.data,0,0);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(R0)$.texSubImage3D(J.TEXTURE_2D_ARRAY,Y0,0,0,0,n.width,n.height,s.depth,X0,v0,n.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,Y0,w,n.width,n.height,s.depth,0,X0,v0,n.data);if(R.layerUpdates.size>0)R.clearLayerUpdates()}else{if(W0&&F0)$.texStorage2D(J.TEXTURE_2D,z0,w,J0[0].width,J0[0].height);for(let Y0=0,u0=J0.length;Y0<u0;Y0++)if(n=J0[Y0],R.format!==k9)if(X0!==null)if(W0){if(R0)$.compressedTexSubImage2D(J.TEXTURE_2D,Y0,0,0,n.width,n.height,X0,n.data)}else $.compressedTexImage2D(J.TEXTURE_2D,Y0,w,n.width,n.height,0,n.data);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(W0){if(R0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,n.width,n.height,X0,v0,n.data)}else $.texImage2D(J.TEXTURE_2D,Y0,w,n.width,n.height,0,X0,v0,n.data)}else if(R.isDataArrayTexture)if(W0){if(F0)$.texStorage3D(J.TEXTURE_2D_ARRAY,z0,w,s.width,s.height,s.depth);if(R0)if(R.layerUpdates.size>0){let Y0=d$(s.width,s.height,R.format,R.type);for(let u0 of R.layerUpdates){let w0=s.data.subarray(u0*Y0/s.data.BYTES_PER_ELEMENT,(u0+1)*Y0/s.data.BYTES_PER_ELEMENT);$.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,u0,s.width,s.height,1,X0,v0,w0)}R.clearLayerUpdates()}else $.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,X0,v0,s.data)}else $.texImage3D(J.TEXTURE_2D_ARRAY,0,w,s.width,s.height,s.depth,0,X0,v0,s.data);else if(R.isData3DTexture)if(W0){if(F0)$.texStorage3D(J.TEXTURE_3D,z0,w,s.width,s.height,s.depth);if(R0)$.texSubImage3D(J.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,X0,v0,s.data)}else $.texImage3D(J.TEXTURE_3D,0,w,s.width,s.height,s.depth,0,X0,v0,s.data);else if(R.isFramebufferTexture){if(F0)if(W0)$.texStorage2D(J.TEXTURE_2D,z0,w,s.width,s.height);else{let{width:Y0,height:u0}=s;for(let w0=0;w0<z0;w0++)$.texImage2D(J.TEXTURE_2D,w0,w,Y0,u0,0,X0,v0,null),Y0>>=1,u0>>=1}}else if(R.isHTMLTexture){if(typeof J.texElementSubImage2D==="function"){let Y0=J.canvas;if(Y0.getAttribute("content")!=="drawable")Y0.setAttribute("content","drawable");if(!s.hasAttribute("drawable"))s.setAttribute("drawable","");if(s.parentNode!==Y0){Y0.appendChild(s),q.add(R),Y0.onpaint=(o0)=>{let MJ=o0.changedElements;for(let pJ of q)if(MJ.includes(pJ.image))pJ.needsUpdate=!0},Y0.requestPaint();return}let u0;try{u0=Y0.getElementImageDefaultSize(s)}catch(o0){if(o0.name!=="InvalidStateError")throw o0;Y0.requestPaint();return}let w0=Math.ceil(u0.width),D0=Math.ceil(u0.height);if(w0===0||D0===0)return;if(F0||A.__width!==w0||A.__height!==D0)$.texImage2D(J.TEXTURE_2D,0,J.RGBA8,w0,D0,0,J.RGBA,J.UNSIGNED_BYTE,null),A.__width=w0,A.__height=D0;J.texElementSubImage2D(J.TEXTURE_2D,0,0,0,s,{width:w0,height:D0}),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(J0.length>0){if(W0&&F0){let Y0=VJ(J0[0]);$.texStorage2D(J.TEXTURE_2D,z0,w,Y0.width,Y0.height)}for(let Y0=0,u0=J0.length;Y0<u0;Y0++)if(n=J0[Y0],W0){if(R0)$.texSubImage2D(J.TEXTURE_2D,Y0,0,0,X0,v0,n)}else $.texImage2D(J.TEXTURE_2D,Y0,w,X0,v0,n);R.generateMipmaps=!1}else if(W0){if(F0){let Y0=VJ(s);$.texStorage2D(J.TEXTURE_2D,z0,w,Y0.width,Y0.height)}if(R0)$.texSubImage2D(J.TEXTURE_2D,0,0,0,X0,v0,s)}else $.texImage2D(J.TEXTURE_2D,0,w,X0,v0,s);if(B(R)&&R.mipmapsAutoUpdate===!0)V(Q0);if(N0.__version=K0.version,R.onUpdate)R.onUpdate(R)}A.__version=R.version}function B0(A,R,b){if(R.image.length!==6)return;let Q0=e(A,R),r=R.source;$.bindTexture(J.TEXTURE_CUBE_MAP,A.__webglTexture,J.TEXTURE0+b);let K0=W.get(r);if(r.version!==K0.__version||Q0===!0){$.activeTexture(J.TEXTURE0+b);let N0=JJ.getPrimaries(JJ.workingColorSpace),d=R.colorSpace===r9?null:JJ.getPrimaries(R.colorSpace),s=R.colorSpace===r9||N0===d?J.NONE:J.BROWSER_DEFAULT_WEBGL;$.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,R.flipY),$.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),$.pixelStorei(J.UNPACK_ALIGNMENT,R.unpackAlignment),$.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let X0=R.isCompressedTexture||R.image[0].isCompressedTexture,v0=R.image[0]&&R.image[0].isDataTexture,w=[];for(let D0=0;D0<6;D0++){if(!X0&&!v0)w[D0]=z(R.image[D0],!0,Z.maxCubemapSize);else w[D0]=v0?R.image[D0].image:R.image[D0];w[D0]=m0(R,w[D0])}let n=w[0],J0=K.convert(R.format,R.colorSpace),W0=K.convert(R.type),F0=P(R.internalFormat,J0,W0,R.normalized,R.colorSpace),R0=R.isVideoTexture!==!0,z0=K0.__version===void 0||Q0===!0,Y0=r.dataReady,u0=L(R,n);QJ(J.TEXTURE_CUBE_MAP,R);let w0;if(R.isDepthTexture){if(F0=G(R.format===L9,R.type),z0)if(R0)$.texStorage2D(J.TEXTURE_CUBE_MAP,1,F0,n.width,n.height);else for(let D0=0;D0<6;D0++)$.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,F0,n.width,n.height,0,J0,W0,null)}else if(X0){if(R0&&z0)$.texStorage2D(J.TEXTURE_CUBE_MAP,u0,F0,n.width,n.height);for(let D0=0;D0<6;D0++){w0=w[D0].mipmaps;for(let o0=0;o0<w0.length;o0++){let MJ=w0[o0];if(R.format!==k9)if(J0!==null)if(R0){if(Y0)$.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0,0,0,MJ.width,MJ.height,J0,MJ.data)}else $.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0,F0,MJ.width,MJ.height,0,MJ.data);else g0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0,0,0,MJ.width,MJ.height,J0,W0,MJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0,F0,MJ.width,MJ.height,0,J0,W0,MJ.data)}}}else{if(w0=R.mipmaps,R0&&z0){if(w0.length>0)u0++;let D0=VJ(w[0]);$.texStorage2D(J.TEXTURE_CUBE_MAP,u0,F0,D0.width,D0.height)}for(let D0=0;D0<6;D0++)if(v0){if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,w[D0].width,w[D0].height,J0,W0,w[D0].data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,F0,w[D0].width,w[D0].height,0,J0,W0,w[D0].data);for(let o0=0;o0<w0.length;o0++){let pJ=w0[o0].image[D0].image;if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0+1,0,0,pJ.width,pJ.height,J0,W0,pJ.data)}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0+1,F0,pJ.width,pJ.height,0,J0,W0,pJ.data)}}else{if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,0,0,J0,W0,w[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,0,F0,J0,W0,w[D0]);for(let o0=0;o0<w0.length;o0++){let MJ=w0[o0];if(R0){if(Y0)$.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0+1,0,0,J0,W0,MJ.image[D0])}else $.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+D0,o0+1,F0,J0,W0,MJ.image[D0])}}}if(B(R)&&R.mipmapsAutoUpdate===!0)V(J.TEXTURE_CUBE_MAP);if(K0.__version=r.version,R.onUpdate)R.onUpdate(R)}A.__version=R.version}function y0(A,R,b,Q0,r,K0){let N0=K.convert(b.format,b.colorSpace),d=K.convert(b.type),s=P(b.internalFormat,N0,d,b.normalized,b.colorSpace),X0=W.get(R),v0=W.get(b);if(v0.__renderTarget=R,!X0.__hasExternalTextures){let w=Math.max(1,R.width>>K0),n=Math.max(1,R.height>>K0);if(r===J.TEXTURE_3D||r===J.TEXTURE_2D_ARRAY)$.texImage3D(r,K0,s,w,n,R.depth,0,N0,d,null);else $.texImage2D(r,K0,s,w,n,0,N0,d,null)}if($.bindFramebuffer(J.FRAMEBUFFER,A),HJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,Q0,r,v0.__webglTexture,0,G0(R));else if(r===J.TEXTURE_2D||r>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&r<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,Q0,r,v0.__webglTexture,K0);$.bindFramebuffer(J.FRAMEBUFFER,null)}function T0(A,R,b){if(J.bindRenderbuffer(J.RENDERBUFFER,A),R.depthBuffer){let Q0=R.depthTexture,r=Q0&&Q0.isDepthTexture?Q0.type:null,K0=G(R.stencilBuffer,r),N0=R.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(HJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(R),K0,R.width,R.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(R),K0,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,K0,R.width,R.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,N0,J.RENDERBUFFER,A)}else{let Q0=R.textures;for(let r=0;r<Q0.length;r++){let K0=Q0[r],N0=K.convert(K0.format,K0.colorSpace),d=K.convert(K0.type),s=P(K0.internalFormat,N0,d,K0.normalized,K0.colorSpace);if(HJ(R))Y.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,G0(R),s,R.width,R.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,G0(R),s,R.width,R.height);else J.renderbufferStorage(J.RENDERBUFFER,s,R.width,R.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function a0(A,R,b){let Q0=R.isWebGLCubeRenderTarget===!0;if($.bindFramebuffer(J.FRAMEBUFFER,A),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let r=W.get(R.depthTexture);r.__renderTarget=R;let K0=Q0?R.depthTexture.image[0]:R.depthTexture.image;if(!r.__webglTexture||K0.width!==R.width||K0.height!==R.height)K0.width=R.width,K0.height=R.height,R.depthTexture.needsUpdate=!0;if(Q0)L0(R.depthTexture,0);else A0(R.depthTexture,0);let N0=r.__webglTexture,d=G0(R),s=Q0?J.TEXTURE_CUBE_MAP_POSITIVE_X+b:J.TEXTURE_2D,X0=R.depthTexture.format===L9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(R.depthTexture.format===o9)if(HJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,s,N0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,s,N0,0);else if(R.depthTexture.format===L9)if(HJ(R))Y.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,X0,s,N0,0,d);else J.framebufferTexture2D(J.FRAMEBUFFER,X0,s,N0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function i0(A){let R=W.get(A),b=A.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==A.depthTexture){let Q0=A.depthTexture;if(R.__depthDisposeCallback)R.__depthDisposeCallback();if(Q0){let r=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Q0.removeEventListener("dispose",r)};Q0.addEventListener("dispose",r),R.__depthDisposeCallback=r}R.__boundDepthTexture=Q0}if(A.depthTexture&&!R.__autoAllocateDepthBuffer)if(b)for(let Q0=0;Q0<6;Q0++)a0(R.__webglFramebuffer[Q0],A,Q0);else if(A.texture.mipmaps.length>0)a0(R.__webglFramebuffer[0],A,0);else a0(R.__webglFramebuffer,A,0);else if(b){R.__webglDepthbuffer=[];for(let Q0=0;Q0<6;Q0++)if($.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[Q0]),R.__webglDepthbuffer[Q0]===void 0)R.__webglDepthbuffer[Q0]=J.createRenderbuffer(),T0(R.__webglDepthbuffer[Q0],A,!1);else{let r=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=R.__webglDepthbuffer[Q0];J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,K0)}}else{if(A.texture.mipmaps.length>0)$.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer[0]);else $.bindFramebuffer(J.FRAMEBUFFER,R.__webglFramebuffer);if(R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=J.createRenderbuffer(),T0(R.__webglDepthbuffer,A,!1);else{let r=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,K0=R.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,K0),J.framebufferRenderbuffer(J.FRAMEBUFFER,r,J.RENDERBUFFER,K0)}}$.bindFramebuffer(J.FRAMEBUFFER,null)}function ZJ(A,R,b){let Q0=W.get(A);if(R!==void 0)y0(Q0.__webglFramebuffer,A,A.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)i0(A)}function S(A){let R=A.texture,b=W.get(A),Q0=W.get(R);A.addEventListener("dispose",m),C(A);let r=A.textures,K0=A.isWebGLCubeRenderTarget===!0,N0=r.length>1;if(!N0){if(Q0.__webglTexture===void 0)Q0.__webglTexture=J.createTexture();Q0.__version=R.version,H.memory.textures++}if(K0){b.__webglFramebuffer=[];for(let d=0;d<6;d++)if(R.mipmaps.length>0){b.__webglFramebuffer[d]=[];for(let s=0;s<R.mipmaps.length;s++)b.__webglFramebuffer[d][s]=J.createFramebuffer()}else b.__webglFramebuffer[d]=J.createFramebuffer()}else{if(R.mipmaps.length>0){b.__webglFramebuffer=[];for(let d=0;d<R.mipmaps.length;d++)b.__webglFramebuffer[d]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(N0)for(let d=0,s=r.length;d<s;d++){let X0=W.get(r[d]);if(X0.__webglTexture===void 0)X0.__webglTexture=J.createTexture(),H.memory.textures++}if(A.samples>0&&HJ(A)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],$.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let d=0;d<r.length;d++){let s=r[d];b.__webglColorRenderbuffer[d]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[d]);let X0=K.convert(s.format,s.colorSpace),v0=K.convert(s.type),w=P(s.internalFormat,X0,v0,s.normalized,s.colorSpace,A.isXRRenderTarget===!0),n=G0(A);J.renderbufferStorageMultisample(J.RENDERBUFFER,n,w,A.width,A.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+d,J.RENDERBUFFER,b.__webglColorRenderbuffer[d])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),A.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),T0(b.__webglDepthRenderbuffer,A,!0);$.bindFramebuffer(J.FRAMEBUFFER,null)}}if(K0){$.bindTexture(J.TEXTURE_CUBE_MAP,Q0.__webglTexture),QJ(J.TEXTURE_CUBE_MAP,R);for(let d=0;d<6;d++)if(R.mipmaps.length>0)for(let s=0;s<R.mipmaps.length;s++)y0(b.__webglFramebuffer[d][s],A,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,s);else y0(b.__webglFramebuffer[d],A,R,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+d,0);if(B(R))V(J.TEXTURE_CUBE_MAP);else if(R.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}else if(N0){for(let d=0,s=r.length;d<s;d++){let X0=r[d],v0=W.get(X0),w=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)w=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(w,v0.__webglTexture),QJ(w,X0),y0(b.__webglFramebuffer,A,X0,J.COLOR_ATTACHMENT0+d,w,0),B(X0))V(w)}$.unbindTexture()}else{let d=J.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)d=A.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if($.bindTexture(d,Q0.__webglTexture),QJ(d,R),R.mipmaps.length>0)for(let s=0;s<R.mipmaps.length;s++)y0(b.__webglFramebuffer[s],A,R,J.COLOR_ATTACHMENT0,d,s);else y0(b.__webglFramebuffer,A,R,J.COLOR_ATTACHMENT0,d,0);if(B(R))V(d);else if(R.mipmaps.length>0)J.texParameteri(d,J.TEXTURE_MAX_LEVEL,R.mipmaps.length-1);$.unbindTexture()}if(A.depthBuffer)i0(A)}function LJ(A){let R=A.textures;for(let b=0,Q0=R.length;b<Q0;b++){let r=R[b];if(B(r)&&r.mipmapsAutoUpdate===!0){let K0=_(A),N0=W.get(r).__webglTexture;$.bindTexture(K0,N0),V(K0),$.unbindTexture()}}}let d0=[];function RJ(A){if(A.samples>0){if(HJ(A)===!1){let{textures:R,width:b,height:Q0}=A,r=J.COLOR_BUFFER_BIT,K0=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,N0=W.get(A),d=R.length>1;if(d)for(let X0=0;X0<R.length;X0++)$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,null),$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,null,0);if($.bindFramebuffer(J.READ_FRAMEBUFFER,N0.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer[0]);else $.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglFramebuffer);for(let X0=0;X0<R.length;X0++){if(A.resolveDepthBuffer){if(A.depthBuffer)r|=J.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)r|=J.STENCIL_BUFFER_BIT}if(d){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[X0]);let v0=W.get(R[X0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,v0,0)}if(J.blitFramebuffer(0,0,b,Q0,0,0,b,Q0,r,J.NEAREST),X===!0){if(d0.length=0,d0.push(J.COLOR_ATTACHMENT0+X0),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)d0.push(K0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,d0)}}if($.bindFramebuffer(J.READ_FRAMEBUFFER,null),$.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),d)for(let X0=0;X0<R.length;X0++){$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.RENDERBUFFER,N0.__webglColorRenderbuffer[X0]);let v0=W.get(R[X0]).__webglTexture;$.bindFramebuffer(J.FRAMEBUFFER,N0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+X0,J.TEXTURE_2D,v0,0)}$.bindFramebuffer(J.DRAW_FRAMEBUFFER,N0.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&X){let R=A.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[R])}}}function G0(A){return Math.min(Z.maxSamples,A.samples)}function HJ(A){let R=W.get(A);return A.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function b0(A){let R=H.render.frame;if(E.get(A)!==R)E.set(A,R),A.update()}function m0(A,R){let{colorSpace:b,format:Q0,type:r}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return R;if(b!==tQ&&b!==r9)if(JJ.getTransfer(b)===GJ){if(Q0!==k9||r!==J9)g0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else x0("WebGLTextures: Unsupported texture color space:",b);return R}function VJ(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)U.width=A.naturalWidth||A.width,U.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)U.width=A.displayWidth,U.height=A.displayHeight;else U.width=A.width,U.height=A.height;return U}this.allocateTextureUnit=a,this.resetTextureUnits=i,this.getTextureUnits=I0,this.setTextureUnits=k0,this.setTexture2D=A0,this.setTexture2DArray=j0,this.setTexture3D=S0,this.setTextureCube=L0,this.rebindTextures=ZJ,this.setupRenderTarget=S,this.updateRenderTargetMipmap=LJ,this.updateMultisampleRenderTarget=RJ,this.setupDepthRenderbuffer=i0,this.setupFrameBufferTexture=y0,this.useMultisampledRTT=HJ,this.dispose=u}function yN(J,Q){function $(W,Z=r9){let K,H=JJ.getTransfer(Z);if(W===J9)return J.UNSIGNED_BYTE;if(W===DQ)return J.UNSIGNED_SHORT_4_4_4_4;if(W===OQ)return J.UNSIGNED_SHORT_5_5_5_1;if(W===BZ)return J.UNSIGNED_INT_5_9_9_9_REV;if(W===zZ)return J.UNSIGNED_INT_10F_11F_11F_REV;if(W===LZ)return J.BYTE;if(W===VZ)return J.SHORT;if(W===s8)return J.UNSIGNED_SHORT;if(W===FQ)return J.INT;if(W===S9)return J.UNSIGNED_INT;if(W===X9)return J.FLOAT;if(W===U9)return J.HALF_FLOAT;if(W===IZ)return J.ALPHA;if(W===AZ)return J.RGB;if(W===k9)return J.RGBA;if(W===o9)return J.DEPTH_COMPONENT;if(W===L9)return J.DEPTH_STENCIL;if(W===PZ)return J.RED;if(W===RQ)return J.RED_INTEGER;if(W===a9)return J.RG;if(W===MQ)return J.RG_INTEGER;if(W===kQ)return J.RGBA_INTEGER;if(W===x7||W===g7||W===p7||W===m7)if(H===GJ)if(K=Q.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(W===x7)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(W===g7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(W===p7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(W===m7)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=Q.get("WEBGL_compressed_texture_s3tc"),K!==null){if(W===x7)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(W===g7)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(W===p7)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(W===m7)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(W===LQ||W===VQ||W===BQ||W===zQ)if(K=Q.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(W===LQ)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(W===VQ)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(W===BQ)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(W===zQ)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(W===IQ||W===AQ||W===PQ||W===_Q||W===CQ||W===l7||W===wQ)if(K=Q.get("WEBGL_compressed_texture_etc"),K!==null){if(W===IQ||W===AQ)return H===GJ?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(W===PQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC;if(W===_Q)return K.COMPRESSED_R11_EAC;if(W===CQ)return K.COMPRESSED_SIGNED_R11_EAC;if(W===l7)return K.COMPRESSED_RG11_EAC;if(W===wQ)return K.COMPRESSED_SIGNED_RG11_EAC}else return null;if(W===TQ||W===SQ||W===jQ||W===yQ||W===vQ||W===fQ||W===hQ||W===bQ||W===xQ||W===gQ||W===pQ||W===mQ||W===lQ||W===dQ)if(K=Q.get("WEBGL_compressed_texture_astc"),K!==null){if(W===TQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(W===SQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(W===jQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(W===yQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(W===vQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(W===fQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(W===hQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(W===bQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(W===xQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(W===gQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(W===pQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(W===mQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(W===lQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(W===dQ)return H===GJ?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(W===uQ||W===cQ||W===nQ)if(K=Q.get("EXT_texture_compression_bptc"),K!==null){if(W===uQ)return H===GJ?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(W===cQ)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(W===nQ)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(W===sQ||W===iQ||W===d7||W===oQ)if(K=Q.get("EXT_texture_compression_rgtc"),K!==null){if(W===sQ)return K.COMPRESSED_RED_RGTC1_EXT;if(W===iQ)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(W===d7)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(W===oQ)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(W===i9)return J.UNSIGNED_INT_24_8;return J[W]!==void 0?J[W]:null}return{convert:$}}var vN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fN=`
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

}`;class jK{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let $=new Q6(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,$=new I9({vertexShader:vN,fragmentShader:fN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new uJ(new _8(20,20),$)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yK extends V9{constructor(J,Q){super();let $=this,W=null,Z=1,K=null,H="local-floor",Y=1,X=null,U=null,E=null,q=null,N=null,O=null,M=typeof XRWebGLBinding<"u",I=new jK,D={},F=Q.getContextAttributes(),z=null,B=null,V=[],_=[],P=new U0,G=null,L=null,C=new bJ;C.viewport=new qJ;let y=new bJ;y.viewport=new qJ;let j=[C,y],m=new p$,h=null,f=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let $0=V[a];if($0===void 0)$0=new o8,V[a]=$0;return $0.getTargetRaySpace()},this.getControllerGrip=function(a){let $0=V[a];if($0===void 0)$0=new o8,V[a]=$0;return $0.getGripSpace()},this.getHand=function(a){let $0=V[a];if($0===void 0)$0=new o8,V[a]=$0;return $0.getHandSpace()};function u(a){let $0=_.indexOf(a.inputSource);if($0===-1)return;let A0=V[$0];if(A0!==void 0)A0.update(a.inputSource,a.frame,X||K),A0.dispatchEvent({type:a.type,data:a.inputSource})}function o(){W.removeEventListener("select",u),W.removeEventListener("selectstart",u),W.removeEventListener("selectend",u),W.removeEventListener("squeeze",u),W.removeEventListener("squeezestart",u),W.removeEventListener("squeezeend",u),W.removeEventListener("end",o),W.removeEventListener("inputsourceschange",g);for(let a=0;a<V.length;a++){let $0=_[a];if($0===null)continue;_[a]=null,V[a].disconnect($0)}h=null,f=null,I.reset();for(let a in D)delete D[a];if(J.setRenderTarget(z),N=null,q=null,E=null,W=null,B=null,k0.stop(),$.isPresenting=!1,J.setPixelRatio(G),J.setSize(P.width,P.height,!1),L!==null){let a=L.camera;a.fov=L.fov,a.zoom=L.zoom,a.updateProjectionMatrix(),L=null}$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(Z=a,$.isPresenting===!0)g0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(H=a,$.isPresenting===!0)g0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||K},this.setReferenceSpace=function(a){X=a},this.getBaseLayer=function(){return q!==null?q:N},this.getBinding=function(){if(E===null&&M)E=new XRWebGLBinding(W,Q);return E},this.getFrame=function(){return O},this.getSession=function(){return W},this.setSession=async function(a){if(W=a,W!==null){if(z=J.getRenderTarget(),W.addEventListener("select",u),W.addEventListener("selectstart",u),W.addEventListener("selectend",u),W.addEventListener("squeeze",u),W.addEventListener("squeezestart",u),W.addEventListener("squeezeend",u),W.addEventListener("end",o),W.addEventListener("inputsourceschange",g),F.xrCompatible!==!0)await Q.makeXRCompatible();if(G=J.getPixelRatio(),J.getSize(P),!(M&&("createProjectionLayer"in XRWebGLBinding.prototype))){let A0={antialias:F.antialias,alpha:!0,depth:F.depth,stencil:F.stencil,framebufferScaleFactor:Z};N=new XRWebGLLayer(W,Q,A0),W.updateRenderState({baseLayer:N}),J.setPixelRatio(1),J.setSize(N.framebufferWidth,N.framebufferHeight,!1),B=new dJ(N.framebufferWidth,N.framebufferHeight,{format:k9,type:J9,colorSpace:J.outputColorSpace,stencilBuffer:F.stencil,resolveDepthBuffer:N.ignoreDepthValues===!1,resolveStencilBuffer:N.ignoreDepthValues===!1,storeMultisampledDepthBuffer:N.ignoreDepthValues===!1,storeMultisampledStencilBuffer:N.ignoreDepthValues===!1})}else{let A0=null,j0=null,S0=null;if(F.depth)S0=F.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,A0=F.stencil?L9:o9,j0=F.stencil?i9:S9;let L0={colorFormat:Q.RGBA8,depthFormat:S0,scaleFactor:Z};E=this.getBinding(),q=E.createProjectionLayer(L0),W.updateRenderState({layers:[q]}),J.setPixelRatio(1),J.setSize(q.textureWidth,q.textureHeight,!1),B=new dJ(q.textureWidth,q.textureHeight,{format:k9,type:J9,depthTexture:new y9(q.textureWidth,q.textureHeight,j0,void 0,void 0,void 0,void 0,void 0,void 0,A0),stencilBuffer:F.stencil,colorSpace:J.outputColorSpace,samples:F.antialias?4:0,resolveDepthBuffer:q.ignoreDepthValues===!1,resolveStencilBuffer:q.ignoreDepthValues===!1,storeMultisampledDepthBuffer:q.ignoreDepthValues===!1,storeMultisampledStencilBuffer:q.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(Y),X=null,K=await W.requestReferenceSpace(H),k0.setContext(W),k0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(W!==null)return W.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function g(a){for(let $0=0;$0<a.removed.length;$0++){let A0=a.removed[$0],j0=_.indexOf(A0);if(j0>=0)_[j0]=null,V[j0].disconnect(A0)}for(let $0=0;$0<a.added.length;$0++){let A0=a.added[$0],j0=_.indexOf(A0);if(j0===-1){for(let L0=0;L0<V.length;L0++)if(L0>=_.length){_.push(A0),j0=L0;break}else if(_[L0]===null){_[L0]=A0,j0=L0;break}if(j0===-1)break}let S0=V[j0];if(S0)S0.connect(A0)}}function t(a,$0){if($0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices($0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if(W===null)return;let{near:$0,far:A0}=a;if(I.texture!==null){if(I.depthNear>0)$0=I.depthNear;if(I.depthFar>0)A0=I.depthFar}if(m.near=y.near=C.near=$0,m.far=y.far=C.far=A0,h!==m.near||f!==m.far)W.updateRenderState({depthNear:m.near,depthFar:m.far}),h=m.near,f=m.far;m.layers.mask=a.layers.mask|6,C.layers.mask=m.layers.mask&-5,y.layers.mask=m.layers.mask&-3;let j0=a.parent,S0=m.cameras;t(m,j0);for(let L0=0;L0<S0.length;L0++)t(S0[L0],j0);if(m.projectionMatrix.copy(C.projectionMatrix),m.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&a.isPerspectiveCamera)L={camera:a,fov:a.fov,zoom:a.zoom};c(a,m,j0)};function c(a,$0,A0){if(A0===null)a.matrix.copy($0.matrixWorld);else a.matrix.copy(A0.matrixWorld),a.matrix.invert(),a.matrix.multiply($0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy($0.projectionMatrix),a.projectionMatrixInverse.copy($0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=j7*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return m},this.getFoveation=function(){if(q===null&&N===null)return;return Y},this.setFoveation=function(a){if(Y=a,q!==null)q.fixedFoveation=a;if(N!==null&&N.fixedFoveation!==void 0)N.fixedFoveation=a},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(m)},this.getCameraTexture=function(a){return D[a]};let i=null;function I0(a,$0){if(U=$0.getViewerPose(X||K),O=$0,U!==null){let A0=U.views;if(N!==null)J.setRenderTargetFramebuffer(B,N.framebuffer),J.setRenderTarget(B);let j0=!1;if(A0.length!==m.cameras.length)m.cameras.length=0,j0=!0;for(let n0=0;n0<A0.length;n0++){let h0=A0[n0],QJ=null;if(N!==null)QJ=N.getViewport(h0);else{let Z0=E.getViewSubImage(q,h0);if(QJ=Z0.viewport,n0===0)J.setRenderTargetTextures(B,Z0.colorTexture,Z0.depthStencilTexture),J.setRenderTarget(B)}let e=j[n0];if(e===void 0)e=new bJ,e.layers.enable(n0),e.viewport=new qJ,j[n0]=e;if(e.matrix.fromArray(h0.transform.matrix),e.matrix.decompose(e.position,e.quaternion,e.scale),e.projectionMatrix.fromArray(h0.projectionMatrix),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.viewport.set(QJ.x,QJ.y,QJ.width,QJ.height),n0===0)m.matrix.copy(e.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale);if(j0===!0)m.cameras.push(e)}let S0=W.enabledFeatures;if(S0&&S0.includes("depth-sensing")&&W.depthUsage=="gpu-optimized"&&M){E=$.getBinding();let n0=E.getDepthInformation(A0[0]);if(n0&&n0.isValid&&n0.texture)I.init(n0,W.renderState)}if(S0&&S0.includes("camera-access")&&M){J.state.unbindTexture(),E=$.getBinding();for(let n0=0;n0<A0.length;n0++){let h0=A0[n0].camera;if(h0){let QJ=D[h0];if(!QJ)QJ=new Q6,D[h0]=QJ;let e=E.getCameraImage(h0);QJ.sourceTexture=e}}}}for(let A0=0;A0<V.length;A0++){let j0=_[A0],S0=V[A0];if(j0!==null&&S0!==void 0)S0.update(j0,$0,X||K)}if(i)i(a,$0);if($0.detectedPlanes)$.dispatchEvent({type:"planesdetected",data:$0});O=null}let k0=new OK;k0.setAnimationLoop(I0),this.setAnimationLoop=function(a){i=a},this.dispose=function(){}}}var hN=new XJ,vK=new l0;vK.set(-1,0,0,0,1,0,0,0,1);function bN(J,Q){function $(D,F){if(D.matrixAutoUpdate===!0)D.updateMatrix();F.value.copy(D.matrix)}function W(D,F){if(F.color.getRGB(D.fogColor.value,V$(J)),F.isFog)D.fogNear.value=F.near,D.fogFar.value=F.far;else if(F.isFogExp2)D.fogDensity.value=F.density}function Z(D,F,z,B,V){if(F.isNodeMaterial)F.uniformsNeedUpdate=!1;else if(F.isMeshBasicMaterial)K(D,F);else if(F.isMeshLambertMaterial){if(K(D,F),F.envMap)D.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshToonMaterial)K(D,F),q(D,F);else if(F.isMeshPhongMaterial){if(K(D,F),E(D,F),F.envMap)D.envMapIntensity.value=F.envMapIntensity}else if(F.isMeshStandardMaterial){if(K(D,F),N(D,F),F.isMeshPhysicalMaterial)O(D,F,V)}else if(F.isMeshMatcapMaterial)K(D,F),M(D,F);else if(F.isMeshDepthMaterial)K(D,F);else if(F.isMeshDistanceMaterial)K(D,F),I(D,F);else if(F.isMeshNormalMaterial)K(D,F);else if(F.isLineBasicMaterial){if(H(D,F),F.isLineDashedMaterial)Y(D,F)}else if(F.isPointsMaterial)X(D,F,z,B);else if(F.isSpriteMaterial)U(D,F);else if(F.isShadowMaterial)D.color.value.copy(F.color),D.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function K(D,F){if(D.opacity.value=F.opacity,F.color)D.diffuse.value.copy(F.color);if(F.emissive)D.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)D.map.value=F.map,$(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.bumpMap){if(D.bumpMap.value=F.bumpMap,$(F.bumpMap,D.bumpMapTransform),D.bumpScale.value=F.bumpScale,F.side===vJ)D.bumpScale.value*=-1}if(F.normalMap){if(D.normalMap.value=F.normalMap,$(F.normalMap,D.normalMapTransform),D.normalScale.value.copy(F.normalScale),F.side===vJ)D.normalScale.value.negate()}if(F.displacementMap)D.displacementMap.value=F.displacementMap,$(F.displacementMap,D.displacementMapTransform),D.displacementScale.value=F.displacementScale,D.displacementBias.value=F.displacementBias;if(F.emissiveMap)D.emissiveMap.value=F.emissiveMap,$(F.emissiveMap,D.emissiveMapTransform);if(F.specularMap)D.specularMap.value=F.specularMap,$(F.specularMap,D.specularMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest;let z=Q.get(F),B=z.envMap,V=z.envMapRotation;if(B){if(D.envMap.value=B,D.envMapRotation.value.setFromMatrix4(hN.makeRotationFromEuler(V)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1)D.envMapRotation.value.premultiply(vK);D.reflectivity.value=F.reflectivity,D.ior.value=F.ior,D.refractionRatio.value=F.refractionRatio}if(F.lightMap)D.lightMap.value=F.lightMap,D.lightMapIntensity.value=F.lightMapIntensity,$(F.lightMap,D.lightMapTransform);if(F.aoMap)D.aoMap.value=F.aoMap,D.aoMapIntensity.value=F.aoMapIntensity,$(F.aoMap,D.aoMapTransform)}function H(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,F.map)D.map.value=F.map,$(F.map,D.mapTransform)}function Y(D,F){D.dashSize.value=F.dashSize,D.totalSize.value=F.dashSize+F.gapSize,D.scale.value=F.scale}function X(D,F,z,B){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.size.value=F.size*z,D.scale.value=B*0.5,F.map)D.map.value=F.map,$(F.map,D.uvTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function U(D,F){if(D.diffuse.value.copy(F.color),D.opacity.value=F.opacity,D.rotation.value=F.rotation,F.map)D.map.value=F.map,$(F.map,D.mapTransform);if(F.alphaMap)D.alphaMap.value=F.alphaMap,$(F.alphaMap,D.alphaMapTransform);if(F.alphaTest>0)D.alphaTest.value=F.alphaTest}function E(D,F){D.specular.value.copy(F.specular),D.shininess.value=Math.max(F.shininess,0.0001)}function q(D,F){if(F.gradientMap)D.gradientMap.value=F.gradientMap}function N(D,F){if(D.metalness.value=F.metalness,F.metalnessMap)D.metalnessMap.value=F.metalnessMap,$(F.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=F.roughness,F.roughnessMap)D.roughnessMap.value=F.roughnessMap,$(F.roughnessMap,D.roughnessMapTransform);if(F.envMap)D.envMapIntensity.value=F.envMapIntensity}function O(D,F,z){if(D.ior.value=F.ior,F.diffuseRoughness>0){if(D.diffuseRoughness.value=F.diffuseRoughness,F.diffuseRoughnessMap)D.diffuseRoughnessMap.value=F.diffuseRoughnessMap,$(F.diffuseRoughnessMap,D.diffuseRoughnessMapTransform)}if(F.sheen>0){if(D.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),D.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)D.sheenColorMap.value=F.sheenColorMap,$(F.sheenColorMap,D.sheenColorMapTransform);if(F.sheenRoughnessMap)D.sheenRoughnessMap.value=F.sheenRoughnessMap,$(F.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(D.clearcoat.value=F.clearcoat,D.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)D.clearcoatMap.value=F.clearcoatMap,$(F.clearcoatMap,D.clearcoatMapTransform);if(F.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,$(F.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(D.clearcoatNormalMap.value=F.clearcoatNormalMap,$(F.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===vJ)D.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)D.dispersion.value=F.dispersion;if(F.retroreflectivity>0)D.retroreflectivity.value=F.retroreflectivity;if(F.iridescence>0){if(D.iridescence.value=F.iridescence,D.iridescenceIOR.value=F.iridescenceIOR,D.iridescenceThicknessMinimum.value=F.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=F.iridescenceThicknessMaximum,F.iridescenceMap)D.iridescenceMap.value=F.iridescenceMap,$(F.iridescenceMap,D.iridescenceMapTransform);if(F.iridescenceThicknessMap)D.iridescenceThicknessMap.value=F.iridescenceThicknessMap,$(F.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(F.transmission>0){if(D.transmission.value=F.transmission,D.transmissionSamplerMap.value=z.texture,D.transmissionSamplerSize.value.set(z.width,z.height),F.transmissionMap)D.transmissionMap.value=F.transmissionMap,$(F.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=F.thickness,F.thicknessMap)D.thicknessMap.value=F.thicknessMap,$(F.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=F.attenuationDistance,D.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(D.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)D.anisotropyMap.value=F.anisotropyMap,$(F.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=F.specularIntensity,D.specularColor.value.copy(F.specularColor),F.specularColorMap)D.specularColorMap.value=F.specularColorMap,$(F.specularColorMap,D.specularColorMapTransform);if(F.specularIntensityMap)D.specularIntensityMap.value=F.specularIntensityMap,$(F.specularIntensityMap,D.specularIntensityMapTransform)}function M(D,F){if(F.matcap)D.matcap.value=F.matcap}function I(D,F){let z=Q.get(F).light;D.referencePosition.value.setFromMatrixPosition(z.matrixWorld),D.nearDistance.value=z.shadow.camera.near,D.farDistance.value=z.shadow.camera.far}return{refreshFogUniforms:W,refreshMaterialUniforms:Z}}function xN(J,Q,$,W){let Z={},K={};function H(z,B){let V=B.program;W.uniformBlockBinding(z,V,Z[z.id])}function Y(z,B){let V=Z[z.id];if(V===void 0)M(z),V=X(z),Z[z.id]=V,z.addEventListener("dispose",D);let _=B.program;W.updateUBOMapping(z,_);let P=Q.render.frame;if(K[z.id]!==P)U(z),K[z.id]=P}function X(z){let B=J.createBuffer(),V=z.__size,_=z.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,V,_),J.bindBuffer(J.UNIFORM_BUFFER,null),B}function U(z){let B=Z[z.id],V=z.uniforms,_=z.__cache;J.bindBuffer(J.UNIFORM_BUFFER,B);for(let P=0,G=V.length;P<G;P++){let L=V[P];if(Array.isArray(L))for(let C=0,y=L.length;C<y;C++)E(L[C],P,C,_);else E(L,P,0,_)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function E(z,B,V,_){if(N(z,B,V,_)===!0){let{__offset:P,value:G}=z;if(Array.isArray(G)){let L=0;for(let C=0;C<G.length;C++){let y=G[C],j=I(y,!0);q(y,z.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else q(G,z.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,P,z.__data)}}function q(z,B,V){if(typeof z==="number"||typeof z==="boolean")B[V]=z;else if(z.isMatrix3)B[V]=z.elements[0],B[V+1]=z.elements[1],B[V+2]=z.elements[2],B[V+3]=0,B[V+4]=z.elements[3],B[V+5]=z.elements[4],B[V+6]=z.elements[5],B[V+7]=0,B[V+8]=z.elements[6],B[V+9]=z.elements[7],B[V+10]=z.elements[8],B[V+11]=0;else if(ArrayBuffer.isView(z))B.set(z.subarray(0,B.length-V),V);else z.toArray(B,V)}function N(z,B,V,_){let P=z.value,G=B+"_"+V;if(Array.isArray(P)){if(_[G]===void 0)_[G]=[];let L=_[G],C=!1;for(let y=0;y<P.length;y++)if(O(P[y],L,y)===!0)C=!0;return C}return O(P,_,G)}function O(z,B,V){if(B[V]===void 0){if(typeof z==="number"||typeof z==="boolean")B[V]=z;else if(ArrayBuffer.isView(z))B[V]=z.slice();else B[V]=z.clone();return!0}else{let _=B[V];if(typeof z==="number"||typeof z==="boolean"){if(_!==z)return B[V]=z,!0}else if(ArrayBuffer.isView(z))return!0;else if(_.equals(z)===!1)return _.copy(z),!0}return!1}function M(z){let B=z.uniforms,V=0,_=16;for(let G=0,L=B.length;G<L;G++){let C=Array.isArray(B[G])?B[G]:[B[G]];for(let y=0,j=C.length;y<j;y++){let m=C[y],h=Array.isArray(m.value)?m.value:[m.value],f=Array.isArray(B[G])||Array.isArray(m.value),u=V;for(let g=0,t=h.length;g<t;g++){let c=h[g],i=I(c,f),I0=V%_,k0=I0%i.boundary,a=I0+k0;if(V+=k0,a!==0&&_-a<i.storage)V+=_-a;if(g===0)u=V;V+=i.storage}let o=m.type==="int"?Int32Array:m.type==="uint"?Uint32Array:Float32Array;m.__data=new o((V-u)/Float32Array.BYTES_PER_ELEMENT),m.__offset=u}}let P=V%_;if(P>0)V+=_-P;return z.__size=V,z.__cache={},this}function I(z,B){let V={boundary:0,storage:0};if(typeof z==="number"||typeof z==="boolean")V.boundary=4,V.storage=4;else if(z.isVector2)V.boundary=8,V.storage=8;else if(z.isVector3||z.isColor)V.boundary=16,V.storage=12;else if(z.isVector4)V.boundary=16,V.storage=16;else if(z.isMatrix3)V.boundary=16,V.storage=48;else if(z.isMatrix4)V.boundary=16,V.storage=64;else if(z.isTexture)g0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(z))V.boundary=16,V.storage=z.byteLength;else g0("WebGLRenderer: Unsupported uniform value type.",z);if(B===!0)V.boundary=16,V.storage=Math.ceil(V.storage/16)*16;return V}function D(z){let B=z.target;B.removeEventListener("dispose",D),J.deleteBuffer(Z[B.id]),delete Z[B.id],delete K[B.id]}function F(){for(let z in Z)J.deleteBuffer(Z[z]);Z={},K={}}return{bind:H,update:Y,dispose:F}}var gN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),G9=null;function pN(){if(G9===null)G9=new r7(gN,16,16,a9,U9),G9.name="DFG_LUT",G9.minFilter=lJ,G9.magFilter=lJ,G9.wrapS=h7,G9.wrapT=h7,G9.generateMipmaps=!1,G9.needsUpdate=!0;return G9}class fK{constructor(J={}){let{canvas:Q=yZ(),context:$=null,depth:W=!0,stencil:Z=!1,alpha:K=!1,antialias:H=!1,premultipliedAlpha:Y=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:q=!1,outputBufferType:N=J9}=J;this.isWebGLRenderer=!0;let O;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=$.getContextAttributes().alpha}else O=K;let M=N,I=new Set([kQ,MQ,RQ]),D=new Set([J9,S9,s8,i9,DQ,OQ]),F=new Uint32Array(4),z=new Int32Array(4),B={textures:[],min:[],max:[],resolution:[],intensity:[]},V=null,_=null,P=[],G=[],L=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Y9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,y=!1,j=null,m=null,h=null,f=null;this._outputColorSpace=rQ;let u=0,o=0,g=null,t=-1,c=null,i=new qJ,I0=new qJ,k0=null,a=new c0(0),$0=0,A0=Q.width,j0=Q.height,S0=1,L0=null,$J=null,n0=new qJ(0,0,A0,j0),h0=new qJ(0,0,A0,j0),QJ=!1,e=new u9,Z0=new t7,H0=!1,V0=!1,B0=new XJ,y0=new v,T0=new qJ,a0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},i0=!1;function ZJ(){return g===null?S0:1}let S=$;function LJ(k,T){return Q.getContext(k,T)}let d0,RJ,G0,HJ,b0,m0,VJ,A,R,b,Q0,r,K0,N0,d,s,X0,v0,w,n,J0,W0,F0;try{let k={alpha:!0,depth:W,stencil:Z,antialias:H,premultipliedAlpha:Y,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:E};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${xW}`);if(Q.addEventListener("webglcontextlost",Y0,!1),Q.addEventListener("webglcontextrestored",u0,!1),Q.addEventListener("webglcontextcreationerror",w0,!1),S===null){if(S=LJ("webgl2",k),S===null)if(LJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}R0()}catch(k){throw Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",u0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),x0("WebGLRenderer: "+k.message),k}function R0(){if(d0=new rU(S),d0.init(),J0=new yN(S,d0),RJ=new pU(S,d0,J,J0),G0=new SN(S,d0),RJ.reversedDepthBuffer&&q)G0.buffers.depth.setReversed(!0);m=S.createFramebuffer(),h=S.createFramebuffer(),f=S.createFramebuffer(),HJ=new JG(S),b0=new RN,m0=new jN(S,d0,G0,b0,RJ,J0,HJ),VJ=new aU(C),A=new eH(S),W0=new xU(S,A),R=new tU(S,A,HJ,W0),b=new $G(S,R,A,W0,HJ),v0=new QG(S,RJ,m0),d=new mU(b0),Q0=new ON(C,VJ,d0,RJ,W0,d),r=new bN(C,b0),K0=new kN,N0=new AN(d0),X0=new bU(C,VJ,G0,b,O,Y),s=new TN(C,b,RJ),F0=new xN(S,HJ,RJ,G0),w=new gU(S,d0,HJ),n=new eU(S,d0,HJ),HJ.programs=Q0.programs,C.capabilities=RJ,C.extensions=d0,C.properties=b0,C.renderLists=K0,C.shadowMap=s,C.state=G0,C.info=HJ}if(M!==J9)L=new ZG(M,Q.width,Q.height,H,W,Z);let z0=new yK(C,S);this.xr=z0,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let k=d0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=d0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return S0},this.setPixelRatio=function(k){if(k===void 0||k===S0)return;S0=k,this.setSize(A0,j0,!1)},this.getSize=function(k){return k.set(A0,j0)},this.setSize=function(k,T,l=!0){if(z0.isPresenting){g0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(A0=k,j0=T,Q.width=Math.floor(k*S0),Q.height=Math.floor(T*S0),l===!0)Q.style.width=k+"px",Q.style.height=T+"px";if(L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,k,T)},this.getDrawingBufferSize=function(k){return k.set(A0*S0,j0*S0).floor()},this.setDrawingBufferSize=function(k,T,l){if(A0=k,j0=T,S0=l,Q.width=Math.floor(k*l),Q.height=Math.floor(T*l),L!==null)L.setSize(Q.width,Q.height);this.setViewport(0,0,k,T)},this.setEffects=function(k){if(M===J9){x0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let T=0;T<k.length;T++)if(k[T].isOutputPass===!0){g0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(i)},this.getViewport=function(k){return k.copy(n0)},this.setViewport=function(k,T,l,x){if(k.isVector4)n0.set(k.x,k.y,k.z,k.w);else n0.set(k,T,l,x);G0.viewport(i.copy(n0).multiplyScalar(ZJ()).round())},this.getScissor=function(k){return k.copy(h0)},this.setScissor=function(k,T,l,x){if(k.isVector4)h0.set(k.x,k.y,k.z,k.w);else h0.set(k,T,l,x);G0.scissor(I0.copy(h0).multiplyScalar(ZJ()).round())},this.getScissorTest=function(){return QJ},this.setScissorTest=function(k){G0.setScissorTest(QJ=k)},this.setOpaqueSort=function(k){L0=k},this.setTransparentSort=function(k){$J=k},this.getClearColor=function(k){return k.copy(X0.getClearColor())},this.setClearColor=function(){X0.setClearColor(...arguments)},this.getClearAlpha=function(){return X0.getClearAlpha()},this.setClearAlpha=function(){X0.setClearAlpha(...arguments)},this.clear=function(k=!0,T=!0,l=!0){let x=0;if(k){let p=!1;if(g!==null){let E0=g.texture.format;p=I.has(E0)}if(p){let E0=g.texture.type,P0=D.has(E0),q0=X0.getClearColor(),M0=X0.getClearAlpha(),f0=q0.r,p0=q0.g,e0=q0.b;if(P0)F[0]=f0,F[1]=p0,F[2]=e0,F[3]=M0,S.clearBufferuiv(S.COLOR,0,F);else z[0]=f0,z[1]=p0,z[2]=e0,z[3]=M0,S.clearBufferiv(S.COLOR,0,z)}else x|=S.COLOR_BUFFER_BIT}if(T)x|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(l)x|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(x!==0)S.clear(x)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),j=k},this.dispose=function(){if(Q.removeEventListener("webglcontextlost",Y0,!1),Q.removeEventListener("webglcontextrestored",u0,!1),Q.removeEventListener("webglcontextcreationerror",w0,!1),L!==null)L.dispose();X0.dispose(),K0.dispose(),N0.dispose(),m0.dispose(),b0.dispose(),VJ.dispose(),b.dispose(),R.dispose(),W0.dispose(),F0.dispose(),Q0.dispose(),z0.dispose(),z0.removeEventListener("sessionstart",i$),z0.removeEventListener("sessionend",o$),v9.stop()};function Y0(k){k.preventDefault(),K$("WebGLRenderer: Context Lost."),y=!0}function u0(){K$("WebGLRenderer: Context Restored."),y=!1;let k=HJ.autoReset,T=s.enabled,l=s.autoUpdate,x=s.needsUpdate,p=s.type;R0(),HJ.autoReset=k,s.enabled=T,s.autoUpdate=l,s.needsUpdate=x,s.type=p}function w0(k){x0("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function D0(k){let T=k.target;T.removeEventListener("dispose",D0),o0(T)}function o0(k){MJ(k),b0.remove(k)}function MJ(k){let T=b0.get(k).programs;if(T!==void 0){if(T.forEach(function(l){Q0.releaseProgram(l)}),k.isShaderMaterial||k.isNodeMaterial)Q0.releaseShaderCache(k)}}this.renderBufferDirect=function(k,T,l,x,p,E0){if(T===null)T=a0;let P0=p.isMesh&&p.matrixWorld.determinantAffine()<0,q0=xK(k,T,l,x,p);G0.setMaterial(x,P0);let M0=l.index,f0=1;if(x.wireframe===!0){if(M0=R.getWireframeAttribute(l),M0===void 0)return;f0=2}let p0=l.drawRange,e0=l.attributes.position,C0=p0.start*f0,r0=(p0.start+p0.count)*f0;if(E0!==null)C0=Math.max(C0,E0.start*f0),r0=Math.min(r0,(E0.start+E0.count)*f0);if(M0!==null)C0=Math.max(C0,0),r0=Math.min(r0,M0.count);else if(e0!==void 0&&e0!==null)C0=Math.max(C0,0),r0=Math.min(r0,e0.count);let DJ=r0-C0;if(DJ<0||DJ===1/0)return;W0.setup(p,x,q0,l,M0);let NJ,UJ=w;if(M0!==null)NJ=A.get(M0),UJ=n,UJ.setIndex(NJ);if(p.isMesh)if(x.wireframe===!0)G0.setLineWidth(x.wireframeLinewidth*ZJ()),UJ.setMode(S.LINES);else UJ.setMode(S.TRIANGLES);else if(p.isLine){let _J=x.linewidth;if(_J===void 0)_J=1;if(G0.setLineWidth(_J*ZJ()),p.isLineSegments)UJ.setMode(S.LINES);else if(p.isLineLoop)UJ.setMode(S.LINE_LOOP);else UJ.setMode(S.LINE_STRIP)}else if(p.isPoints)UJ.setMode(S.POINTS);else if(p.isSprite)UJ.setMode(S.TRIANGLES);if(p.isBatchedMesh)if(!d0.get("WEBGL_multi_draw")){let{_multiDrawStarts:_J,_multiDrawCounts:_0,_multiDrawCount:jJ}=p,KJ=M0?A.get(M0).bytesPerElement:1,f9=b0.get(x).currentProgram.getUniforms();for(let CJ=0;CJ<jJ;CJ++)f9.setValue(S,"_gl_DrawID",CJ),UJ.render(_J[CJ]/KJ,_0[CJ])}else UJ.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)UJ.renderInstances(C0,DJ,p.count);else if(l.isInstancedBufferGeometry){let _J=l._maxInstanceCount!==void 0?l._maxInstanceCount:1/0,_0=Math.min(l.instanceCount,_J);UJ.renderInstances(C0,DJ,_0)}else UJ.render(C0,DJ)};function pJ(k,T,l,x){if(j!==null&&k.isNodeMaterial)j.setObject(x,k);if(H0===!0)d.setState(k,l,!1);if(k.transparent===!0&&k.side===eJ&&k.forceSinglePass===!1)k.side=vJ,k.needsUpdate=!0,T8(k,T,x),k.side=z8,k.needsUpdate=!0,T8(k,T,x),k.side=eJ;else T8(k,T,x)}this.compile=function(k,T,l=null){if(l===null)l=k;if(j!==null)j.renderStart(k,T,l);if(_=N0.get(l),_.init(T),G.push(_),l.traverseVisible(function(p){if(p.isLight&&p.layers.test(T.layers)){if(_.pushLight(p),p.castShadow)_.pushShadow(p)}}),k!==l)k.traverseVisible(function(p){if(p.isLight&&p.layers.test(T.layers)){if(_.pushLight(p),p.castShadow)_.pushShadow(p)}});if(_.setupLights(),j!==null)j.updateLights(_.state.lightsArray);if(V0=this.localClippingEnabled,H0=d.init(this.clippingPlanes,V0),H0===!0)d.setGlobalState(this.clippingPlanes,T);if(j!==null)s.render(_.state.shadowsArray,l,T);let x=new Set;if(k.traverse(function(p){if(!(p.isMesh||p.isPoints||p.isLine||p.isSprite))return;let E0=p.material;if(E0)if(Array.isArray(E0))for(let P0=0;P0<E0.length;P0++){let q0=E0[P0];pJ(q0,l,T,p),x.add(q0)}else pJ(E0,l,T,p),x.add(E0)}),_=G.pop(),j!==null)j.renderEnd();return x},this.compileAsync=function(k,T,l=null){let x=this.compile(k,T,l);return new Promise((p)=>{function E0(){if(x.forEach(function(P0){let M0=b0.get(P0).currentProgram;if(M0===void 0||M0.isReady())x.delete(P0)}),x.size===0){p(k);return}setTimeout(E0,10)}if(d0.get("KHR_parallel_shader_compile")!==null)E0();else setTimeout(E0,10)})};let z6=null;function hK(k){if(z6)z6(k)}function i$(){v9.stop()}function o$(){v9.start()}let v9=new OK;if(v9.setAnimationLoop(hK),typeof self<"u")v9.setContext(self);this.setAnimationLoop=function(k){z6=k,z0.setAnimationLoop(k),k===null?v9.stop():v9.start()},z0.addEventListener("sessionstart",i$),z0.addEventListener("sessionend",o$),this.render=function(k,T){if(T!==void 0&&T.isCamera!==!0){x0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(j!==null)j.renderStart(k,T);let l=z0.enabled===!0&&z0.isPresenting===!0,x=L!==null&&(g===null||l)&&L.begin(C,g);if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(T.parent===null&&T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(z0.enabled===!0&&z0.isPresenting===!0&&(L===null||L.isCompositing()===!1)){if(z0.cameraAutoUpdate===!0)z0.updateCamera(T);T=z0.getCamera()}if(k.isScene===!0)k.onBeforeRender(C,k,T,g);if(_=N0.get(k,G.length),_.init(T),_.state.textureUnits=m0.getTextureUnits(),G.push(_),B0.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera)Z0.setFromArrayCamera(T);else e.setFromProjectionMatrix(B0,Z$,T.reversedDepth);if(V0=this.localClippingEnabled,H0=d.init(this.clippingPlanes,V0),V=K0.get(k,P.length),V.init(),P.push(V),this.info.render.frame++,z0.enabled===!0&&z0.isPresenting===!0){let P0=C.xr.getDepthSensingMesh();if(P0!==null)I6(P0,T,-1/0,C.sortObjects)}if(I6(k,T,0,C.sortObjects),V.finish(),j!==null)j.updateLights(_.state.lightsArray);if(C.sortObjects===!0)V.sort(L0,$J);if(i0=z0.enabled===!1||z0.isPresenting===!1||z0.hasDepthSensing()===!1,i0)X0.addToRenderList(V,k);if(this.info.autoReset===!0)this.info.reset();if(H0===!0)d.beginShadows();let p=_.state.shadowsArray;if(s.render(p,k,T),H0===!0)d.endShadows();if((x&&L.hasRenderPass())===!1){let{opaque:P0,transmissive:q0}=V;if(_.setupLights(),T.isArrayCamera){let M0=T.cameras;if(q0.length>0)for(let f0=0,p0=M0.length;f0<p0;f0++){let e0=M0[f0];r$(P0,q0,k,e0)}if(i0)X0.render(k);for(let f0=0,p0=M0.length;f0<p0;f0++){let e0=M0[f0];a$(V,k,e0,e0.viewport)}}else{if(q0.length>0)r$(P0,q0,k,T);if(i0)X0.render(k);a$(V,k,T)}}if(g!==null&&o===0)m0.updateMultisampleRenderTarget(g),m0.updateRenderTargetMipmap(g);if(x)L.end(C);if(k.isScene===!0)k.onAfterRender(C,k,T);if(W0.resetDefaultState(),t=-1,c=null,G.pop(),G.length>0){if(_=G[G.length-1],m0.setTextureUnits(_.state.textureUnits),H0===!0)d.setGlobalState(C.clippingPlanes,_.state.camera)}else _=null;if(P.pop(),P.length>0)V=P[P.length-1];else V=null;if(j!==null)j.renderEnd()};function I6(k,T,l,x){if(k.visible===!1)return;if(k.layers.test(T.layers)){if(k.isGroup)l=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(T)}else if(k.isLight){if(_.pushLight(k),k.castShadow)_.pushShadow(k)}else if(k.isSprite){let P0=T.isArrayCamera?Z0:e;if(!k.frustumCulled||k.intersectsFrustum(P0)){if(x)T0.setFromMatrixPosition(k.matrixWorld).applyMatrix4(B0);let q0=b.update(k),M0=k.material;if(M0.visible)V.push(k,q0,M0,l,T0.z,null,T)}}else if(k.isMesh||k.isLine||k.isPoints){let P0=T.isArrayCamera?Z0:e;if(!k.frustumCulled||k.intersectsFrustum(P0)){let q0=b.update(k),M0=k.material;if(x){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();T0.copy(k.boundingSphere.center)}else{if(q0.boundingSphere===null)q0.computeBoundingSphere();T0.copy(q0.boundingSphere.center)}T0.applyMatrix4(k.matrixWorld).applyMatrix4(B0)}if(Array.isArray(M0)){let f0=q0.groups;for(let p0=0,e0=f0.length;p0<e0;p0++){let C0=f0[p0],r0=M0[C0.materialIndex];if(r0&&r0.visible)V.push(k,q0,r0,l,T0.z,C0,T)}}else if(M0.visible)V.push(k,q0,M0,l,T0.z,null,T)}}}let E0=k.children;for(let P0=0,q0=E0.length;P0<q0;P0++)I6(E0[P0],T,l,x)}function a$(k,T,l,x){let{opaque:p,transmissive:E0,transparent:P0}=k;if(_.setupLightsView(l),H0===!0)d.setGlobalState(C.clippingPlanes,l);if(x)G0.viewport(i.copy(x));if(p.length>0)$7(p,T,l);if(E0.length>0)$7(E0,T,l);if(P0.length>0)$7(P0,T,l);G0.buffers.depth.setTest(!0),G0.buffers.depth.setMask(!0),G0.buffers.color.setMask(!0),G0.setPolygonOffset(!1)}function r$(k,T,l,x){if((l.isScene===!0?l.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[x.id]===void 0){let C0=d0.has("EXT_color_buffer_half_float")||d0.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[x.id]=new dJ(1,1,{generateMipmaps:!0,type:C0?U9:J9,minFilter:A8,samples:Math.max(4,RJ.samples),stencilBuffer:Z,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:JJ.workingColorSpace})}let E0=_.state.transmissionRenderTarget[x.id],P0=x.viewport||i;E0.setSize(P0.z*C.transmissionResolutionScale,P0.w*C.transmissionResolutionScale);let q0=C.getRenderTarget(),M0=C.getActiveCubeFace(),f0=C.getActiveMipmapLevel();if(C.setRenderTarget(E0),C.getClearColor(a),$0=C.getClearAlpha(),$0<1)C.setClearColor(16777215,0.5);if(C.clear(),i0)X0.render(l);let p0=C.toneMapping;C.toneMapping=Y9;let e0=x.viewport;if(x.viewport!==void 0)x.viewport=void 0;if(_.setupLightsView(x),H0===!0)d.setGlobalState(C.clippingPlanes,x);if($7(k,l,x),m0.updateMultisampleRenderTarget(E0),m0.updateRenderTargetMipmap(E0),d0.has("WEBGL_multisampled_render_to_texture")===!1){let C0=!1;for(let r0=0,DJ=T.length;r0<DJ;r0++){let NJ=T[r0],{object:UJ,geometry:_J,material:_0,group:jJ}=NJ;if(_0.side===eJ&&UJ.layers.test(x.layers)){let KJ=_0.side;_0.side=vJ,_0.needsUpdate=!0,t$(UJ,l,x,_J,_0,jJ),_0.side=KJ,_0.needsUpdate=!0,C0=!0}}if(C0===!0)m0.updateMultisampleRenderTarget(E0),m0.updateRenderTargetMipmap(E0)}if(C.setRenderTarget(q0,M0,f0),C.setClearColor(a,$0),e0!==void 0)x.viewport=e0;C.toneMapping=p0}function $7(k,T,l){let x=T.isScene===!0?T.overrideMaterial:null;for(let p=0,E0=k.length;p<E0;p++){let P0=k[p],{object:q0,geometry:M0,group:f0}=P0,p0=P0.material;if(p0.allowOverride===!0&&x!==null)p0=x;if(q0.layers.test(l.layers))t$(q0,T,l,M0,p0,f0)}}function t$(k,T,l,x,p,E0){if(j!==null&&p.isNodeMaterial)j.setObject(k,p);if(k.onBeforeRender(C,T,l,x,p,E0),k.modelViewMatrix.multiplyMatrices(l.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),p.onBeforeRender(C,T,l,x,k,E0),p.transparent===!0&&p.side===eJ&&p.forceSinglePass===!1)p.side=vJ,p.needsUpdate=!0,C.renderBufferDirect(l,T,x,p,k,E0),p.side=z8,p.needsUpdate=!0,C.renderBufferDirect(l,T,x,p,k,E0),p.side=eJ;else C.renderBufferDirect(l,T,x,p,k,E0);k.onAfterRender(C,T,l,x,p,E0)}function e$(k){let T=0;for(let l of k)if(l.texture!==null)T++;return T}function T8(k,T,l){if(T.isScene!==!0)T=a0;let x=b0.get(k),p=_.state.lights,E0=_.state.shadowsArray,P0=p.state.version,q0=Q0.getParameters(k,p.state,E0,T,l,_.state.lightProbeGridArray),M0=Q0.getProgramCacheKey(q0),f0=x.programs;x.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?T.environment:null,x.fog=T.fog;let p0=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;if(x.envMap=VJ.get(k.envMap||x.environment,p0),x.envMapRotation=x.environment!==null&&k.envMap===null?T.environmentRotation:k.envMapRotation,f0===void 0)k.addEventListener("dispose",D0),f0=new Map,x.programs=f0,x.programVariants=new Map;let e0=f0.get(M0);if(e0!==void 0){if(x.currentProgram===e0&&x.lightsStateVersion===P0)return QW(k,q0),e0}else{if(q0.uniforms=Q0.getUniforms(k),j!==null&&k.isNodeMaterial)j.build(k,l,q0);k.onBeforeCompile(q0,C),e0=Q0.acquireProgram(q0,M0),f0.set(M0,e0),x.uniforms=q0.uniforms}let C0=x.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)C0.clippingPlanes=d.uniform;if(QW(k,q0),x.needsLights=pK(k),x.lightsStateVersion=P0,x.needsLights)C0.ambientLightColor.value=p.state.ambient,C0.sunLights.value=p.state.sun,C0.sunLightShadows.value=p.state.sunShadow,C0.directionalLights.value=p.state.directional,C0.directionalLightShadows.value=p.state.directionalShadow,C0.spotLights.value=p.state.spot,C0.spotLightShadows.value=p.state.spotShadow,C0.rectAreaLights.value=p.state.rectArea,C0.ltc_1.value=p.state.rectAreaLTC1,C0.ltc_2.value=p.state.rectAreaLTC2,C0.pointLights.value=p.state.point,C0.pointLightShadows.value=p.state.pointShadow,C0.hemisphereLights.value=p.state.hemi,C0.sunShadowMatrix.value=p.state.sunShadowMatrix,C0.sunShadowCascade.value=p.state.sunShadowCascade,C0.directionalShadowMatrix.value=p.state.directionalShadowMatrix,C0.spotLightMatrix.value=p.state.spotLightMatrix,C0.spotLightMap.value=p.state.spotLightMap,C0.pointShadowMatrix.value=p.state.pointShadowMatrix;return x.numLightProbeGrids=e$(_.state.lightProbeGridArray),x.currentProgram=e0,x.uniformsList=null,e0}function bK(k,T,l,x,p){let E0=b0.get(k),P0=E0.currentProgram.id+","+x+","+p,q0=E0.programVariants.get(P0);if(q0===void 0)q0=T8(k,T,l),E0.programVariants.set(P0,q0);else E0.currentProgram=q0,E0.uniformsList=null,E0.outputColorSpace=x,E0.toneMapping=p;return q0}function JW(k){if(k.uniformsList===null){let T=k.currentProgram.getUniforms();k.uniformsList=Q7.seqWithValue(T.seq,k.uniforms)}return k.uniformsList}function QW(k,T){let l=b0.get(k);l.outputColorSpace=T.outputColorSpace,l.batching=T.batching,l.batchingColor=T.batchingColor,l.instancing=T.instancing,l.instancingColor=T.instancingColor,l.instancingMorph=T.instancingMorph,l.skinning=T.skinning,l.morphTargets=T.morphTargets,l.morphNormals=T.morphNormals,l.morphColors=T.morphColors,l.morphTargetsCount=T.morphTargetsCount,l.numClippingPlanes=T.numClippingPlanes,l.numIntersection=T.numClipIntersection,l.vertexAlphas=T.vertexAlphas,l.vertexTangents=T.vertexTangents,l.toneMapping=T.toneMapping}function xK(k,T,l,x,p){if(T.isScene!==!0)T=a0;m0.resetTextureUnits();let E0=T.fog,P0=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,q0=g===null?C.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:JJ.workingColorSpace,M0=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,f0=VJ.get(x.envMap||P0,M0),p0=x.vertexColors===!0&&!!l.attributes.color&&l.attributes.color.itemSize===4,e0=!!l.attributes.tangent&&(!!x.normalMap||x.anisotropy>0),C0=!!l.morphAttributes.position,r0=!!l.morphAttributes.normal,DJ=!!l.morphAttributes.color,NJ=Y9;if(x.toneMapped){if(g===null||g.isXRRenderTarget===!0)NJ=C.toneMapping}let UJ=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,_J=UJ!==void 0?UJ.length:0,_0=b0.get(x),jJ=_.state.lights;if(H0===!0){if(V0===!0||k!==c){let EJ=k===c&&x.id===t;d.setState(x,k,EJ)}}let KJ=!1,f9=!1;if(x.version===_0.__version){if(_0.needsLights&&_0.lightsStateVersion!==jJ.state.version)KJ=!0;else if(p.isBatchedMesh&&_0.batching===!1)KJ=!0;else if(!p.isBatchedMesh&&_0.batching===!0)KJ=!0;else if(p.isBatchedMesh&&_0.batchingColor===!0&&p._colorsTexture===null)KJ=!0;else if(p.isBatchedMesh&&_0.batchingColor===!1&&p._colorsTexture!==null)KJ=!0;else if(p.isInstancedMesh&&_0.instancing===!1)KJ=!0;else if(!p.isInstancedMesh&&_0.instancing===!0)KJ=!0;else if(p.isSkinnedMesh&&_0.skinning===!1)KJ=!0;else if(!p.isSkinnedMesh&&_0.skinning===!0)KJ=!0;else if(p.isInstancedMesh&&_0.instancingColor===!0&&p.instanceColor===null)KJ=!0;else if(p.isInstancedMesh&&_0.instancingColor===!1&&p.instanceColor!==null)KJ=!0;else if(p.isInstancedMesh&&_0.instancingMorph===!0&&p.morphTexture===null)KJ=!0;else if(p.isInstancedMesh&&_0.instancingMorph===!1&&p.morphTexture!==null)KJ=!0;else if(_0.envMap!==f0)KJ=!0;else if(x.fog===!0&&_0.fog!==E0)KJ=!0;else if(_0.numClippingPlanes!==void 0&&(_0.numClippingPlanes!==d.numPlanes||_0.numIntersection!==d.numIntersection))KJ=!0;else if(_0.vertexAlphas!==p0)KJ=!0;else if(_0.vertexTangents!==e0)KJ=!0;else if(_0.morphTargets!==C0)KJ=!0;else if(_0.morphNormals!==r0)KJ=!0;else if(_0.morphColors!==DJ)KJ=!0;else if(_0.morphTargetsCount!==_J)KJ=!0;else if(_0.numLightProbeGrids!==e$(_.state.lightProbeGridArray))KJ=!0;else if(_0.outputColorSpace!==q0||_0.toneMapping!==NJ)f9=!0}else KJ=!0,_0.__version=x.version;let CJ=_0.currentProgram;if(KJ===!0||f9===!0){if(CJ=f9===!0?bK(x,T,p,q0,NJ):T8(x,T,p),j&&x.isNodeMaterial)j.onUpdateProgram(x,CJ,_0)}let W7=!1,A9=!1,h9=!1,WJ=CJ.getUniforms(),AJ=_0.uniforms;if(G0.useProgram(CJ.program))W7=!0,A9=!0,h9=!0;if(x.id!==t)t=x.id,A9=!0;if(W7||c!==k){if(G0.buffers.depth.getReversed()&&k.reversedDepth!==!0)k._reversedDepth=!0,k.updateProjectionMatrix();WJ.setValue(S,"projectionMatrix",k.projectionMatrix),WJ.setValue(S,"viewMatrix",k.matrixWorldInverse);let BJ=WJ.map.cameraPosition;if(BJ!==void 0)BJ.setValue(S,y0.setFromMatrixPosition(k.matrixWorld));if(RJ.logarithmicDepthBuffer)WJ.setValue(S,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(x.isMeshPhongMaterial||x.isMeshToonMaterial||x.isMeshLambertMaterial||x.isMeshBasicMaterial||x.isMeshStandardMaterial||x.isShaderMaterial)WJ.setValue(S,"isOrthographic",k.isOrthographicCamera===!0);if(c!==k)c=k,A9=!0,h9=!0}if(_0.needsLights){if(jJ.state.sunShadowMap.length>0)WJ.setValue(S,"sunShadowMap",jJ.state.sunShadowMap,m0);if(jJ.state.directionalShadowMap.length>0)WJ.setValue(S,"directionalShadowMap",jJ.state.directionalShadowMap,m0);if(jJ.state.spotShadowMap.length>0)WJ.setValue(S,"spotShadowMap",jJ.state.spotShadowMap,m0);if(jJ.state.pointShadowMap.length>0)WJ.setValue(S,"pointShadowMap",jJ.state.pointShadowMap,m0)}if(p.isSkinnedMesh){WJ.setOptional(S,p,"bindMatrix"),WJ.setOptional(S,p,"bindMatrixInverse");let EJ=p.skeleton;if(EJ){if(EJ.boneTexture===null)EJ.computeBoneTexture();WJ.setValue(S,"boneTexture",EJ.boneTexture,m0)}}if(p.isBatchedMesh){if(WJ.setOptional(S,p,"batchingTexture"),WJ.setValue(S,"batchingTexture",p._matricesTexture,m0),WJ.setOptional(S,p,"batchingIdTexture"),WJ.setValue(S,"batchingIdTexture",p._indirectTexture,m0),WJ.setOptional(S,p,"batchingColorTexture"),p._colorsTexture!==null)WJ.setValue(S,"batchingColorTexture",p._colorsTexture,m0)}let sJ=l.morphAttributes;if(sJ.position!==void 0||sJ.normal!==void 0||sJ.color!==void 0)v0.update(p,l,CJ);if(A9||_0.receiveShadow!==p.receiveShadow)_0.receiveShadow=p.receiveShadow,WJ.setValue(S,"receiveShadow",p.receiveShadow);if((x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial)&&x.envMap===null&&T.environment!==null)AJ.envMapIntensity.value=T.environmentIntensity;if(AJ.dfgLUT!==void 0)AJ.dfgLUT.value=pN();if(A9){if(WJ.setValue(S,"toneMappingExposure",C.toneMappingExposure),_0.needsLights)gK(AJ,h9);if(E0&&x.fog===!0)r.refreshFogUniforms(AJ,E0);if(r.refreshMaterialUniforms(AJ,x,S0,j0,_.state.transmissionRenderTarget[k.id]),_0.needsLights&&_0.numLightProbeGrids>0){let EJ=B,BJ=0;for(let Q9 of _.state.lightProbeGridArray){if(Q9.texture===null)continue;EJ.textures[BJ]=Q9.texture,EJ.min[BJ]=Q9.boundingBox.min,EJ.max[BJ]=Q9.boundingBox.max,EJ.resolution[BJ]=Q9.resolution,EJ.intensity[BJ]=Q9.intensity,BJ++}for(let Q9 in EJ)EJ[Q9].length=BJ;AJ.probesSH.value=EJ.textures,AJ.probesMin.value=EJ.min,AJ.probesMax.value=EJ.max,AJ.probesResolution.value=EJ.resolution,AJ.probesIntensity.value=EJ.intensity}Q7.upload(S,JW(_0),AJ,m0)}if(x.isShaderMaterial&&x.uniformsNeedUpdate===!0)Q7.upload(S,JW(_0),AJ,m0),x.uniformsNeedUpdate=!1;if(x.isSpriteMaterial)WJ.setValue(S,"center",p.center);if(WJ.setValue(S,"modelViewMatrix",p.modelViewMatrix),WJ.setValue(S,"normalMatrix",p.normalMatrix),WJ.setValue(S,"modelMatrix",p.matrixWorld),x.uniformsGroups!==void 0){let EJ=x.uniformsGroups;for(let BJ=0,Q9=EJ.length;BJ<Q9;BJ++){let WW=EJ[BJ];F0.update(WW,CJ),F0.bind(WW,CJ)}}return CJ}function gK(k,T){k.ambientLightColor.needsUpdate=T,k.sunLights.needsUpdate=T,k.sunLightShadows.needsUpdate=T,k.directionalLights.needsUpdate=T,k.directionalLightShadows.needsUpdate=T,k.pointLights.needsUpdate=T,k.pointLightShadows.needsUpdate=T,k.spotLights.needsUpdate=T,k.spotLightShadows.needsUpdate=T,k.rectAreaLights.needsUpdate=T,k.hemisphereLights.needsUpdate=T}function pK(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return u},this.getActiveMipmapLevel=function(){return o},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(k,T,l){let x=b0.get(k);if(x.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,x.__autoAllocateDepthBuffer===!1)x.__useRenderToTexture=!1;b0.get(k.texture).__webglTexture=T,b0.get(k.depthTexture).__webglTexture=x.__autoAllocateDepthBuffer?void 0:l,x.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,T){let l=b0.get(k);l.__webglFramebuffer=T,l.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(k,T=0,l=0){g=k,u=T,o=l;let x=null,p=!1,E0=!1;if(k){let q0=b0.get(k);if(q0.__useDefaultFramebuffer!==void 0){G0.bindFramebuffer(S.FRAMEBUFFER,q0.__webglFramebuffer),i.copy(k.viewport),I0.copy(k.scissor),k0=k.scissorTest,G0.viewport(i),G0.scissor(I0),G0.setScissorTest(k0),t=-1;return}else if(q0.__webglFramebuffer===void 0)m0.setupRenderTarget(k);else if(q0.__hasExternalTextures)m0.rebindTextures(k,b0.get(k.texture).__webglTexture,b0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let p0=k.depthTexture;if(q0.__boundDepthTexture!==p0){if(p0!==null&&b0.has(p0)&&(k.width!==p0.image.width||k.height!==p0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");m0.setupDepthRenderbuffer(k)}}let M0=k.texture;if(M0.isData3DTexture||M0.isDataArrayTexture||M0.isCompressedArrayTexture)E0=!0;let f0=b0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(f0[T]))x=f0[T][l];else x=f0[T];p=!0}else if(k.samples>0&&m0.useMultisampledRTT(k)===!1)x=b0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(f0))x=f0[l];else x=f0;i.copy(k.viewport),I0.copy(k.scissor),k0=k.scissorTest}else i.copy(n0).multiplyScalar(S0).round(),I0.copy(h0).multiplyScalar(S0).round(),k0=QJ;if(l!==0)x=m;if(G0.bindFramebuffer(S.FRAMEBUFFER,x))G0.drawBuffers(k,x);if(G0.viewport(i),G0.scissor(I0),G0.setScissorTest(k0),p){let q0=b0.get(k.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+T,q0.__webglTexture,l)}else if(E0){let q0=T;for(let M0=0;M0<k.textures.length;M0++){let f0=b0.get(k.textures[M0]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+M0,f0.__webglTexture,l,q0)}}else if(k!==null&&l!==0){let q0=b0.get(k.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,q0.__webglTexture,l)}t=-1};function $W(k){let T=b0.get(k);if(T.__readFormat!==k.format||T.__readType!==k.type)T.__readFormat=k.format,T.__readType=k.type,T.__formatReadable=RJ.textureFormatReadable(k.format),T.__typeReadable=RJ.textureTypeReadable(k.type);return T}if(this.readRenderTargetPixels=function(k,T,l,x,p,E0,P0,q0=0){if(!(k&&k.isWebGLRenderTarget)){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let M0=b0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&P0!==void 0)M0=M0[P0];if(Array.isArray(M0))M0=M0[0];if(M0){let f0=G0.getBoundFramebuffer(S.READ_FRAMEBUFFER);G0.bindFramebuffer(S.READ_FRAMEBUFFER,M0);try{let p0=k.textures[q0],e0=p0.format,C0=p0.type;if(k.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+q0);let r0=$W(p0);if(r0.__formatReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(r0.__typeReadable===!1){x0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(T>=0&&T<=k.width-x&&(l>=0&&l<=k.height-p))S.readPixels(T,l,x,p,J0.convert(e0),J0.convert(C0),E0)}finally{G0.bindFramebuffer(S.READ_FRAMEBUFFER,f0)}}},this.readRenderTargetPixelsAsync=async function(k,T,l,x,p,E0,P0,q0=0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let M0=b0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&P0!==void 0)M0=M0[P0];if(Array.isArray(M0))M0=M0[0];if(M0)if(T>=0&&T<=k.width-x&&(l>=0&&l<=k.height-p)){let f0=G0.getBoundFramebuffer(S.READ_FRAMEBUFFER);G0.bindFramebuffer(S.READ_FRAMEBUFFER,M0);let p0=k.textures[q0],e0=p0.format,C0=p0.type;if(k.textures.length>1)S.readBuffer(S.COLOR_ATTACHMENT0+q0);let r0=$W(p0);if(r0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(r0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let DJ=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,DJ),S.bufferData(S.PIXEL_PACK_BUFFER,E0.byteLength,S.STREAM_READ),S.readPixels(T,l,x,p,J0.convert(e0),J0.convert(C0),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),G0.bindFramebuffer(S.READ_FRAMEBUFFER,f0);let NJ=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await fZ(S,NJ,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,DJ),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,E0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(DJ),S.deleteSync(NJ),E0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,T=null,l=0){let x=Math.pow(2,-l),p=Math.floor(k.image.width*x),E0=Math.floor(k.image.height*x),P0=T!==null?T.x:0,q0=T!==null?T.y:0;m0.setTexture2D(k,0),G0.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,l,0,0,P0,q0,p,E0),G0.unbindTexture()},this.copyTextureToTexture=function(k,T,l=null,x=null,p=0,E0=0){let P0,q0,M0,f0,p0,e0,C0,r0,DJ,NJ=k.isCompressedTexture?k.mipmaps[E0]:k.image;if(l!==null)P0=l.max.x-l.min.x,q0=l.max.y-l.min.y,M0=l.isBox3?l.max.z-l.min.z:1,f0=l.min.x,p0=l.min.y,e0=l.isBox3?l.min.z:0;else{let WJ=Math.pow(2,-p);if(P0=Math.floor(k.width*WJ),q0=Math.floor(k.height*WJ),k.isDataArrayTexture)M0=NJ.depth;else if(k.isData3DTexture)M0=Math.floor(NJ.depth*WJ);else M0=1;f0=0,p0=0,e0=0}if(x!==null)C0=x.x,r0=x.y,DJ=x.z;else C0=0,r0=0,DJ=0;let UJ=J0.convert(T.format),_J=J0.convert(T.type),_0;if(T.isData3DTexture)m0.setTexture3D(T,0),_0=S.TEXTURE_3D;else if(T.isDataArrayTexture||T.isCompressedArrayTexture)m0.setTexture2DArray(T,0),_0=S.TEXTURE_2D_ARRAY;else m0.setTexture2D(T,0),_0=S.TEXTURE_2D;G0.activeTexture(S.TEXTURE0),G0.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,T.flipY),G0.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),G0.pixelStorei(S.UNPACK_ALIGNMENT,T.unpackAlignment);let jJ=G0.getParameter(S.UNPACK_ROW_LENGTH),KJ=G0.getParameter(S.UNPACK_IMAGE_HEIGHT),f9=G0.getParameter(S.UNPACK_SKIP_PIXELS),CJ=G0.getParameter(S.UNPACK_SKIP_ROWS),W7=G0.getParameter(S.UNPACK_SKIP_IMAGES);G0.pixelStorei(S.UNPACK_ROW_LENGTH,NJ.width),G0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,NJ.height),G0.pixelStorei(S.UNPACK_SKIP_PIXELS,f0),G0.pixelStorei(S.UNPACK_SKIP_ROWS,p0),G0.pixelStorei(S.UNPACK_SKIP_IMAGES,e0);let A9=k.isDataArrayTexture||k.isData3DTexture,h9=T.isDataArrayTexture||T.isData3DTexture;if(k.isDepthTexture){let WJ=b0.get(k),AJ=b0.get(T),sJ=b0.get(WJ.__renderTarget),EJ=b0.get(AJ.__renderTarget);G0.bindFramebuffer(S.READ_FRAMEBUFFER,sJ.__webglFramebuffer),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,EJ.__webglFramebuffer);for(let BJ=0;BJ<M0;BJ++){if(A9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,b0.get(k).__webglTexture,p,e0+BJ),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,b0.get(T).__webglTexture,E0,DJ+BJ);S.blitFramebuffer(f0,p0,f0+P0,p0+q0,C0,r0,C0+P0,r0+q0,S.DEPTH_BUFFER_BIT,S.NEAREST)}G0.bindFramebuffer(S.READ_FRAMEBUFFER,null),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(p!==0||k.isRenderTargetTexture||b0.has(k)){let WJ=b0.get(k),AJ=b0.get(T);G0.bindFramebuffer(S.READ_FRAMEBUFFER,h),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,f);for(let sJ=0;sJ<M0;sJ++){if(A9)S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,WJ.__webglTexture,p,e0+sJ);else S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,WJ.__webglTexture,p);if(h9)S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,AJ.__webglTexture,E0,DJ+sJ);else S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,AJ.__webglTexture,E0);if(p!==0)S.blitFramebuffer(f0,p0,f0+P0,p0+q0,C0,r0,C0+P0,r0+q0,S.COLOR_BUFFER_BIT,S.NEAREST);else if(h9)S.copyTexSubImage3D(_0,E0,C0,r0,DJ+sJ,f0,p0,P0,q0);else S.copyTexSubImage2D(_0,E0,C0,r0,f0,p0,P0,q0)}G0.bindFramebuffer(S.READ_FRAMEBUFFER,null),G0.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(h9)if(k.isDataTexture||k.isData3DTexture)S.texSubImage3D(_0,E0,C0,r0,DJ,P0,q0,M0,UJ,_J,NJ.data);else if(T.isCompressedArrayTexture)S.compressedTexSubImage3D(_0,E0,C0,r0,DJ,NJ.width,NJ.height,M0,UJ,NJ.data);else S.texSubImage3D(_0,E0,C0,r0,DJ,P0,q0,M0,UJ,_J,NJ);else if(k.isDataTexture)S.texSubImage2D(S.TEXTURE_2D,E0,C0,r0,P0,q0,UJ,_J,NJ.data);else if(k.isCompressedTexture)S.compressedTexSubImage2D(S.TEXTURE_2D,E0,C0,r0,NJ.width,NJ.height,UJ,NJ.data);else S.texSubImage2D(S.TEXTURE_2D,E0,C0,r0,P0,q0,UJ,_J,NJ);if(G0.pixelStorei(S.UNPACK_ROW_LENGTH,jJ),G0.pixelStorei(S.UNPACK_IMAGE_HEIGHT,KJ),G0.pixelStorei(S.UNPACK_SKIP_PIXELS,f9),G0.pixelStorei(S.UNPACK_SKIP_ROWS,CJ),G0.pixelStorei(S.UNPACK_SKIP_IMAGES,W7),E0===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0)S.generateMipmap(_0);G0.unbindTexture()},this.initRenderTarget=function(k){if(b0.get(k).__webglFramebuffer===void 0)m0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)m0.setTextureCube(k,0);else if(k.isData3DTexture)m0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)m0.setTexture2DArray(k,0);else m0.setTexture2D(k,0);G0.unbindTexture()},this.resetState=function(){u=0,o=0,g=null,G0.reset(),W0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Z$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=JJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=JJ._getUnpackColorSpace()}}export{fK as WebGLRenderer,v as Vector3,N6 as SphereGeometry,X6 as Shape,G$ as Scene,rQ as SRGBColorSpace,EQ as RepeatWrapping,_8 as PlaneGeometry,bJ as PerspectiveCamera,V8 as PCFShadowMap,yJ as Object3D,z$ as MeshPhongMaterial,I$ as MeshLambertMaterial,a7 as MeshBasicMaterial,uJ as Mesh,XJ as Matrix4,E$ as InstancedMesh,G6 as IcosahedronGeometry,b$ as HemisphereLight,l9 as Group,s7 as Fog,U6 as ExtrudeGeometry,eJ as DoubleSide,g$ as DirectionalLight,a8 as CylinderGeometry,$6 as ConeGeometry,c0 as Color,q$ as CanvasTexture,gJ as BufferGeometry,tJ as BufferAttribute,e9 as BoxGeometry,vJ as BackSide,f7 as ACESFilmicToneMapping};

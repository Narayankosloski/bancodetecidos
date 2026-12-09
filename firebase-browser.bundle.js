(()=>{var Oy=Object.defineProperty;var eR=(r,e,t)=>e in r?Oy(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var We=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(n){throw t=[n],n}};var tR=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},nR=(r,e)=>{for(var t in e)Oy(r,t,{get:e[t],enumerable:!0})};var H=(r,e,t)=>eR(r,typeof e!="symbol"?e+"":e,t);var Fy,Ly=We(()=>{Fy=()=>{}});function Eo(r,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:let t=e;return new Date(t.getTime());case Object:r===void 0&&(r={});break;case Array:r=[];break;default:return e}for(let t in e)!e.hasOwnProperty(t)||!iR(t)||(r[t]=Eo(r[t],e[t]));return r}function iR(r){return r!=="__proto__"}function _o(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}function Gy(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[Co(JSON.stringify(t)),Co(JSON.stringify(a)),""].join(".")}function Se(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Uy(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Se())}function yo(){let r=Bd()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Hy(){return typeof window<"u"||hd()}function hd(){return typeof WorkerGlobalScope<"u"&&typeof self<"u"&&self instanceof WorkerGlobalScope}function qy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Su(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function wo(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Pu(){let r=Se();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function dd(){return!yo()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function fd(){return!yo()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function Pr(){try{return typeof indexedDB=="object"}catch{return!1}}function jy(){return new Promise((r,e)=>{try{let t=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}function lR(r,e){try{let t=0,n="";for(;t<r.length;){let s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}let a=r.substring(s+2,i),o=e[a];n+=r.substring(t,s)+(o!=null?String(o):`<${a}?>`),t=i+1}return n}catch{return r}}function pd(r,e){return Object.prototype.hasOwnProperty.call(r,e)}function Ky(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function nn(r,e){if(r===e)return!0;let t=Object.keys(r),n=Object.keys(e);for(let s of t){if(!n.includes(s))return!1;let i=r[s],a=e[s];if(xy(i)&&xy(a)){if(!nn(i,a))return!1}else if(i!==a)return!1}for(let s of n)if(!t.includes(s))return!1;return!0}function xy(r){return r!==null&&typeof r=="object"}function Ps(r){let e=[];for(let[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Nr(r){let e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Mi(r){let e=r.indexOf("?");if(!e)return"";let t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function Nu(r,e){let t=new ld(r,e);return t.subscribe.bind(t)}function BR(r,e){if(typeof r!="object"||r===null)return!1;for(let t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function cd(){}function se(r){return r&&r._delegate?r._delegate:r}function Ns(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ou(r){return(await fetch(r,{credentials:"include"})).ok}var ky,rR,Vy,ud,sR,Co,mo,aR,oR,cR,Bd,Ru,My,Vi,uR,Qe,tn,ld,wL,Bn=We(()=>{Ly();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ky=function(r){let e=[],t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},rR=function(r){let e=[],t=0,n=0;for(;t<r.length;){let s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[t++],a=r[t++],o=r[t++],c=((s&7)<<18|(i&63)<<12|(a&63)<<6|o&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{let i=r[t++],a=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},Vy={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],a=s+1<r.length,o=a?r[s+1]:0,c=s+2<r.length,l=c?r[s+2]:0,B=i>>2,d=(i&3)<<4|o>>4,p=(o&15)<<2|l>>6,C=l&63;c||(C=64,a||(p=64)),n.push(t[B],t[d],t[p],t[C])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(ky(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):rR(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=t[r.charAt(s++)],o=s<r.length?t[r.charAt(s)]:0;++s;let l=s<r.length?t[r.charAt(s)]:64;++s;let d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||o==null||l==null||d==null)throw new ud;let p=i<<2|o>>4;if(n.push(p),l!==64){let C=o<<4&240|l>>2;if(n.push(C),d!==64){let _=l<<6&192|d;n.push(_)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},ud=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},sR=function(r){let e=ky(r);return Vy.encodeByteArray(e,!0)},Co=function(r){return sR(r).replace(/\./g,"")},mo=function(r){try{return Vy.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */aR=()=>_o().__FIREBASE_DEFAULTS__,oR=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},cR=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=r&&mo(r[1]);return e&&JSON.parse(e)},Bd=()=>{try{return Fy()||aR()||oR()||cR()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},Ru=()=>Bd()?.config,My=r=>Bd()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vi=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */uR="FirebaseError",Qe=class r extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=uR,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,tn.prototype.create)}},tn=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?lR(i,n):"Error",o=`${this.serviceName}: ${a} (${s}).`;return new Qe(s,o,n)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ld=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");BR(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=cd),s.error===void 0&&(s.error=cd),s.complete===void 0&&(s.complete=cd);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wL=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */});function hR(r){return r===Os?void 0:r}function dR(r){return r.instantiationMode==="EAGER"}var Bt,Os,gd,Io,Or=We(()=>{Bn();Bt=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Os="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gd=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let n=new Vi;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){let t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(dR(e))try{this.getOrInitializeService({instanceIdentifier:Os})}catch{}for(let[t,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Os){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Os){return this.instances.has(e)}getOptions(e=Os){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(let[i,a]of this.instancesDeferred.entries()){let o=this.normalizeInstanceIdentifier(i);n===o&&a.resolve(s)}return s}onInit(e,t){let n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let n=this.onInitCallbacks.get(t);if(n)for(let s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:hR(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Os){return this.component?this.component.multipleInstances?e:Os:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Io=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new gd(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}});function zy(r){Cd.forEach(e=>{e.setLogLevel(r)})}function Wy(r,e){for(let t of Cd){let n=null;e&&e.level&&(n=Jy[e.level]),r===null?t.userLogHandler=null:t.userLogHandler=(s,i,...a)=>{let o=a.map(c=>{if(c==null)return null;if(typeof c=="string")return c;if(typeof c=="number"||typeof c=="boolean")return c.toString();if(c instanceof Error)return c.message;try{return JSON.stringify(c)}catch{return null}}).filter(c=>c).join(" ");i>=(n??s.logLevel)&&r({level:he[i].toLowerCase(),message:o,args:a,type:s.name})}}}var Cd,he,Jy,fR,pR,gR,Rn,Fs=We(()=>{/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Cd=[];(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(he||(he={}));Jy={debug:he.DEBUG,verbose:he.VERBOSE,info:he.INFO,warn:he.WARN,error:he.ERROR,silent:he.SILENT},fR=he.INFO,pR={[he.DEBUG]:"log",[he.VERBOSE]:"log",[he.INFO]:"info",[he.WARN]:"warn",[he.ERROR]:"error"},gR=(r,e,...t)=>{if(e<r.logLevel)return;let n=new Date().toISOString(),s=pR[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Rn=class{constructor(e){this.name=e,this._logLevel=fR,this._logHandler=gR,this._userLogHandler=null,Cd.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in he))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Jy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,he.DEBUG,...e),this._logHandler(this,he.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,he.VERBOSE,...e),this._logHandler(this,he.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,he.INFO,...e),this._logHandler(this,he.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,he.WARN,...e),this._logHandler(this,he.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,he.ERROR,...e),this._logHandler(this,he.ERROR,...e)}}});function mR(){return Qy||(Qy=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ER(){return $y||($y=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}function _R(r){let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",a)},i=()=>{t(Sn(r.result)),s()},a=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Yy.set(t,r)}).catch(()=>{}),yd.set(e,r),e}function yR(r){if(Ed.has(r))return;let e=new Promise((t,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",a),r.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",a),r.addEventListener("abort",a)});Ed.set(r,e)}function Zy(r){_d=r(_d)}function wR(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let n=r.call(Fu(this),e,...t);return Xy.set(n,e.sort?e.sort():[e]),Sn(n)}:ER().includes(r)?function(...e){return r.apply(Fu(this),e),Sn(Yy.get(this))}:function(...e){return Sn(r.apply(Fu(this),e))}}function IR(r){return typeof r=="function"?wR(r):(r instanceof IDBTransaction&&yR(r),CR(r,mR())?new Proxy(r,_d):r)}function Sn(r){if(r instanceof IDBRequest)return _R(r);if(md.has(r))return md.get(r);let e=IR(r);return e!==r&&(md.set(r,e),yd.set(e,r)),e}var CR,Qy,$y,Yy,Ed,Xy,md,yd,_d,Fu,wd=We(()=>{CR=(r,e)=>e.some(t=>r instanceof t);Yy=new WeakMap,Ed=new WeakMap,Xy=new WeakMap,md=new WeakMap,yd=new WeakMap;_d={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Ed.get(r);if(e==="objectStoreNames")return r.objectStoreNames||Xy.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Sn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};Fu=r=>yd.get(r)});function tw(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){let a=indexedDB.open(r,e),o=Sn(a);return n&&a.addEventListener("upgradeneeded",c=>{n(Sn(a.result),c.oldVersion,c.newVersion,Sn(a.transaction),c)}),t&&a.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),o.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),o}function ew(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(Id.get(e))return Id.get(e);let t=e.replace(/FromIndex$/,""),n=e!==t,s=TR.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||DR.includes(t)))return;let i=async function(a,...o){let c=this.transaction(a,s?"readwrite":"readonly"),l=c.store;return n&&(l=l.index(o.shift())),(await Promise.all([l[t](...o),s&&c.done]))[0]};return Id.set(e,i),i}var DR,TR,Id,nw=We(()=>{wd();wd();DR=["get","getKey","getAll","getAllKeys","count"],TR=["put","add","delete","clear"],Id=new Map;Zy(r=>({...r,get:(e,t,n)=>ew(e,t)||r.get(e,t,n),has:(e,t)=>!!ew(e,t)||r.has(e,t)}))});var xd={};nR(xd,{FirebaseError:()=>Qe,SDK_VERSION:()=>dn,_DEFAULT_ENTRY_NAME:()=>Nn,_addComponent:()=>Hi,_addOrOverwriteComponent:()=>Pd,_apps:()=>Fr,_clearComponents:()=>nS,_components:()=>Ui,_getProvider:()=>Vu,_isFirebaseApp:()=>Nd,_isFirebaseServerApp:()=>Pe,_isFirebaseServerAppSettings:()=>cw,_registerComponent:()=>hn,_removeServiceInstance:()=>ow,_serverApps:()=>Gi,_setTrustedScriptSrc:()=>gS,deleteApp:()=>Gu,getApp:()=>Od,getApps:()=>iS,initializeApp:()=>Mu,initializeServerApp:()=>sS,onLog:()=>Fd,registerVersion:()=>St,setLogLevel:()=>Ld});function AR(r){return r.getComponent()?.type==="VERSION"}function Hi(r,e){try{r.container.addComponent(e)}catch(t){Pn.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Pd(r,e){r.container.addOrOverwriteComponent(e)}function hn(r){let e=r.name;if(Ui.has(e))return Pn.debug(`There were multiple attempts to register component ${e}.`),!1;Ui.set(e,r);for(let t of Fr.values())Hi(t,r);for(let t of Gi.values())Hi(t,r);return!0}function Vu(r,e){let t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function ow(r,e,t=Nn){Vu(r,e).clearInstance(t)}function Nd(r){return r.options!==void 0}function cw(r){return Nd(r)?!1:"authIdToken"in r||"appCheckToken"in r||"releaseOnDeref"in r||"automaticDataCollectionEnabled"in r}function Pe(r){return r==null?!1:r.settings!==void 0}function nS(){Ui.clear()}function rw(r,e){let t=mo(r.split(".")[1]);if(t===null){console.error(`FirebaseServerApp ${e} is invalid: second part could not be parsed.`);return}if(JSON.parse(t).exp===void 0){console.error(`FirebaseServerApp ${e} is invalid: expiration claim could not be parsed`);return}let s=JSON.parse(t).exp*1e3,i=new Date().getTime();s-i<=0&&console.error(`FirebaseServerApp ${e} is invalid: the token has expired.`)}function Mu(r,e={}){let t=r;typeof e!="object"&&(e={name:e});let n={name:Nn,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Vt.create("bad-app-name",{appName:String(s)});if(t||(t=Ru()),!t)throw Vt.create("no-options");let i=Fr.get(s);if(i)if(nn(t,i.options)){if(nn(n,i.config))return i;throw Vt.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Vt.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});let a=new Io(s);for(let c of Ui.values())a.addComponent(c);let o=new ku(t,n,a);return Fr.set(s,o),o}function sS(r,e={}){if(Hy()&&!hd())throw Vt.create("invalid-server-app-environment");let t,n=e||{};if(r&&(Nd(r)?t=r.options:cw(r)?n=r:t=r),n.automaticDataCollectionEnabled===void 0&&(n.automaticDataCollectionEnabled=!0),t||(t=Ru()),!t)throw Vt.create("no-options");let s={...n,...t};s.releaseOnDeref!==void 0&&delete s.releaseOnDeref;let i=B=>[...B].reduce((d,p)=>Math.imul(31,d)+p.charCodeAt(0)|0,0);if(n.releaseOnDeref!==void 0&&typeof FinalizationRegistry>"u")throw Vt.create("finalization-registry-not-supported",{});let a=""+i(JSON.stringify(s)),o=Gi.get(a);if(o)return o.incRefCount(n.releaseOnDeref),o;let c=new Io(a);for(let B of Ui.values())c.addComponent(B);let l=new vd(t,n,a,c);return Gi.set(a,l),l}function Od(r=Nn){let e=Fr.get(r);if(!e&&r===Nn&&Ru())return Mu();if(!e)throw Vt.create("no-app",{appName:r});return e}function iS(){return Array.from(Fr.values())}async function Gu(r){let e=!1,t=r.name;Fr.has(t)?(e=!0,Fr.delete(t)):Gi.has(t)&&r.decRefCount()<=0&&(Gi.delete(t),e=!0),e&&(await Promise.all(r.container.getProviders().map(n=>n.delete())),r.isDeleted=!0)}function St(r,e,t){let n=tS[r]??r;t&&(n+=`-${t}`);let s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){let a=[`Unable to register library "${n}" with version "${e}":`];s&&a.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Pn.warn(a.join(" "));return}hn(new Bt(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}function Fd(r,e){if(r!==null&&typeof r!="function")throw Vt.create("invalid-log-argument");Wy(r,e)}function Ld(r){zy(r)}function uw(){return Dd||(Dd=tw(aS,oS,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(Do)}catch(t){console.warn(t)}}}}).catch(r=>{throw Vt.create("idb-open",{originalErrorMessage:r.message})})),Dd}async function cS(r){try{let t=(await uw()).transaction(Do),n=await t.objectStore(Do).get(lw(r));return await t.done,n}catch(e){if(e instanceof Qe)Pn.warn(e.message);else{let t=Vt.create("idb-get",{originalErrorMessage:e?.message});Pn.warn(t.message)}}}async function sw(r,e){try{let n=(await uw()).transaction(Do,"readwrite");await n.objectStore(Do).put(e,lw(r)),await n.done}catch(t){if(t instanceof Qe)Pn.warn(t.message);else{let n=Vt.create("idb-set",{originalErrorMessage:t?.message});Pn.warn(n.message)}}}function lw(r){return`${r.name}!${r.options.appId}`}function iw(){return new Date().toISOString().substring(0,10)}function BS(r,e=uS){let t=[],n=r.slice();for(let s of r){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),aw(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),aw(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}function aw(r){return Co(JSON.stringify({version:2,heartbeats:r})).length}function hS(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}function dS(r){hn(new Bt("platform-logger",e=>new Td(e),"PRIVATE")),hn(new Bt("heartbeat",e=>new bd(e),"PRIVATE")),St(xu,Ad,r),St(xu,Ad,"esm2020"),St("fire-js","")}function hw(r){if(!fS.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function pS(){if(Lu===void 0){Lu=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Lu=r.createPolicy(Sd,{createScriptURL:hw})}catch{Bw=!0}}return Lu}function gS(r,e){hw(e);let t=pS();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw Bw&&Pn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${Sd}" Trusted Types policy. To fix this, add "${Sd}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}var Td,xu,Ad,Pn,vR,bR,RR,SR,PR,NR,OR,FR,LR,xR,kR,VR,MR,GR,UR,HR,qR,jR,KR,JR,zR,WR,QR,$R,YR,XR,ZR,eS,Nn,tS,Fr,Gi,Ui,rS,Vt,ku,vd,dn,aS,oS,Do,Dd,uS,lS,bd,Rd,Sd,fS,Lu,Bw,Ls=We(()=>{Or();Fs();Bn();Bn();nw();/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Td=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(AR(t)){let n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}};xu="@firebase/app",Ad="0.16.7";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Pn=new Rn("@firebase/app"),vR="@firebase/app-compat",bR="@firebase/analytics-compat",RR="@firebase/analytics",SR="@firebase/app-check-compat",PR="@firebase/app-check",NR="@firebase/auth",OR="@firebase/auth-compat",FR="@firebase/crashlytics",LR="@firebase/database",xR="@firebase/data-connect",kR="@firebase/database-compat",VR="@firebase/functions",MR="@firebase/functions-compat",GR="@firebase/installations",UR="@firebase/installations-compat",HR="@firebase/messaging",qR="@firebase/messaging-compat",jR="@firebase/performance",KR="@firebase/performance-compat",JR="@firebase/remote-config",zR="@firebase/remote-config-compat",WR="@firebase/storage",QR="@firebase/storage-compat",$R="@firebase/firestore",YR="@firebase/ai",XR="@firebase/firestore-compat",ZR="firebase",eS="13.4.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Nn="[DEFAULT]",tS={[xu]:"fire-core",[vR]:"fire-core-compat",[RR]:"fire-analytics",[bR]:"fire-analytics-compat",[PR]:"fire-app-check",[SR]:"fire-app-check-compat",[NR]:"fire-auth",[OR]:"fire-auth-compat",[FR]:"fire-cls",[LR]:"fire-rtdb",[xR]:"fire-data-connect",[kR]:"fire-rtdb-compat",[VR]:"fire-fn",[MR]:"fire-fn-compat",[GR]:"fire-iid",[UR]:"fire-iid-compat",[HR]:"fire-fcm",[qR]:"fire-fcm-compat",[jR]:"fire-perf",[KR]:"fire-perf-compat",[JR]:"fire-rc",[zR]:"fire-rc-compat",[WR]:"fire-gcs",[QR]:"fire-gcs-compat",[$R]:"fire-fst",[XR]:"fire-fst-compat",[YR]:"fire-vertex","fire-js":"fire-js",[ZR]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fr=new Map,Gi=new Map,Ui=new Map;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */rS={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vt=new tn("app","Firebase",rS);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ku=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Bt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Vt.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */vd=class extends ku{constructor(e,t,n,s){let i=t.automaticDataCollectionEnabled!==void 0?t.automaticDataCollectionEnabled:!0,a={name:n,automaticDataCollectionEnabled:i};if(e.apiKey!==void 0)super(e,a,s);else{let o=e;super(o.options,a,s)}this._serverConfig={automaticDataCollectionEnabled:i,...t},this._serverConfig.authIdToken&&rw(this._serverConfig.authIdToken,"authIdToken"),this._serverConfig.appCheckToken&&rw(this._serverConfig.appCheckToken,"appCheckToken"),this._finalizationRegistry=null,typeof FinalizationRegistry<"u"&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,St(xu,Ad,"serverapp")}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,e!==void 0&&this._finalizationRegistry!==null&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){this.isDeleted||Gu(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw Vt.create("server-app-deleted")}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */dn=eS;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */aS="firebase-heartbeat-database",oS=1,Do="firebase-heartbeat-store",Dd=null;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */uS=1024,lS=30,bd=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Rd(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=iw();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>lS){let s=hS(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){Pn.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=iw(),{heartbeatsToSend:t,unsentEntries:n}=BS(this._heartbeatsCache.heartbeats),s=Co(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return Pn.warn(e),""}}};Rd=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Pr()?jy().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await cS(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return sw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let n=await this.read();return sw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Sd="firebase-js-sdk-policy",fS=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Bw=!1;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */dS("")});function mS(r){let e={},t={__esModule:!0,initializeApp:i,app:s,registerVersion:St,setLogLevel:Ld,onLog:Fd,apps:null,SDK_VERSION:dn,INTERNAL:{registerComponent:o,removeApp:n,useAsService:c,modularAPIs:xd}};t.default=t,Object.defineProperty(t,"apps",{get:a});function n(l){delete e[l]}function s(l){if(l=l||Nn,!pd(e,l))throw dw.create("no-app",{appName:l});return e[l]}s.App=r;function i(l,B={}){let d=Mu(l,B);if(pd(e,d.name))return e[d.name];let p=new r(d,t);return e[d.name]=p,p}function a(){return Object.keys(e).map(l=>e[l])}function o(l){let B=l.name,d=B.replace("-compat","");if(hn(l)&&l.type==="PUBLIC"){let p=(C=s())=>{if(typeof C[d]!="function")throw dw.create("invalid-app-argument",{appName:B});return C[d]()};l.serviceProps!==void 0&&Eo(p,l.serviceProps),t[d]=p,r.prototype[d]=function(...C){return this._getService.bind(this,B).apply(this,l.multipleInstances?C:[])}}return l.type==="PUBLIC"?t[d]:null}function c(l,B){return B==="serverAuth"?null:B}return t}function pw(){let r=mS(kd);r.INTERNAL={...r.INTERNAL,createFirebaseNamespace:pw,extendNamespace:e,createSubscribe:Nu,ErrorFactory:tn,deepExtend:Eo};function e(t){Eo(r,t)}return r}function wS(r){St(_S,yS,r)}var kd,CS,dw,ES,fw,_S,yS,Lr,Uu=We(()=>{Bn();Or();Ls();Ls();Fs();/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */kd=class{constructor(e,t){this._delegate=e,this.firebase=t,Hi(e,new Bt("app-compat",()=>this,"PUBLIC")),this.container=e.container}get automaticDataCollectionEnabled(){return this._delegate.automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this._delegate.automaticDataCollectionEnabled=e}get name(){return this._delegate.name}get options(){return this._delegate.options}delete(){return new Promise(e=>{this._delegate.checkDestroyed(),e()}).then(()=>(this.firebase.INTERNAL.removeApp(this.name),Gu(this._delegate)))}_getService(e,t=Nn){this._delegate.checkDestroyed();let n=this._delegate.container.getProvider(e);return!n.isInitialized()&&n.getComponent()?.instantiationMode==="EXPLICIT"&&n.initialize(),n.getImmediate({identifier:t})}_removeServiceInstance(e,t=Nn){this._delegate.container.getProvider(e).clearInstance(t)}_addComponent(e){Hi(this._delegate,e)}_addOrOverwriteComponent(e){Pd(this._delegate,e)}toJSON(){return{name:this.name,automaticDataCollectionEnabled:this.automaticDataCollectionEnabled,options:this.options}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */CS={"no-app":"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance."},dw=new tn("app-compat","Firebase",CS);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ES=pw();/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */fw=new Rn("@firebase/app-compat"),_S="@firebase/app-compat",yS="0.5.23";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */try{let r=_o();if(r.firebase!==void 0){fw.warn(`
      Warning: Firebase is already defined in the global scope. Please make sure
      Firebase library is only loaded once.
    `);let e=r.firebase.SDK_VERSION;e&&e.indexOf("LITE")>=0&&fw.warn(`
        Warning: You are trying to load Firebase while using Firebase Performance standalone script.
        You should load Firebase Performance with this instance of Firebase to avoid loading duplicate code.
        `)}}catch{}Lr=ES;wS()});function IS(){return{"admin-restricted-operation":"This operation is restricted to administrators only.","argument-error":"","app-not-authorized":"This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.","app-not-installed":"The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.","captcha-check-failed":"The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.","code-expired":"The SMS code has expired. Please re-send the verification code to try again.","cordova-not-ready":"Cordova framework is not ready.","cors-unsupported":"This browser is not supported.","credential-already-in-use":"This credential is already associated with a different user account.","custom-token-mismatch":"The custom token corresponds to a different audience.","requires-recent-login":"This operation is sensitive and requires recent authentication. Log in again before retrying this request.","dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.","dynamic-link-not-activated":"Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.","email-change-needs-verification":"Multi-factor users must always have a verified email.","email-already-in-use":"The email address is already in use by another account.","emulator-config-failed":'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',"expired-action-code":"The action code has expired.","cancelled-popup-request":"This operation has been cancelled due to another conflicting popup being opened.","internal-error":"An internal AuthError has occurred.","invalid-app-credential":"The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.","invalid-app-id":"The mobile app identifier is not registered for the current project.","invalid-user-token":"This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.","invalid-auth-event":"An internal AuthError has occurred.","invalid-verification-code":"The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.","invalid-continue-uri":"The continue URL provided in the request is invalid.","invalid-cordova-configuration":"The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.","invalid-custom-token":"The custom token format is incorrect. Please check the documentation.","invalid-dynamic-link-domain":"The provided dynamic link domain is not configured or authorized for the current project.","invalid-email":"The email address is badly formatted.","invalid-emulator-scheme":"Emulator URL must start with a valid scheme (http:// or https://).","invalid-api-key":"Your API key is invalid, please check you have copied it correctly.","invalid-cert-hash":"The SHA-1 certificate hash provided is invalid.","invalid-credential":"The supplied auth credential is incorrect, malformed or has expired.","invalid-message-payload":"The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-multi-factor-session":"The request does not contain a valid proof of first factor successful sign-in.","invalid-oauth-provider":"EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.","invalid-oauth-client-id":"The OAuth client ID provided is either invalid or does not match the specified API key.","unauthorized-domain":"This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.","invalid-action-code":"The action code is invalid. This can happen if the code is malformed, expired, or has already been used.","wrong-password":"The password is invalid or the user does not have a password.","invalid-persistence-type":"The specified persistence type is invalid. It can only be local, session or none.","invalid-phone-number":"The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].","invalid-provider-id":"The specified provider ID is invalid.","invalid-recipient-email":"The email corresponding to this action failed to send as the provided recipient email address is invalid.","invalid-sender":"The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-verification-id":"The verification ID used to create the phone auth credential is invalid.","invalid-tenant-id":"The Auth instance's tenant ID is invalid.","login-blocked":"Login blocked by user-provided method: {$originalMessage}","missing-android-pkg-name":"An Android Package Name must be provided if the Android App is required to be installed.","auth-domain-config-required":"Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.","missing-app-credential":"The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.","missing-verification-code":"The phone auth credential was created with an empty SMS verification code.","missing-continue-uri":"A continue URL must be provided in the request.","missing-iframe-start":"An internal AuthError has occurred.","missing-ios-bundle-id":"An iOS Bundle ID must be provided if an App Store ID is provided.","missing-or-invalid-nonce":"The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.","missing-password":"A non-empty password must be provided","missing-multi-factor-info":"No second factor identifier is provided.","missing-multi-factor-session":"The request is missing proof of first factor successful sign-in.","missing-phone-number":"To send verification codes, provide a phone number for the recipient.","missing-verification-id":"The phone auth credential was created with an empty verification ID.","app-deleted":"This instance of FirebaseApp has been deleted.","multi-factor-info-not-found":"The user does not have a second factor matching the identifier provided.","multi-factor-auth-required":"Proof of ownership of a second factor is required to complete sign-in.","account-exists-with-different-credential":"An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.","network-request-failed":"A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.","no-auth-event":"An internal AuthError has occurred.","no-such-provider":"User was not linked to an account with the given provider.","null-user":"A null user object was provided as the argument for an operation which requires a non-null user object.","operation-not-allowed":"The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.","operation-not-supported-in-this-environment":'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',"popup-blocked":"Unable to establish a connection with the popup. It may have been blocked by the browser.","popup-closed-by-user":"The popup has been closed by the user before finalizing the operation.","provider-already-linked":"User can only be linked to one identity for the given provider.","quota-exceeded":"The project's quota for this operation has been exceeded.","redirect-cancelled-by-user":"The redirect operation has been cancelled by the user before finalizing.","redirect-operation-pending":"A redirect sign-in operation is already pending.","rejected-credential":"The request contains malformed or mismatching credentials.","second-factor-already-in-use":"The second factor is already enrolled on this account.","maximum-second-factor-count-exceeded":"The maximum allowed number of second factors on a user has been exceeded.","tenant-id-mismatch":"The provided tenant ID does not match the Auth instance's tenant ID",timeout:"The operation has timed out.","user-token-expired":"The user's credential is no longer valid. The user must sign in again.","too-many-requests":"We have blocked all requests from this device due to unusual activity. Try again later.","unauthorized-continue-uri":"The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.","unsupported-first-factor":"Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.","unsupported-persistence-type":"The current environment does not support the specified persistence type.","unsupported-tenant-operation":"This operation is not supported in a multi-tenant context.","unverified-email":"The operation requires a verified email.","user-cancelled":"The user did not grant your application the permissions it requested.","user-not-found":"There is no user record corresponding to this identifier. The user may have been deleted.","user-disabled":"The user account has been disabled by an administrator.","user-mismatch":"The supplied credentials do not correspond to the previously signed in user.","user-signed-out":"","weak-password":"The password must be 6 characters long or more.","web-storage-unsupported":"This browser is not supported or 3rd party cookies and data may be disabled.","already-initialized":"initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.","missing-recaptcha-token":"The reCAPTCHA token is missing when sending request to the backend.","invalid-recaptcha-token":"The reCAPTCHA token is invalid when sending request to the backend.","invalid-recaptcha-action":"The reCAPTCHA action is invalid when sending request to the backend.","recaptcha-not-enabled":"reCAPTCHA Enterprise integration is not enabled for this project.","missing-client-type":"The reCAPTCHA client type is missing when sending request to the backend.","missing-recaptcha-version":"The reCAPTCHA version is missing when sending request to the backend.","invalid-req-type":"Invalid request parameters.","invalid-recaptcha-version":"The reCAPTCHA version is invalid when sending request to the backend.","unsupported-password-policy-schema-version":"The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.","password-does-not-meet-requirements":"The password does not meet the requirements.","invalid-hosting-link-domain":"The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)."}}function Fw(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}function ju(r,...e){zu.logLevel<=he.WARN&&zu.warn(`Auth (${dn}): ${r}`,...e)}function Ku(r,...e){zu.logLevel<=he.ERROR&&zu.error(`Auth (${dn}): ${r}`,...e)}function ot(r,...e){throw mf(r,...e)}function Ye(r,...e){return mf(r,...e)}function fl(r,e,t){let n={...Lw(),[e]:t};return new tn("auth","Firebase",n).create(e,{appName:r.name})}function ht(r){return fl(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function zi(r,e,t){let n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&ot(r,"argument-error"),fl(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function mf(r,...e){if(typeof r!="string"){let t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return xw.create(r,...e)}function q(r,e,...t){if(!r)throw mf(e,...t)}function On(r){let e="INTERNAL ASSERTION FAILED: "+r;throw Ku(e),new Error(e)}function rn(r,e){r||On(e)}function Oo(){return typeof self<"u"&&self.location?.href||""}function Ef(){return gw()==="http:"||gw()==="https:"}function gw(){return typeof self<"u"&&self.location?.protocol||null}function DS(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Ef()||Su()||"connection"in navigator)?navigator.onLine:!0}function TS(){if(typeof navigator>"u")return null;let r=navigator;return r.languages&&r.languages[0]||r.language||null}function _f(r,e){rn(r.emulator,"Emulator should always be set here");let{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}function xe(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function ke(r,e,t,n,s={}){return kw(r,s,async()=>{let i={},a={};n&&(e==="GET"?a=n:i={body:JSON.stringify(n)});let o=Ps({...a,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);let l={method:e,headers:c,...i};return qy()||(l.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&Ns(r.emulatorConfig.host)&&(l.credentials="include"),Fo.fetch()(await Vw(r,r.config.apiHost,t,o),l)})}async function kw(r,e,t){r._canInitEmulator=!1;let n={...AS,...e};try{let s=new Kd(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Ao(r,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let o=i.ok?a.errorMessage:a.error.message,[c,l]=o.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Ao(r,"credential-already-in-use",a);if(c==="EMAIL_EXISTS")throw Ao(r,"email-already-in-use",a);if(c==="USER_DISABLED")throw Ao(r,"user-disabled",a);let B=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(l)throw fl(r,B,l);ot(r,B)}}catch(s){if(s instanceof Qe)throw s;ot(r,"network-request-failed",{message:String(s)})}}async function sr(r,e,t,n,s={}){let i=await ke(r,e,t,n,s);return"mfaPendingCredential"in i&&ot(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function Vw(r,e,t,n){let s=`${e}${t}?${n}`,i=r,a=i.config.emulator?_f(r.config,s):`${r.config.apiScheme}://${s}`;return vS.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function RS(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}function Ao(r,e,t){let n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);let s=Ye(r,e,n);return s.customData._tokenResponse=t,s}function Cw(r){return r!==void 0&&r.getResponse!==void 0}function mw(r){return r!==void 0&&r.enterprise!==void 0}async function SS(r){return(await ke(r,"GET","/v1/recaptchaParams")).recaptchaSiteKey||""}async function Mw(r,e){return ke(r,"GET","/v2/recaptchaConfig",xe(r,e))}async function PS(r,e){return ke(r,"POST","/v1/accounts:delete",e)}async function NS(r,e){return ke(r,"POST","/v1/accounts:update",e)}async function Qu(r,e){return ke(r,"POST","/v1/accounts:lookup",e)}function vo(r){if(r)try{let e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Gw(r,e=!1){let t=se(r),n=await t.getIdToken(e),s=pl(n);q(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:n,authTime:vo(Vd(s.auth_time)),issuedAtTime:vo(Vd(s.iat)),expirationTime:vo(Vd(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Vd(r){return Number(r)*1e3}function pl(r){let[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Ku("JWT malformed, contained fewer than 3 sections"),null;try{let s=mo(t);return s?JSON.parse(s):(Ku("Failed to decode base64 JWT payload"),null)}catch(s){return Ku("Caught error parsing JWT payload as JSON",s?.toString()),null}}function Ew(r){let e=pl(r);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function rr(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof Qe&&OS(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function OS({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}async function xo(r){let e=r.auth,t=await r.getIdToken(),n=await rr(r,Qu(e,{idToken:t}));q(n?.users.length,e,"internal-error");let s=n.users[0];r._notifyReloadListener(s);let i=s.providerUserInfo?.length?Hw(s.providerUserInfo):[],a=FS(r.providerData,i),o=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!a?.length,l=o?c:!1,B={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Lo(s.createdAt,s.lastLoginAt),isAnonymous:l};Object.assign(r,B)}async function Uw(r){let e=se(r);await xo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function FS(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function Hw(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}async function LS(r,e){let t=await kw(r,{},async()=>{let n=Ps({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,a=await Vw(r,s,"/v1/token",`key=${i}`),o=await r._getAdditionalHeaders();o["Content-Type"]="application/x-www-form-urlencoded";let c={method:"POST",headers:o,body:n};return r.emulatorConfig&&Ns(r.emulatorConfig.host)&&(c.credentials="include"),Fo.fetch()(a,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function xS(r,e){return ke(r,"POST","/v2/accounts:revokeToken",xe(r,e))}function xr(r,e){q(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}function Pt(r){rn(r instanceof Function,"Expected a class definition");let e=_w.get(r);return e?(rn(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,_w.set(r,e),e)}function tr(r,e,t){return`firebase:${r}:${e}:${t}`}function yw(r){let e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Jw(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(qw(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(zw(e))return"Blackberry";if(Ww(e))return"Webos";if(jw(e))return"Safari";if((e.includes("chrome/")||Kw(e))&&!e.includes("edge/"))return"Chrome";if(Wi(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function qw(r=Se()){return/firefox\//i.test(r)}function jw(r=Se()){let e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Kw(r=Se()){return/crios\//i.test(r)}function Jw(r=Se()){return/iemobile/i.test(r)}function Wi(r=Se()){return/android/i.test(r)}function zw(r=Se()){return/blackberry/i.test(r)}function Ww(r=Se()){return/webos/i.test(r)}function Qi(r=Se()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function Qw(r=Se()){return/(iPad|iPhone|iPod).*OS 7_\d/i.test(r)||/(iPad|iPhone|iPod).*OS 8_\d/i.test(r)}function kS(r=Se()){return Qi(r)&&!!window.navigator?.standalone}function VS(){return Pu()&&document.documentMode===10}function $w(r=Se()){return Qi(r)||Wi(r)||Ww(r)||zw(r)||/windows phone/i.test(r)||Jw(r)}function yf(r,e=[]){let t;switch(r){case"Browser":t=yw(Se());break;case"Worker":t=`${yw(Se())}-${r}`;break;default:t=r}let n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${dn}/${n}`}async function MS(r,e={}){return ke(r,"GET","/v2/passwordPolicy",xe(r,e))}function Ve(r){return se(r)}function US(r){Jo=r}function wf(r){return Jo.loadJS(r)}function HS(){return Jo.recaptchaV2Script}function qS(){return Jo.recaptchaEnterpriseScript}function jS(){return Jo.gapiScript}function Yw(r){return`__${r}${Math.floor(Math.random()*1e6)}`}function zS(r){let e=[],t="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let n=0;n<r;n++)e.push(t.charAt(Math.floor(Math.random()*t.length)));return e.join("")}async function To(r,e,t,n=!1,s=!1){let i=new ko(r),a;if(s)a=So;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let o={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in o){let c=o.phoneEnrollmentInfo.phoneNumber,l=o.phoneEnrollmentInfo.recaptchaToken;Object.assign(o,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in o){let c=o.phoneSignInInfo.recaptchaToken;Object.assign(o,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return o}return n?Object.assign(o,{captchaResp:a}):Object.assign(o,{captchaResponse:a}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function kr(r,e,t,n,s){if(s==="EMAIL_PASSWORD_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let i=await To(r,e,t,t==="getOobCode");return n(r,i)}else return n(r,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let a=await To(r,e,t,t==="getOobCode");return n(r,a)}else return Promise.reject(i)});else if(s==="PHONE_PROVIDER")if(r._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let i=await To(r,e,t);return n(r,i).catch(async a=>{if(r._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(a.code==="auth/missing-recaptcha-token"||a.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let o=await To(r,e,t,!1,!0);return n(r,o)}return Promise.reject(a)})}else{let i=await To(r,e,t,!1,!0);return n(r,i)}else return Promise.reject(s+" provider is not supported.")}async function QS(r){let e=Ve(r),t=await Mw(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new Wu(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new ko(e).verify()}function $S(r,e){let t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(Pt);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function If(r,e,t){let n=Ve(r);q(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=Xw(e),{host:a,port:o}=YS(e),c=o===null?"":`:${o}`,l={url:`${i}//${a}${c}/`},B=Object.freeze({host:a,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){q(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),q(nn(l,n.config.emulator)&&nn(B,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=l,n.emulatorConfig=B,n.settings.appVerificationDisabledForTesting=!0,Ns(a)?Ou(`${i}//${a}${c}`):s||XS()}function Xw(r){let e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function YS(r){let e=Xw(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};let n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){let i=s[1];return{host:i,port:Iw(n.substr(i.length+1))}}else{let[i,a]=n.split(":");return{host:i,port:Iw(a)}}}function Iw(r){if(!r)return null;let e=Number(r);return isNaN(e)?null:e}function XS(){function r(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}async function Zw(r,e){return ke(r,"POST","/v1/accounts:resetPassword",xe(r,e))}async function ZS(r,e){return ke(r,"POST","/v1/accounts:update",e)}async function eP(r,e){return ke(r,"POST","/v1/accounts:signUp",e)}async function tP(r,e){return ke(r,"POST","/v1/accounts:update",xe(r,e))}async function nP(r,e){return sr(r,"POST","/v1/accounts:signInWithPassword",xe(r,e))}async function gl(r,e){return ke(r,"POST","/v1/accounts:sendOobCode",xe(r,e))}async function rP(r,e){return gl(r,e)}async function sP(r,e){return gl(r,e)}async function iP(r,e){return gl(r,e)}async function aP(r,e){return gl(r,e)}async function oP(r,e){return sr(r,"POST","/v1/accounts:signInWithEmailLink",xe(r,e))}async function cP(r,e){return sr(r,"POST","/v1/accounts:signInWithEmailLink",xe(r,e))}async function nr(r,e){return sr(r,"POST","/v1/accounts:signInWithIdp",xe(r,e))}async function Dw(r,e){return ke(r,"POST","/v1/accounts:sendVerificationCode",xe(r,e))}async function lP(r,e){return sr(r,"POST","/v1/accounts:signInWithPhoneNumber",xe(r,e))}async function BP(r,e){let t=await sr(r,"POST","/v1/accounts:signInWithPhoneNumber",xe(r,e));if(t.temporaryProof)throw Ao(r,"account-exists-with-different-credential",t);return t}async function dP(r,e){let t={...e,operation:"REAUTH"};return sr(r,"POST","/v1/accounts:signInWithPhoneNumber",xe(r,t),hP)}function fP(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function pP(r){let e=Nr(Mi(r)).link,t=e?Nr(Mi(e)).deep_link_id:null,n=Nr(Mi(r)).deep_link_id;return(n?Nr(Mi(n)).link:null)||n||t||e||r}async function eI(r,e){return sr(r,"POST","/v1/accounts:signUp",xe(r,e))}function Tw(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}async function Df(r){if(Pe(r.app))return Promise.reject(ht(r));let e=Ve(r);if(await e._initializationPromise,e.currentUser?.isAnonymous)return new gn({user:e.currentUser,providerId:null,operationType:"signIn"});let t=await eI(e,{returnSecureToken:!0}),n=await gn._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(n.user),n}function tI(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Zd._fromErrorAndOperation(r,i,e,n):i})}function nI(r){return new Set(r.map(({providerId:e})=>e).filter(e=>!!e))}async function Tf(r,e){let t=se(r);await Cl(!0,t,e);let{providerUserInfo:n}=await NS(t.auth,{idToken:await t.getIdToken(),deleteProvider:[e]}),s=nI(n||[]);return t.providerData=t.providerData.filter(i=>s.has(i.providerId)),s.has("phone")||(t.phoneNumber=null),await t.auth._persistUserIfCurrent(t),t}async function Af(r,e,t=!1){let n=await rr(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return gn._forOperation(r,"link",n)}async function Cl(r,e,t){await xo(e);let n=nI(e.providerData),s=r===!1?"provider-already-linked":"no-such-provider";q(n.has(t)===r,e.auth,s)}async function rI(r,e,t=!1){let{auth:n}=r;if(Pe(n.app))return Promise.reject(ht(n));let s="reauthenticate";try{let i=await rr(r,tI(n,s,e,r),t);q(i.idToken,n,"internal-error");let a=pl(i.idToken);q(a,n,"internal-error");let{sub:o}=a;return q(r.uid===o,n,"user-mismatch"),gn._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&ot(n,"user-mismatch"),i}}async function sI(r,e,t=!1){if(Pe(r.app))return Promise.reject(ht(r));let n="signIn",s=await tI(r,n,e),i=await gn._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}async function $i(r,e){return sI(Ve(r),e)}async function ml(r,e){let t=se(r);return await Cl(!1,t,e.providerId),Af(t,e)}async function El(r,e){return rI(se(r),e)}async function mP(r,e){return sr(r,"POST","/v1/accounts:signInWithCustomToken",xe(r,e))}async function vf(r,e){if(Pe(r.app))return Promise.reject(ht(r));let t=Ve(r),n=await mP(t,{token:e,returnSecureToken:!0}),s=await gn._fromIdTokenResponse(t,"signIn",n);return await t._updateCurrentUser(s.user),s}function _l(r,e,t){q(t.url?.length>0,r,"invalid-continue-uri"),q(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),q(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(q(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(q(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}async function bf(r){let e=Ve(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Rf(r,e,t){let n=Ve(r),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&_l(n,s,t),await kr(n,s,"getOobCode",sP,"EMAIL_PASSWORD_PROVIDER")}async function Sf(r,e,t){await Zw(se(r),{oobCode:e,newPassword:t}).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&bf(r),n})}async function Pf(r,e){await tP(se(r),{oobCode:e})}async function yl(r,e){let t=se(r),n=await Zw(t,{oobCode:e}),s=n.requestType;switch(q(s,t,"internal-error"),s){case"EMAIL_SIGNIN":break;case"VERIFY_AND_CHANGE_EMAIL":q(n.newEmail,t,"internal-error");break;case"REVERT_SECOND_FACTOR_ADDITION":q(n.mfaInfo,t,"internal-error");default:q(n.email,t,"internal-error")}let i=null;return n.mfaInfo&&(i=Vs._fromServerResponse(Ve(t),n.mfaInfo)),{data:{email:(n.requestType==="VERIFY_AND_CHANGE_EMAIL"?n.newEmail:n.email)||null,previousEmail:(n.requestType==="VERIFY_AND_CHANGE_EMAIL"?n.email:n.newEmail)||null,multiFactorInfo:i},operation:s}}async function Nf(r,e){let{data:t}=await yl(se(r),e);return t.email}async function Of(r,e,t){if(Pe(r.app))return Promise.reject(ht(r));let n=Ve(r),a=await kr(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",eI,"EMAIL_PASSWORD_PROVIDER").catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&bf(r),c}),o=await gn._fromIdTokenResponse(n,"signIn",a);return await n._updateCurrentUser(o.user),o}function Ff(r,e,t){return Pe(r.app)?Promise.reject(ht(r)):$i(se(r),Ln.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&bf(r),n})}async function Lf(r,e,t){let n=Ve(r),s={requestType:"EMAIL_SIGNIN",email:e,clientType:"CLIENT_TYPE_WEB"};function i(a,o){q(o.handleCodeInApp,n,"argument-error"),o&&_l(n,a,o)}i(s,t),await kr(n,s,"getOobCode",iP,"EMAIL_PASSWORD_PROVIDER")}function xf(r,e){return Mo.parseLink(e)?.operation==="EMAIL_SIGNIN"}async function kf(r,e,t){if(Pe(r.app))return Promise.reject(ht(r));let n=se(r),s=Ln.credentialWithLink(e,t||Oo());return q(s._tenantId===(n.tenantId||null),n,"tenant-id-mismatch"),$i(n,s)}async function EP(r,e){return ke(r,"POST","/v1/accounts:createAuthUri",xe(r,e))}async function Vf(r,e){let t=Ef()?Oo():"http://localhost",n={identifier:e,continueUri:t},{signinMethods:s}=await EP(se(r),n);return s||[]}async function Mf(r,e){let t=se(r),s={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&_l(t.auth,s,e);let{email:i}=await rP(t.auth,s);i!==r.email&&await r.reload()}async function Gf(r,e,t){let n=se(r),i={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await r.getIdToken(),newEmail:e};t&&_l(n.auth,i,t);let{email:a}=await aP(n.auth,i);a!==r.email&&await r.reload()}async function _P(r,e){return ke(r,"POST","/v1/accounts:update",e)}async function Uf(r,e){let{displayName:t,photoURL:n}=e;if(t===void 0&&n===void 0)return;let s=se(r),a={idToken:await s.getIdToken(),displayName:t,photoUrl:n,returnSecureToken:!0},o=await rr(s,_P(s.auth,a));s.displayName=o.displayName||null,s.photoURL=o.photoUrl||null;let c=s.providerData.find(({providerId:l})=>l==="password");c&&(c.displayName=s.displayName,c.photoURL=s.photoURL),await s._updateTokensIfNecessary(o)}function Hf(r,e){let t=se(r);return Pe(t.auth.app)?Promise.reject(ht(t.auth)):iI(t,e,null)}function qf(r,e){return iI(se(r),null,e)}async function iI(r,e,t){let{auth:n}=r,i={idToken:await r.getIdToken(),returnSecureToken:!0};e&&(i.email=e),t&&(i.password=t);let a=await rr(r,ZS(n,i));await r._updateTokensIfNecessary(a,!0)}function yP(r){if(!r)return null;let{providerId:e}=r,t=r.rawUserInfo?JSON.parse(r.rawUserInfo):{},n=r.isNewUser||r.kind==="identitytoolkit#SignupNewUserResponse";if(!e&&r?.idToken){let s=pl(r.idToken)?.firebase?.sign_in_provider;if(s){let i=s!=="anonymous"&&s!=="custom"?s:null;return new Vr(n,i)}}if(!e)return null;switch(e){case"facebook.com":return new nf(n,t);case"github.com":return new rf(n,t);case"google.com":return new sf(n,t);case"twitter.com":return new af(n,t,r.screenName||null);case"custom":case"anonymous":return new Vr(n,null);default:return new Vr(n,e,t)}}function jf(r){let{user:e,_tokenResponse:t}=r;return e.isAnonymous&&!t?{providerId:null,isNewUser:!1,profile:null}:yP(t)}function Kf(r,e){let t=se(r),n=e;return q(e.customData.operationType,t,"argument-error"),q(n.customData._serverResponse?.mfaPendingCredential,t,"argument-error"),of._fromError(t,n)}function Aw(r,e){return ke(r,"POST","/v2/accounts/mfaEnrollment:start",xe(r,e))}function wP(r,e){return ke(r,"POST","/v2/accounts/mfaEnrollment:finalize",xe(r,e))}function IP(r,e){return ke(r,"POST","/v2/accounts/mfaEnrollment:start",xe(r,e))}function DP(r,e){return ke(r,"POST","/v2/accounts/mfaEnrollment:finalize",xe(r,e))}function TP(r,e){return ke(r,"POST","/v2/accounts/mfaEnrollment:withdraw",xe(r,e))}function Jf(r){let e=se(r);return Md.has(e)||Md.set(e,cf._fromUser(e)),Md.get(e)}function Gd(r){let e=r.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),t=RegExp(`${e}=([^;]+)`);return document.cookie.match(t)?.[1]??null}function Ud(r){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${r.split(":")[3]}`}function RP(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}function Us(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}function $e(){return window}function SP(r){$e().location.href=r}function zf(){return typeof $e().WorkerGlobalScope<"u"&&typeof $e().importScripts=="function"}async function PP(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function NP(){return navigator?.serviceWorker?.controller||null}function OP(){return zf()?self:null}function wl(r,e){return r.transaction([al],e?"readwrite":"readonly").objectStore(al)}function LP(){let r=indexedDB.deleteDatabase(aI);return new Ms(r).toPromise()}function cI(){let r=indexedDB.open(aI,FP);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{let n=r.result;try{n.createObjectStore(al,{keyPath:oI})}catch(s){t(s)}}),r.addEventListener("success",async()=>{let n=r.result;n.objectStoreNames.contains(al)?e(n):(n.close(),await LP(),e(await cI()))})})}async function vw(r,e,t){let n=wl(r,!0).put({[oI]:e,value:t});return new Ms(n).toPromise()}async function xP(r,e){let t=wl(r,!1).get(e),n=await new Ms(t).toPromise();return n===void 0?null:n.value}function bw(r,e){let t=wl(r,!0).delete(e);return new Ms(t).toPromise()}function Rw(r,e){return ke(r,"POST","/v2/accounts/mfaSignIn:start",xe(r,e))}function MP(r,e){return ke(r,"POST","/v2/accounts/mfaSignIn:finalize",xe(r,e))}function GP(r,e){return ke(r,"POST","/v2/accounts/mfaSignIn:finalize",xe(r,e))}function HP(r){return r.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(r)}function jP(){let r=null;return new Promise(e=>{if(document.readyState==="complete"){e();return}r=()=>e(),window.addEventListener("load",r)}).catch(e=>{throw r&&window.removeEventListener("load",r),e})}async function Wf(r,e,t){if(Pe(r.app))return Promise.reject(ht(r));let n=Ve(r),s=await Il(n,e,se(t));return new Ho(s,i=>$i(n,i))}async function Qf(r,e,t){let n=se(r);await Cl(!1,n,"phone");let s=await Il(n.auth,e,se(t));return new Ho(s,i=>ml(n,i))}async function $f(r,e,t){let n=se(r);if(Pe(n.auth.app))return Promise.reject(ht(n.auth));let s=await Il(n.auth,e,se(t));return new Ho(s,i=>El(n,i))}async function Il(r,e,t){if(!r._getRecaptchaConfig())try{await QS(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let n;if(typeof e=="string"?n={phoneNumber:e}:n=e,"session"in n){let s=n.session;if("phoneNumber"in n){q(s.type==="enroll",r,"internal-error");let i={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await kr(r,i,"mfaSmsEnrollment",async(l,B)=>{if(B.phoneEnrollmentInfo.captchaResponse===So){q(t?.type===Po,l,"argument-error");let d=await qd(l,B,t);return Aw(l,d)}return Aw(l,B)},"PHONE_PROVIDER").catch(l=>Promise.reject(l))).phoneSessionInfo.sessionInfo}else{q(s.type==="signin",r,"internal-error");let i=n.multiFactorHint?.uid||n.multiFactorUid;q(i,r,"missing-multi-factor-info");let a={mfaPendingCredential:s.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await kr(r,a,"mfaSmsSignIn",async(B,d)=>{if(d.phoneSignInInfo.captchaResponse===So){q(t?.type===Po,B,"argument-error");let p=await qd(B,d,t);return Rw(B,p)}return Rw(B,d)},"PHONE_PROVIDER").catch(B=>Promise.reject(B))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:n.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await kr(r,s,"sendVerificationCode",async(c,l)=>{if(l.captchaResponse===So){q(t?.type===Po,c,"argument-error");let B=await qd(c,l,t);return Dw(c,B)}return Dw(c,l)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).sessionInfo}}finally{t?._reset()}}async function Yf(r,e){let t=se(r);if(Pe(t.auth.app))return Promise.reject(ht(t.auth));await Af(t,e)}async function qd(r,e,t){q(t.type===Po,r,"argument-error");let n=await t.verify();q(typeof n=="string",r,"argument-error");let s={...e};if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,o=s.phoneEnrollmentInfo.clientType,c=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:n,captchaResponse:a,clientType:o,recaptchaVersion:c}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,o=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:i,clientType:a,recaptchaVersion:o}}),s}else return Object.assign(s,{recaptchaToken:n}),s}function qs(r,e){return e?Pt(e):(q(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}function KP(r){return sI(r.auth,new qo(r),r.bypassAuthState)}function JP(r){let{auth:e,user:t}=r;return q(t,e,"internal-error"),rI(t,new qo(r),r.bypassAuthState)}async function zP(r){let{auth:e,user:t}=r;return q(t,e,"internal-error"),Af(t,new qo(r),r.bypassAuthState)}async function Xf(r,e,t){if(Pe(r.app))return Promise.reject(Ye(r,"operation-not-supported-in-this-environment"));let n=Ve(r);zi(r,e,pn);let s=qs(n,t);return new Ki(n,"signInViaPopup",e,s).executeNotNull()}async function Zf(r,e,t){let n=se(r);if(Pe(n.auth.app))return Promise.reject(Ye(n.auth,"operation-not-supported-in-this-environment"));zi(n.auth,e,pn);let s=qs(n.auth,t);return new Ki(n.auth,"reauthViaPopup",e,s,n).executeNotNull()}async function ep(r,e,t){let n=se(r);zi(n.auth,e,pn);let s=qs(n.auth,t);return new Ki(n.auth,"linkViaPopup",e,s,n).executeNotNull()}async function $P(r,e){let t=BI(e),n=lI(r);if(!await n._isAvailable())return!1;let s=await n._get(t)==="true";return await n._remove(t),s}async function tp(r,e){return lI(r)._set(BI(e),"true")}function uI(){No.clear()}function Wo(r,e){No.set(r._key(),e)}function lI(r){return Pt(r._redirectPersistence)}function BI(r){return tr(QP,r.config.apiKey,r.name)}function np(r,e,t){return YP(r,e,t)}async function YP(r,e,t){if(Pe(r.app))return Promise.reject(ht(r));let n=Ve(r);zi(r,e,pn),await n._initializationPromise;let s=qs(n,t);return await tp(s,n),s._openRedirect(n,e,"signInViaRedirect")}function rp(r,e,t){return XP(r,e,t)}async function XP(r,e,t){let n=se(r);if(zi(n.auth,e,pn),Pe(n.auth.app))return Promise.reject(ht(n.auth));await n.auth._initializationPromise;let s=qs(n.auth,t);await tp(s,n.auth);let i=await hI(n);return s._openRedirect(n.auth,e,"reauthViaRedirect",i)}function sp(r,e,t){return ZP(r,e,t)}async function ZP(r,e,t){let n=se(r);zi(n.auth,e,pn),await n.auth._initializationPromise;let s=qs(n.auth,t);await Cl(!1,n,e.providerId),await tp(s,n.auth);let i=await hI(n);return s._openRedirect(n.auth,e,"linkViaRedirect",i)}async function ip(r,e){return await Ve(r)._initializationPromise,Yi(r,e,!1)}async function Yi(r,e,t=!1){if(Pe(r.app))return Promise.reject(ht(r));let n=Ve(r),s=qs(n,e),a=await new df(n,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await n._persistUserIfCurrent(a.user),await n._setRedirectUser(null,e)),a}async function hI(r){let e=Us(`${r.uid}:::`);return r._redirectEventId=e,await r.auth._setRedirectUser(r),await r.auth._persistUserIfCurrent(r),e}function Sw(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function dI({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function tN(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return dI(r);default:return!1}}async function ap(r,e={}){return ke(r,"GET","/v1/projects",e)}async function sN(r){if(r.config.emulator)return;let{authorizedDomains:e}=await ap(r);for(let t of e)try{if(iN(t))return}catch{}ot(r,"unauthorized-domain")}function iN(r){let e=Oo(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){let a=new URL(r);return a.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===n}if(!rN.test(t))return!1;if(nN.test(r))return n===r;let s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}function Pw(){let r=$e().___jsl;if(r?.H){for(let e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function oN(r){return new Promise((e,t)=>{function n(){Pw(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Pw(),t(Ye(r,"network-request-failed"))},timeout:aN.get()})}if($e().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if($e().gapi?.load)n();else{let s=Yw("iframefcb");return $e()[s]=()=>{gapi.load?n():t(Ye(r,"network-request-failed"))},wf(`${jS()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw Ju=null,e})}function cN(r){return Ju=Ju||oN(r),Ju}function fN(r){let e=r.config;q(e.authDomain,r,"auth-domain-config-required");let t=e.emulator?_f(e,BN):`https://${r.config.authDomain}/${lN}`,n={apiKey:e.apiKey,appName:r.name,v:dn},s=dN.get(r.config.apiHost);s&&(n.eid=s);let i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${Ps(n).slice(1)}`}async function pN(r){let e=await cN(r),t=$e().gapi;return q(t,r,"internal-error"),e.open({where:document.body,url:fN(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:hN,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});let a=Ye(r,"network-request-failed"),o=$e().setTimeout(()=>{i(a)},uN.get());function c(){$e().clearTimeout(o),s(n)}n.ping(c).then(c,()=>{i(a)})}))}function yN(r,e,t,n=CN,s=mN){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-n)/2,0).toString(),o="",c={...gN,width:n.toString(),height:s.toString(),top:i,left:a},l=Se().toLowerCase();t&&(o=Kw(l)?EN:t),qw(l)&&(e=e||_N,c.scrollbars="yes");let B=Object.entries(c).reduce((p,[C,_])=>`${p}${C}=${_},`,"");if(kS(l)&&o!=="_self")return wN(e||"",o),new Ko(null);let d=window.open(e||"",o,B);q(d,r,"popup-blocked");try{d.focus()}catch{}return new Ko(d)}function wN(r,e){let t=document.createElement("a");t.href=r,t.target=e;let n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}async function ul(r,e,t,n,s,i){q(r.config.authDomain,r,"auth-domain-config-required"),q(r.config.apiKey,r,"invalid-api-key");let a={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:dn,eventId:s};if(e instanceof pn){e.setDefaultLanguage(r.languageCode),a.providerId=e.providerId||"",Ky(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[B,d]of Object.entries(i||{}))a[B]=d}if(e instanceof Gr){let B=e.getScopes().filter(d=>d!=="");B.length>0&&(a.scopes=B.join(","))}r.tenantId&&(a.tid=r.tenantId);let o=a;for(let B of Object.keys(o))o[B]===void 0&&delete o[B];let c=await r._getAppCheckToken(),l=c?`#${TN}=${encodeURIComponent(c)}`:"";return`${AN(r)}?${Ps(o).slice(1)}${l}`}function AN({config:r}){return r.emulator?_f(r,DN):`https://${r.authDomain}/${IN}`}function qu(r){return typeof r>"u"||r?.length===0}function vN(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function bN(r){hn(new Bt("auth",(e,{options:t})=>{let n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:o}=n.options;q(a&&!a.includes(":"),"invalid-api-key",{appName:n.name});let c={apiKey:a,authDomain:o,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:yf(r)},l=new Yu(n,s,i,c);return $S(l,t),l},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),hn(new Bt("auth-internal",e=>{let t=Ve(e.getProvider("auth").getImmediate());return(n=>new gf(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),St(Nw,Ow,vN(r)),St(Nw,Ow,"esm2020")}function SN(){return document.getElementsByTagName("head")?.[0]??document}var Gs,Kr,Cf,Lw,xw,zu,xs,Fo,AS,vS,bS,Kd,Wu,Jd,Lo,bo,er,_w,$u,Mr,Ro,zd,GS,Wd,Yu,Xu,Jo,KS,JS,Hu,Qd,$d,Yd,Xd,WS,So,ww,ko,Fn,Vo,uP,fn,hP,qi,Mo,Ln,pn,Gr,ji,Ur,Hr,qr,gP,ks,CP,Go,jr,gn,Zd,Vs,ef,tf,Vr,Zu,nf,rf,sf,af,el,of,cf,Md,tl,nl,AP,vP,rl,zo,bP,uf,sl,ir,il,lf,aI,FP,al,oI,Ms,kP,VP,ol,Hs,Hd,UP,Bf,hf,Po,qP,Uo,Ho,Cn,qo,cl,WP,Ki,QP,No,df,eN,jo,nN,rN,aN,Ju,uN,lN,BN,hN,dN,gN,CN,mN,EN,_N,Ko,IN,DN,TN,jd,ff,op,ll,pf,Ji,Bl,hl,dl,Nw,Ow,gf,RN,JL,cp=We(()=>{Ls();Bn();Fs();Or();/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Gs={FACEBOOK:"facebook.com",GITHUB:"github.com",GOOGLE:"google.com",PASSWORD:"password",PHONE:"phone",TWITTER:"twitter.com"},Kr={EMAIL_SIGNIN:"EMAIL_SIGNIN",PASSWORD_RESET:"PASSWORD_RESET",RECOVER_EMAIL:"RECOVER_EMAIL",REVERT_SECOND_FACTOR_ADDITION:"REVERT_SECOND_FACTOR_ADDITION",VERIFY_AND_CHANGE_EMAIL:"VERIFY_AND_CHANGE_EMAIL",VERIFY_EMAIL:"VERIFY_EMAIL"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Cf=IS,Lw=Fw,xw=new tn("auth","Firebase",Fw());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zu=new Rn("@firebase/auth");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xs=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,rn(t>e,"Short delay should be less than long delay!"),this.isMobile=Uy()||wo()}get(){return DS()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fo=class{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;On("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;On("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;On("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */AS={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */vS=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],bS=new xs(3e4,6e4);Kd=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Ye(this.auth,"network-request-failed")),bS.get())})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Wu=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return RS(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Jd=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){let t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;let n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Lo=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=vo(this.lastLoginAt),this.creationTime=vo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bo=class r{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Ew(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){q(e.length!==0,"internal-error");let t=Ew(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:n,refreshToken:s,expiresIn:i}=await LS(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){let{refreshToken:n,accessToken:s,expirationTime:i}=t,a=new r;return n&&(q(typeof n=="string","internal-error",{appName:e}),a.refreshToken=n),s&&(q(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(q(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new r,this.toJSON())}_performRefresh(){return On("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */er=class r{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new Jd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Lo(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await rr(this,this.stsTokenManager.getToken(this.auth,e));return q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Gw(this,e)}reload(){return Uw(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new r({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await xo(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Pe(this.auth.app))return Promise.reject(ht(this.auth));let e=await this.getIdToken();return await rr(this,PS(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){let n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,a=t.photoURL??void 0,o=t.tenantId??void 0,c=t._redirectEventId??void 0,l=t.createdAt??void 0,B=t.lastLoginAt??void 0,{uid:d,emailVerified:p,isAnonymous:C,providerData:_,stsTokenManager:v}=t;q(d&&v,e,"internal-error");let x=bo.fromJSON(this.name,v);q(typeof d=="string",e,"internal-error"),xr(n,e.name),xr(s,e.name),q(typeof p=="boolean",e,"internal-error"),q(typeof C=="boolean",e,"internal-error"),xr(i,e.name),xr(a,e.name),xr(o,e.name),xr(c,e.name),xr(l,e.name),xr(B,e.name);let j=new r({uid:d,auth:e,email:s,emailVerified:p,displayName:n,isAnonymous:C,photoURL:a,phoneNumber:i,tenantId:o,stsTokenManager:x,createdAt:l,lastLoginAt:B});return _&&Array.isArray(_)&&(j.providerData=_.map(Z=>({...Z}))),c&&(j._redirectEventId=c),j}static async _fromIdTokenResponse(e,t,n=!1){let s=new bo;s.updateFromServerResponse(t);let i=new r({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await xo(i),i}static async _fromGetAccountInfoResponse(e,t,n){let s=t.users[0];q(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?Hw(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,o=new bo;o.updateFromIdToken(n);let c=new r({uid:s.localId,auth:e,stsTokenManager:o,isAnonymous:a}),l={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Lo(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,l),c}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_w=new Map;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */$u=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};$u.type="NONE";Mr=$u;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ro=class r{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;let{config:s,name:i}=this.auth;this.fullUserKey=tr(this.userKey,s.apiKey,i),this.fullPersistenceKey=tr("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Qu(this.auth,{idToken:e}).catch(()=>{});return t?er._fromGetAccountInfoResponse(this.auth,t,e):null}return er._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new r(Pt(Mr),e,n);let s=(await Promise.all(t.map(async l=>{try{if(await l._isAvailable())return l}catch{return}}))).filter(l=>l),i=s[0]||Pt(Mr),a=tr(n,e.config.apiKey,e.name),o=null;for(let l of t)try{let B=await l._get(a);if(B){let d;if(typeof B=="string"){let p=await Qu(e,{idToken:B}).catch(()=>{});if(!p)break;d=await er._fromGetAccountInfoResponse(e,p,B)}else d=er._fromJSON(e,B);l!==i&&(o=d),i=l;break}}catch{}let c=s.filter(l=>l._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new r(i,e,n):(i=c[0],o&&await i._set(a,o.toJSON()),await Promise.all(t.map(async l=>{if(l!==i)try{await l._remove(a)}catch{}})),new r(i,e,n))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zd=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let n=i=>new Promise((a,o)=>{try{let c=e(i);a(c)}catch(c){o(c)}});n.onAbort=t,this.queue.push(n);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */GS=6,Wd=class{constructor(e){let t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??GS,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){let t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){let n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Yu=class{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Xu(this),this.idTokenSubscription=new Xu(this),this.beforeStateQueue=new zd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=xw,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Pt(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Ro.create(this,e)}catch(n){ju(`Failed to initialize persistence: ${n}`),this.persistenceManager=await Ro.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){ju(`Failed to initialize current user: ${n}`),await this.directlySetCurrentUser(null).catch(()=>{})}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Qu(this,{idToken:e}),n=await er._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(Pe(this.app)){let i=this.app.settings.authIdToken;return i?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(i).then(a,a))}):this.directlySetCurrentUser(null)}let t=await this.assertedPersistence.getCurrentUser(),n=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let i=this.redirectUser?._redirectEventId,a=n?._redirectEventId,o=await this.tryRedirectSignIn(e);(!i||i===a)&&o?.user&&(n=o.user,s=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(n)}catch(i){n=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(i))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await xo(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=TS()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Pe(this.app))return Promise.reject(ht(this));let t=e?se(e):null;return t&&q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Pe(this.app)?Promise.reject(ht(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Pe(this.app)?Promise.reject(ht(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Pt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await MS(this),t=new Wd(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new tn("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await xS(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){let n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&Pt(e)||this._popupRedirectResolver;q(t,this,"argument-error"),this.redirectPersistenceManager=await Ro.create(this,[Pt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(q(o,this,"internal-error"),o.then(()=>{a||i(this.currentUser)}).catch(c=>{if(!a)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){let c=e.addObserver(t,n,s);return()=>{a=!0,c()}}else{let c=e.addObserver(t);return()=>{a=!0,c()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(t){let n=t?.message||String(t),s=fl(this,"internal-error",`An internal AuthError has occurred: ${n}`);throw s.customData={originalError:t},s}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=yf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);let t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);let n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(Pe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&ju(`Error while retrieving App Check token: ${e.error}`),e?.token}};Xu=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Nu(t=>this.observer=t)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Jo={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */KS=500,JS=6e4,Hu=1e12,Qd=class{constructor(e){this.auth=e,this.counter=Hu,this._widgets=new Map}render(e,t){let n=this.counter;return this._widgets.set(n,new Xd(e,this.auth.name,t||{})),this.counter++,n}reset(e){let t=e||Hu;this._widgets.get(t)?.delete(),this._widgets.delete(t)}getResponse(e){let t=e||Hu;return this._widgets.get(t)?.getResponse()||""}async execute(e){let t=e||Hu;return this._widgets.get(t)?.execute(),""}},$d=class{constructor(){this.enterprise=new Yd}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Yd=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Xd=class{constructor(e,t,n){this.params=n,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};let s=typeof e=="string"?document.getElementById(e):e;q(s,"argument-error",{appName:t}),this.container=s,this.isVisible=this.params.size!=="invisible",this.isVisible?this.execute():this.container.addEventListener("click",this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener("click",this.clickHandler)}execute(){this.checkIfDeleted(),!this.timerId&&(this.timerId=window.setTimeout(()=>{this.responseToken=zS(50);let{callback:e,"expired-callback":t}=this.params;if(e)try{e(this.responseToken)}catch{}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch{}this.isVisible&&this.execute()},JS)},KS))}checkIfDeleted(){if(this.deleted)throw new Error("reCAPTCHA mock was already deleted!")}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */WS="recaptcha-enterprise",So="NO_RECAPTCHA",ww="onFirebaseAuthREInstanceReady",ko=class r{constructor(e){this.type=WS,this.auth=Ve(e)}async verify(e="verify",t=!1){async function n(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,o)=>{Mw(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)o(new Error("recaptcha Enterprise site key undefined"));else{let l=new Wu(c);return i.tenantId==null?i._agentRecaptchaConfig=l:i._tenantRecaptchaConfigs[i.tenantId]=l,a(l.siteKey)}}).catch(c=>{o(c)})})}function s(i,a,o){let c=window.grecaptcha;mw(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(l=>{a(l)}).catch(()=>{a(So)})}):o(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new $d().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{n(this.auth).then(async o=>{if(!t&&mw(window.grecaptcha)&&r.scriptInjectionDeferred)await r.scriptInjectionDeferred.promise,s(o,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let c=qS();c.length!==0&&(c+=o+`&onload=${ww}`),r.scriptInjectionDeferred=new Vi,window[ww]=()=>{r.scriptInjectionDeferred?.resolve()},wf(c).then(()=>r.scriptInjectionDeferred?.promise).then(()=>{s(o,i,a)}).catch(l=>{a(l)})}}).catch(o=>{a(o)})})}};ko.scriptInjectionDeferred=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return On("not implemented")}_getIdTokenResponse(e){return On("not implemented")}_linkToIdToken(e,t){return On("not implemented")}_getReauthenticationResolver(e){return On("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vo=class r extends Fn{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new r(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new r(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kr(e,t,"signInWithPassword",nP,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return oP(e,{email:this._email,oobCode:this._password});default:ot(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kr(e,n,"signUpPassword",eP,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return cP(e,{idToken:t,email:this._email,oobCode:this._password});default:ot(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */uP="http://localhost",fn=class r extends Fn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new r(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):ot("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;let a=new r(n,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return nr(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,nr(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,nr(e,t)}buildRequest(){let e={requestUri:uP,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ps(t)}return e}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */hP={USER_NOT_FOUND:"user-not-found"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */qi=class r extends Fn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new r({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new r({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return lP(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return BP(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return dP(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i}=e;return!n&&!t&&!s&&!i?null:new r({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:i})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Mo=class r{constructor(e){let t=Nr(Mi(e)),n=t.apiKey??null,s=t.oobCode??null,i=fP(t.mode??null);q(n&&s&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){let t=pP(e);try{return new r(t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ln=class r{constructor(){this.providerId=r.PROVIDER_ID}static credential(e,t){return Vo._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let n=Mo.parseLink(t);return q(n,"argument-error"),Vo._fromEmailAndCode(e,n.code,n.tenantId)}};Ln.PROVIDER_ID="password";Ln.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ln.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pn=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Gr=class extends pn{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}},ji=class r extends Gr{static credentialFromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;return q("providerId"in t&&"signInMethod"in t,"argument-error"),fn._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return q(e.idToken||e.accessToken,"argument-error"),fn._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return r.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return r.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n,oauthTokenSecret:s,pendingToken:i,nonce:a,providerId:o}=e;if(!n&&!s&&!t&&!i||!o)return null;try{return new r(o)._credential({idToken:t,accessToken:n,nonce:a,pendingToken:i})}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ur=class r extends Gr{constructor(){super("facebook.com")}static credential(e){return fn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};Ur.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ur.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Hr=class r extends Gr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return fn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return r.credential(t,n)}catch{return null}}};Hr.GOOGLE_SIGN_IN_METHOD="google.com";Hr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */qr=class r extends Gr{constructor(){super("github.com")}static credential(e){return fn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return r.credential(e.oauthAccessToken)}catch{return null}}};qr.GITHUB_SIGN_IN_METHOD="github.com";qr.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gP="http://localhost",ks=class r extends Fn{constructor(e,t){super(e,e),this.pendingToken=t}_getIdTokenResponse(e){let t=this.buildRequest();return nr(e,t)}_linkToIdToken(e,t){let n=this.buildRequest();return n.idToken=t,nr(e,n)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,nr(e,t)}toJSON(){return{signInMethod:this.signInMethod,providerId:this.providerId,pendingToken:this.pendingToken}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,pendingToken:i}=t;return!n||!s||!i||n!==s?null:new r(n,i)}static _create(e,t){return new r(e,t)}buildRequest(){return{requestUri:gP,returnSecureToken:!0,pendingToken:this.pendingToken}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */CP="saml.",Go=class r extends pn{constructor(e){q(e.startsWith(CP),"argument-error"),super(e)}static credentialFromResult(e){return r.samlCredentialFromTaggedObject(e)}static credentialFromError(e){return r.samlCredentialFromTaggedObject(e.customData||{})}static credentialFromJSON(e){let t=ks.fromJSON(e);return q(t,"argument-error"),t}static samlCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{pendingToken:t,providerId:n}=e;if(!t||!n)return null;try{return ks._create(n,t)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jr=class r extends Gr{constructor(){super("twitter.com")}static credential(e,t){return fn._fromParams({providerId:r.PROVIDER_ID,signInMethod:r.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return r.credentialFromTaggedObject(e)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return r.credential(t,n)}catch{return null}}};jr.TWITTER_SIGN_IN_METHOD="twitter.com";jr.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gn=class r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){let i=await er._fromIdTokenResponse(e,n,s),a=Tw(n);return new r({user:i,providerId:a,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);let s=Tw(n);return new r({user:e,providerId:s,_tokenResponse:n,operationType:t})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Zd=class r extends Qe{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,r.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vs=class{constructor(e,t){this.factorId=e,this.uid=t.mfaEnrollmentId,this.enrollmentTime=new Date(t.enrolledAt).toUTCString(),this.displayName=t.displayName}static _fromServerResponse(e,t){return"phoneInfo"in t?ef._fromServerResponse(e,t):"totpInfo"in t?tf._fromServerResponse(e,t):ot(e,"internal-error")}},ef=class r extends Vs{constructor(e){super("phone",e),this.phoneNumber=e.phoneInfo}static _fromServerResponse(e,t){return new r(t)}},tf=class r extends Vs{constructor(e){super("totp",e)}static _fromServerResponse(e,t){return new r(t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vr=class{constructor(e,t,n={}){this.isNewUser=e,this.providerId=t,this.profile=n}},Zu=class extends Vr{constructor(e,t,n,s){super(e,t,n),this.username=s}},nf=class extends Vr{constructor(e,t){super(e,"facebook.com",t)}},rf=class extends Zu{constructor(e,t){super(e,"github.com",t,typeof t?.login=="string"?t?.login:null)}},sf=class extends Vr{constructor(e,t){super(e,"google.com",t)}},af=class extends Zu{constructor(e,t,n){super(e,"twitter.com",t,n)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */el=class r{constructor(e,t,n){this.type=e,this.credential=t,this.user=n}static _fromIdtoken(e,t){return new r("enroll",e,t)}static _fromMfaPendingCredential(e){return new r("signin",e)}toJSON(){return{multiFactorSession:{[this.type==="enroll"?"idToken":"pendingCredential"]:this.credential}}}static fromJSON(e){if(e?.multiFactorSession){if(e.multiFactorSession?.pendingCredential)return r._fromMfaPendingCredential(e.multiFactorSession.pendingCredential);if(e.multiFactorSession?.idToken)return r._fromIdtoken(e.multiFactorSession.idToken)}return null}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */of=class r{constructor(e,t,n){this.session=e,this.hints=t,this.signInResolver=n}static _fromError(e,t){let n=Ve(e),s=t.customData._serverResponse,i=(s.mfaInfo||[]).map(o=>Vs._fromServerResponse(n,o));q(s.mfaPendingCredential,n,"internal-error");let a=el._fromMfaPendingCredential(s.mfaPendingCredential);return new r(a,i,async o=>{let c=await o._process(n,a);delete s.mfaInfo,delete s.mfaPendingCredential;let l={...s,idToken:c.idToken,refreshToken:c.refreshToken};switch(t.operationType){case"signIn":let B=await gn._fromIdTokenResponse(n,t.operationType,l);return await n._updateCurrentUser(B.user),B;case"reauthenticate":return q(t.user,n,"internal-error"),gn._forOperation(t.user,t.operationType,l);default:ot(n,"internal-error")}})}async resolveSignIn(e){let t=e;return this.signInResolver(t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */cf=class r{constructor(e){this.user=e,this.enrolledFactors=[],e._onReload(t=>{t.mfaInfo&&(this.enrolledFactors=t.mfaInfo.map(n=>Vs._fromServerResponse(e.auth,n)))})}static _fromUser(e){return new r(e)}async getSession(){return el._fromIdtoken(await this.user.getIdToken(),this.user)}async enroll(e,t){let n=e,s=await this.getSession(),i=await rr(this.user,n._process(this.user.auth,s,t));return await this.user._updateTokensIfNecessary(i),this.user.reload()}async unenroll(e){let t=typeof e=="string"?e:e.uid,n=await this.user.getIdToken();try{let s=await rr(this.user,TP(this.user.auth,{idToken:n,mfaEnrollmentId:t}));this.enrolledFactors=this.enrolledFactors.filter(({uid:i})=>i!==t),await this.user._updateTokensIfNecessary(s),await this.user.reload()}catch(s){throw s}}},Md=new WeakMap;tl="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */nl=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(tl,"1"),this.storage.removeItem(tl),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */AP=1e3,vP=10,rl=class extends nl{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=$w(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,o,c)=>{this.notifyListeners(a,c)});return}let n=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(n);!t&&this.localCache[n]===a||this.notifyListeners(n,a)},i=this.storage.getItem(n);VS()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,vP):s()}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},AP)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};rl.type="LOCAL";zo=rl;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bP=1e3;uf=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ud(e);return window.cookieStore?(await window.cookieStore.get(t))?.value:Gd(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let n=Ud(e);document.cookie=`${n}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let n=Ud(e);if(window.cookieStore){let o=(l=>{let B=l.changed.find(p=>p.name===n);B&&t(B.value),l.deleted.find(p=>p.name===n)&&t(null)}),c=()=>window.cookieStore.removeEventListener("change",o);return this.listenerUnsubscribes.set(t,c),window.cookieStore.addEventListener("change",o)}let s=Gd(n),i=setInterval(()=>{let o=Gd(n);o!==s&&(t(o),s=o)},bP),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}};uf.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sl=class extends nl{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};sl.type="SESSION";ir=sl;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */il=class r{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let n=new r(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:n,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});let o=Array.from(a).map(async l=>l(t.origin,i)),c=await RP(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};il.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */lf=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((o,c)=>{let l=Us("",20);s.port1.start();let B=setTimeout(()=>{c(new Error("unsupported_event"))},n);a={messageChannel:s,onMessage(d){let p=d;if(p.data.eventId===l)switch(p.data.status){case"ack":clearTimeout(B),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(p.data.response);break;default:clearTimeout(B),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:l,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */aI="firebaseLocalStorageDb",FP=1,al="firebaseLocalStorage",oI="fbase_key",Ms=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};kP=800,VP=3,ol=class{registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow))}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=cI(),this.dbPromise.catch(()=>{this.dbPromise=null}),this.dbPromise)}async _withRetries(e){let t=0;for(;;)try{let n=await this._openDb();return await e(n)}catch(n){if(t++>VP)throw n;if(this.dbPromise){let s=this.dbPromise;this.dbPromise=null;try{(await s).close()}catch{}}}}async initializeServiceWorkerMessaging(){return zf()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=il._getInstance(OP()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await PP(),!this.activeServiceWorker)return;this.sender=new lf(this.activeServiceWorker);let e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||NP()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{return indexedDB?(await this._withRetries(async e=>{await vw(e,tl,"1"),await bw(e,tl)}),!0):!1}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>vw(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(n=>xP(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>bw(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{let e=await this._withRetries(s=>{let i=wl(s,!1).getAll();return new Ms(i).toPromise()});if(this.isClosing)return[];if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],n=new Set;if(e.length!==0)for(let{fbase_key:s,value:i}of e)n.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(let s of Object.keys(this.localCache))this.localCache[s]&&!n.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}catch(e){return this.isClosing||ju(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;let n=this.listeners[e];if(n)for(let s of Array.from(n))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),kP)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopPolling(),this.unregisterLifecycleListeners())}};ol.type="LOCAL";Hs=ol;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Hd=Yw("rcb"),UP=new xs(3e4,6e4),Bf=class{constructor(){this.hostLanguage="",this.counter=0,this.librarySeparatelyLoaded=!!$e().grecaptcha?.render}load(e,t=""){return q(HP(t),e,"argument-error"),this.shouldResolveImmediately(t)&&Cw($e().grecaptcha)?Promise.resolve($e().grecaptcha):new Promise((n,s)=>{let i=$e().setTimeout(()=>{s(Ye(e,"network-request-failed"))},UP.get());$e()[Hd]=()=>{$e().clearTimeout(i),delete $e()[Hd];let o=$e().grecaptcha;if(!o||!Cw(o)){s(Ye(e,"internal-error"));return}let c=o.render;o.render=(l,B)=>{let d=c(l,B);return this.counter++,d},this.hostLanguage=t,n(o)};let a=`${HS()}?${Ps({onload:Hd,render:"explicit",hl:t})}`;wf(a).catch(()=>{clearTimeout(i),s(Ye(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){return!!$e().grecaptcha?.render&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}};hf=class{async load(e){return new Qd(e)}clearedOneInstance(){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Po="recaptcha",qP={theme:"light",type:"image"},Uo=class{constructor(e,t,n={...qP}){this.parameters=n,this.type=Po,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=Ve(e),this.isInvisible=this.parameters.size==="invisible",q(typeof document<"u",this.auth,"operation-not-supported-in-this-environment");let s=typeof t=="string"?document.getElementById(t):t;q(s,this.auth,"argument-error"),this.container=s,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new hf:new Bf,this.validateStartingState()}async verify(){this.assertNotDestroyed();let e=await this.render(),t=this.getAssertedRecaptcha(),n=t.getResponse(e);return n||new Promise(s=>{let i=a=>{a&&(this.tokenChangeListeners.delete(i),s(a))};this.tokenChangeListeners.add(i),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise?this.renderPromise:(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e}),this.renderPromise)}_reset(){this.assertNotDestroyed(),this.widgetId!==null&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){q(!this.parameters.sitekey,this.auth,"argument-error"),q(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),q(typeof document<"u",this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(n=>n(t)),typeof e=="function")e(t);else if(typeof e=="string"){let n=$e()[e];typeof n=="function"&&n(t)}}}assertNotDestroyed(){q(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){let t=document.createElement("div");e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){q(Ef()&&!zf(),this.auth,"internal-error"),await jP(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);let e=await SS(this.auth);q(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return q(this.recaptcha,this.auth,"internal-error"),this.recaptcha}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ho=class{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){let t=qi._fromVerification(this.verificationId,e);return this.onConfirmation(t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Cn=class r{constructor(e){this.providerId=r.PROVIDER_ID,this.auth=Ve(e)}verifyPhoneNumber(e,t){return Il(this.auth,e,se(t))}static credential(e,t){return qi._fromVerification(e,t)}static credentialFromResult(e){let t=e;return r.credentialFromTaggedObject(t)}static credentialFromError(e){return r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:n}=e;return t&&n?qi._fromTokenResponse(t,n):null}};Cn.PROVIDER_ID="phone";Cn.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */qo=class extends Fn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return nr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return nr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return nr(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */cl=class{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:a,type:o}=e;if(a){this.reject(a);return}let c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(c))}catch(l){this.reject(l)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return KP;case"linkViaPopup":case"linkViaRedirect":return zP;case"reauthViaPopup":case"reauthViaRedirect":return JP;default:ot(this.auth,"internal-error")}}resolve(e){rn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){rn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */WP=new xs(2e3,1e4);Ki=class r extends cl{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,r.currentPopupAction&&r.currentPopupAction.cancel(),r.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){rn(this.filter.length===1,"Popup operations only handle one event");let e=Us();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ye(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(Ye(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,r.currentPopupAction=null}pollUserCancellation(){let e=()=>{if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ye(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,WP.get())};e()}};Ki.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */QP="pendingRedirect",No=new Map,df=class extends cl{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=No.get(this.auth._key());if(!e){try{let n=await $P(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}No.set(this.auth._key(),e)}return this.bypassAuthState||No.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */eN=600*1e3,jo=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!tN(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!dI(e)){let n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(Ye(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=eN&&this.cachedEventUids.clear(),this.cachedEventUids.has(Sw(e))}saveEventToCache(e){this.cachedEventUids.add(Sw(e)),this.lastProcessedEventTime=Date.now()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */nN=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,rN=/^https?/;/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */aN=new xs(3e4,6e4);Ju=null;/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */uN=new xs(5e3,15e3),lN="__/auth/iframe",BN="emulator/auth/iframe",hN={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},dN=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gN={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},CN=500,mN=600,EN="_blank",_N="http://localhost",Ko=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */IN="__/auth/handler",DN="emulator/auth/handler",TN=encodeURIComponent("fac");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jd="webStorageSupport",ff=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ir,this._completeRedirectFn=Yi,this._overrideRedirectResult=Wo}async _openPopup(e,t,n,s){rn(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");let i=await ul(e,t,n,Oo(),s);return yN(e,i,Us())}async _openRedirect(e,t,n,s){await this._originValidation(e);let i=await ul(e,t,n,Oo(),s);return SP(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(rn(i,"If manager is not set, promise should be"),i)}let n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){let t=await pN(e),n=new jo(e);return t.register("authEvent",s=>(q(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(jd,{type:jd},s=>{let i=s?.[0]?.[jd];i!==void 0&&t(!!i),ot(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=sN(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return $w()||jw()||Qi()}},op=ff,ll=class{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return On("unexpected MultiFactorSessionType")}}},pf=class r extends ll{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new r(e)}_finalizeEnroll(e,t,n){return wP(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return MP(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Ji=class{constructor(){}static assertion(e){return pf._fromCredential(e)}};Ji.FACTOR_ID="phone";Bl=class{static assertionForEnrollment(e,t){return hl._fromSecret(e,t)}static assertionForSignIn(e,t){return hl._fromEnrollmentId(e,t)}static async generateSecret(e){let t=e;q(typeof t.user?.auth<"u","internal-error");let n=await IP(t.user.auth,{idToken:t.credential,totpEnrollmentInfo:{}});return dl._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}};Bl.FACTOR_ID="totp";hl=class r extends ll{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new r(t,void 0,e)}static _fromEnrollmentId(e,t){return new r(t,e)}async _finalizeEnroll(e,t,n){return q(typeof this.secret<"u",e,"argument-error"),DP(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){q(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let n={verificationCode:this.otp};return GP(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}},dl=class r{constructor(e,t,n,s,i,a,o){this.sessionInfo=a,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new r(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(qu(e)||qu(t))&&(n=!0),n&&(qu(e)&&(e=this.auth.currentUser?.email||"unknownuser"),qu(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};Nw="@firebase/auth",Ow="1.13.6";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gf=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */RN=300,JL=My("authIdTokenMaxAge")||RN;US({loadJS(r){return new Promise((e,t)=>{let n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=s=>{let i=Ye("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",SN().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});bN("Browser")});function js(){return window}async function NN(r,e,t){let{BuildInfo:n}=js();rn(e.sessionId,"AuthEvent did not contain a session ID");let s=await kN(e.sessionId),i={};return Qi()?i.ibi=n.packageName:Wi()?i.apn=n.packageName:ot(r,"operation-not-supported-in-this-environment"),n.displayName&&(i.appDisplayName=n.displayName),i.sessionId=s,ul(r,t,e.type,void 0,e.eventId??void 0,i)}async function ON(r){let{BuildInfo:e}=js(),t={};Qi()?t.iosBundleId=e.packageName:Wi()?t.androidPackageName=e.packageName:ot(r,"operation-not-supported-in-this-environment"),await ap(r,t)}function FN(r){let{cordova:e}=js();return new Promise(t=>{e.plugins.browsertab.isAvailable(n=>{let s=null;n?e.plugins.browsertab.openUrl(r):s=e.InAppBrowser.open(r,Qw()?"_blank":"_system","location=yes"),t(s)})})}async function LN(r,e,t){let{cordova:n}=js(),s=()=>{};try{await new Promise((i,a)=>{let o=null;function c(){i();let d=n.plugins.browsertab?.close;typeof d=="function"&&d(),typeof t?.close=="function"&&t.close()}function l(){o||(o=window.setTimeout(()=>{a(Ye(r,"redirect-cancelled-by-user"))},PN))}function B(){document?.visibilityState==="visible"&&l()}e.addPassiveListener(c),document.addEventListener("resume",l,!1),Wi()&&document.addEventListener("visibilitychange",B,!1),s=()=>{e.removePassiveListener(c),document.removeEventListener("resume",l,!1),document.removeEventListener("visibilitychange",B,!1),o&&window.clearTimeout(o)}})}finally{s()}}function xN(r){let e=js();q(typeof e?.universalLinks?.subscribe=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-universal-links-plugin-fix"}),q(typeof e?.BuildInfo?.packageName<"u",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-buildInfo"}),q(typeof e?.cordova?.plugins?.browsertab?.openUrl=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),q(typeof e?.cordova?.plugins?.browsertab?.isAvailable=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),q(typeof e?.cordova?.InAppBrowser?.open=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-inappbrowser"})}async function kN(r){let e=VN(r),t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t)).map(s=>s.toString(16).padStart(2,"0")).join("")}function VN(r){if(rn(/[0-9a-zA-Z]+/.test(r),"Can only convert alpha-numeric strings"),typeof TextEncoder<"u")return new TextEncoder().encode(r);let e=new ArrayBuffer(r.length),t=new Uint8Array(e);for(let n=0;n<r.length;n++)t[n]=r.charCodeAt(n);return t}function GN(r,e,t=null){return{type:e,eventId:t,urlResponse:null,sessionId:qN(),postBody:null,tenantId:r.tenantId,error:Ye(r,"no-auth-event")}}function UN(r,e){return lp()._set(Bp(r),e)}async function fI(r){let e=await lp()._get(Bp(r));return e&&await lp()._remove(Bp(r)),e}function HN(r,e){let t=KN(e);if(t.includes("/__/auth/callback")){let n=Dl(t),i=(n.firebaseError?jN(decodeURIComponent(n.firebaseError)):null)?.code?.split("auth/")?.[1],a=i?Ye(i):null;return a?{type:r.type,eventId:r.eventId,tenantId:r.tenantId,error:a,urlResponse:null,sessionId:null,postBody:null}:{type:r.type,eventId:r.eventId,tenantId:r.tenantId,sessionId:r.sessionId,urlResponse:t,postBody:null}}return null}function qN(){let r=[],e="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let t=0;t<MN;t++){let n=Math.floor(Math.random()*e.length);r.push(e.charAt(n))}return r.join("")}function lp(){return Pt(zo)}function Bp(r){return tr("authEvent",r.config.apiKey,r.name)}function jN(r){try{return JSON.parse(r)}catch{return null}}function KN(r){let e=Dl(r),t=e.link?decodeURIComponent(e.link):void 0,n=Dl(t).link,s=e.deep_link_id?decodeURIComponent(e.deep_link_id):void 0;return Dl(s).link||s||n||t||r}function Dl(r){if(!r?.includes("?"))return{};let[e,...t]=r.split("?");return Nr(t.join("?"))}function pI(){return{type:"unknown",eventId:null,sessionId:null,urlResponse:null,postBody:null,tenantId:null,error:Ye("no-auth-event")}}function CI(r,e){Ve(r)._logFramework(e)}var PN,MN,up,JN,hp,gI,mI=We(()=>{cp();cp();Bn();Ls();Fs();Or();/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */PN=2e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */MN=20,up=class extends jo{constructor(){super(...arguments),this.passiveListeners=new Set,this.initPromise=new Promise(e=>{this.resolveInitialized=e})}addPassiveListener(e){this.passiveListeners.add(e)}removePassiveListener(e){this.passiveListeners.delete(e)}resetRedirect(){this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1}onEvent(e){return this.resolveInitialized(),this.passiveListeners.forEach(t=>t(e)),super.onEvent(e)}async initialized(){await this.initPromise}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */JN=500,hp=class{constructor(){this._redirectPersistence=ir,this._shouldInitProactively=!0,this.eventManagers=new Map,this.originValidationPromises={},this._completeRedirectFn=Yi,this._overrideRedirectResult=Wo}async _initialize(e){let t=e._key(),n=this.eventManagers.get(t);return n||(n=new up(e),this.eventManagers.set(t,n),this.attachCallbackListeners(e,n)),n}_openPopup(e){ot(e,"operation-not-supported-in-this-environment")}async _openRedirect(e,t,n,s){xN(e);let i=await this._initialize(e);await i.initialized(),i.resetRedirect(),uI(),await this._originValidation(e);let a=GN(e,n,s);await UN(e,a);let o=await NN(e,a,t),c=await FN(o);return LN(e,i,c)}_isIframeWebStorageSupported(e,t){throw new Error("Method not implemented.")}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=ON(e)),this.originValidationPromises[t]}attachCallbackListeners(e,t){let{universalLinks:n,handleOpenURL:s,BuildInfo:i}=js(),a=setTimeout(async()=>{await fI(e),t.onEvent(pI())},JN),o=async B=>{clearTimeout(a);let d=await fI(e),p=null;d&&B?.url&&(p=HN(d,B.url)),t.onEvent(p||pI())};typeof n<"u"&&typeof n.subscribe=="function"&&n.subscribe(null,o);let c=s,l=`${i.packageName.toLowerCase()}://`;js().handleOpenURL=async B=>{if(B.toLowerCase().startsWith(l)&&o({url:B}),typeof c=="function")try{c(B)}catch(d){console.error(d)}}}},gI=hp;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */});function Yo(){return self?.location?.protocol||null}function YN(){return Yo()==="http:"||Yo()==="https:"}function _I(r=Se()){return!!((Yo()==="file:"||Yo()==="ionic:"||Yo()==="capacitor:")&&r.toLowerCase().match(/iphone|ipad|ipod|android/))}function XN(){return wo()||yo()}function ZN(){return Pu()&&document?.documentMode===11}function e0(r=Se()){return/Edge\/\d+/.test(r)}function t0(r=Se()){return ZN()||e0(r)}function yI(){try{let r=self.localStorage,e=Us();if(r)return r.setItem(e,"1"),r.removeItem(e),t0()?Pr():!0}catch{return mp()&&Pr()}return!1}function mp(){return typeof global<"u"&&"WorkerGlobalScope"in global&&"importScripts"in global}function dp(){return(YN()||Su()||_I())&&!XN()&&yI()&&!mp()}function wI(){return _I()&&typeof document<"u"}async function n0(){return wI()?new Promise(r=>{let e=setTimeout(()=>{r(!1)},$N);document.addEventListener("deviceready",()=>{clearTimeout(e),r(!0)})}):!1}function r0(){return typeof window<"u"?window:null}function s0(r,e){if(Qo(Object.values(zt).includes(e),r,"invalid-persistence-type"),wo()){Qo(e!==zt.SESSION,r,"unsupported-persistence-type");return}if(yo()){Qo(e===zt.NONE,r,"unsupported-persistence-type");return}if(mp()){Qo(e===zt.NONE||e===zt.LOCAL&&Pr(),r,"unsupported-persistence-type");return}Qo(e===zt.NONE||yI(),r,"unsupported-persistence-type")}async function fp(r){await r._initializationPromise;let e=DI(),t=tr(II,r.config.apiKey,r.name);e&&e.setItem(t,r._getPersistenceType())}function i0(r,e){let t=DI();if(!t)return[];let n=tr(II,r,e);switch(t.getItem(n)){case zt.NONE:return[Mr];case zt.LOCAL:return[Hs,ir];case zt.SESSION:return[ir];default:return[]}}function DI(){try{return r0()?.sessionStorage||null}catch{return null}}function TI(r){return r.unwrap()}function o0(r){return r.wrapped()}function c0(r){return AI(r)}function u0(r,e){let t=e.customData?._tokenResponse;if(e?.code==="auth/multi-factor-auth-required"){let n=e;n.resolver=new gp(r,Kf(r,e))}else if(t){let n=AI(e),s=e;n&&(s.credential=n,s.tenantId=t.tenantId||void 0,s.email=t.email||void 0,s.phoneNumber=t.phoneNumber||void 0)}}function AI(r){let{_tokenResponse:e}=r instanceof Qe?r.customData:r;if(!e)return null;if(!(r instanceof Qe)&&"temporaryProof"in e&&"phoneNumber"in e)return Cn.credentialFromResult(r);let t=e.providerId;if(!t||t===Gs.PASSWORD)return null;let n;switch(t){case Gs.GOOGLE:n=Hr;break;case Gs.FACEBOOK:n=Ur;break;case Gs.GITHUB:n=qr;break;case Gs.TWITTER:n=jr;break;default:let{oauthIdToken:s,oauthAccessToken:i,oauthTokenSecret:a,pendingToken:o,nonce:c}=e;return!i&&!a&&!s&&!o?null:o?t.startsWith("saml.")?ks._create(t,o):fn._fromParams({providerId:t,signInMethod:t,pendingToken:o,idToken:s,accessToken:i}):new ji(t).credential({idToken:s,accessToken:i,rawNonce:c})}return r instanceof Qe?n.credentialFromError(r):n.credentialFromResult(r)}function Mt(r,e){return e.catch(t=>{throw t instanceof Qe&&u0(r,t),t}).then(t=>{let n=t.operationType,s=t.user;return{operationType:n,credential:c0(t),additionalUserInfo:jf(t),user:Xi.getOrCreate(s)}})}async function pp(r,e){let t=await e;return{verificationId:t.verificationId,confirm:n=>Mt(r,t.confirm(n))}}function EI(r,e,t){let n=r;typeof r!="function"&&({next:n,error:e,complete:t}=r);let s=n;return{next:a=>s(a&&Xi.getOrCreate(a)),error:e,complete:t}}function l0(r,e){let t=i0(r,e);if(typeof self<"u"&&!t.includes(Hs)&&t.push(Hs),typeof window<"u")for(let n of[zo,ir])t.includes(n)||t.push(n);return t.includes(Mr)||t.push(Mr),t}function d0(r){r.INTERNAL.registerComponent(new Bt(h0,e=>{let t=e.getProvider("app-compat").getImmediate(),n=e.getProvider("auth");return new Xo(t,n)},"PUBLIC").setServiceProps({ActionCodeInfo:{Operation:{EMAIL_SIGNIN:Kr.EMAIL_SIGNIN,PASSWORD_RESET:Kr.PASSWORD_RESET,RECOVER_EMAIL:Kr.RECOVER_EMAIL,REVERT_SECOND_FACTOR_ADDITION:Kr.REVERT_SECOND_FACTOR_ADDITION,VERIFY_AND_CHANGE_EMAIL:Kr.VERIFY_AND_CHANGE_EMAIL,VERIFY_EMAIL:Kr.VERIFY_EMAIL}},EmailAuthProvider:Ln,FacebookAuthProvider:Ur,GithubAuthProvider:qr,GoogleAuthProvider:Hr,OAuthProvider:ji,SAMLAuthProvider:Go,PhoneAuthProvider:Zo,PhoneMultiFactorGenerator:Ji,RecaptchaVerifier:Cp,TwitterAuthProvider:jr,Auth:Xo,AuthCredential:Fn,Error:Qe}).setInstantiationMode("LAZY").setMultipleInstances(!1)),r.registerVersion(WN,QN)}var WN,QN,$N,zt,Qo,II,a0,xn,gp,Xi,$o,Xo,Zo,B0,Cp,h0,vI=We(()=>{Uu();mI();Or();Bn();WN="@firebase/auth-compat",QN="0.6.11";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */$N=1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zt={LOCAL:"local",NONE:"none",SESSION:"session"},Qo=q,II="persistence";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */a0=q,xn=class{constructor(){this.browserResolver=Pt(op),this.cordovaResolver=Pt(gI),this.underlyingResolver=null,this._redirectPersistence=ir,this._completeRedirectFn=Yi,this._overrideRedirectResult=Wo}async _initialize(e){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._initialize(e)}async _openPopup(e,t,n,s){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openPopup(e,t,n,s)}async _openRedirect(e,t,n,s){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openRedirect(e,t,n,s)}_isIframeWebStorageSupported(e,t){this.assertedUnderlyingResolver._isIframeWebStorageSupported(e,t)}_originValidation(e){return this.assertedUnderlyingResolver._originValidation(e)}get _shouldInitProactively(){return wI()||this.browserResolver._shouldInitProactively}get assertedUnderlyingResolver(){return a0(this.underlyingResolver,"internal-error"),this.underlyingResolver}async selectUnderlyingResolver(){if(this.underlyingResolver)return;let e=await n0();this.underlyingResolver=e?this.cordovaResolver:this.browserResolver}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gp=class{constructor(e,t){this.resolver=t,this.auth=o0(e)}get session(){return this.resolver.session}get hints(){return this.resolver.hints}resolveSignIn(e){return Mt(TI(this.auth),this.resolver.resolveSignIn(e))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xi=class r{constructor(e){this._delegate=e,this.multiFactor=Jf(e)}static getOrCreate(e){return r.USER_MAP.has(e)||r.USER_MAP.set(e,new r(e)),r.USER_MAP.get(e)}delete(){return this._delegate.delete()}reload(){return this._delegate.reload()}toJSON(){return this._delegate.toJSON()}getIdTokenResult(e){return this._delegate.getIdTokenResult(e)}getIdToken(e){return this._delegate.getIdToken(e)}linkAndRetrieveDataWithCredential(e){return this.linkWithCredential(e)}async linkWithCredential(e){return Mt(this.auth,ml(this._delegate,e))}async linkWithPhoneNumber(e,t){return pp(this.auth,Qf(this._delegate,e,t))}async linkWithPopup(e){return Mt(this.auth,ep(this._delegate,e,xn))}async linkWithRedirect(e){return await fp(Ve(this.auth)),sp(this._delegate,e,xn)}reauthenticateAndRetrieveDataWithCredential(e){return this.reauthenticateWithCredential(e)}async reauthenticateWithCredential(e){return Mt(this.auth,El(this._delegate,e))}reauthenticateWithPhoneNumber(e,t){return pp(this.auth,$f(this._delegate,e,t))}reauthenticateWithPopup(e){return Mt(this.auth,Zf(this._delegate,e,xn))}async reauthenticateWithRedirect(e){return await fp(Ve(this.auth)),rp(this._delegate,e,xn)}sendEmailVerification(e){return Mf(this._delegate,e)}async unlink(e){return await Tf(this._delegate,e),this}updateEmail(e){return Hf(this._delegate,e)}updatePassword(e){return qf(this._delegate,e)}updatePhoneNumber(e){return Yf(this._delegate,e)}updateProfile(e){return Uf(this._delegate,e)}verifyBeforeUpdateEmail(e,t){return Gf(this._delegate,e,t)}get emailVerified(){return this._delegate.emailVerified}get isAnonymous(){return this._delegate.isAnonymous}get metadata(){return this._delegate.metadata}get phoneNumber(){return this._delegate.phoneNumber}get providerData(){return this._delegate.providerData}get refreshToken(){return this._delegate.refreshToken}get tenantId(){return this._delegate.tenantId}get displayName(){return this._delegate.displayName}get email(){return this._delegate.email}get photoURL(){return this._delegate.photoURL}get providerId(){return this._delegate.providerId}get uid(){return this._delegate.uid}get auth(){return this._delegate.auth}};Xi.USER_MAP=new WeakMap;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */$o=q,Xo=class{constructor(e,t){if(this.app=e,t.isInitialized()){this._delegate=t.getImmediate(),this.linkUnderlyingAuth();return}let{apiKey:n}=e.options;$o(n,"invalid-api-key",{appName:e.name}),$o(n,"invalid-api-key",{appName:e.name});let s=typeof window<"u"?xn:void 0;this._delegate=t.initialize({options:{persistence:l0(n,e.name),popupRedirectResolver:s}}),this._delegate._updateErrorMap(Cf),this.linkUnderlyingAuth()}get emulatorConfig(){return this._delegate.emulatorConfig}get currentUser(){return this._delegate.currentUser?Xi.getOrCreate(this._delegate.currentUser):null}get languageCode(){return this._delegate.languageCode}set languageCode(e){this._delegate.languageCode=e}get settings(){return this._delegate.settings}get tenantId(){return this._delegate.tenantId}set tenantId(e){this._delegate.tenantId=e}useDeviceLanguage(){this._delegate.useDeviceLanguage()}signOut(){return this._delegate.signOut()}useEmulator(e,t){If(this._delegate,e,t)}applyActionCode(e){return Pf(this._delegate,e)}checkActionCode(e){return yl(this._delegate,e)}confirmPasswordReset(e,t){return Sf(this._delegate,e,t)}async createUserWithEmailAndPassword(e,t){return Mt(this._delegate,Of(this._delegate,e,t))}fetchProvidersForEmail(e){return this.fetchSignInMethodsForEmail(e)}fetchSignInMethodsForEmail(e){return Vf(this._delegate,e)}isSignInWithEmailLink(e){return xf(this._delegate,e)}async getRedirectResult(){$o(dp(),this._delegate,"operation-not-supported-in-this-environment");let e=await ip(this._delegate,xn);return e?Mt(this._delegate,Promise.resolve(e)):{credential:null,user:null}}addFrameworkForLogging(e){CI(this._delegate,e)}onAuthStateChanged(e,t,n){let{next:s,error:i,complete:a}=EI(e,t,n);return this._delegate.onAuthStateChanged(s,i,a)}onIdTokenChanged(e,t,n){let{next:s,error:i,complete:a}=EI(e,t,n);return this._delegate.onIdTokenChanged(s,i,a)}sendSignInLinkToEmail(e,t){return Lf(this._delegate,e,t)}sendPasswordResetEmail(e,t){return Rf(this._delegate,e,t||void 0)}async setPersistence(e){s0(this._delegate,e);let t;switch(e){case zt.SESSION:t=ir;break;case zt.LOCAL:t=await Pt(Hs)._isAvailable()?Hs:zo;break;case zt.NONE:t=Mr;break;default:return ot("argument-error",{appName:this._delegate.name})}return this._delegate.setPersistence(t)}signInAndRetrieveDataWithCredential(e){return this.signInWithCredential(e)}signInAnonymously(){return Mt(this._delegate,Df(this._delegate))}signInWithCredential(e){return Mt(this._delegate,$i(this._delegate,e))}signInWithCustomToken(e){return Mt(this._delegate,vf(this._delegate,e))}signInWithEmailAndPassword(e,t){return Mt(this._delegate,Ff(this._delegate,e,t))}signInWithEmailLink(e,t){return Mt(this._delegate,kf(this._delegate,e,t))}signInWithPhoneNumber(e,t){return pp(this._delegate,Wf(this._delegate,e,t))}async signInWithPopup(e){return $o(dp(),this._delegate,"operation-not-supported-in-this-environment"),Mt(this._delegate,Xf(this._delegate,e,xn))}async signInWithRedirect(e){return $o(dp(),this._delegate,"operation-not-supported-in-this-environment"),await fp(this._delegate),np(this._delegate,e,xn)}updateCurrentUser(e){return this._delegate.updateCurrentUser(e)}verifyPasswordResetCode(e){return Nf(this._delegate,e)}unwrap(){return this._delegate}_delete(){return this._delegate._delete()}linkUnderlyingAuth(){this._delegate.wrapped=()=>this}};Xo.Persistence=zt;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Zo=class{static credential(e,t){return Cn.credential(e,t)}constructor(){this.providerId="phone",this._delegate=new Cn(TI(Lr.auth()))}verifyPhoneNumber(e,t){return this._delegate.verifyPhoneNumber(e,t)}unwrap(){return this._delegate}};Zo.PHONE_SIGN_IN_METHOD=Cn.PHONE_SIGN_IN_METHOD;Zo.PROVIDER_ID=Cn.PROVIDER_ID;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */B0=q,Cp=class{constructor(e,t,n=Lr.app()){B0(n.options?.apiKey,"invalid-api-key",{appName:n.name}),this._delegate=new Uo(n.auth(),e,t),this.type=this._delegate.type}clear(){this._delegate.clear()}render(){return this._delegate.render()}verify(){return this._delegate.verify()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */h0="auth-compat";d0(Lr)});var bI=We(()=>{vI()});var RI,SI,ar,Ep,_p=We(()=>{RI=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},SI={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,y){function I(){}I.prototype=y.prototype,T.F=y.prototype,T.prototype=new I,T.prototype.constructor=T,T.D=function(R,A,N){for(var w=Array(arguments.length-2),kt=2;kt<arguments.length;kt++)w[kt-2]=arguments[kt];return y.prototype[A].apply(R,w)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,y,I){I||(I=0);let R=Array(16);if(typeof y=="string")for(var A=0;A<16;++A)R[A]=y.charCodeAt(I++)|y.charCodeAt(I++)<<8|y.charCodeAt(I++)<<16|y.charCodeAt(I++)<<24;else for(A=0;A<16;++A)R[A]=y[I++]|y[I++]<<8|y[I++]<<16|y[I++]<<24;y=T.g[0],I=T.g[1],A=T.g[2];let N=T.g[3],w;w=y+(N^I&(A^N))+R[0]+3614090360&4294967295,y=I+(w<<7&4294967295|w>>>25),w=N+(A^y&(I^A))+R[1]+3905402710&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(I^N&(y^I))+R[2]+606105819&4294967295,A=N+(w<<17&4294967295|w>>>15),w=I+(y^A&(N^y))+R[3]+3250441966&4294967295,I=A+(w<<22&4294967295|w>>>10),w=y+(N^I&(A^N))+R[4]+4118548399&4294967295,y=I+(w<<7&4294967295|w>>>25),w=N+(A^y&(I^A))+R[5]+1200080426&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(I^N&(y^I))+R[6]+2821735955&4294967295,A=N+(w<<17&4294967295|w>>>15),w=I+(y^A&(N^y))+R[7]+4249261313&4294967295,I=A+(w<<22&4294967295|w>>>10),w=y+(N^I&(A^N))+R[8]+1770035416&4294967295,y=I+(w<<7&4294967295|w>>>25),w=N+(A^y&(I^A))+R[9]+2336552879&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(I^N&(y^I))+R[10]+4294925233&4294967295,A=N+(w<<17&4294967295|w>>>15),w=I+(y^A&(N^y))+R[11]+2304563134&4294967295,I=A+(w<<22&4294967295|w>>>10),w=y+(N^I&(A^N))+R[12]+1804603682&4294967295,y=I+(w<<7&4294967295|w>>>25),w=N+(A^y&(I^A))+R[13]+4254626195&4294967295,N=y+(w<<12&4294967295|w>>>20),w=A+(I^N&(y^I))+R[14]+2792965006&4294967295,A=N+(w<<17&4294967295|w>>>15),w=I+(y^A&(N^y))+R[15]+1236535329&4294967295,I=A+(w<<22&4294967295|w>>>10),w=y+(A^N&(I^A))+R[1]+4129170786&4294967295,y=I+(w<<5&4294967295|w>>>27),w=N+(I^A&(y^I))+R[6]+3225465664&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^I&(N^y))+R[11]+643717713&4294967295,A=N+(w<<14&4294967295|w>>>18),w=I+(N^y&(A^N))+R[0]+3921069994&4294967295,I=A+(w<<20&4294967295|w>>>12),w=y+(A^N&(I^A))+R[5]+3593408605&4294967295,y=I+(w<<5&4294967295|w>>>27),w=N+(I^A&(y^I))+R[10]+38016083&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^I&(N^y))+R[15]+3634488961&4294967295,A=N+(w<<14&4294967295|w>>>18),w=I+(N^y&(A^N))+R[4]+3889429448&4294967295,I=A+(w<<20&4294967295|w>>>12),w=y+(A^N&(I^A))+R[9]+568446438&4294967295,y=I+(w<<5&4294967295|w>>>27),w=N+(I^A&(y^I))+R[14]+3275163606&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^I&(N^y))+R[3]+4107603335&4294967295,A=N+(w<<14&4294967295|w>>>18),w=I+(N^y&(A^N))+R[8]+1163531501&4294967295,I=A+(w<<20&4294967295|w>>>12),w=y+(A^N&(I^A))+R[13]+2850285829&4294967295,y=I+(w<<5&4294967295|w>>>27),w=N+(I^A&(y^I))+R[2]+4243563512&4294967295,N=y+(w<<9&4294967295|w>>>23),w=A+(y^I&(N^y))+R[7]+1735328473&4294967295,A=N+(w<<14&4294967295|w>>>18),w=I+(N^y&(A^N))+R[12]+2368359562&4294967295,I=A+(w<<20&4294967295|w>>>12),w=y+(I^A^N)+R[5]+4294588738&4294967295,y=I+(w<<4&4294967295|w>>>28),w=N+(y^I^A)+R[8]+2272392833&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^I)+R[11]+1839030562&4294967295,A=N+(w<<16&4294967295|w>>>16),w=I+(A^N^y)+R[14]+4259657740&4294967295,I=A+(w<<23&4294967295|w>>>9),w=y+(I^A^N)+R[1]+2763975236&4294967295,y=I+(w<<4&4294967295|w>>>28),w=N+(y^I^A)+R[4]+1272893353&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^I)+R[7]+4139469664&4294967295,A=N+(w<<16&4294967295|w>>>16),w=I+(A^N^y)+R[10]+3200236656&4294967295,I=A+(w<<23&4294967295|w>>>9),w=y+(I^A^N)+R[13]+681279174&4294967295,y=I+(w<<4&4294967295|w>>>28),w=N+(y^I^A)+R[0]+3936430074&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^I)+R[3]+3572445317&4294967295,A=N+(w<<16&4294967295|w>>>16),w=I+(A^N^y)+R[6]+76029189&4294967295,I=A+(w<<23&4294967295|w>>>9),w=y+(I^A^N)+R[9]+3654602809&4294967295,y=I+(w<<4&4294967295|w>>>28),w=N+(y^I^A)+R[12]+3873151461&4294967295,N=y+(w<<11&4294967295|w>>>21),w=A+(N^y^I)+R[15]+530742520&4294967295,A=N+(w<<16&4294967295|w>>>16),w=I+(A^N^y)+R[2]+3299628645&4294967295,I=A+(w<<23&4294967295|w>>>9),w=y+(A^(I|~N))+R[0]+4096336452&4294967295,y=I+(w<<6&4294967295|w>>>26),w=N+(I^(y|~A))+R[7]+1126891415&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~I))+R[14]+2878612391&4294967295,A=N+(w<<15&4294967295|w>>>17),w=I+(N^(A|~y))+R[5]+4237533241&4294967295,I=A+(w<<21&4294967295|w>>>11),w=y+(A^(I|~N))+R[12]+1700485571&4294967295,y=I+(w<<6&4294967295|w>>>26),w=N+(I^(y|~A))+R[3]+2399980690&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~I))+R[10]+4293915773&4294967295,A=N+(w<<15&4294967295|w>>>17),w=I+(N^(A|~y))+R[1]+2240044497&4294967295,I=A+(w<<21&4294967295|w>>>11),w=y+(A^(I|~N))+R[8]+1873313359&4294967295,y=I+(w<<6&4294967295|w>>>26),w=N+(I^(y|~A))+R[15]+4264355552&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~I))+R[6]+2734768916&4294967295,A=N+(w<<15&4294967295|w>>>17),w=I+(N^(A|~y))+R[13]+1309151649&4294967295,I=A+(w<<21&4294967295|w>>>11),w=y+(A^(I|~N))+R[4]+4149444226&4294967295,y=I+(w<<6&4294967295|w>>>26),w=N+(I^(y|~A))+R[11]+3174756917&4294967295,N=y+(w<<10&4294967295|w>>>22),w=A+(y^(N|~I))+R[2]+718787259&4294967295,A=N+(w<<15&4294967295|w>>>17),w=I+(N^(A|~y))+R[9]+3951481745&4294967295,T.g[0]=T.g[0]+y&4294967295,T.g[1]=T.g[1]+(A+(w<<21&4294967295|w>>>11))&4294967295,T.g[2]=T.g[2]+A&4294967295,T.g[3]=T.g[3]+N&4294967295}n.prototype.v=function(T,y){y===void 0&&(y=T.length);let I=y-this.blockSize,R=this.C,A=this.h,N=0;for(;N<y;){if(A==0)for(;N<=I;)s(this,T,N),N+=this.blockSize;if(typeof T=="string"){for(;N<y;)if(R[A++]=T.charCodeAt(N++),A==this.blockSize){s(this,R),A=0;break}}else for(;N<y;)if(R[A++]=T[N++],A==this.blockSize){s(this,R),A=0;break}}this.h=A,this.o+=y},n.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var y=1;y<T.length-8;++y)T[y]=0;y=this.o*8;for(var I=T.length-8;I<T.length;++I)T[I]=y&255,y/=256;for(this.v(T),T=Array(16),y=0,I=0;I<4;++I)for(let R=0;R<32;R+=8)T[y++]=this.g[I]>>>R&255;return T};function i(T,y){var I=o;return Object.prototype.hasOwnProperty.call(I,T)?I[T]:I[T]=y(T)}function a(T,y){this.h=y;let I=[],R=!0;for(let A=T.length-1;A>=0;A--){let N=T[A]|0;R&&N==y||(I[A]=N,R=!1)}this.g=I}var o={};function c(T){return-128<=T&&T<128?i(T,function(y){return new a([y|0],y<0?-1:0)}):new a([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return d;if(T<0)return x(l(-T));let y=[],I=1;for(let R=0;T>=I;R++)y[R]=T/I|0,I*=4294967296;return new a(y,0)}function B(T,y){if(T.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(T.charAt(0)=="-")return x(B(T.substring(1),y));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let I=l(Math.pow(y,8)),R=d;for(let N=0;N<T.length;N+=8){var A=Math.min(8,T.length-N);let w=parseInt(T.substring(N,N+A),y);A<8?(A=l(Math.pow(y,A)),R=R.j(A).add(l(w))):(R=R.j(I),R=R.add(l(w)))}return R}var d=c(0),p=c(1),C=c(16777216);r=a.prototype,r.m=function(){if(v(this))return-x(this).m();let T=0,y=1;for(let I=0;I<this.g.length;I++){let R=this.i(I);T+=(R>=0?R:4294967296+R)*y,y*=4294967296}return T},r.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(_(this))return"0";if(v(this))return"-"+x(this).toString(T);let y=l(Math.pow(T,6));var I=this;let R="";for(;;){let A=fe(I,y).g;I=j(I,A.j(y));let N=((I.g.length>0?I.g[0]:I.h)>>>0).toString(T);if(I=A,_(I))return N+R;for(;N.length<6;)N="0"+N;R=N+R}},r.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function _(T){if(T.h!=0)return!1;for(let y=0;y<T.g.length;y++)if(T.g[y]!=0)return!1;return!0}function v(T){return T.h==-1}r.l=function(T){return T=j(this,T),v(T)?-1:_(T)?0:1};function x(T){let y=T.g.length,I=[];for(let R=0;R<y;R++)I[R]=~T.g[R];return new a(I,~T.h).add(p)}r.abs=function(){return v(this)?x(this):this},r.add=function(T){let y=Math.max(this.g.length,T.g.length),I=[],R=0;for(let A=0;A<=y;A++){let N=R+(this.i(A)&65535)+(T.i(A)&65535),w=(N>>>16)+(this.i(A)>>>16)+(T.i(A)>>>16);R=w>>>16,N&=65535,w&=65535,I[A]=w<<16|N}return new a(I,I[I.length-1]&-2147483648?-1:0)};function j(T,y){return T.add(x(y))}r.j=function(T){if(_(this)||_(T))return d;if(v(this))return v(T)?x(this).j(x(T)):x(x(this).j(T));if(v(T))return x(this.j(x(T)));if(this.l(C)<0&&T.l(C)<0)return l(this.m()*T.m());let y=this.g.length+T.g.length,I=[];for(var R=0;R<2*y;R++)I[R]=0;for(R=0;R<this.g.length;R++)for(let A=0;A<T.g.length;A++){let N=this.i(R)>>>16,w=this.i(R)&65535,kt=T.i(A)>>>16,Ts=T.i(A)&65535;I[2*R+2*A]+=w*Ts,Z(I,2*R+2*A),I[2*R+2*A+1]+=N*Ts,Z(I,2*R+2*A+1),I[2*R+2*A+1]+=w*kt,Z(I,2*R+2*A+1),I[2*R+2*A+2]+=N*kt,Z(I,2*R+2*A+2)}for(T=0;T<y;T++)I[T]=I[2*T+1]<<16|I[2*T];for(T=y;T<2*y;T++)I[T]=0;return new a(I,0)};function Z(T,y){for(;(T[y]&65535)!=T[y];)T[y+1]+=T[y]>>>16,T[y]&=65535,y++}function te(T,y){this.g=T,this.h=y}function fe(T,y){if(_(y))throw Error("division by zero");if(_(T))return new te(d,d);if(v(T))return y=fe(x(T),y),new te(x(y.g),x(y.h));if(v(y))return y=fe(T,x(y)),new te(x(y.g),y.h);if(T.g.length>30){if(v(T)||v(y))throw Error("slowDivide_ only works with positive integers.");for(var I=p,R=y;R.l(T)<=0;)I=Ee(I),R=Ee(R);var A=Be(I,1),N=Be(R,1);for(R=Be(R,2),I=Be(I,2);!_(R);){var w=N.add(R);w.l(T)<=0&&(A=A.add(I),N=w),R=Be(R,1),I=Be(I,1)}return y=j(T,A.j(y)),new te(A,y)}for(A=d;T.l(y)>=0;){for(I=Math.max(1,Math.floor(T.m()/y.m())),R=Math.ceil(Math.log(I)/Math.LN2),R=R<=48?1:Math.pow(2,R-48),N=l(I),w=N.j(y);v(w)||w.l(T)>0;)I-=R,N=l(I),w=N.j(y);_(N)&&(N=p),A=A.add(N),T=j(T,w)}return new te(A,T)}r.B=function(T){return fe(this,T).h},r.and=function(T){let y=Math.max(this.g.length,T.g.length),I=[];for(let R=0;R<y;R++)I[R]=this.i(R)&T.i(R);return new a(I,this.h&T.h)},r.or=function(T){let y=Math.max(this.g.length,T.g.length),I=[];for(let R=0;R<y;R++)I[R]=this.i(R)|T.i(R);return new a(I,this.h|T.h)},r.xor=function(T){let y=Math.max(this.g.length,T.g.length),I=[];for(let R=0;R<y;R++)I[R]=this.i(R)^T.i(R);return new a(I,this.h^T.h)};function Ee(T){let y=T.g.length+1,I=[];for(let R=0;R<y;R++)I[R]=T.i(R)<<1|T.i(R-1)>>>31;return new a(I,T.h)}function Be(T,y){let I=y>>5;y%=32;let R=T.g.length-I,A=[];for(let N=0;N<R;N++)A[N]=y>0?T.i(N+I)>>>y|T.i(N+I+1)<<32-y:T.i(N+I);return new a(A,T.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Ep=SI.Md5=n,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=l,a.fromString=B,ar=SI.Integer=a}).apply(typeof RI<"u"?RI:typeof self<"u"?self:typeof window<"u"?window:{})});var Tl,or,yp,f0,Zi,wp,ec,Al,Ip,Dp,Tp,Ap=We(()=>{Tl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},or={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/(function(){var r,e=Object.defineProperty;function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Tl=="object"&&Tl];for(var h=0;h<u.length;++h){var f=u[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(u,h){if(h)e:{var f=n;u=u.split(".");for(var g=0;g<u.length-1;g++){var S=u[g];if(!(S in f))break e;f=f[S]}u=u[u.length-1],g=f[u],h=h(g),h!=g&&h!=null&&e(f,u,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(h){var f=[],g;for(g in h)Object.prototype.hasOwnProperty.call(h,g)&&f.push([g,h[g]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function o(u){var h=typeof u;return h=="object"&&u!=null||h=="function"}function c(u,h,f){return u.call.apply(u.bind,arguments)}function l(u,h,f){return l=c,l.apply(null,arguments)}function B(u,h){var f=Array.prototype.slice.call(arguments,1);return function(){var g=f.slice();return g.push.apply(g,arguments),u.apply(this,g)}}function d(u,h){function f(){}f.prototype=h.prototype,u.Z=h.prototype,u.prototype=new f,u.prototype.constructor=u,u.Ob=function(g,S,F){for(var $=Array(arguments.length-2),ue=2;ue<arguments.length;ue++)$[ue-2]=arguments[ue];return h.prototype[S].apply(g,$)}}var p=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function C(u){let h=u.length;if(h>0){let f=Array(h);for(let g=0;g<h;g++)f[g]=u[g];return f}return[]}function _(u,h){for(let g=1;g<arguments.length;g++){let S=arguments[g];var f=typeof S;if(f=f!="object"?f:S?Array.isArray(S)?"array":f:"null",f=="array"||f=="object"&&typeof S.length=="number"){f=u.length||0;let F=S.length||0;u.length=f+F;for(let $=0;$<F;$++)u[f+$]=S[$]}else u.push(S)}}class v{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function x(u){a.setTimeout(()=>{throw u},0)}function j(){var u=T;let h=null;return u.g&&(h=u.g,u.g=u.g.next,u.g||(u.h=null),h.next=null),h}class Z{constructor(){this.h=this.g=null}add(h,f){let g=te.get();g.set(h,f),this.h?this.h.next=g:this.g=g,this.h=g}}var te=new v(()=>new fe,u=>u.reset());class fe{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Ee,Be=!1,T=new Z,y=()=>{let u=Promise.resolve(void 0);Ee=()=>{u.then(I)}};function I(){for(var u;u=j();){try{u.h.call(u.g)}catch(f){x(f)}var h=te;h.j(u),h.h<100&&(h.h++,u.next=h.g,h.g=u)}Be=!1}function R(){this.u=this.u,this.C=this.C}R.prototype.u=!1,R.prototype.dispose=function(){this.u||(this.u=!0,this.N())},R.prototype[Symbol.dispose]=function(){this.dispose()},R.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function A(u,h){this.type=u,this.g=this.target=h,this.defaultPrevented=!1}A.prototype.h=function(){this.defaultPrevented=!0};var N=(function(){if(!a.addEventListener||!Object.defineProperty)return!1;var u=!1,h=Object.defineProperty({},"passive",{get:function(){u=!0}});try{let f=()=>{};a.addEventListener("test",f,h),a.removeEventListener("test",f,h)}catch{}return u})();function w(u){return/^[\s\xa0]*$/.test(u)}function kt(u,h){A.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,h)}d(kt,A),kt.prototype.init=function(u,h){let f=this.type=u.type,g=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=h,h=u.relatedTarget,h||(f=="mouseover"?h=u.fromElement:f=="mouseout"&&(h=u.toElement)),this.relatedTarget=h,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&kt.Z.h.call(this)},kt.prototype.h=function(){kt.Z.h.call(this);let u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Ts="closure_listenable_"+(Math.random()*1e6|0),wb=0;function Ib(u,h,f,g,S){this.listener=u,this.proxy=null,this.src=h,this.type=f,this.capture=!!g,this.ha=S,this.key=++wb,this.da=this.fa=!1}function du(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function fu(u,h,f){for(let g in u)h.call(f,u[g],g,u)}function Db(u,h){for(let f in u)h.call(void 0,u[f],f,u)}function N_(u){let h={};for(let f in u)h[f]=u[f];return h}let O_="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function F_(u,h){let f,g;for(let S=1;S<arguments.length;S++){g=arguments[S];for(f in g)u[f]=g[f];for(let F=0;F<O_.length;F++)f=O_[F],Object.prototype.hasOwnProperty.call(g,f)&&(u[f]=g[f])}}function pu(u){this.src=u,this.g={},this.h=0}pu.prototype.add=function(u,h,f,g,S){let F=u.toString();u=this.g[F],u||(u=this.g[F]=[],this.h++);let $=Gh(u,h,g,S);return $>-1?(h=u[$],f||(h.fa=!1)):(h=new Ib(h,this.src,F,!!g,S),h.fa=f,u.push(h)),h};function Mh(u,h){let f=h.type;if(f in u.g){var g=u.g[f],S=Array.prototype.indexOf.call(g,h,void 0),F;(F=S>=0)&&Array.prototype.splice.call(g,S,1),F&&(du(h),u.g[f].length==0&&(delete u.g[f],u.h--))}}function Gh(u,h,f,g){for(let S=0;S<u.length;++S){let F=u[S];if(!F.da&&F.listener==h&&F.capture==!!f&&F.ha==g)return S}return-1}var Uh="closure_lm_"+(Math.random()*1e6|0),Hh={};function L_(u,h,f,g,S){if(Array.isArray(h)){for(let F=0;F<h.length;F++)L_(u,h[F],f,g,S);return null}return f=V_(f),u&&u[Ts]?u.J(h,f,o(g)?!!g.capture:!1,S):Tb(u,h,f,!1,g,S)}function Tb(u,h,f,g,S,F){if(!h)throw Error("Invalid event type");let $=o(S)?!!S.capture:!!S,ue=jh(u);if(ue||(u[Uh]=ue=new pu(u)),f=ue.add(h,f,g,$,F),f.proxy)return f;if(g=Ab(),f.proxy=g,g.src=u,g.listener=f,u.addEventListener)N||(S=$),S===void 0&&(S=!1),u.addEventListener(h.toString(),g,S);else if(u.attachEvent)u.attachEvent(k_(h.toString()),g);else if(u.addListener&&u.removeListener)u.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Ab(){function u(f){return h.call(u.src,u.listener,f)}let h=vb;return u}function x_(u,h,f,g,S){if(Array.isArray(h))for(var F=0;F<h.length;F++)x_(u,h[F],f,g,S);else g=o(g)?!!g.capture:!!g,f=V_(f),u&&u[Ts]?(u=u.i,F=String(h).toString(),F in u.g&&(h=u.g[F],f=Gh(h,f,g,S),f>-1&&(du(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete u.g[F],u.h--)))):u&&(u=jh(u))&&(h=u.g[h.toString()],u=-1,h&&(u=Gh(h,f,g,S)),(f=u>-1?h[u]:null)&&qh(f))}function qh(u){if(typeof u!="number"&&u&&!u.da){var h=u.src;if(h&&h[Ts])Mh(h.i,u);else{var f=u.type,g=u.proxy;h.removeEventListener?h.removeEventListener(f,g,u.capture):h.detachEvent?h.detachEvent(k_(f),g):h.addListener&&h.removeListener&&h.removeListener(g),(f=jh(h))?(Mh(f,u),f.h==0&&(f.src=null,h[Uh]=null)):du(u)}}}function k_(u){return u in Hh?Hh[u]:Hh[u]="on"+u}function vb(u,h){if(u.da)u=!0;else{h=new kt(h,this);let f=u.listener,g=u.ha||u.src;u.fa&&qh(u),u=f.call(g,h)}return u}function jh(u){return u=u[Uh],u instanceof pu?u:null}var Kh="__closure_events_fn_"+(Math.random()*1e9>>>0);function V_(u){return typeof u=="function"?u:(u[Kh]||(u[Kh]=function(h){return u.handleEvent(h)}),u[Kh])}function yt(){R.call(this),this.i=new pu(this),this.M=this,this.G=null}d(yt,R),yt.prototype[Ts]=!0,yt.prototype.removeEventListener=function(u,h,f,g){x_(this,u,h,f,g)};function bt(u,h){var f,g=u.G;if(g)for(f=[];g;g=g.G)f.push(g);if(u=u.M,g=h.type||h,typeof h=="string")h=new A(h,u);else if(h instanceof A)h.target=h.target||u;else{var S=h;h=new A(g,u),F_(h,S)}S=!0;let F,$;if(f)for($=f.length-1;$>=0;$--)F=h.g=f[$],S=gu(F,g,!0,h)&&S;if(F=h.g=u,S=gu(F,g,!0,h)&&S,S=gu(F,g,!1,h)&&S,f)for($=0;$<f.length;$++)F=h.g=f[$],S=gu(F,g,!1,h)&&S}yt.prototype.N=function(){if(yt.Z.N.call(this),this.i){var u=this.i;for(let h in u.g){let f=u.g[h];for(let g=0;g<f.length;g++)du(f[g]);delete u.g[h],u.h--}}this.G=null},yt.prototype.J=function(u,h,f,g){return this.i.add(String(u),h,!1,f,g)},yt.prototype.K=function(u,h,f,g){return this.i.add(String(u),h,!0,f,g)};function gu(u,h,f,g){if(h=u.i.g[String(h)],!h)return!0;h=h.concat();let S=!0;for(let F=0;F<h.length;++F){let $=h[F];if($&&!$.da&&$.capture==f){let ue=$.listener,at=$.ha||$.src;$.fa&&Mh(u.i,$),S=ue.call(at,g)!==!1&&S}}return S&&!g.defaultPrevented}function bb(u,h){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=l(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(u,h||0)}function M_(u){u.g=bb(()=>{u.g=null,u.i&&(u.i=!1,M_(u))},u.l);let h=u.h;u.h=null,u.m.apply(null,h)}class Rb extends R{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:M_(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function eo(u){R.call(this),this.h=u,this.g={}}d(eo,R);var G_=[];function U_(u){fu(u.g,function(h,f){this.g.hasOwnProperty(f)&&qh(h)},u),u.g={}}eo.prototype.N=function(){eo.Z.N.call(this),U_(this)},eo.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Jh=a.JSON.stringify,Sb=a.JSON.parse,Pb=class{stringify(u){return a.JSON.stringify(u,void 0)}parse(u){return a.JSON.parse(u,void 0)}};function H_(){}function q_(){}var to={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function zh(){A.call(this,"d")}d(zh,A);function Wh(){A.call(this,"c")}d(Wh,A);var As={},j_=null;function Cu(){return j_=j_||new yt}As.Ia="serverreachability";function K_(u){A.call(this,As.Ia,u)}d(K_,A);function no(u){let h=Cu();bt(h,new K_(h))}As.STAT_EVENT="statevent";function J_(u,h){A.call(this,As.STAT_EVENT,u),this.stat=h}d(J_,A);function Rt(u){let h=Cu();bt(h,new J_(h,u))}As.Ja="timingevent";function z_(u,h){A.call(this,As.Ja,u),this.size=h}d(z_,A);function ro(u,h){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){u()},h)}function so(){this.g=!0}so.prototype.ua=function(){this.g=!1};function Nb(u,h,f,g,S,F){u.info(function(){if(u.g)if(F){var $="",ue=F.split("&");for(let ve=0;ve<ue.length;ve++){var at=ue[ve].split("=");if(at.length>1){let lt=at[0];at=at[1];let bn=lt.split("_");$=bn.length>=2&&bn[1]=="type"?$+(lt+"="+at+"&"):$+(lt+"=redacted&")}}}else $=null;else $=F;return"XMLHTTP REQ ("+g+") [attempt "+S+"]: "+h+`
`+f+`
`+$})}function Ob(u,h,f,g,S,F,$){u.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+S+"]: "+h+`
`+f+`
`+F+" "+$})}function Li(u,h,f,g){u.info(function(){return"XMLHTTP TEXT ("+h+"): "+Lb(u,f)+(g?" "+g:"")})}function Fb(u,h){u.info(function(){return"TIMEOUT: "+h})}so.prototype.info=function(){};function Lb(u,h){if(!u.g)return h;if(!h)return null;try{let F=JSON.parse(h);if(F){for(u=0;u<F.length;u++)if(Array.isArray(F[u])){var f=F[u];if(!(f.length<2)){var g=f[1];if(Array.isArray(g)&&!(g.length<1)){var S=g[0];if(S!="noop"&&S!="stop"&&S!="close")for(let $=1;$<g.length;$++)g[$]=""}}}}return Jh(F)}catch{return h}}var mu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},W_={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Q_;function Qh(){}d(Qh,H_),Qh.prototype.g=function(){return new XMLHttpRequest},Q_=new Qh;function io(u){return encodeURIComponent(String(u))}function xb(u){var h=1;u=u.split(":");let f=[];for(;h>0&&u.length;)f.push(u.shift()),h--;return u.length&&f.push(u.join(":")),f}function Tr(u,h,f,g){this.j=u,this.i=h,this.l=f,this.S=g||1,this.V=new eo(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new $_}function $_(){this.i=null,this.g="",this.h=!1}var Y_={},$h={};function Yh(u,h,f){u.M=1,u.A=_u(vn(h)),u.u=f,u.R=!0,X_(u,null)}function X_(u,h){u.F=Date.now(),Eu(u),u.B=vn(u.A);var f=u.B,g=u.S;Array.isArray(g)||(g=[String(g)]),By(f.i,"t",g),u.C=0,f=u.j.L,u.h=new $_,u.g=Ry(u.j,f?h:null,!u.u),u.P>0&&(u.O=new Rb(l(u.Y,u,u.g),u.P)),h=u.V,f=u.g,g=u.ba;var S="readystatechange";Array.isArray(S)||(S&&(G_[0]=S.toString()),S=G_);for(let F=0;F<S.length;F++){let $=L_(f,S[F],g||h.handleEvent,!1,h.h||h);if(!$)break;h.g[$.key]=$}h=u.J?N_(u.J):{},u.u?(u.v||(u.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,h)):(u.v="GET",u.g.ea(u.B,u.v,null,h)),no(),Nb(u.i,u.v,u.B,u.l,u.S,u.u)}Tr.prototype.ba=function(u){u=u.target;let h=this.O;h&&br(u)==3?h.j():this.Y(u)},Tr.prototype.Y=function(u){try{if(u==this.g)e:{let ue=br(this.g),at=this.g.ya(),ve=this.g.ca();if(!(ue<3)&&(ue!=3||this.g&&(this.h.h||this.g.la()||my(this.g)))){this.K||ue!=4||at==7||(at==8||ve<=0?no(3):no(2)),Xh(this);var h=this.g.ca();this.X=h;var f=kb(this);if(this.o=h==200,Ob(this.i,this.v,this.B,this.l,this.S,ue,h),this.o){if(this.U&&!this.L){t:{if(this.g){var g,S=this.g;if((g=S.g?S.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!w(g)){var F=g;break t}}F=null}if(u=F)Li(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Zh(this,u);else{this.o=!1,this.m=3,Rt(12),vs(this),ao(this);break e}}if(this.R){u=!0;let lt;for(;!this.K&&this.C<f.length;)if(lt=Vb(this,f),lt==$h){ue==4&&(this.m=4,Rt(14),u=!1),Li(this.i,this.l,null,"[Incomplete Response]");break}else if(lt==Y_){this.m=4,Rt(15),Li(this.i,this.l,f,"[Invalid Chunk]"),u=!1;break}else Li(this.i,this.l,lt,null),Zh(this,lt);if(Z_(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ue!=4||f.length!=0||this.h.h||(this.m=1,Rt(16),u=!1),this.o=this.o&&u,!u)Li(this.i,this.l,f,"[Invalid Chunked Response]"),vs(this),ao(this);else if(f.length>0&&!this.W){this.W=!0;var $=this.j;$.g==this&&$.aa&&!$.P&&($.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),ad($),$.P=!0,Rt(11))}}else Li(this.i,this.l,f,null),Zh(this,f);ue==4&&vs(this),this.o&&!this.K&&(ue==4?Ty(this.j,this):(this.o=!1,Eu(this)))}else Xb(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,Rt(12)):(this.m=0,Rt(13)),vs(this),ao(this)}}}catch{}};function kb(u){if(!Z_(u))return u.g.la();let h=my(u.g);if(h==="")return"";let f="",g=h.length,S=br(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return vs(u),ao(u),"";u.h.i=new a.TextDecoder}for(let F=0;F<g;F++)u.h.h=!0,f+=u.h.i.decode(h[F],{stream:!(S&&F==g-1)});return h.length=0,u.h.g+=f,u.C=0,u.h.g}function Z_(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function Vb(u,h){var f=u.C,g=h.indexOf(`
`,f);return g==-1?$h:(f=Number(h.substring(f,g)),isNaN(f)?Y_:(g+=1,g+f>h.length?$h:(h=h.slice(g,g+f),u.C=g+f,h)))}Tr.prototype.cancel=function(){this.K=!0,vs(this)};function Eu(u){u.T=Date.now()+u.H,ey(u,u.H)}function ey(u,h){if(u.D!=null)throw Error("WatchDog timer not null");u.D=ro(l(u.aa,u),h)}function Xh(u){u.D&&(a.clearTimeout(u.D),u.D=null)}Tr.prototype.aa=function(){this.D=null;let u=Date.now();u-this.T>=0?(Fb(this.i,this.B),this.M!=2&&(no(),Rt(17)),vs(this),this.m=2,ao(this)):ey(this,this.T-u)};function ao(u){u.j.I==0||u.K||Ty(u.j,u)}function vs(u){Xh(u);var h=u.O;h&&typeof h.dispose=="function"&&h.dispose(),u.O=null,U_(u.V),u.g&&(h=u.g,u.g=null,h.abort(),h.dispose())}function Zh(u,h){try{var f=u.j;if(f.I!=0&&(f.g==u||ed(f.h,u))){if(!u.L&&ed(f.h,u)&&f.I==3){try{var g=f.Ba.g.parse(h)}catch{g=null}if(Array.isArray(g)&&g.length==3){var S=g;if(S[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<u.F)Au(f),Du(f);else break e;id(f),Rt(18)}}else f.xa=S[1],0<f.xa-f.K&&S[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=ro(l(f.Va,f),6e3));ry(f.h)<=1&&f.ta&&(f.ta=void 0)}else Rs(f,11)}else if((u.L||f.g==u)&&Au(f),!w(h))for(S=f.Ba.g.parse(h),h=0;h<S.length;h++){let ve=S[h],lt=ve[0];if(!(lt<=f.K))if(f.K=lt,ve=ve[1],f.I==2)if(ve[0]=="c"){f.M=ve[1],f.ba=ve[2];let bn=ve[3];bn!=null&&(f.ka=bn,f.j.info("VER="+f.ka));let Ss=ve[4];Ss!=null&&(f.za=Ss,f.j.info("SVER="+f.za));let Rr=ve[5];Rr!=null&&typeof Rr=="number"&&Rr>0&&(g=1.5*Rr,f.O=g,f.j.info("backChannelRequestTimeoutMs_="+g)),g=f;let Sr=u.g;if(Sr){let bu=Sr.g?Sr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(bu){var F=g.h;F.g||bu.indexOf("spdy")==-1&&bu.indexOf("quic")==-1&&bu.indexOf("h2")==-1||(F.j=F.l,F.g=new Set,F.h&&(td(F,F.h),F.h=null))}if(g.G){let od=Sr.g?Sr.g.getResponseHeader("X-HTTP-Session-Id"):null;od&&(g.wa=od,Le(g.J,g.G,od))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-u.F,f.j.info("Handshake RTT: "+f.T+"ms")),g=f;var $=u;if(g.na=by(g,g.L?g.ba:null,g.W),$.L){sy(g.h,$);var ue=$,at=g.O;at&&(ue.H=at),ue.D&&(Xh(ue),Eu(ue)),g.g=$}else Iy(g);f.i.length>0&&Tu(f)}else ve[0]!="stop"&&ve[0]!="close"||Rs(f,7);else f.I==3&&(ve[0]=="stop"||ve[0]=="close"?ve[0]=="stop"?Rs(f,7):sd(f):ve[0]!="noop"&&f.l&&f.l.qa(ve),f.A=0)}}no(4)}catch{}}var Mb=class{constructor(u,h){this.g=u,this.map=h}};function ty(u){this.l=u||10,a.PerformanceNavigationTiming?(u=a.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function ny(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function ry(u){return u.h?1:u.g?u.g.size:0}function ed(u,h){return u.h?u.h==h:u.g?u.g.has(h):!1}function td(u,h){u.g?u.g.add(h):u.h=h}function sy(u,h){u.h&&u.h==h?u.h=null:u.g&&u.g.has(h)&&u.g.delete(h)}ty.prototype.cancel=function(){if(this.i=iy(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let u of this.g.values())u.cancel();this.g.clear()}};function iy(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let h=u.i;for(let f of u.g.values())h=h.concat(f.G);return h}return C(u.i)}var ay=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Gb(u,h){if(u){u=u.split("&");for(let f=0;f<u.length;f++){let g=u[f].indexOf("="),S,F=null;g>=0?(S=u[f].substring(0,g),F=u[f].substring(g+1)):S=u[f],h(S,F?decodeURIComponent(F.replace(/\+/g," ")):"")}}}function Ar(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;u instanceof Ar?(this.l=u.l,oo(this,u.j),this.o=u.o,this.g=u.g,co(this,u.u),this.h=u.h,nd(this,hy(u.i)),this.m=u.m):u&&(h=String(u).match(ay))?(this.l=!1,oo(this,h[1]||"",!0),this.o=uo(h[2]||""),this.g=uo(h[3]||"",!0),co(this,h[4]),this.h=uo(h[5]||"",!0),nd(this,h[6]||"",!0),this.m=uo(h[7]||"")):(this.l=!1,this.i=new Bo(null,this.l))}Ar.prototype.toString=function(){let u=[];var h=this.j;h&&u.push(lo(h,oy,!0),":");var f=this.g;return(f||h=="file")&&(u.push("//"),(h=this.o)&&u.push(lo(h,oy,!0),"@"),u.push(io(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&u.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&u.push("/"),u.push(lo(f,f.charAt(0)=="/"?qb:Hb,!0))),(f=this.i.toString())&&u.push("?",f),(f=this.m)&&u.push("#",lo(f,Kb)),u.join("")},Ar.prototype.resolve=function(u){let h=vn(this),f=!!u.j;f?oo(h,u.j):f=!!u.o,f?h.o=u.o:f=!!u.g,f?h.g=u.g:f=u.u!=null;var g=u.h;if(f)co(h,u.u);else if(f=!!u.h){if(g.charAt(0)!="/")if(this.g&&!this.h)g="/"+g;else{var S=h.h.lastIndexOf("/");S!=-1&&(g=h.h.slice(0,S+1)+g)}if(S=g,S==".."||S==".")g="";else if(S.indexOf("./")!=-1||S.indexOf("/.")!=-1){g=S.lastIndexOf("/",0)==0,S=S.split("/");let F=[];for(let $=0;$<S.length;){let ue=S[$++];ue=="."?g&&$==S.length&&F.push(""):ue==".."?((F.length>1||F.length==1&&F[0]!="")&&F.pop(),g&&$==S.length&&F.push("")):(F.push(ue),g=!0)}g=F.join("/")}else g=S}return f?h.h=g:f=u.i.toString()!=="",f?nd(h,hy(u.i)):f=!!u.m,f&&(h.m=u.m),h};function vn(u){return new Ar(u)}function oo(u,h,f){u.j=f?uo(h,!0):h,u.j&&(u.j=u.j.replace(/:$/,""))}function co(u,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);u.u=h}else u.u=null}function nd(u,h,f){h instanceof Bo?(u.i=h,Jb(u.i,u.l)):(f||(h=lo(h,jb)),u.i=new Bo(h,u.l))}function Le(u,h,f){u.i.set(h,f)}function _u(u){return Le(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function uo(u,h){return u?h?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function lo(u,h,f){return typeof u=="string"?(u=encodeURI(u).replace(h,Ub),f&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function Ub(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var oy=/[#\/\?@]/g,Hb=/[#\?:]/g,qb=/[#\?]/g,jb=/[#\?@]/g,Kb=/#/g;function Bo(u,h){this.h=this.g=null,this.i=u||null,this.j=!!h}function bs(u){u.g||(u.g=new Map,u.h=0,u.i&&Gb(u.i,function(h,f){u.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}r=Bo.prototype,r.add=function(u,h){bs(this),this.i=null,u=xi(this,u);let f=this.g.get(u);return f||this.g.set(u,f=[]),f.push(h),this.h+=1,this};function cy(u,h){bs(u),h=xi(u,h),u.g.has(h)&&(u.i=null,u.h-=u.g.get(h).length,u.g.delete(h))}function uy(u,h){return bs(u),h=xi(u,h),u.g.has(h)}r.forEach=function(u,h){bs(this),this.g.forEach(function(f,g){f.forEach(function(S){u.call(h,S,g,this)},this)},this)};function ly(u,h){bs(u);let f=[];if(typeof h=="string")uy(u,h)&&(f=f.concat(u.g.get(xi(u,h))));else for(u=Array.from(u.g.values()),h=0;h<u.length;h++)f=f.concat(u[h]);return f}r.set=function(u,h){return bs(this),this.i=null,u=xi(this,u),uy(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[h]),this.h+=1,this},r.get=function(u,h){return u?(u=ly(this,u),u.length>0?String(u[0]):h):h};function By(u,h,f){cy(u,h),f.length>0&&(u.i=null,u.g.set(xi(u,h),C(f)),u.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let u=[],h=Array.from(this.g.keys());for(let g=0;g<h.length;g++){var f=h[g];let S=io(f);f=ly(this,f);for(let F=0;F<f.length;F++){let $=S;f[F]!==""&&($+="="+io(f[F])),u.push($)}}return this.i=u.join("&")};function hy(u){let h=new Bo;return h.i=u.i,u.g&&(h.g=new Map(u.g),h.h=u.h),h}function xi(u,h){return h=String(h),u.j&&(h=h.toLowerCase()),h}function Jb(u,h){h&&!u.j&&(bs(u),u.i=null,u.g.forEach(function(f,g){let S=g.toLowerCase();g!=S&&(cy(this,g),By(this,S,f))},u)),u.j=h}function zb(u,h){let f=new so;if(a.Image){let g=new Image;g.onload=B(vr,f,"TestLoadImage: loaded",!0,h,g),g.onerror=B(vr,f,"TestLoadImage: error",!1,h,g),g.onabort=B(vr,f,"TestLoadImage: abort",!1,h,g),g.ontimeout=B(vr,f,"TestLoadImage: timeout",!1,h,g),a.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=u}else h(!1)}function Wb(u,h){let f=new so,g=new AbortController,S=setTimeout(()=>{g.abort(),vr(f,"TestPingServer: timeout",!1,h)},1e4);fetch(u,{signal:g.signal}).then(F=>{clearTimeout(S),F.ok?vr(f,"TestPingServer: ok",!0,h):vr(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(S),vr(f,"TestPingServer: error",!1,h)})}function vr(u,h,f,g,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),g(f)}catch{}}function Qb(){this.g=new Pb}function yu(u){this.i=u.Sb||null,this.h=u.ab||!1}d(yu,H_),yu.prototype.g=function(){return new wu(this.i,this.h)};function wu(u,h){yt.call(this),this.H=u,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(wu,yt),r=wu.prototype,r.open=function(u,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=h,this.readyState=1,fo(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(h.body=u),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ho(this)),this.readyState=0},r.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,fo(this)),this.g&&(this.readyState=3,fo(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;dy(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function dy(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}r.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var h=u.value?u.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!u.done}))&&(this.response=this.responseText+=h)}u.done?ho(this):fo(this),this.readyState==3&&dy(this)}},r.Oa=function(u){this.g&&(this.response=this.responseText=u,ho(this))},r.Na=function(u){this.g&&(this.response=u,ho(this))},r.ga=function(){this.g&&ho(this)};function ho(u){u.readyState=4,u.l=null,u.j=null,u.B=null,fo(u)}r.setRequestHeader=function(u,h){this.A.append(u,h)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let u=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,u.push(f[0]+": "+f[1]),f=h.next();return u.join(`\r
`)};function fo(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(wu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function fy(u){let h="";return fu(u,function(f,g){h+=g,h+=":",h+=f,h+=`\r
`}),h}function rd(u,h,f){e:{for(g in f){var g=!1;break e}g=!0}g||(f=fy(f),typeof u=="string"?f!=null&&io(f):Le(u,h,f))}function He(u){yt.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(He,yt);var $b=/^https?$/i,Yb=["POST","PUT"];r=He.prototype,r.Fa=function(u){this.H=u},r.ea=function(u,h,f,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);h=h?h.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Q_.g(),this.g.onreadystatechange=p(l(this.Ca,this));try{this.B=!0,this.g.open(h,String(u),!0),this.B=!1}catch(F){py(this,F);return}if(u=f||"",f=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var S in g)f.set(S,g[S]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let F of g.keys())f.set(F,g.get(F));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(f.keys()).find(F=>F.toLowerCase()=="content-type"),S=a.FormData&&u instanceof a.FormData,!(Array.prototype.indexOf.call(Yb,h,void 0)>=0)||g||S||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[F,$]of f)this.g.setRequestHeader(F,$);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(F){py(this,F)}};function py(u,h){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=h,u.o=5,gy(u),Iu(u)}function gy(u){u.A||(u.A=!0,bt(u,"complete"),bt(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,bt(this,"complete"),bt(this,"abort"),Iu(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Iu(this,!0)),He.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?Cy(this):this.Xa())},r.Xa=function(){Cy(this)};function Cy(u){if(u.h&&typeof i<"u"){if(u.v&&br(u)==4)setTimeout(u.Ca.bind(u),0);else if(bt(u,"readystatechange"),br(u)==4){u.h=!1;try{let F=u.ca();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var g;if(g=F===0){let $=String(u.D).match(ay)[1]||null;!$&&a.self&&a.self.location&&($=a.self.location.protocol.slice(0,-1)),g=!$b.test($?$.toLowerCase():"")}f=g}if(f)bt(u,"complete"),bt(u,"success");else{u.o=6;try{var S=br(u)>2?u.g.statusText:""}catch{S=""}u.l=S+" ["+u.ca()+"]",gy(u)}}finally{Iu(u)}}}}function Iu(u,h){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);let f=u.g;u.g=null,h||bt(u,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function br(u){return u.g?u.g.readyState:0}r.ca=function(){try{return br(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(u){if(this.g){var h=this.g.responseText;return u&&h.indexOf(u)==0&&(h=h.substring(u.length)),Sb(h)}};function my(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function Xb(u){let h={};u=(u.g&&br(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<u.length;g++){if(w(u[g]))continue;var f=xb(u[g]);let S=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let F=h[S]||[];h[S]=F,F.push(f)}Db(h,function(g){return g.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function po(u,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[u]||h}function Ey(u){this.za=0,this.i=[],this.j=new so,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=po("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=po("baseRetryDelayMs",5e3,u),this.Za=po("retryDelaySeedMs",1e4,u),this.Ta=po("forwardChannelMaxRetries",2,u),this.va=po("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new ty(u&&u.concurrentRequestLimit),this.Ba=new Qb,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=Ey.prototype,r.ka=8,r.I=1,r.connect=function(u,h,f,g){Rt(0),this.W=u,this.H=h||{},f&&g!==void 0&&(this.H.OSID=f,this.H.OAID=g),this.F=this.X,this.J=by(this,null,this.W),Tu(this)};function sd(u){if(_y(u),u.I==3){var h=u.V++,f=vn(u.J);if(Le(f,"SID",u.M),Le(f,"RID",h),Le(f,"TYPE","terminate"),go(u,f),h=new Tr(u,u.j,h),h.M=2,h.A=_u(vn(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=h.A,f=!0),f||(h.g=Ry(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Eu(h)}vy(u)}function Du(u){u.g&&(ad(u),u.g.cancel(),u.g=null)}function _y(u){Du(u),u.v&&(a.clearTimeout(u.v),u.v=null),Au(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&a.clearTimeout(u.m),u.m=null)}function Tu(u){if(!ny(u.h)&&!u.m){u.m=!0;var h=u.Ea;Ee||y(),Be||(Ee(),Be=!0),T.add(h,u),u.D=0}}function Zb(u,h){return ry(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=h.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=ro(l(u.Ea,u,h),Ay(u,u.D)),u.D++,!0)}r.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;let S=new Tr(this,this.j,u),F=this.o;if(this.U&&(F?(F=N_(F),F_(F,this.U)):F=this.U),this.u!==null||this.R||(S.J=F,F=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var g=this.i[f];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(h+=g,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=wy(this,S,h),f=vn(this.J),Le(f,"RID",u),Le(f,"CVER",22),this.G&&Le(f,"X-HTTP-Session-Id",this.G),go(this,f),F&&(this.R?h="headers="+io(fy(F))+"&"+h:this.u&&rd(f,this.u,F)),td(this.h,S),this.Ra&&Le(f,"TYPE","init"),this.S?(Le(f,"$req",h),Le(f,"SID","null"),S.U=!0,Yh(S,f,null)):Yh(S,f,h),this.I=2}}else this.I==3&&(u?yy(this,u):this.i.length==0||ny(this.h)||yy(this))};function yy(u,h){var f;h?f=h.l:f=u.V++;let g=vn(u.J);Le(g,"SID",u.M),Le(g,"RID",f),Le(g,"AID",u.K),go(u,g),u.u&&u.o&&rd(g,u.u,u.o),f=new Tr(u,u.j,f,u.D+1),u.u===null&&(f.J=u.o),h&&(u.i=h.G.concat(u.i)),h=wy(u,f,1e3),f.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),td(u.h,f),Yh(f,g,h)}function go(u,h){u.H&&fu(u.H,function(f,g){Le(h,g,f)}),u.l&&fu({},function(f,g){Le(h,g,f)})}function wy(u,h,f){f=Math.min(u.i.length,f);let g=u.l?l(u.l.Ka,u.l,u):null;e:{var S=u.i;let ue=-1;for(;;){let at=["count="+f];ue==-1?f>0?(ue=S[0].g,at.push("ofs="+ue)):ue=0:at.push("ofs="+ue);let ve=!0;for(let lt=0;lt<f;lt++){var F=S[lt].g;let bn=S[lt].map;if(F-=ue,F<0)ue=Math.max(0,S[lt].g-100),ve=!1;else try{F="req"+F+"_"||"";try{var $=bn instanceof Map?bn:Object.entries(bn);for(let[Ss,Rr]of $){let Sr=Rr;o(Rr)&&(Sr=Jh(Rr)),at.push(F+Ss+"="+encodeURIComponent(Sr))}}catch(Ss){throw at.push(F+"type="+encodeURIComponent("_badmap")),Ss}}catch{g&&g(bn)}}if(ve){$=at.join("&");break e}}$=void 0}return u=u.i.splice(0,f),h.G=u,$}function Iy(u){if(!u.g&&!u.v){u.Y=1;var h=u.Da;Ee||y(),Be||(Ee(),Be=!0),T.add(h,u),u.A=0}}function id(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=ro(l(u.Da,u),Ay(u,u.A)),u.A++,!0)}r.Da=function(){if(this.v=null,Dy(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=ro(l(this.Wa,this),u)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Rt(10),Du(this),Dy(this))};function ad(u){u.B!=null&&(a.clearTimeout(u.B),u.B=null)}function Dy(u){u.g=new Tr(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var h=vn(u.na);Le(h,"RID","rpc"),Le(h,"SID",u.M),Le(h,"AID",u.K),Le(h,"CI",u.F?"0":"1"),!u.F&&u.ia&&Le(h,"TO",u.ia),Le(h,"TYPE","xmlhttp"),go(u,h),u.u&&u.o&&rd(h,u.u,u.o),u.O&&(u.g.H=u.O);var f=u.g;u=u.ba,f.M=1,f.A=_u(vn(h)),f.u=null,f.R=!0,X_(f,u)}r.Va=function(){this.C!=null&&(this.C=null,Du(this),id(this),Rt(19))};function Au(u){u.C!=null&&(a.clearTimeout(u.C),u.C=null)}function Ty(u,h){var f=null;if(u.g==h){Au(u),ad(u),u.g=null;var g=2}else if(ed(u.h,h))f=h.G,sy(u.h,h),g=1;else return;if(u.I!=0){if(h.o)if(g==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var S=u.D;g=Cu(),bt(g,new z_(g,f)),Tu(u)}else Iy(u);else if(S=h.m,S==3||S==0&&h.X>0||!(g==1&&Zb(u,h)||g==2&&id(u)))switch(f&&f.length>0&&(h=u.h,h.i=h.i.concat(f)),S){case 1:Rs(u,5);break;case 4:Rs(u,10);break;case 3:Rs(u,6);break;default:Rs(u,2)}}}function Ay(u,h){let f=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(f*=2),f*h}function Rs(u,h){if(u.j.info("Error code "+h),h==2){var f=l(u.bb,u),g=u.Ua;let S=!g;g=new Ar(g||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||oo(g,"https"),_u(g),S?zb(g.toString(),f):Wb(g.toString(),f)}else Rt(2);u.I=0,u.l&&u.l.pa(h),vy(u),_y(u)}r.bb=function(u){u?(this.j.info("Successfully pinged google.com"),Rt(2)):(this.j.info("Failed to ping google.com"),Rt(1))};function vy(u){if(u.I=0,u.ja=[],u.l){let h=iy(u.h);(h.length!=0||u.i.length!=0)&&(_(u.ja,h),_(u.ja,u.i),u.h.i.length=0,C(u.i),u.i.length=0),u.l.oa()}}function by(u,h,f){var g=f instanceof Ar?vn(f):new Ar(f);if(g.g!="")h&&(g.g=h+"."+g.g),co(g,g.u);else{var S=a.location;g=S.protocol,h=h?h+"."+S.hostname:S.hostname,S=+S.port;let F=new Ar(null);g&&oo(F,g),h&&(F.g=h),S&&co(F,S),f&&(F.h=f),g=F}return f=u.G,h=u.wa,f&&h&&Le(g,f,h),Le(g,"VER",u.ka),go(u,g),g}function Ry(u,h,f){if(h&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=u.Aa&&!u.ma?new He(new yu({ab:f})):new He(u.ma),h.Fa(u.L),h}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function Sy(){}r=Sy.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function vu(){}vu.prototype.g=function(u,h){return new Jt(u,h)};function Jt(u,h){yt.call(this),this.g=new Ey(h),this.l=u,this.h=h&&h.messageUrlParams||null,u=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(u?u["X-WebChannel-Content-Type"]=h.messageContentType:u={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(u?u["X-WebChannel-Client-Profile"]=h.sa:u={"X-WebChannel-Client-Profile":h.sa}),this.g.U=u,(u=h&&h.Qb)&&!w(u)&&(this.g.u=u),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!w(h)&&(this.g.G=h,u=this.h,u!==null&&h in u&&(u=this.h,h in u&&delete u[h])),this.j=new ki(this)}d(Jt,yt),Jt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Jt.prototype.close=function(){sd(this.g)},Jt.prototype.o=function(u){var h=this.g;if(typeof u=="string"){var f={};f.__data__=u,u=f}else this.v&&(f={},f.__data__=Jh(u),u=f);h.i.push(new Mb(h.Ya++,u)),h.I==3&&Tu(h)},Jt.prototype.N=function(){this.g.l=null,delete this.j,sd(this.g),delete this.g,Jt.Z.N.call(this)};function Py(u){zh.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var h=u.__sm__;if(h){e:{for(let f in h){u=f;break e}u=void 0}(this.i=u)&&(u=this.i,h=h!==null&&u in h?h[u]:void 0),this.data=h}else this.data=u}d(Py,zh);function Ny(){Wh.call(this),this.status=1}d(Ny,Wh);function ki(u){this.g=u}d(ki,Sy),ki.prototype.ra=function(){bt(this.g,"a")},ki.prototype.qa=function(u){bt(this.g,new Py(u))},ki.prototype.pa=function(u){bt(this.g,new Ny)},ki.prototype.oa=function(){bt(this.g,"b")},vu.prototype.createWebChannel=vu.prototype.g,Jt.prototype.send=Jt.prototype.o,Jt.prototype.open=Jt.prototype.m,Jt.prototype.close=Jt.prototype.close,Tp=or.createWebChannelTransport=function(){return new vu},Dp=or.getStatEventTarget=function(){return Cu()},Ip=or.Event=As,Al=or.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},mu.NO_ERROR=0,mu.TIMEOUT=8,mu.HTTP_ERROR=6,ec=or.ErrorCode=mu,W_.COMPLETE="complete",wp=or.EventType=W_,q_.EventType=to,to.OPEN="a",to.CLOSE="b",to.ERROR="c",to.MESSAGE="d",yt.prototype.listen=yt.prototype.J,Zi=or.WebChannel=q_,f0=or.FetchXmlHttpFactory=yu,He.prototype.listenOnce=He.prototype.K,He.prototype.getLastError=He.prototype.Ha,He.prototype.getLastErrorCode=He.prototype.ya,He.prototype.getStatus=He.prototype.ca,He.prototype.getResponseJson=He.prototype.La,He.prototype.getResponseText=He.prototype.la,He.prototype.send=He.prototype.ea,He.prototype.setWithCredentials=He.prototype.Fa,yp=or.XhrIo=He}).apply(typeof Tl<"u"?Tl:typeof self<"u"?self:typeof window<"u"?window:{})});var Re,V,Et,sc,Np,Op,vl,Pp,M,m,p0,aD,oD,E,g0,bl,Jr,Wt,Ie,ee,ic,Ne,rc,Gt,cD,Fl,Lp,uD,vp,bp,we,Q,lD,zr,$s,PI,C0,zs,Nt,mn,m0,E0,be,Ws,NI,pe,L,Qs,OI,_0,BD,y0,FI,LI,Rp,tc,Rl,_e,xp,w0,I0,Sp,D0,T0,Sl,Pl,xI,A0,v0,b0,R0,S0,kI,re,D,kp,VI,Qt,le,En,P0,sn,N0,O0,MI,Nl,pD,Ke,gD,ge,GI,UI,HI,qI,jI,KI,JI,zI,WI,QI,$I,YI,XI,ZI,eD,tD,nD,rD,sD,Ks,F0,J,nc,L0,Ut,bx,x0,iD,Xe,Ll,CD=We(()=>{/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.10.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository [object Object]
* @license MIT
*/V=(Re=class{},H(Re,"FOLD_CASE",1),H(Re,"LITERAL",2),H(Re,"CLASS_NL",4),H(Re,"DOT_NL",8),H(Re,"ONE_LINE",16),H(Re,"NON_GREEDY",32),H(Re,"PERL_X",64),H(Re,"UNICODE_GROUPS",128),H(Re,"WAS_DOLLAR",256),H(Re,"LOOKBEHIND",512),H(Re,"MATCH_NL",Re.CLASS_NL|Re.DOT_NL),H(Re,"PERL",Re.CLASS_NL|Re.ONE_LINE|Re.PERL_X|Re.UNICODE_GROUPS),H(Re,"POSIX",0),H(Re,"UNANCHORED",0),H(Re,"ANCHOR_START",1),H(Re,"ANCHOR_BOTH",2),Re),Et={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},sc=128,Np=new Int32Array(sc),Op=new Int32Array(sc),vl=65535;for(let r=0;r<sc;r++)r>=97&&r<=122?Np[r]=r-32:Np[r]=r,r>=65&&r<=90?Op[r]=r+32:Op[r]=r;M=(Pp=class{static toUpperCase(r){if(r<sc)return Np[r];let e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>vl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>vl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<sc)return Op[r];let e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>vl?2:1;if(e.length>t)return r;let n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>vl?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},H(Pp,"CODES",Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125})),Pp),m=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},p0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",aD=new Uint8Array(256);for(let r=0;r<64;r++)aD[p0.charCodeAt(r)]=r;oD=r=>{let e=[],t=0,n=0;for(let s=0;s<r.length;s++){let i=aD[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},E=(r,e)=>{let t=oD(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3),i=0,a=0;for(let o=0;o<n;o++)i+=t[a++],s[o*3]=i,i+=t[a++],s[o*3+1]=i,s[o*3+2]=e?1:t[a++];return s},g0=r=>{let e=oD(r),t=new Map,n=0;for(let s=0;s<e.length;s+=2){n+=e[s];let i=e[s+1],a=i>>>1^-(i&1);t.set(n,n+a)}return t},bl=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},Wt=(Jr=class{static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=g0("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static get Print(){return this._Print||(this._Print=new m(E("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}},H(Jr,"_CASE_ORBIT",null),H(Jr,"_Print",null),H(Jr,"CATEGORIES",new bl({C:()=>new m(E("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new m(E("AfgDgB",!0)),Cf:()=>new m(E("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new m(E("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new m(E("gg2B--B",!0)),L:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new m(E("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new m(E("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new m(E("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new m(E("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new m(E("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new m(E("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new m(E("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new m(E("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new m(E("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new m(E("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new m(E("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new m(E("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new m(E("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new m(E("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new m(E("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new m(E("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new m(E("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new m(E("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new m(E("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new m(E("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new m(E("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new m(E("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new m(E("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new m(E("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new m(E("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new m(E("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new m(E("ohIA",!0)),Zp:()=>new m(E("phIA",!0)),Zs:()=>new m(E("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new m(E("wBJIFbF",!0)),Alphabetic:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new m(E("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new m(E("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new m(E("7-8DE",!0)),Emoji_Modifier_Base:()=>new m(E("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new m(E("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new m(E("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new m(E("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new m(E("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new m(E("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new m(E("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new m(E("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new m(E("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))})),H(Jr,"SCRIPTS",new bl({Adlam:()=>new m(E("go6DrCFJFB",!0)),Ahom:()=>new m(E("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new m(E("ggxCmS",!0)),Arabic:()=>new m(E("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new m(E("xpBlBDxBDCks9BE",!0)),Avestan:()=>new m(E("g4iC1BEG",!0)),Balinese:()=>new m(E("g4GsCCxB",!0)),Bamum:()=>new m(E("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new m(E("w26CdDF",!0)),Batak:()=>new m(E("g+GzBJD",!0)),Bengali:()=>new m(E("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new m(E("g17CYDY",!0)),Bhaiksuki:()=>new m(E("ggnCICsBCNLc",!0)),Bopomofo:()=>new m(E("qXB6wLqBxDf",!0)),Brahmi:()=>new m(E("ggkCtCFjBKA",!0)),Braille:()=>new m(E("ggK-H",!0)),Buginese:()=>new m(E("gwGbDB",!0)),Buhid:()=>new m(E("g6FT",!0)),Canadian_Aboriginal:()=>new m(E("ggF-TxRlC7tgCP",!0)),Carian:()=>new m(E("g1gCwB",!0)),Caucasian_Albanian:()=>new m(E("wphCzBMA",!0)),Chakma:()=>new m(E("gokC0BCR",!0)),Cham:()=>new m(E("gwqB2BKNDJDD",!0)),Cherokee:()=>new m(E("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new m(E("w9jCb",!0)),Common:()=>new m(E("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new m(E("ifNxkKzDGG",!0)),Cuneiform:()=>new m(E("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new m(E("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new m(E("w8rCiD",!0)),Cyrillic:()=>new m(E("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new m(E("gghCvC",!0)),Devanagari:()=>new m(E("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new m(E("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new m(E("ggmC7B",!0)),Duployan:()=>new m(E("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new m(E("ggsC1iBL68D",!0)),Elbasan:()=>new m(E("gohCnB",!0)),Elymaic:()=>new m(E("g-jCW",!0)),Ethiopic:()=>new m(E("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new m(E("gqjClBEcJB",!0)),Georgian:()=>new m(E("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new m(E("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new m(E("w5gCa",!0)),Grantha:()=>new m(E("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new m(E("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new m(E("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new m(E("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new m(E("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new m(E("go4C5B",!0)),Han:()=>new m(E("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new m(E("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new m(E("gojCnBJJ",!0)),Hanunoo:()=>new m(E("g5FU",!0)),Hatran:()=>new m(E("gniCSCBGE",!0)),Hebrew:()=>new m(E("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new m(E("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new m(E("giiCVCI",!0)),Inherited:()=>new m(E("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new m(E("g7iCSGH",!0)),Inscriptional_Parthian:()=>new m(E("g6iCVDH",!0)),Javanese:()=>new m(E("gsqBtCDJFB",!0)),Kaithi:()=>new m(E("gkkCiCLA",!0)),Kannada:()=>new m(E("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new m(E("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new m(E("g4nCQCoBEc",!0)),Kayah_Li:()=>new m(E("goqBtBCA",!0)),Kharoshthi:()=>new m(E("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new m(E("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new m(E("g8F9CDJHJnPf",!0)),Khojki:()=>new m(E("gwkCRCuB",!0)),Khudawadi:()=>new m(E("w1kC6BGJ",!0)),Kirat_Rai:()=>new m(E("gq7C5B",!0)),Lao:()=>new m(E("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new m(E("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new m(E("ggH3BEOEC",!0)),Limbu:()=>new m(E("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new m(E("gwhC2JKVLH",!0)),Linear_B:()=>new m(E("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new m(E("wmpBvBx1eA",!0)),Lycian:()=>new m(E("g0gCc",!0)),Lydian:()=>new m(E("gpiCZGA",!0)),Mahajani:()=>new m(E("wqkCmB",!0)),Makasar:()=>new m(E("g3nCY",!0)),Malayalam:()=>new m(E("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new m(E("giCbDA",!0)),Manichaean:()=>new m(E("g2iCmBFL",!0)),Marchen:()=>new m(E("wjnCfDVCN",!0)),Masaram_Gondi:()=>new m(E("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new m(E("gy7C6C",!0)),Meetei_Mayek:()=>new m(E("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new m(E("gg6DkGDP",!0)),Meroitic_Cursive:()=>new m(E("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new m(E("gsiCf",!0)),Miao:()=>new m(E("g47CqCF4BIQ",!0)),Modi:()=>new m(E("gwlCkCMJ",!0)),Mongolian:()=>new m(E("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new m(E("gy6CeCJFB",!0)),Multani:()=>new m(E("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new m(E("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new m(E("gkiCeJI",!0)),Nag_Mundari:()=>new m(E("wm5DpB",!0)),Nandinagari:()=>new m(E("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new m(E("gsGrBFZHKEB",!0)),Newa:()=>new m(E("gglC7CCE",!0)),Nko:()=>new m(E("g+B6BDC",!0)),Nushu:()=>new m(E("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new m(E("go4DsBENDJFB",!0)),Ogham:()=>new m(E("g0Fc",!0)),Ol_Chiki:()=>new m(E("wiHvB",!0)),Ol_Onal:()=>new m(E("wu5DqBFA",!0)),Old_Hungarian:()=>new m(E("gkjCyBOyBIF",!0)),Old_Italic:()=>new m(E("g4gCjBKC",!0)),Old_North_Arabian:()=>new m(E("g0iCf",!0)),Old_Permic:()=>new m(E("w6gCqB",!0)),Old_Persian:()=>new m(E("g9gCjBFN",!0)),Old_Sogdian:()=>new m(E("g4jCnB",!0)),Old_South_Arabian:()=>new m(E("gziCf",!0)),Old_Turkic:()=>new m(E("ggjCoC",!0)),Old_Uyghur:()=>new m(E("w7jCZ",!0)),Oriya:()=>new m(E("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new m(E("wlhCjBFjB",!0)),Osmanya:()=>new m(E("gkhCdDJ",!0)),Pahawh_Hmong:()=>new m(E("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new m(E("gjiCf",!0)),Pau_Cin_Hau:()=>new m(E("g2mC4B",!0)),Phags_Pa:()=>new m(E("giqB3B",!0)),Phoenician:()=>new m(E("goiCbEA",!0)),Psalter_Pahlavi:()=>new m(E("g8iCRIDNG",!0)),Rejang:()=>new m(E("wpqBjBMA",!0)),Runic:()=>new m(E("g1FqCEK",!0)),Samaritan:()=>new m(E("ggCtBDO",!0)),Saurashtra:()=>new m(E("gkqBlCJL",!0)),Sharada:()=>new m(E("gskC-ChsCH",!0)),Shavian:()=>new m(E("wihCvB",!0)),Siddham:()=>new m(E("gslC1BDlB",!0)),Sidetic:()=>new m(E("gqiCZ",!0)),SignWriting:()=>new m(E("gg2DrUQECO",!0)),Sinhala:()=>new m(E("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new m(E("w5jCpB",!0)),Sora_Sompeng:()=>new m(E("wmkCYIJ",!0)),Soyombo:()=>new m(E("wymCyC",!0)),Sundanese:()=>new m(E("g8G-BhIH",!0)),Sunuwar:()=>new m(E("g+mChBPJ",!0)),Syloti_Nagri:()=>new m(E("ggqBsB",!0)),Syriac:()=>new m(E("g4BNC7BDCxIK",!0)),Tagalog:()=>new m(E("g4FVKA",!0)),Tagbanwa:()=>new m(E("g7FMCCCB",!0)),Tai_Le:()=>new m(E("wqGdDE",!0)),Tai_Tham:()=>new m(E("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new m(E("g0qBiCZE",!0)),Tai_Yo:()=>new m(E("g25DeCVJB",!0)),Takri:()=>new m(E("g0lC5BHJ",!0)),Tamil:()=>new m(E("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new m(E("wz6CuCCJ",!0)),Tangut:()=>new m(E("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new m(E("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new m(E("g8BxB",!0)),Thai:()=>new m(E("hwD5BGb",!0)),Tibetan:()=>new m(E("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new m(E("wpL3BIBPA",!0)),Tirhuta:()=>new m(E("gklCnCJJ",!0)),Todhri:()=>new m(E("guhCzB",!0)),Tolong_Siki:()=>new m(E("wtnCrBFJ",!0)),Toto:()=>new m(E("w04De",!0)),Tulu_Tigalari:()=>new m(E("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new m(E("g8gCdCA",!0)),Unknown:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new m(E("gopBrJ",!0)),Vithkuqi:()=>new m(E("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new m(E("g24D5BGA",!0)),Warang_Citi:()=>new m(E("glmCyCNA",!0)),Yezidi:()=>new m(E("g0jCpBCCDB",!0)),Yi:()=>new m(E("ggoBskBE2B",!0)),Zanabazar_Square:()=>new m(E("gwmCnC",!0))})),H(Jr,"FOLD_CATEGORIES",new bl({L:()=>new m(E("laA",!0)),LC:()=>new m(E("laA",!0)),Ll:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new m(E("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new m(E("5cgBgBlgHAB",!1)),Mn:()=>new m(E("5cgBgBlgHAB",!1)),Emoji:()=>new m(E("8mJA",!0)),Extended_Pictographic:()=>new m(E("8mJA",!0)),Lowercase:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new m(E("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))})),H(Jr,"FOLD_SCRIPT",new bl({Common:()=>new m(E("8cgBgB",!1)),Greek:()=>new m(E("1FwUwU",!1)),Inherited:()=>new m(E("5cgBgBlgHAB",!1))})),Jr),ee=(Ie=class{static isUnsearchable(e){return e===Ie.RUNE_ERROR||e>=Ie.MIN_HIGH_SURROGATE&&e<=Ie.MAX_LOW_SURROGATE}static is32(e,t){let n=0,s=e.length;for(;n<s;){let i=n+Math.floor((s-n)/2),a=e.getLo(i),o=e.getHi(i);if(a<=t&&t<=o){let c=e.getStride(i);return(t-a)%c===0}t<a?s=i:n=i+1}return!1}static is(e,t){if(t<=Ie.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;let s=e.getLo(n);if(t<s)return!1;let i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Ie.is32(e,t)}static isPrint(e){return e<=Ie.MAX_LATIN1?e>=32&&e<Ie.MAX_ASCII||e>=161&&e!==173:Ie.is(Wt.Print,e)}static simpleFold(e){if(Wt.CASE_ORBIT.has(e))return Wt.CASE_ORBIT.get(e);if(e<=Ie.MAX_ASCII){let t=M.toLowerCase(e);return t!==e?t:M.toUpperCase(e)}return e}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Ie.MAX_ASCII&&t<=Ie.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=Ie.simpleFold(e);n!==e;n=Ie.simpleFold(n))if(n===t)return!0;return!1}},H(Ie,"MAX_RUNE",1114111),H(Ie,"RUNE_ERROR",65533),H(Ie,"MAX_ASCII",127),H(Ie,"MAX_LATIN1",255),H(Ie,"MAX_BMP",65535),H(Ie,"MIN_FOLD",65),H(Ie,"MAX_FOLD",125251),H(Ie,"MIN_HIGH_SURROGATE",55296),H(Ie,"MAX_HIGH_SURROGATE",56319),H(Ie,"MIN_LOW_SURROGATE",56320),H(Ie,"MAX_LOW_SURROGATE",57343),H(Ie,"MIN_SUPPLEMENTARY_CODE_POINT",65536),Ie),ic=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Ne=class extends ic{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},rc=class extends ic{constructor(r){super(r),this.name="RE2JSCompileException"}},Gt=class extends ic{constructor(r){super(r),this.name="RE2JSGroupException"}},cD=class extends ic{constructor(r){super(r),this.name="RE2JSFlagsException"}},Fl=class extends ic{constructor(r){super(r),this.name="RE2JSInternalException"}},Lp=256,uD=new Uint8Array(Lp);for(let r=0;r<Lp;r++)uD[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;vp=null,bp=null,Q=(we=class{static emptyInts(){return[]}static isString(e){return typeof e=="string"||Object.prototype.toString.call(e)==="[object String]"}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static checkPattern(e){if(!we.isString(e))throw new TypeError(`The pattern must be a string, not ${we.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(e){if(!we.isString(e)&&!we.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${we.typeName(e)}`)}static checkFlags(e){let t=Et.MULTILINE|Et.DOTALL|Et.CASE_INSENSITIVE|Et.DISABLE_UNICODE_GROUPS|Et.LONGEST_MATCH|Et.LOOKBEHINDS;if(!Number.isInteger(e)||(e&~t)!==0)throw new cD("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return M.CODES[0]<=e&&e<=M.CODES[9]||M.CODES.a<=e&&e<=M.CODES.z||M.CODES.A<=e&&e<=M.CODES.Z}static unhex(e){return M.CODES[0]<=e&&e<=M.CODES[9]?e-M.CODES[0]:M.CODES.a<=e&&e<=M.CODES.f?e-M.CODES.a+10:M.CODES.A<=e&&e<=M.CODES.F?e-M.CODES.A+10:-1}static escapeRune(e){let t="";if(ee.isPrint(e))we.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case M.CODES['"']:t+='\\"';break;case M.CODES["\\"]:t+="\\\\";break;case M.CODES["	"]:t+="\\t";break;case M.CODES[`
`]:t+="\\n";break;case M.CODES["\r"]:t+="\\r";break;case M.CODES["\b"]:t+="\\b";break;case M.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){let t=String(e),n=[],s=0;for(;s<t.length;){let i=t.codePointAt(s);n.push(i),s+=i>ee.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Lp?uD[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=we.EMPTY_BEGIN_TEXT|we.EMPTY_BEGIN_LINE),e===10&&(n|=we.EMPTY_BEGIN_LINE),t<0&&(n|=we.EMPTY_END_TEXT|we.EMPTY_END_LINE),t===10&&(n|=we.EMPTY_END_LINE),we.isWordRune(e)!==we.isWordRune(t)?n|=we.EMPTY_WORD_BOUNDARY:n|=we.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return e.split("").map(t=>we.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>ee.MAX_BMP?2:1}static toArray(e){let t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return vp||(vp=new TextEncoder),vp.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===ee.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===ee.MIN_LOW_SURROGATE?(i=ee.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){bp||(bp=new TextDecoder("utf-8"));let t=e instanceof Uint8Array?e:new Uint8Array(e);return bp.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[s++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],c=e[n++],l=((i&7)<<18|(a&63)<<12|(o&63)<<6|c&63)-ee.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(ee.MIN_HIGH_SURROGATE+(l>>10)),t[s++]=String.fromCharCode(ee.MIN_LOW_SURROGATE+(l&1023))}else{let a=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join("")}}},H(we,"METACHARACTERS","\\.+*?()|[]{}^$"),H(we,"EMPTY_BEGIN_LINE",1),H(we,"EMPTY_END_LINE",2),H(we,"EMPTY_BEGIN_TEXT",4),H(we,"EMPTY_END_TEXT",8),H(we,"EMPTY_WORD_BOUNDARY",16),H(we,"EMPTY_NO_WORD_BOUNDARY",32),H(we,"EMPTY_ALL",-1),we),lD=(r=[],e=0)=>{let t=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)},$s=(zr=class{getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===zr.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===zr.Encoding.UTF_16}},H(zr,"Encoding",lD(["UTF_16","UTF_8"])),zr),PI=class extends $s{constructor(r=null){super(),this.bytes=r}getEncoding(){return $s.Encoding.UTF_8}asCharSequence(){return Q.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},C0=class extends $s{constructor(r=null){super(),this.charSequence=r}getEncoding(){return $s.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return Q.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},zs=class{static utf16(r){return Q.checkInput(r),new C0(r)}static utf8(r){return Q.isByteArray(r)?new PI(r):new PI(Q.stringToUtf8ByteArray(r))}},Nt=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},m0=(mn=class extends Nt{constructor(e,t=0,n=e.length){super(),this.bytes=e,this.start=t,this.end=n}hasString(e,t){let n=e.bytes;if(n.length===0)return!0;let s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length}hasAnyString(e,t){return e.automaton8().searchUTF8(this.bytes,this.start+t,this.end)}step(e){if(e+=this.start,e>=this.end)return Nt.EOF();let t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,a=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(a=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(a=143);else return mn.RUNE_ERROR_STEP;if(e+n>this.end)return mn.RUNE_ERROR_STEP;let o=this.bytes[e+1]&255;if(o<i||o>a)return mn.RUNE_ERROR_STEP;if(s=s<<6|o&63,n>2){let c=this.bytes[e+2]&255;if((c&192)!==128)return mn.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){let l=this.bytes[e+3]&255;if((l&192)!==128)return mn.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(e,t){t+=this.start;let n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--],t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let a=this.step(s-this.start);t=s+(a&7)===e?a>>3:ee.RUNE_ERROR}}let n=e<this.end?this.step(e-this.start)>>3:-1;return Q.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;let i=t[0],a=this.end-s,o=typeof e.indexOf=="function",c=n;for(;c<=a;){if(o){if(c=e.indexOf(i,c),c===-1||c>a)return-1}else{for(;c<=a&&e[c]!==i;)c++;if(c>a)return-1}let l=!0;for(let B=1;B<s;B++)if(e[c+B]!==t[B]){l=!1;break}if(l)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},H(mn,"RUNE_ERROR_STEP",ee.RUNE_ERROR<<3|1),mn),E0=class extends Nt{constructor(r,e=0,t=r.length){super(),this.charSequence=r,this.start=e,this.end=t}hasString(r,e){let t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length}hasAnyString(r,e){return r.automaton16().searchUTF16(this.charSequence,this.start+e,this.end)}step(r){if(r+=this.start,r>=this.end)return Nt.EOF();let e=this.charSequence.charCodeAt(r);if(e<ee.MIN_HIGH_SURROGATE||e>ee.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;let t=this.charSequence.charCodeAt(r+1);return t>=ee.MIN_LOW_SURROGATE&&t<=ee.MAX_LOW_SURROGATE?(e-ee.MIN_HIGH_SURROGATE)*1024+(t-ee.MIN_LOW_SURROGATE)+ee.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;let t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;let e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.end?this.charSequence.charCodeAt(r):-1;return Q.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},be=class{static fromUTF8(r,e=0,t=r.length){return new m0(r,e,t)}static fromUTF16(r,e=0,t=void 0){return Q.checkInput(r),new E0(r,e,t??r.length)}},NI=(Ws=class{static quoteReplacement(e,t=!1){return t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{let s=n.codePointAt(0);return s===M.CODES["\\"]||s===M.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===M.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,t instanceof $s?this.resetMatcherInput(t):Q.isByteArray(t)?this.resetMatcherInput(zs.utf8(t)):this.resetMatcherInput(zs.utf16(t))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof $s||(Q.isByteArray(e)?e=zs.utf8(e):e=zs.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Gt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(typeof e=="string"){let t=this.namedGroups[e];if(!Number.isFinite(t))throw new Gt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(typeof e=="string"){let s=this.namedGroups[e];if(!Number.isFinite(s))throw new Gt(`group '${e}' not found`);e=s}let t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Gt("perhaps no match attempted");let e=Object.create(null);for(let t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Gt(`Group index out of bounds: ${e}`);if(!this.hasMatch)throw new Gt("perhaps no match attempted");if(e===0||this.hasGroups)return;let t=this.matcherInputLength,n=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],t,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!n[0])throw new Gt("inconsistency in matching group data");this.groups=n[1],this.hasGroups=!0}matches(){return this.genMatch(0,V.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,V.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Gt(`start index out of bounds: ${e}`);return this.reset(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){let t=(this.matcherInput.isUTF16Encoding()?be.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):be.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,V.UNANCHORED)}genMatch(e,t){let n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?Q.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0,s=e.length,i=0;for(;i<s;){let a=e.codePointAt(i);if(a===M.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Gt("character to be escaped is missing");n=i,i++;continue}if(a===M.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Gt("Illegal group reference: group index is missing");let o=e.codePointAt(i+1);if(M.CODES[0]<=o&&o<=M.CODES[9]){let c=o-M.CODES[0],l=i+2;for(;l<s;l++){let d=e.codePointAt(l);if(d<M.CODES[0]||d>M.CODES[9]||c*10+d-M.CODES[0]>this.patternGroupCount)break;c=c*10+d-M.CODES[0]}if(c>this.patternGroupCount)throw new Gt(`n > number of groups: ${c}`);let B=this.group(c);B!==null&&(t+=B),i=l,n=i}else if(o===M.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==M.CODES["}"];)c++;if(c>=s)throw new Gt("named capture group is missing trailing '}'");let l=e.substring(i+2,c),B=this.group(l);B!==null&&(t+=B),i=c+1,n=i}else throw new Gt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){let t=a=>a>=48&&a<=57,n=this.patternGroupCount,s="",i=0;for(;i<e.length;){let a=e.indexOf("$",i);if(a<0)break;s+=e.substring(i,a),i=a;let o=e.charCodeAt(i+1);if(o===M.CODES.$)s+="$",i+=2;else if(o===M.CODES["&"])s+=this.group(0),i+=2;else if(o===M.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(o===M.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(o)){let c=1,l=o-48,B=e.charCodeAt(i+2);if(t(B)&&l*10+B-48<=n&&(c=2,l=l*10+B-48),l>=1&&l<=n){let d=this.group(l);d!==null&&(s+=d)}else s+=e.substring(i,i+1+c);i+=1+c}else if(o===M.CODES["<"]&&this.hasNamedGroups){let c=e.indexOf(">",i+2);if(c<0)s+="$<",i+=2;else{let l=e.substring(i+2,c);if(Object.hasOwn(this.namedGroups,l)){let B=this.group(l);B!==null&&(s+=B)}i=c+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){let s="";this.reset();let i=typeof e=="function",a=null;if(i){if(this.groupCount()>=Ws.MAX_REPLACER_ARGS)throw new Gt("Too many capture groups to safely invoke replacer function");a=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,a):this.appendReplacement(e,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let a=this.matchArray();return a.push(s,t),this.hasNamedGroups&&a.push(this.namedGroupsObject()),n+=String(e(...a)),n}matchArray(){let e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){let n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;let e=this.getNamedGroups();for(let t in e)e[t]===null&&(e[t]=void 0);return e}},H(Ws,"MAX_REPLACER_ARGS",65535),Ws),L=(pe=class{static isRuneOp(e){return pe.RUNE<=e&&e<=pe.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=Q.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?ee.equalsIgnoreCase(a,e):e===a}let t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return!1;if(e<=this.runes[a+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){let a=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?ee.equalsIgnoreCase(a,e)?0:-1:e===a?0:-1}let t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let a=0;a<t;a+=2){if(e<this.runes[a])return-1;if(e<=this.runes[a+1])return Math.floor(a/2)}return-1}let n=0,s=t>>1;for(;s>1;){let a=s>>1;n+=this.runes[n+a<<1]<=e?a:0,s-=a}n+=this.runes[n<<1]<=e?1:0;let i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case pe.ALT:return`alt -> ${this.out}, ${this.arg}`;case pe.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case pe.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case pe.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case pe.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case pe.FAIL:return"fail";case pe.NOP:return`nop -> ${this.out}`;case pe.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case pe.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case pe.RUNE:return this.runes===null?"rune <null>":["rune ",pe.escapeRunes(this.runes),(this.arg&V.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case pe.RUNE1:return`rune1 ${pe.escapeRunes(this.runes)} -> ${this.out}`;case pe.RUNE_ANY:return`any -> ${this.out}`;case pe.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},H(pe,"ALT",1),H(pe,"ALT_MATCH",2),H(pe,"CAPTURE",3),H(pe,"EMPTY_WIDTH",4),H(pe,"FAIL",5),H(pe,"MATCH",6),H(pe,"NOP",7),H(pe,"RUNE",8),H(pe,"RUNE1",9),H(pe,"RUNE_ANY",10),H(pe,"RUNE_ANY_NOT_NL",11),H(pe,"LB_WRITE",12),H(pe,"LB_CHECK",13),pe),OI=(Qs=class{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}init(e){this.ncap=e;let t=Math.min(this.densePcs.length,Qs.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){let t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){let t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){let t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},H(Qs,"INITIAL_THREADS",32),Qs),_0=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},BD=class hD{static fromRE2(e){let t=new hD;return t.prog=e.prog,t.re2=e,t.q0=new OI(t.prog.numInst()),t.q1=new OI(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?Q.emptyInts():Q.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){let i=this.re2.cond;if(i===Q.EMPTY_ALL||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let a=this.prog.numLb>0,o=t,c=t,l=!1;a&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,l=!0):c=0);let B=a&&s!==null,d=this.q0,p=this.q1,C=e.step(c),_=C>>3,v=C&7,x=-1,j=0;C!==Nt.EOF()&&(C=e.step(c+v),x=C>>3,j=C&7);let Z;for(c===0?Z=Q.emptyOpContext(-1,_):Z=e.context(c),a&&(l?this.restoreLookbehinds(s,d,Z):this.spawnLookbehinds(d,c,Z));;){if(d.mainThreads===0){if((i&Q.EMPTY_BEGIN_TEXT)!==0&&c!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&c!==0||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&x!==this.re2.prefixRune&&e.canCheckPrefix()){let Ee=e.index(this.re2,c);if(Ee<0)break;c+=Ee,C=e.step(c),_=C>>3,v=C&7,C=e.step(c+v),x=C>>3,j=C&7,Z=e.context(c)}}c>=o&&(B&&(this.saveLookbehinds(s,d,c),B=!1),!this.matched&&(c===0||n===V.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,Z)));let te=c+v;if(Z=e.context(te),this.step(d,p,c,te,_,Z,n,c===e.endPos()),v===0||this.ncap===0&&this.matched)break;c+=v,_=x,v=j,_!==-1&&(C=e.step(c+v),x=C>>3,j=C&7);let fe=d;d=p,p=fe}return d.clear(),p.clear(),this.matched}matchSet(e,t,n){let s=this.re2.cond;if(s===Q.EMPTY_ALL)return[];if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,a=t,o=this.q0,c=this.q1,l=e.step(i),B=l>>3,d=l&7,p=-1,C=0;l!==Nt.EOF()&&(l=e.step(i+d),p=l>>3,C=l&7);let _=i===0?Q.emptyOpContext(-1,B):e.context(i),v=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(o,i,_);!(o.mainThreads===0&&((s&Q.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&i!==0));){(i===0||n===V.UNANCHORED)&&i>=a&&this.add(o,this.prog.start,i,this.matchcap,0,_);let x=i+d;_=e.context(x);for(let Z=0;Z<o.size;Z++){let te=o.densePcs[Z],fe=this.prog.inst[te],Ee=Z*this.ncap,Be=!1;switch(fe.op){case L.MATCH:if(n===V.ANCHOR_BOTH&&i!==e.endPos())break;v.add(fe.arg);break;case L.RUNE:Be=fe.matchRune(B);break;case L.RUNE1:Be=B===fe.runes[0];break;case L.RUNE_ANY:Be=!0;break;case L.RUNE_ANY_NOT_NL:Be=B!==10;break;default:continue}Be&&this.add(c,fe.out,x,o.denseCaps,Ee,_)}if(o.clear(),d===0)break;i+=d,B=p,d=C,B!==-1&&(l=e.step(i+d),p=l>>3,C=l&7);let j=o;o=c,c=j}return c.clear(),Array.from(v).sort((x,j)=>x-j)}step(e,t,n,s,i,a,o,c){let l=this.re2.longest;for(let B=0;B<e.size;B++){let d=e.densePcs[B],p=B*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[p])continue;let C=this.prog.inst[d],_=!1;switch(C.op){case L.MATCH:if(o===V.ANCHOR_BOTH&&!c)break;if(this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)){e.denseCaps[p+1]=n;for(let v=0;v<this.ncap;v++)this.matchcap[v]=e.denseCaps[p+v]}l||(e.size=0),this.matched=!0;break;case L.RUNE:_=C.matchRune(i);break;case L.RUNE1:_=i===C.runes[0];break;case L.RUNE_ANY:_=!0;break;case L.RUNE_ANY_NOT_NL:_=i!==10;break;default:continue}_&&this.add(t,C.out,s,e.denseCaps,p,a)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){let a=t.densePcs[i];this.prog.lbInst[a]===1&&L.isRuneOp(this.prog.inst[a].op)&&(e.pcs[s++]=a)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}add(e,t,n,s,i,a){let o=this.addStack,c=0;for(;;){for(;t!==0&&!e.contains(t);){let B=e.add(t),d=this.prog.inst[t];switch(d.op){case L.FAIL:t=0;break;case L.ALT:case L.ALT_MATCH:o[c++]=d.arg,o[c++]=0,t=d.out;break;case L.EMPTY_WIDTH:t=(d.arg&~a)===0?d.out:0;break;case L.NOP:t=d.out;break;case L.CAPTURE:d.arg<this.ncap&&(o[c++]=-d.arg-1,o[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case L.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case L.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case L.MATCH:case L.RUNE:case L.RUNE1:case L.RUNE_ANY:case L.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){let p=B*this.ncap;p+this.ncap>e.denseCaps.length&&e.growCaps(p+this.ncap);for(let C=0;C<this.ncap;C++)e.denseCaps[p+C]=s[i+C]}t=0;break;default:throw new Fl("unhandled")}}if(c===0)return;c-=2;let l=o[c];l<0?(s[i-l-1]=o[c+1],t=0):t=l}}},y0=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},FI=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},LI=(r,e,t,n)=>r.flag===t&&FI(r.nfaStates,e)&&FI(r.matchIDs,n),Rp=[],tc=-1,Rl=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&xp.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},xp=(_e=class{constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){let s=e.getInst(n).op;if(s===L.LB_WRITE||s===L.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){let e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case L.RUNE:case L.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&V.FOLD_CASE)!==0)for(let a=ee.simpleFold(i.runes[0]);a!==i.runes[0];a=ee.simpleFold(a))t(a,a)}else for(let a=0;a<i.runes.length;a+=2)t(i.runes[a],i.runes[a+1]);break;case L.RUNE_ANY_NOT_NL:t(10,10);break;case L.EMPTY_WIDTH:(i.arg&(Q.EMPTY_BEGIN_LINE|Q.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(Q.EMPTY_WORD_BOUNDARY|Q.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(ee.MAX_LATIN1+1);for(let s=0;s<=ee.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=ee.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){let t=this.classBounds,n=0,s=t.length;for(;n<s;){let i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){let n=new Set,s=Array.from(e),i=0;for(;s.length>0;){let a=s.pop();if(a===0||n.has(a))continue;n.add(a);let o=this.prog.getInst(a);switch(o.op){case L.ALT:case L.ALT_MATCH:s.push(o.out),s.push(o.arg);break;case L.NOP:case L.CAPTURE:s.push(o.out);break;case L.EMPTY_WIDTH:i|=o.arg,(o.arg&~t)===0&&s.push(o.out)}}return{pcs:Array.from(n).sort((a,o)=>a-o),needflags:i}}getState(e,t,n){let s=y0(e,t,n),i=this.stateCache.get(s);if(i instanceof Rl){if(LI(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(LI(i[c],e,t,n))return i[c]}let a=_e.stateCost(e,n);if(this.memBudget<a)return null;this.memBudget-=a;let o=new Rl(e,t,n);return i===void 0?this.stateCache.set(s,o):i instanceof Rl?this.stateCache.set(s,[i,o]):i.push(o),this.stateCount++,o}static stateCost(e,t){let n=t.length===0?0:_e.ARRAY_OVERHEAD+_e.ELEMENT_SIZE*t.length;return _e.STATE_OVERHEAD+_e.ELEMENT_SIZE*e.length+n}*cachedStates(){for(let e of this.stateCache.values())e instanceof Rl?yield e:yield*e}makeState(e,t,n){let s=this.closure(e,t&_e.FLAG_EMPTY_MASK),i=t;return s.needflags===0&&(i&=_e.FLAG_MATCH),i|=s.needflags<<_e.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){let n=this.numClasses+1,s=_e.TABLE_OVERHEAD+_e.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return t===V.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===V.UNANCHORED?e.next:e.nextAnchored;if(i!==null){let Z=i[t];if(Z!==null)return Z}else if(i=this.allocTable(e,s),i===null)return null;let a=e.flag>>>_e.FLAG_NEED_SHIFT,o=e.flag&_e.FLAG_EMPTY_MASK,c=o,l=0;n===10&&(c|=Q.EMPTY_END_LINE,l|=Q.EMPTY_BEGIN_LINE),n===tc&&(c|=Q.EMPTY_END_LINE|Q.EMPTY_END_TEXT);let B=(e.flag&_e.FLAG_LAST_WORD)!==0,d=n!==tc&&Q.isWordRune(n);c|=d===B?Q.EMPTY_NO_WORD_BOUNDARY:Q.EMPTY_WORD_BOUNDARY;let p=e.nfaStates;(c&~o&a)!==0&&(p=this.closure(p,c).pcs);let C=[],_=!1,v=Rp;for(let Z=0;Z<p.length;Z++){let te=this.prog.getInst(p[Z]);te.op===L.MATCH?(_||(_=!0,v=[]),v.push(te.arg)):n!==tc&&L.isRuneOp(te.op)&&te.matchRune(n)&&C.push(te.out)}v.length>1&&v.sort((Z,te)=>Z-te),s===V.UNANCHORED&&n!==tc&&C.push(this.prog.start);let x=l;_&&(x|=_e.FLAG_MATCH),d&&(x|=_e.FLAG_LAST_WORD);let j=this.makeState(C,x,v);return j===null?null:(i[t]=j,j)}start(e,t){let n=e.context(t),s;if((n&Q.EMPTY_BEGIN_TEXT)!==0)s=Q.EMPTY_BEGIN_TEXT|Q.EMPTY_BEGIN_LINE;else if((n&Q.EMPTY_BEGIN_LINE)!==0)s=Q.EMPTY_BEGIN_LINE;else{let a=e.step(t),o=a>=0&&Q.isWordRune(a>>3);s=(n&Q.EMPTY_WORD_BOUNDARY)!==0!==o?_e.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,Rp),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,Rp),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,a){let o=this.step(e,t,n,s);if(o!==null)return o;if(a.resetPos>=0&&i-a.resetPos<_e.PROGRESS_PER_STATE*this.stateCount)return null;a.resetPos=i;let c=this.resetCache(e);return c===null?null:(o=this.step(c,t,n,s),o)}run(e,t,n,s,i){let a=e.endPos(),o=this.latin1Class,c=n===V.UNANCHORED,l={resetPos:-1},B=t;for(;B<a;){let d=e.step(B),p=d>>3,C=d&7;if(C===0)break;let _=p<=ee.MAX_LATIN1?o[p]:this.runeClass(p),v=c&&s.next!==null?s.next[_]:null;if(v===null&&(v=this.stepOrReset(s,_,p,n,B,l),v===null))return null;if(s=v,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;B+=C}return s=this.stepOrReset(s,this.numClasses,tc,n,B,l),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;let s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,a)=>n!==V.ANCHOR_BOTH||a)}matchSet(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let s=this.start(e,t);if(s===null)return null;let i=new Set,a=(o,c)=>{if(n!==V.ANCHOR_BOTH||c)for(let l=0;l<o.matchIDs.length;l++)i.add(o.matchIDs[l]);return!1};return this.run(e,t,n,s,a)===null?null:Array.from(i).sort((o,c)=>o-c)}},H(_e,"FLAG_EMPTY_MASK",255),H(_e,"FLAG_MATCH",256),H(_e,"FLAG_LAST_WORD",512),H(_e,"FLAG_NEED_SHIFT",16),H(_e,"STATE_OVERHEAD",150),H(_e,"ARRAY_OVERHEAD",40),H(_e,"ELEMENT_SIZE",8),H(_e,"TABLE_OVERHEAD",48),H(_e,"PROGRESS_PER_STATE",10),_e),w0=32,I0=500,Sp=256,D0=262144,T0=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(Sp),this.jobArg=new Uint8Array(Sp),this.jobPos=new Int32Array(Sp),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;let n=r.numInst()*(e+1)+w0-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){let t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==L.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let a=new Uint8Array(s);a.set(this.jobArg),this.jobArg=a;let o=new Int32Array(s);o.set(this.jobPos),this.jobPos=o}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){let i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let a=this.jobPc[this.jobLen],o=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(a,c));){l=!1;let B=r.prog.getInst(a);switch(B.op){case L.FAIL:break;case L.ALT:if(o){o=!1,a=B.arg;continue}else{this.push(r,a,c,!0),a=B.out;continue}case L.ALT_MATCH:{let d=r.prog.getInst(B.out);if(L.isRuneOp(d.op)){this.push(r,B.arg,c,!1),a=B.arg,c=this.end;continue}this.push(r,B.out,this.end,!1),a=B.out;continue}case L.RUNE:{let d=e.step(c);if(d===Nt.EOF()||!B.matchRune(d>>3))break;c+=d&7,a=B.out;continue}case L.RUNE1:{let d=e.step(c);if(d===Nt.EOF()||d>>3!==B.runes[0])break;c+=d&7,a=B.out;continue}case L.RUNE_ANY_NOT_NL:{let d=e.step(c);if(d===Nt.EOF()||d>>3===10)break;c+=d&7,a=B.out;continue}case L.RUNE_ANY:{let d=e.step(c);if(d===Nt.EOF())break;c+=d&7,a=B.out;continue}case L.CAPTURE:if(o){this.cap[B.arg]=c;break}else{B.arg<this.ncap&&(this.push(r,a,this.cap[B.arg],!0),this.cap[B.arg]=c),a=B.out;continue}case L.EMPTY_WIDTH:{let d=e.context(c);if((B.arg&~d)!==0)break;a=B.out;continue}case L.NOP:a=B.out;continue;case L.MATCH:{if(s===V.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);let d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case L.LB_WRITE:case L.LB_CHECK:throw new Fl("Backtracker cannot evaluate Lookbehind instructions");default:throw new Fl("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},Sl=[],Pl=class dD{static shouldBacktrack(e){return e.numInst()<=I0}static maxBitStateLen(e){return dD.shouldBacktrack(e)?Math.floor(D0/e.numInst()):0}static execute(e,t,n,s,i){let a=e.cond;if(a===Q.EMPTY_ALL||(s===V.ANCHOR_START||s===V.ANCHOR_BOTH)&&n!==0||(a&Q.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let o=Sl.length>0?Sl.pop():new T0,c=t.endPos();o.reset(e.prog,c,i);let l=!1;if((a&Q.EMPTY_BEGIN_TEXT)!==0||s===V.ANCHOR_START||s===V.ANCHOR_BOTH)o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){let C=t.index(e,n);if(C<0)break;n+=C}if(o.ncap>0&&(o.cap[0]=n),o.tryBacktrack(e,t,e.prog.start,n,s)){l=!0;break}let p=t.step(n);d=p===Nt.EOF()?0:p&7}}if(!l)return Sl.push(o),null;let B=i===0?[]:Q.toArray(o.matchcap.subarray(0,i));return Sl.push(o),B}},xI=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},A0=(r,e,t,n)=>{let s=r.length,i=e.length,a=0,o=0,c=[],l=[],B=!0,d=-1,p=C=>{let _=C?r:e,v=C?a:o,x=C?t:n;return d>0&&_[v]<=c[d]?!1:(c.push(_[v],_[v+1]),C?a+=2:o+=2,d+=2,l.push(x),!0)};for(;a<s||o<i;)if(o>=i?B=p(!0):a>=s||e[o]<r[a]?B=p(!1):B=p(!0),!B)return null;return{merged:c,next:l}},v0=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){let t=r.inst[e],n=new L(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?new Int32Array(t.runes):new Int32Array(0),n.next=null,this.inst[e]=n}}},b0=r=>{let e=new v0(r);for(let t=0;t<e.inst.length;t++){let n=e.inst[t];if(n.op!==L.ALT&&n.op!==L.ALT_MATCH)continue;let s="out",i="arg",a=e.inst[n[i]];if(a.op!==L.ALT&&a.op!==L.ALT_MATCH&&(s="arg",i="out",a=e.inst[n[i]],a.op!==L.ALT&&a.op!==L.ALT_MATCH))continue;let o=e.inst[n[s]];if(o.op===L.ALT||o.op===L.ALT_MATCH)continue;let c="out",l="arg",B=!1;a.out===t?B=!0:a.arg===t&&(B=!0,c="arg",l="out"),B&&(a[c]=n[s]),n[s]===a[c]&&(n[i]=a[l])}return e},R0=r=>{if(r.inst.length>=1e3)return null;let e=new xI(r.inst.length),t=new xI(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=a=>{let o=!0,c=r.inst[a];if(t.contains(a))return!0;switch(t.insert(a),c.op){case L.ALT:case L.ALT_MATCH:{o=i(c.out)&&i(c.arg);let l=s[c.out],B=s[c.arg];if(l&&B)return!1;if(B){let _=c.out;c.out=c.arg,c.arg=_;let v=l;l=B,B=v}l&&(s[a]=!0,c.op=L.ALT_MATCH);let d=n[c.out]||[],p=n[c.arg]||[],C=A0(d,p,c.out,c.arg);if(!C)return!1;n[a]=new Int32Array(C.merged),c.next=new Uint32Array(C.next);break}case L.CAPTURE:case L.EMPTY_WIDTH:case L.NOP:o=i(c.out),s[a]=s[c.out],n[a]=n[c.out]?new Int32Array(n[c.out]):new Int32Array(0),c.next=new Uint32Array(Math.floor(n[a].length/2)+1).fill(c.out);break;case L.MATCH:case L.FAIL:s[a]=c.op===L.MATCH;break;case L.RUNE:{if(s[a]=!1,c.next&&c.next.length>0)break;if(e.insert(c.out),!c.runes||c.runes.length===0){n[a]=new Int32Array(0),c.next=new Uint32Array([c.out]);break}let l=[];if(c.runes.length===1&&(c.arg&V.FOLD_CASE)!==0){let B=c.runes[0];l.push(B,B);for(let d=ee.simpleFold(B);d!==B;d=ee.simpleFold(d))l.push(d,d);l.sort((d,p)=>d-p)}else for(let B=0;B<c.runes.length;B++)l.push(c.runes[B]);n[a]=new Int32Array(l),c.next=new Uint32Array(Math.floor(l.length/2)+1).fill(c.out),c.op=L.RUNE;break}case L.RUNE1:{if(s[a]=!1,c.next&&c.next.length>0)break;e.insert(c.out);let l=[];if((c.arg&V.FOLD_CASE)!==0){let B=c.runes[0];l.push(B,B);for(let d=ee.simpleFold(B);d!==B;d=ee.simpleFold(d))l.push(d,d);l.sort((d,p)=>d-p)}else l.push(c.runes[0],c.runes[0]);n[a]=new Int32Array(l),c.next=new Uint32Array(Math.floor(l.length/2)+1).fill(c.out),c.op=L.RUNE;break}case L.RUNE_ANY:if(s[a]=!1,c.next&&c.next.length>0)break;e.insert(c.out),n[a]=new Int32Array([0,ee.MAX_RUNE]),c.next=new Uint32Array([c.out]);break;case L.RUNE_ANY_NOT_NL:if(s[a]=!1,c.next&&c.next.length>0)break;e.insert(c.out),n[a]=new Int32Array([0,9,11,ee.MAX_RUNE]),c.next=new Uint32Array(Math.floor(n[a].length/2)+1).fill(c.out)}return o};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!i(e.next()))return null;for(let a=0;a<r.inst.length;a++)n[a]&&(r.inst[a].runes=n[a]);return r},S0=(r,e)=>{for(let t=0;t<e.inst.length;t++){let n=e.inst[t];switch(n.op){case L.ALT:case L.ALT_MATCH:case L.RUNE:break;case L.CAPTURE:case L.EMPTY_WIDTH:case L.NOP:case L.MATCH:case L.FAIL:r.inst[t].next=null;break;case L.RUNE1:case L.RUNE_ANY:case L.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?new Int32Array(n.runes):new Int32Array(0)}}},kI=class fD{static compile(e){if(e.start===0||e.numLb>0)return null;let t=e.inst[e.start];if(t.op!==L.EMPTY_WIDTH||(t.arg&Q.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===L.ALT||e.inst[i].op===L.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){let a=e.inst[i],o=e.inst[a.out].op;switch(a.op){case L.ALT:case L.ALT_MATCH:if(o===L.MATCH||e.inst[a.arg].op===L.MATCH)return null;break;case L.EMPTY_WIDTH:if(o===L.MATCH){if((a.arg&Q.EMPTY_END_TEXT)===Q.EMPTY_END_TEXT)continue;return null}break;default:if(o===L.MATCH&&n)return null}}let s=b0(e);return s=R0(s),s!==null&&S0(s,e),s}static next(e,t){let n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===L.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){let a=e.onepass;if(!a)return null;let o=new Int32Array(i).fill(-1),c=!1,l=t.step(n),B=l>>3,d=l&7,p=Nt.EOF(),C=-1,_=0;l!==Nt.EOF()&&(p=t.step(n+d),p!==Nt.EOF()&&(C=p>>3,_=p&7));let v=n===0?Q.emptyOpContext(-1,B):t.context(n),x=a.start,j;for(;;){switch(j=a.inst[x],x=j.out,j.op){case L.MATCH:return s===V.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,o.length>0&&(o[0]=0,o[1]=n),i===0?[]:Q.toArray(o));case L.RUNE:if(!j.matchRune(B))return null;break;case L.RUNE1:if(B!==j.runes[0])return null;break;case L.RUNE_ANY:break;case L.RUNE_ANY_NOT_NL:if(B===10)return null;break;case L.ALT:case L.ALT_MATCH:x=fD.next(j,B);continue;case L.FAIL:return null;case L.NOP:continue;case L.EMPTY_WIDTH:if((j.arg&~v)!==0)return null;continue;case L.CAPTURE:j.arg<o.length&&(o[j.arg]=n);continue;default:throw new Fl("bad inst")}if(d===0)break;v=Q.emptyOpContext(B,C),n+=d,B=C,d=_,B!==-1&&(p=t.step(n+d),p!==Nt.EOF()?(C=p>>3,_=p&7):(C=-1,_=0))}return c?i===0?[]:Q.toArray(o):null}},D=(re=class{static isPseudoOp(e){return e>=re.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===M.CODES["-"]?"\\":""}static fromRegexp(e){let t=new re(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=re.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=re.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case re.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case re.Op.EMPTY_MATCH:e+="(?:)";break;case re.Op.STAR:case re.Op.PLUS:case re.Op.QUEST:case re.Op.REPEAT:{let t=this.subs[0];switch(t.op>re.Op.CAPTURE||t.op===re.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case re.Op.STAR:e+="*";break;case re.Op.PLUS:e+="+";break;case re.Op.QUEST:e+="?";break;case re.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&V.NON_GREEDY)!==0&&(e+="?");break}case re.Op.CONCAT:for(let t of this.subs)t.op===re.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case re.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case re.Op.LITERAL:(this.flags&V.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=Q.escapeRune(t);(this.flags&V.FOLD_CASE)!==0&&(e+=")");break;case re.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case re.Op.ANY_CHAR:e+="(?s:.)";break;case re.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case re.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case re.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==re.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case re.Op.BEGIN_TEXT:e+="\\A";break;case re.Op.END_TEXT:(this.flags&V.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case re.Op.BEGIN_LINE:e+="^";break;case re.Op.END_LINE:e+="$";break;case re.Op.WORD_BOUNDARY:e+="\\b";break;case re.Op.NO_WORD_BOUNDARY:e+="\\B";break;case re.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===ee.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){let n=this.runes[t]+1,s=this.runes[t+1]-1;e+=re.quoteIfHyphen(n),e+=Q.escapeRune(n),n!==s&&(e+="-",e+=re.quoteIfHyphen(s),e+=Q.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){let n=this.runes[t],s=this.runes[t+1];e+=re.quoteIfHyphen(n),e+=Q.escapeRune(n),n!==s&&(e+="-",e+=re.quoteIfHyphen(s),e+=Q.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;if(this.op===re.Op.CAPTURE&&(e=this.cap),this.subs!==null)for(let t of this.subs){let n=t.maxCap();e<n&&(e=n)}return e}equals(e){if(!(e!==null&&e instanceof re)||this.op!==e.op)return!1;switch(this.op){case re.Op.END_TEXT:if((this.flags&V.WAS_DOLLAR)!==(e.flags&V.WAS_DOLLAR))return!1;break;case re.Op.LITERAL:case re.Op.CHAR_CLASS:if((this.flags&V.FOLD_CASE)!==(e.flags&V.FOLD_CASE))return!1;if(this.runes===null&&e.runes===null)break;if(this.runes===null||e.runes===null||this.runes.length!==e.runes.length)return!1;for(let t=0;t<this.runes.length;t++)if(this.runes[t]!==e.runes[t])return!1;break;case re.Op.ALTERNATE:case re.Op.CONCAT:if(this.subs.length!==e.subs.length)return!1;for(let t=0;t<this.subs.length;++t)if(!this.subs[t].equals(e.subs[t]))return!1;break;case re.Op.STAR:case re.Op.PLUS:case re.Op.QUEST:if((this.flags&V.NON_GREEDY)!==(e.flags&V.NON_GREEDY)||!this.subs[0].equals(e.subs[0]))return!1;break;case re.Op.REPEAT:if((this.flags&V.NON_GREEDY)!==(e.flags&V.NON_GREEDY)||this.min!==e.min||this.max!==e.max||!this.subs[0].equals(e.subs[0]))return!1;break;case re.Op.CAPTURE:if(this.cap!==e.cap||(this.name===null?e.name!==null:this.name!==e.name)||!this.subs[0].equals(e.subs[0]))return!1;break;case re.Op.PLB:case re.Op.NLB:if(this.lb!==e.lb||!this.subs[0].equals(e.subs[0]))return!1}return!0}},H(re,"Op",lD(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"])),re),kp=class{static walk(r,e){let t=[],n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{let i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;let i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},VI=class{constructor(r,e){let t=new Map,n=[0],s=[0],i=[0],a=[0];for(let _ of r){let v=0;for(let x=0;x<_.length;x++){let j=v*e+_[x],Z=t.get(j);Z===void 0&&(Z=n.length,t.set(j,Z),n.push(v),s.push(_[x]),i.push(i[v]+1),a.push(0)),v=Z}a[v]=1}let o=n.length,c=new Int32Array(o-1);for(let _=1;_<o;_++)c[_-1]=_;c.sort((_,v)=>n[_]-n[v]||s[_]-s[v]);let l=new Int32Array(o+1);for(let _=1;_<o;_++)l[n[_]+1]++;for(let _=0;_<o;_++)l[_+1]+=l[_];let B=new Int32Array(o-1);for(let _=0;_<c.length;_++)B[_]=s[c[_]];this.childStart=l,this.childUnit=B,this.childNode=c;let d=new Int32Array(o);for(let _=0;_<o;_++)d[_]=_;d.sort((_,v)=>i[_]-i[v]);let p=new Int32Array(o),C=Uint8Array.from(a);for(let _=1;_<o;_++){let v=d[_],x=n[v];if(x!==0){let j=p[x],Z=this.next(j,s[v]);for(;Z<0&&j!==0;)j=p[j],Z=this.next(j,s[v]);p[v]=Z>=0?Z:0}C[v]|=C[p[v]]}this.fail=p,this.match=C}next(r,e){let t=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;t<n;){let i=t+n>>1,a=s[i];if(a===e)return this.childNode[i];a<e?t=i+1:n=i}return-1}advance(r,e){for(;;){let t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return!0;return!1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return!0;return!1}},le=(Qt=class{constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Qt.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let e=this.subs.map(t=>{let n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new VI(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new VI(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t){switch(this.type){case Qt.Type.NONE:return!0;case Qt.Type.EXACT:return e.hasString(this,t);case Qt.Type.AND:for(let n=0;n<this.subs.length;n++)if(!this.subs[n].eval(e,t))return!1;return!0;case Qt.Type.OR:if(this.allExact)return e.hasAnyString(this,t);for(let n=0;n<this.subs.length;n++)if(this.subs[n].eval(e,t))return!0;return!1;default:return!0}}},H(Qt,"Type",{NONE:0,EXACT:1,AND:2,OR:3}),H(Qt,"MAX_SCANS",32),H(Qt,"MAX_AC_UNITS",1<<18),Qt),P0=(En=class{static build(e){return e?kp.walk(e,En.WALKER):new le(le.Type.NONE)}static leaf(e){if(e.op!==D.Op.LITERAL)return new le(le.Type.NONE);if(e.runes.length===0||(e.flags&V.FOLD_CASE)!==0)return new le(le.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(ee.isUnsearchable(e.runes[s]))return new le(le.Type.NONE);t+=String.fromCodePoint(e.runes[s])}let n=new le(le.Type.EXACT);return n.str=t,n.bytes=Q.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case D.Op.CAPTURE:case D.Op.PLUS:return{sub:null};case D.Op.REPEAT:return e.min>=1?{sub:null}:{result:new le(le.Type.NONE)};case D.Op.CONCAT:return{pf:new le(le.Type.AND),subs:[]};case D.Op.ALTERNATE:return{pf:new le(le.Type.OR),subs:[]};default:return{result:new le(le.Type.NONE)}}}static child(e,t,n){if(t.subs===void 0){t.sub=n;return}if(t.pf.type===le.Type.AND){if(n.type===le.Type.NONE)return;if(n.type===le.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===le.Type.NONE){t.result=new le(le.Type.NONE);return}if(n.type===le.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===void 0)return t.sub;let n=t.pf,s=new Set,i=[];for(let l of t.subs){if(l.type===le.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===le.Type.AND){let l=[],B=0;for(let d of i)B+d.cost>le.MAX_SCANS||(l.push(d),B+=d.cost);return l.length===0?new le(le.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=B,n)}if(i.length===0)return new le(le.Type.NONE);if(i.length===1)return i[0];n.subs=i;let a=!0,o=0,c=0;for(let l of i)l.type!==le.Type.EXACT?a=!1:c+=l.bytes.length,o+=l.cost;return a?c>le.MAX_AC_UNITS?new le(le.Type.NONE):(n.allExact=!0,n.cost=1,n):o>le.MAX_SCANS?new le(le.Type.NONE):(n.cost=o,n)}},H(En,"WALKER",{leaf:e=>En.leaf(e),enter:e=>En.enter(e),child:(e,t,n)=>En.child(e,t,n),leave:(e,t)=>En.leave(e,t)}),En),sn=class{constructor(r=0,e=0){this.head=r,this.tail=e}},N0=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new L(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){let t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;let n=this.inst[t];switch(n.op){case L.ALT:case L.ALT_MATCH:e.push(n.out,n.arg);break;case L.MATCH:case L.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===L.NOP||e.op===L.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!L.isRuneOp(e.op)||e.runes.length!==1)return[e.op===L.MATCH,r];for(;L.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&V.FOLD_CASE)===0&&!ee.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===L.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){let t=this.inst[e];switch(t.op){case L.EMPTY_WIDTH:r|=t.arg;break;case L.FAIL:return-1;case L.CAPTURE:case L.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){let n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;let t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new sn(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){let t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},O0=new Int32Array([0,M.CODES[`
`]-1,M.CODES[`
`]+1,ee.MAX_RUNE]),MI=new Int32Array([0,ee.MAX_RUNE]),Nl=class{constructor(r=0,e=new sn,t=!1){this.i=r,this.out=e,this.nullable=t}},pD=class Fp{static compileRegexp(e){let t=new Fp,n=t.compile(e);return t.prog.patch(n.out,t.newInst(L.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){let t=new Fp;if(e.length===0)return t.prog.start=t.newInst(L.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;let a=t.compile(e[i]),o=t.newInst(L.MATCH);t.prog.getInst(o.i).arg=i,t.prog.patch(a.out,o.i),n.push(a.i)}let s=n[0];for(let i=1;i<n.length;i++){let a=t.newInst(L.ALT),o=t.prog.getInst(a.i);o.out=s,o.arg=n[i],s=a.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new N0,this.newInst(L.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){return this.prog.addInst(e),new Nl(this.prog.numInst()-1,new sn,!0)}nop(){let e=this.newInst(L.NOP);return e.out=new sn(e.i<<1,e.i<<1),e}fail(){return new Nl}cap(e){let t=this.newInst(L.CAPTURE);return t.out=new sn(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new Nl(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;let n=this.newInst(L.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){let n=this.newInst(L.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new sn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new sn(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();let n=this.newInst(L.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new sn(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new sn(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new Nl(e.i,this.loop(e,t).out,e.nullable)}empty(e){let t=this.newInst(L.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new sn(t.i<<1,t.i<<1),t}rune(e,t){let n=this.newInst(L.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=e,t&=V.FOLD_CASE,(e.length!==1||ee.simpleFold(e[0])===e[0])&&(t&=~V.FOLD_CASE),s.arg=t,n.out=new sn(n.i<<1,n.i<<1),(t&V.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=L.RUNE1:e.length===2&&e[0]===0&&e[1]===ee.MAX_RUNE?s.op=L.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===M.CODES[`
`]-1&&e[2]===M.CODES[`
`]+1&&e[3]===ee.MAX_RUNE&&(s.op=L.RUNE_ANY_NOT_NL),n}lookBehind(e,t){let n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(L.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(MI,0),a=this.star(i,!0),o=this.cat(a,e);this.prog.patch(o.out,s.i);let c=this.newInst(L.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(o.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new sn(c.i<<1,c.i<<1),c}compile(e){return kp.walk(e,this.walker)}leaf(e){switch(e.op){case D.Op.NO_MATCH:return this.fail();case D.Op.EMPTY_MATCH:return this.nop();case D.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case D.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case D.Op.ANY_CHAR_NOT_NL:return this.rune(O0,0);case D.Op.ANY_CHAR:return this.rune(MI,0);case D.Op.BEGIN_LINE:return this.empty(Q.EMPTY_BEGIN_LINE);case D.Op.END_LINE:return this.empty(Q.EMPTY_END_LINE);case D.Op.BEGIN_TEXT:return this.empty(Q.EMPTY_BEGIN_TEXT);case D.Op.END_TEXT:return this.empty(Q.EMPTY_END_TEXT);case D.Op.WORD_BOUNDARY:return this.empty(Q.EMPTY_WORD_BOUNDARY);case D.Op.NO_WORD_BOUNDARY:return this.empty(Q.EMPTY_NO_WORD_BOUNDARY);case D.Op.CONCAT:case D.Op.ALTERNATE:return this.nop();default:throw new rc("regexp: unhandled case in compile")}}enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{sub:null};case D.Op.CAPTURE:return{bra:this.cap(e.cap<<1),sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{f:null};default:throw new rc("regexp: unhandled case in compile")}}child(e,t,n){e.op===D.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===D.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:return this.lookBehind(t.sub,e.lb);case D.Op.CAPTURE:{let n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case D.Op.STAR:return this.star(t.sub,(e.flags&V.NON_GREEDY)!==0);case D.Op.PLUS:return this.plus(t.sub,(e.flags&V.NON_GREEDY)!==0);case D.Op.QUEST:return this.quest(t.sub,(e.flags&V.NON_GREEDY)!==0);case D.Op.CONCAT:case D.Op.ALTERNATE:return t.f;default:throw new rc("regexp: unhandled case in compile")}}},gD=(Ke=class{static simplify(e){return e===null?null:kp.walk(e,Ke.WALKER)}static leaf(e){if(e.op===D.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new D(D.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ee.MAX_RUNE)return new D(D.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===ee.MAX_RUNE)return new D(D.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return{sub:null};case D.Op.CONCAT:case D.Op.ALTERNATE:return{subs:[],changed:!1};case D.Op.REPEAT:return e.min===0&&e.max===0?{result:new D(D.Op.EMPTY_MATCH)}:{sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===void 0){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===D.Op.CONCAT){if(n.op===D.Op.NO_MATCH){t.result=new D(D.Op.NO_MATCH);return}if(n.op===D.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===D.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===D.Op.NO_MATCH){t.changed=!0;return}if(n.op===D.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:{let n=t.sub;if(n!==e.subs[0]){let s=D.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case D.Op.CONCAT:case D.Op.ALTERNATE:if(t.changed){let n=t.subs;if(n.length===0)return new D(e.op===D.Op.CONCAT?D.Op.EMPTY_MATCH:D.Op.NO_MATCH);if(n.length===1)return n[0];let s=D.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case D.Op.STAR:case D.Op.PLUS:case D.Op.QUEST:return Ke.simplify1(e.op,e.flags,t.sub,e);case D.Op.REPEAT:return Ke.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return Ke.simplify1(D.Op.STAR,e.flags,t,null);if(e.min===1)return Ke.simplify1(D.Op.PLUS,e.flags,t,null);let s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(Ke.simplify1(D.Op.PLUS,e.flags,t,null)),Ke.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=Ke.simplify1(D.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=Ke.simplify1(D.Op.QUEST,e.flags,Ke.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?Ke.concat(n):new D(D.Op.NO_MATCH)}static concat(e){let t=[];for(let s=0;s<e.length;s++){let i=e[s];if(i.op===D.Op.NO_MATCH)return new D(D.Op.NO_MATCH);if(i.op!==D.Op.EMPTY_MATCH){if(i.op===D.Op.CONCAT){for(let a=0;a<i.subs.length;a++)t.push(i.subs[a]);continue}t.push(i)}}if(t.length===0)return new D(D.Op.EMPTY_MATCH);if(t.length===1)return t[0];let n=new D(D.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===D.Op.EMPTY_MATCH)return n;if(n.op===D.Op.NO_MATCH)return e===D.Op.PLUS?n:new D(D.Op.EMPTY_MATCH);if(e===n.op&&(t&V.NON_GREEDY)===(n.flags&V.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&V.NON_GREEDY)===(t&V.NON_GREEDY)&&n===s.subs[0])return s;let i=new D(e);return i.flags=t,i.subs=[n],i}},H(Ke,"WALKER",{leaf:e=>Ke.leaf(e),enter:e=>Ke.enter(e),child:(e,t,n,s)=>Ke.child(e,t,n,s),leave:(e,t)=>Ke.leave(e,t)}),Ke),ge=class{constructor(r,e){this.sign=r,this.cls=e}},GI=[48,57],UI=[9,10,12,13,32,32],HI=[48,57,65,90,95,95,97,122],qI=new Map([["\\d",new ge(1,GI)],["\\D",new ge(-1,GI)],["\\s",new ge(1,UI)],["\\S",new ge(-1,UI)],["\\w",new ge(1,HI)],["\\W",new ge(-1,HI)]]),jI=[48,57,65,90,97,122],KI=[65,90,97,122],JI=[0,127],zI=[9,9,32,32],WI=[0,31,127,127],QI=[48,57],$I=[33,126],YI=[97,122],XI=[32,126],ZI=[33,47,58,64,91,96,123,126],eD=[9,13,32,32],tD=[65,90],nD=[48,57,65,90,95,95,97,122],rD=[48,57,65,70,97,102],sD=new Map([["[:alnum:]",new ge(1,jI)],["[:^alnum:]",new ge(-1,jI)],["[:alpha:]",new ge(1,KI)],["[:^alpha:]",new ge(-1,KI)],["[:ascii:]",new ge(1,JI)],["[:^ascii:]",new ge(-1,JI)],["[:blank:]",new ge(1,zI)],["[:^blank:]",new ge(-1,zI)],["[:cntrl:]",new ge(1,WI)],["[:^cntrl:]",new ge(-1,WI)],["[:digit:]",new ge(1,QI)],["[:^digit:]",new ge(-1,QI)],["[:graph:]",new ge(1,$I)],["[:^graph:]",new ge(-1,$I)],["[:lower:]",new ge(1,YI)],["[:^lower:]",new ge(-1,YI)],["[:print:]",new ge(1,XI)],["[:^print:]",new ge(-1,XI)],["[:punct:]",new ge(1,ZI)],["[:^punct:]",new ge(-1,ZI)],["[:space:]",new ge(1,eD)],["[:^space:]",new ge(-1,eD)],["[:upper:]",new ge(1,tD)],["[:^upper:]",new ge(-1,tD)],["[:word:]",new ge(1,nD)],["[:^word:]",new ge(-1,nD)],["[:xdigit:]",new ge(1,rD)],["[:^xdigit:]",new ge(-1,rD)]]),Ks=class Ol{static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");let i=e[s],a=e[s+1];i===a?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${a.toString(16)}`}return n+="]",n}static sortRanges(e,t){let n=t>>1,s=new Array(n);for(let a=0;a<n;a++)s[a]=a;s.sort((a,o)=>e[2*a]-e[2*o]||e[2*o+1]-e[2*a+1]);let i=e.slice(0,t);for(let a=0;a<n;a++)e[2*a]=i[2*s[a]],e[2*a+1]=i[2*s[a]+1]}constructor(e=Q.emptyInts()){this.r=e,this.len=e.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;Ol.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){let n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&V.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=ee.MIN_FOLD&&t>=ee.MAX_FOLD)return this.appendRange(e,t);if(t<ee.MIN_FOLD||e>ee.MAX_FOLD)return this.appendRange(e,t);e<ee.MIN_FOLD&&(this.appendRange(e,ee.MIN_FOLD-1),e=ee.MIN_FOLD),t>ee.MAX_FOLD&&(this.appendRange(ee.MAX_FOLD+1,t),t=ee.MAX_FOLD);for(let n=e;n<=t;n++){this.appendRange(n,n);for(let s=ee.simpleFold(n);s!==n;s=ee.simpleFold(s))this.appendRange(s,s)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){let s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=ee.MAX_RUNE&&this.appendRange(t,ee.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){let n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let a=n;a<=s;a+=i)this.appendRange(a,a)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){let s=e.getLo(n),i=e.getHi(n),a=e.getStride(n);if(a===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let o=s;o<=i;o+=a)t<=o-1&&this.appendRange(t,o-1),t=o+1}return t<=ee.MAX_RUNE&&this.appendRange(t,ee.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=ee.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=ee.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Ol().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Ol.charClassToString(this.r,this.len)}},F0=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=Q.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},nc=(J=class{static unicodeTable(e){return e==="Any"?{tab:J.ANY_TABLE,fold:J.ANY_TABLE,sign:1}:e==="Ascii"?{tab:J.ASCII_TABLE,fold:J.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:Wt.CATEGORIES.get("Cn"),fold:Wt.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:Wt.CATEGORIES.get("LC"),fold:Wt.FOLD_CATEGORIES.get("LC"),sign:1}:Wt.CATEGORIES.has(e)?{tab:Wt.CATEGORIES.get(e),fold:Wt.FOLD_CATEGORIES.get(e),sign:1}:Wt.SCRIPTS.has(e)?{tab:Wt.SCRIPTS.get(e),fold:Wt.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<ee.MIN_FOLD||e>ee.MAX_FOLD)return e;let t=e,n=e;for(e=ee.simpleFold(e);e!==n;e=ee.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===D.Op.EMPTY_MATCH)return null;if(e.op===D.Op.CONCAT&&e.subs.length>0){let t=e.subs[0];return t.op===D.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){let n=new D(D.Op.LITERAL);return n.flags=t,n.runes=Q.stringToRunes(e),n}static parse(e,t){return new J(e,t).parseInternal()}static parseRepeat(e){let t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);let n=J.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=J.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Ne(J.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&ee.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){let n=e.codePointAt(t);if(n!==M.CODES._&&!Q.isalnum(n))return!1}return!0}static parseInt(e){let t=e.pos();for(;e.more()&&e.peek()>=M.CODES[0]&&e.peek()<=M.CODES[9];)e.skip(1);let n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===M.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===D.Op.LITERAL&&e.runes.length===1||e.op===D.Op.CHAR_CLASS||e.op===D.Op.ANY_CHAR_NOT_NL||e.op===D.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case D.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case D.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case D.Op.ANY_CHAR_NOT_NL:return t!==M.CODES[`
`];case D.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case D.Op.ANY_CHAR:break;case D.Op.ANY_CHAR_NOT_NL:J.matchRune(t,M.CODES[`
`])&&(e.op=D.Op.ANY_CHAR);break;case D.Op.CHAR_CLASS:{let n=new Ks(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===D.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case D.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=D.Op.CHAR_CLASS,e.runes=new Ks().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){let t=e.pos();if(e.skip(1),!e.more())throw new Ne(J.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case M.CODES[1]:case M.CODES[2]:case M.CODES[3]:case M.CODES[4]:case M.CODES[5]:case M.CODES[6]:case M.CODES[7]:if(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7])break;case M.CODES[0]:{let s=n-M.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<M.CODES[0]||e.peek()>M.CODES[7]);i++)s=s*8+e.peek()-M.CODES[0],e.skip(1);return s}case M.CODES.x:{if(!e.more())break;if(n=e.pop(),n===M.CODES["{"]){let a=0,o=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===M.CODES["}"])break;let c=Q.unhex(n);if(c<0||(o=o*16+c,o>ee.MAX_RUNE))break e;a++}if(a===0)break e;return o}let s=Q.unhex(n);if(!e.more())break;n=e.pop();let i=Q.unhex(n);if(s<0||i<0)break;return s*16+i}case M.CODES.a:return M.CODES["\x07"];case M.CODES.f:return M.CODES["\f"];case M.CODES.n:return M.CODES[`
`];case M.CODES.r:return M.CODES["\r"];case M.CODES.t:return M.CODES["	"];case M.CODES.v:return M.CODES["\v"];default:if(n<=ee.MAX_ASCII&&!Q.isalnum(n))return n}throw new Ne(J.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Ne(J.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?J.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;if(e.op===D.Op.CAPTURE)return!0;if(e.subs){for(let t of e.subs)if(J.hasCapture(t))return!0}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new D(e),this.numRegexp+=1),t}reuse(e){this.height!==null&&this.height.has(e)&&this.height.delete(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>J.MAX_RUNES)throw new Ne(J.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}checkSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===D.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(J.MAX_SIZE/this.repeats)?this.repeats=J.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(J.MAX_SIZE/this.repeats))return;this.size=new Map;for(let t of this.stack)this.checkSize(t)}if(this.calcSize(e,!0)>J.MAX_SIZE)throw new Ne(J.ERR_LARGE)}calcSize(e,t=!1){if(!t&&this.size!==null&&this.size.has(e))return this.size.get(e);let n=0;switch(e.op){case D.Op.LITERAL:n=e.runes.length;break;case D.Op.PLB:case D.Op.NLB:case D.Op.CAPTURE:case D.Op.STAR:n=2+this.calcSize(e.subs[0]);break;case D.Op.PLUS:case D.Op.QUEST:n=1+this.calcSize(e.subs[0]);break;case D.Op.CONCAT:for(let s of e.subs)n=n+this.calcSize(s);break;case D.Op.ALTERNATE:for(let s of e.subs)n=n+this.calcSize(s);e.subs.length>1&&(n=n+e.subs.length-1);break;case D.Op.REPEAT:{let s=this.calcSize(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return n=Math.max(1,n),this.size===null&&(this.size=new Map),this.size.set(e,n),n}checkHeight(e){if(!(this.numRegexp<J.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let t of this.stack)this.checkHeight(t)}if(this.calcHeight(e,!0)>J.MAX_HEIGHT)throw new Ne(J.ERR_NESTING_DEPTH)}}calcHeight(e,t=!1){if(!t&&this.height!==null&&this.height.has(e))return this.height.get(e);let n=1;for(let s of e.subs){let i=this.calcHeight(s);n<1+i&&(n=1+i)}return this.height===null&&(this.height=new Map),this.height.set(e,n),n}pop(){return this.stack.pop()}popToPseudo(){let e=this.stack.length,t=e;for(;t>0&&!D.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){if(this.numRunes+=e.runes.length,e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&~V.FOLD_CASE))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&~V.FOLD_CASE}else if(e.op===D.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&ee.simpleFold(e.runes[0])===e.runes[2]&&ee.simpleFold(e.runes[2])===e.runes[0]||e.op===D.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&ee.simpleFold(e.runes[0])===e.runes[1]&&ee.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|V.FOLD_CASE))return null;e.op=D.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|V.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==D.Op.LITERAL||i.op!==D.Op.LITERAL||(s.flags&V.FOLD_CASE)!==(i.flags&V.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let a=0;a<s.runes.length;a++)i.runes.push(s.runes[a]);return e>=0?(s.runes=[e],s.flags=t,!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){let n=this.newRegexp(D.Op.LITERAL);return n.flags=t,(t&V.FOLD_CASE)!==0&&(e=J.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){let t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}repeat(e,t,n,s,i,a){let o=this.flags;if((o&V.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),o^=V.NON_GREEDY),a!==-1))throw new Ne(J.ERR_INVALID_REPEAT_OP,i.from(a));let c=this.stack.length;if(c===0)throw new Ne(J.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[c-1];if(D.isPseudoOp(l.op))throw new Ne(J.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let B=this.newRegexp(e);if(B.min=t,B.max=n,B.flags=o,B.subs=[l],this.stack[c-1]=B,this.checkLimits(B),e===D.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(B,1e3))throw new Ne(J.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){if(e.op===D.Op.REPEAT){let n=e.max;if(n===0)return!0;if(n<0&&(n=e.min),n>t)return!1;n>0&&(t=Math.trunc(t/n))}for(let n of e.subs)if(!this.repeatIsValid(n,t))return!1;return!0}concat(){this.maybeConcat(-1,0);let e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(D.Op.EMPTY_MATCH)):this.push(this.collapse(e,D.Op.CONCAT))}alternate(){let e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(D.Op.NO_MATCH)):this.push(this.collapse(e,D.Op.ALTERNATE))}cleanAlt(e){e.op===D.Op.CHAR_CLASS&&(e.runes=new Ks(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===ee.MAX_RUNE?(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===M.CODES[`
`]-1&&e.runes[2]===M.CODES[`
`]+1&&e.runes[3]===ee.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=D.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];let n=0;for(let o of e)n+=o.op===t?o.subs.length:1;let s=new Array(n).fill(null),i=0;for(let o of e)if(o.op===t){for(let c=0;c<o.subs.length;c++)s[i++]=o.subs[c];this.reuse(o)}else s[i++]=o;let a=this.newRegexp(t);if(a.subs=s,t===D.Op.ALTERNATE&&(a.subs=this.factor(a.subs),a.subs.length===1)){let o=a;a=a.subs[0],this.reuse(o)}return a}factor(e){if(e.length<2)return e;let t=0,n=e.length,s=0,i=null,a=0,o=0,c=0;for(let B=0;B<=n;B++){let d=null,p=0,C=0;if(B<n){let _=e[t+B];if(_.op===D.Op.CONCAT&&_.subs.length>0&&(_=_.subs[0]),_.op===D.Op.LITERAL&&(d=_.runes,p=_.runes.length,C=_.flags&V.FOLD_CASE),C===o){let v=0;for(;v<a&&v<p&&i[v]===d[v];)v++;if(v>0){a=v;continue}}}if(B!==c)if(B===c+1)e[s++]=e[t+c];else{let _=this.newRegexp(D.Op.LITERAL);_.flags=o,_.runes=i.slice(0,a);for(let j=c;j<B;j++)e[t+j]=this.removeLeadingString(e[t+j],a),this.checkLimits(e[t+j]);let v=this.collapse(e.slice(t+c,t+B),D.Op.ALTERNATE),x=this.newRegexp(D.Op.CONCAT);x.subs=[_,v],e[s++]=x}c=B,i=d,a=p,o=C}n=s,t=0,c=0,s=0;let l=null;for(let B=0;B<=n;B++){let d=null;if(!(B<n&&(d=J.leadingRegexp(e[t+B]),l!==null&&l.equals(d)&&(J.isCharClass(l)||l.op===D.Op.REPEAT&&l.min===l.max&&J.isCharClass(l.subs[0]))))){if(B!==c)if(B===c+1)e[s++]=e[t+c];else{let p=l;for(let v=c;v<B;v++){let x=v!==c;e[t+v]=this.removeLeadingRegexp(e[t+v],x),this.checkLimits(e[t+v])}let C=this.collapse(e.slice(t+c,t+B),D.Op.ALTERNATE),_=this.newRegexp(D.Op.CONCAT);_.subs=[p,C],e[s++]=_}c=B,l=d}}n=s,t=0,c=0,s=0;for(let B=0;B<=n;B++)if(!(B<n&&J.isCharClass(e[t+B]))){if(B!==c)if(B===c+1)e[s++]=e[t+c];else{let d=c;for(let C=c+1;C<B;C++){let _=e[t+d],v=e[t+C];(_.op<v.op||_.op===v.op&&(_.runes!==null?_.runes.length:0)<(v.runes!==null?v.runes.length:0))&&(d=C)}let p=e[t+c];e[t+c]=e[t+d],e[t+d]=p;for(let C=c+1;C<B;C++)J.mergeCharClass(e[t+c],e[t+C]),this.reuse(e[t+C]);this.cleanAlt(e[t+c]),e[s++]=e[t+c]}B<n&&(e[s++]=e[t+B]),c=B+1}n=s,t=0,c=0,s=0;for(let B=0;B<n;++B)B+1<n&&e[t+B].op===D.Op.EMPTY_MATCH&&e[t+B+1].op===D.Op.EMPTY_MATCH||(e[s++]=e[t+B]);return n=s,t=0,e.slice(t,n)}removeLeadingString(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){let n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===D.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 2:{let s=e;e=e.subs[1],this.reuse(s);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===D.Op.LITERAL&&(e.runes=e.runes.slice(t,e.runes.length),e.runes.length===0&&(e.op=D.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===D.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=D.Op.EMPTY_MATCH,e.subs=D.emptySubs();break;case 1:{let n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(D.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&V.LITERAL)!==0)return J.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1,s=new F0(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case M.CODES["("]:if((this.flags&V.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&V.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.op(D.Op.LEFT_PAREN).cap=++this.numCap,s.skip(1);break;case M.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case M.CODES[")"]:this.parseRightParen(),s.skip(1);break;case M.CODES["^"]:(this.flags&V.ONE_LINE)!==0?this.op(D.Op.BEGIN_TEXT):this.op(D.Op.BEGIN_LINE),s.skip(1);break;case M.CODES.$:(this.flags&V.ONE_LINE)!==0?this.op(D.Op.END_TEXT).flags|=V.WAS_DOLLAR:this.op(D.Op.END_LINE),s.skip(1);break;case M.CODES["."]:(this.flags&V.DOT_NL)!==0?this.op(D.Op.ANY_CHAR):this.op(D.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case M.CODES["["]:this.parseClass(s);break;case M.CODES["*"]:case M.CODES["+"]:case M.CODES["?"]:{i=s.pos();let a=null;switch(s.pop()){case M.CODES["*"]:a=D.Op.STAR;break;case M.CODES["+"]:a=D.Op.PLUS;break;case M.CODES["?"]:a=D.Op.QUEST}this.repeat(a,t,n,i,s,e);break}case M.CODES["{"]:{let a=s.pos(),o=J.parseRepeat(s);if(o<0){s.rewindTo(a),this.literal(s.pop());break}i=a,t=o>>16,n=(o&ee.MAX_BMP)<<16>>16,this.repeat(D.Op.REPEAT,t,n,i,s,e);break}case M.CODES["\\"]:{let a=s.pos();if(s.skip(1),(this.flags&V.PERL_X)!==0&&s.more())switch(s.pop()){case M.CODES.A:this.op(D.Op.BEGIN_TEXT);break e;case M.CODES.b:this.op(D.Op.WORD_BOUNDARY);break e;case M.CODES.B:this.op(D.Op.NO_WORD_BOUNDARY);break e;case M.CODES.C:throw new Ne(J.ERR_INVALID_ESCAPE,"\\C");case M.CODES.Q:{let l=s.rest(),B=l.indexOf("\\E");B>=0?(l=l.substring(0,B),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let p=l.codePointAt(d);this.literal(p),d+=Q.charCount(p)}break e}case M.CODES.z:this.op(D.Op.END_TEXT);break e;default:s.rewindTo(a)}else s.rewindTo(a);let o=this.newRegexp(D.Op.CHAR_CLASS);if(o.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Ks;if(this.parseUnicodeClass(s,l)){o.runes=l.toArray(),this.push(o);break e}}let c=new Ks;if(this.parsePerlClassEscape(s,c)){o.runes=c.toArray(),this.push(o);break e}s.rewindTo(a),this.reuse(o),this.literal(J.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Ne(J.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){let t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let o=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new Ne(J.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(o,c);if(e.skipString(l),e.skip(o+1),!J.isValidCaptureName(l))throw new Ne(J.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));let B=this.op(D.Op.LEFT_PAREN);if(B.cap=++this.numCap,this.namedGroups[l])throw new Ne(J.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,B.name=l;return}e.skip(2);let s=this.flags,i=1,a=!1;e:for(;e.more();){let o=e.pop();switch(o){case M.CODES.i:s|=V.FOLD_CASE,a=!0;break;case M.CODES.m:s&=~V.ONE_LINE,a=!0;break;case M.CODES.s:s|=V.DOT_NL,a=!0;break;case M.CODES.U:s|=V.NON_GREEDY,a=!0;break;case M.CODES["-"]:if(i<0)break e;i=-1,s=~s,a=!1;break;case M.CODES[":"]:case M.CODES[")"]:if(i<0){if(!a)break e;s=~s}o===M.CODES[":"]&&this.op(D.Op.LEFT_PAREN),this.flags=s;return;default:break e}}throw new Ne(J.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){let e=this.newRegexp(D.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=++this.nlb,this.push(e)}parseNegLookBehind(){let e=this.newRegexp(D.Op.LEFT_PAREN);return e.flags=this.flags,e.lb=-++this.nlb,this.push(e)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(D.Op.VERTICAL_BAR)}swapVerticalBar(){let e=this.stack.length;if(e>=3&&this.stack[e-2].op===D.Op.VERTICAL_BAR&&J.isCharClass(this.stack[e-1])&&J.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){let s=n;n=t,t=s,this.stack[e-3]=n}return J.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){let t=this.stack[e-1],n=this.stack[e-2];if(n.op===D.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Ne(J.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let e=this.pop(),t=this.pop();if(t.op!==D.Op.LEFT_PAREN)throw new Ne(J.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=t.flags,t.lb!==0){if(J.hasCapture(e))throw new Ne(J.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=D.Op.PLB:t.op=D.Op.NLB,t.subs=[e],this.push(t);return}t.cap===0?this.push(e):(t.op=D.Op.CAPTURE,t.subs=[e],this.push(t))}parsePerlClassEscape(e,t){let n=e.pos();if((this.flags&V.PERL_X)===0||!e.more()||e.pop()!==M.CODES["\\"]||!e.more())return!1;e.pop();let s=e.from(n),i=qI.has(s)?qI.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&V.FOLD_CASE)!==0),!0)}parseNamedClass(e,t){let n=e.rest(),s=n.indexOf(":]");if(s<0)return!1;let i=n.substring(0,s+2);e.skipString(i);let a=sD.has(i)?sD.get(i):null;if(a===null)throw new Ne(J.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(a,(this.flags&V.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){let n=e.pos();if((this.flags&V.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===M.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Ne(J.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let a;if(i!==M.CODES["{"])a=Q.runeToString(i);else{let B=e.rest(),d=B.indexOf("}");if(d<0)throw e.rewindTo(n),new Ne(J.ERR_INVALID_CHAR_RANGE,e.rest());a=B.substring(0,d),e.skipString(a),e.skip(1)}a.length!==0&&a.codePointAt(0)===M.CODES["^"]&&(s=0-s,a=a.substring(1));let o=J.unicodeTable(a);if(o===null)throw new Ne(J.ERR_INVALID_CHAR_RANGE,e.from(n));o.sign<0&&(s=0-s);let c=o.tab,l=o.fold;if((this.flags&V.FOLD_CASE)===0||l===null)t.appendTableWithSign(c,s);else{let B=new Ks().appendTable(c).appendTable(l).cleanClass().toArray();t.appendClassWithSign(Array.from(B),s)}return!0}parseClass(e){let t=e.pos();e.skip(1);let n=this.newRegexp(D.Op.CHAR_CLASS);n.flags=this.flags;let s=new Ks,i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&V.CLASS_NL)===0&&s.appendRange(M.CODES[`
`],M.CODES[`
`]));let a=!0;for(;!e.more()||e.peek()!==M.CODES["]"]||a;){if(e.more()&&e.lookingAt("-")&&(this.flags&V.PERL_X)===0&&!a){let B=e.rest();if(B==="-"||!B.startsWith("-]"))throw e.rewindTo(t),new Ne(J.ERR_INVALID_CHAR_RANGE,e.rest())}a=!1;let o=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(o)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(o);let c=J.parseClassChar(e,t),l=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(l=J.parseClassChar(e,t),l<c)throw new Ne(J.ERR_INVALID_CHAR_RANGE,e.from(o))}(this.flags&V.FOLD_CASE)===0?s.appendRange(c,l):s.appendFoldedRange(c,l)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},H(J,"ERR_INTERNAL_ERROR","regexp/syntax: internal error"),H(J,"ERR_INVALID_CHAR_RANGE","invalid character class range"),H(J,"ERR_INVALID_ESCAPE","invalid escape sequence"),H(J,"ERR_INVALID_NAMED_CAPTURE","invalid named capture"),H(J,"ERR_INVALID_PERL_OP","invalid or unsupported Perl syntax"),H(J,"ERR_INVALID_REPEAT_OP","invalid nested repetition operator"),H(J,"ERR_INVALID_REPEAT_SIZE","invalid repeat count"),H(J,"ERR_MISSING_BRACKET","missing closing ]"),H(J,"ERR_MISSING_PAREN","missing closing )"),H(J,"ERR_MISSING_REPEAT_ARGUMENT","missing argument to repetition operator"),H(J,"ERR_TRAILING_BACKSLASH","trailing backslash at end of expression"),H(J,"ERR_DUPLICATE_NAMED_CAPTURE","duplicate capture group name"),H(J,"ERR_UNEXPECTED_PAREN","unexpected )"),H(J,"ERR_NESTING_DEPTH","expression nests too deeply"),H(J,"ERR_LARGE","expression too large"),H(J,"ERR_INVALID_CAPTURE_IN_LOOKBEHIND","invalid capture in lookbehind"),H(J,"MAX_HEIGHT",1e3),H(J,"MAX_SIZE",1398101),H(J,"MAX_RUNES",33554432),H(J,"ANY_TABLE",new m(new Uint32Array([0,ee.MAX_RUNE,1]))),H(J,"ASCII_TABLE",new m(new Uint32Array([0,127,1]))),H(J,"ASCII_FOLD_TABLE",new m(new Uint32Array([0,127,1,383,383,1,8490,8490,1]))),J),L0=class Js{static initTest(e){let t=Js.compile(e),n=new Js(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return Js.compileImpl(e,V.PERL,!1)}static compilePOSIX(e){return Js.compileImpl(e,V.POSIX,!0)}static compileImpl(e,t,n){let s=nc.parse(e,t),i=s.maxCap(),a=s.namedGroups;s=gD.simplify(s);let o=P0.build(s),c=pD.compileRegexp(s),l=new Js(e,c,i,n);l.prefilter=o.type===le.Type.NONE?null:o;let[B,d]=c.prefix();return l.prefixComplete=B,l.prefix=d,l.prefixUTF8=Q.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=a,l}static match(e,t){return Js.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=kI.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new xp(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return null;let i=-1,a=-1,o=e.prefixLength(this);if(n===V.UNANCHORED){let c=e.index(this,t);if(c<0)return null;i=t+c,a=i+o}else if(n===V.ANCHOR_BOTH){if(e.endPos()!==o||e.index(this,0)!==0)return null;i=0,a=o}else if(n===V.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,a=o}if(i<0)return null;if(s>0){let c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=a,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new _0(this.prog):null}executeEngine(e,t,n,s,i=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===V.UNANCHORED&&!this.prefilter.eval(e,t))return null;if(this.onepass!==null)return kI.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=Pl.maxBitStateLen(this.prog)?Pl.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){let a=this.dfa.match(e,t,n);if(a!==null)return a?[]:null;if(e.endPos()<=Pl.maxBitStateLen(this.prog))return Pl.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let a=this.get();a||(a=BD.fromRE2(this)),a.init(s);let o=a.match(e,t,n,i)?a.submatches():null;return this.put(a),o}match(e){return this.executeEngine(be.fromUTF16(e),0,V.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,a=null){return e instanceof $s||(Q.isByteArray(e)?e=zs.utf8(e):e=zs.utf16(e)),this.matchMachineInput(e,t,n,s,i,a)}matchMachineInput(e,t,n,s,i,a=null){if(t>n)return[!1,null];let o=e.isUTF16Encoding()?be.fromUTF16(e.asCharSequence(),0,n):be.fromUTF8(e.asBytes(),0,n),c=this.executeEngine(o,t,s,2*i,a);return c===null?[!1,null]:[!0,c]}matchUTF8(e){return this.executeEngine(be.fromUTF8(e),0,V.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,a="",o=be.fromUTF16(e),c=this.createLookbehindState(),l=0;for(;i<=e.length;){let B=this.executeEngine(o,i,V.UNANCHORED,2,c);if(B===null||B.length===0)break;a+=e.substring(s,B[0]),(B[1]>s||B[0]===0)&&(a+=t(e.substring(B[0],B[1])),l++),s=B[1];let d=o.step(i)&7;if(i+d>B[1]?i+=d:i+1>B[1]?i++:i=B[1],l>=n)break}return a+=e.substring(s),a}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[],i=e.endPos();t<0&&(t=i+1);let a=0,o=0,c=-1,l=this.createLookbehindState();for(;o<t&&a<=i;){let B=this.executeEngine(e,a,V.UNANCHORED,this.prog.numCap,l);if(B===null||B.length===0)break;let d=!0;if(B[1]===a){B[0]===c&&(d=!1);let p=e.step(a);p<0?a=i+1:a+=p&7}else a=B[1];c=B[1],d&&(s.push(n(this.pad(B))),o++)}return s}findUTF8(e){let t=this.executeEngine(be.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){let t=this.executeEngine(be.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){let t=this.executeEngine(be.fromUTF16(e),0,V.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(be.fromUTF16(e),0,V.UNANCHORED,2)}findUTF8Submatch(e){let t=this.executeEngine(be.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(be.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap))}findSubmatch(e){let t=this.executeEngine(be.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(be.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){let n=this.allMatches(be.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){let n=this.allMatches(be.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){let n=this.allMatches(be.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){let n=this.allMatches(be.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){let n=this.allMatches(be.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.slice(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){let n=this.allMatches(be.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){let n=this.allMatches(be.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let a=0;a<i.length;a++)s[2*a]>=0&&(i[a]=e.substring(s[2*a],s[2*a+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){let n=this.allMatches(be.fromUTF16(e),t);return n.length===0?null:n}},bx=(Ut=class{constructor(e=Ut.UNANCHORED,t=0,n=8388608){if(![Ut.UNANCHORED,Ut.ANCHOR_START,Ut.ANCHOR_BOTH].includes(e))throw new cD("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");Q.checkFlags(t),this.anchor=e,this.jsFlags=t,this.maxMem=n;let s=V.PERL;(t&Et.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&Et.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(e){if(this.prog)throw new rc("Cannot add patterns after compile");Q.checkPattern(e);let t=e;(this.jsFlags&Et.CASE_INSENSITIVE)!==0&&(t=`(?i)${t}`),(this.jsFlags&Et.DOTALL)!==0&&(t=`(?s)${t}`),(this.jsFlags&Et.MULTILINE)!==0&&(t=`(?m)${t}`);let n=nc.parse(t,this.re2Flags);return this.regexps.push(gD.simplify(n)),this.regexps.length-1}compile(){if(this.prog)return;let e=pD.compileSet(this.regexps);if(e.numInst()>nc.MAX_SIZE)throw new rc(`${nc.ERR_LARGE}: the set compiles to ${e.numInst()} instructions, more than ${nc.MAX_SIZE}`);this.prog=e,this.dfa=new xp(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1}}match(e){this.prog||this.compile();let t=Q.isByteArray(e)?be.fromUTF8(e):be.fromUTF16(e),n=V.UNANCHORED;this.anchor===Ut.ANCHOR_START?n=V.ANCHOR_START:this.anchor===Ut.ANCHOR_BOTH&&(n=V.ANCHOR_BOTH);let s=this.dfa.matchSet(t,0,n);if(s!==null)return s;let i=BD.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(t,0,n)}},H(Ut,"UNANCHORED",V.UNANCHORED),H(Ut,"ANCHOR_START",V.ANCHOR_START),H(Ut,"ANCHOR_BOTH",V.ANCHOR_BOTH),Ut),x0=class ea{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static translate(e){let t="";if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),e=e.source),typeof e!="string")return e;let n="",s=!1,i=e.length;i===0&&(n="(?:)",s=!0);let a=!1,o=0;for(;o<i;){let l=e[o];if(l==="\\"){if(o+1<i)switch(l=e[o+1],l){case"\\":n+="\\\\",o+=2;continue;case"c":if(o+2<i){let p=e[o+2].charCodeAt(0);if(p>=65&&p<=90||p>=97&&p<=122){let C=p%32;n+="\\x",n+=(C>>4).toString(16).toUpperCase(),n+=(C&15).toString(16).toUpperCase(),o+=3,s=!0;continue}}n+="c",o+=2,s=!0;continue;case"u":if(o+2<i){if(e[o+2]==="{"){let p=o+3,C=!1,_=!1;for(;p<i;){let v=e[p];if(v==="}"){_=!0;break}if(!ea.isHexadecimal(v))break;C=!0,p++}if(_&&C){n+="\\x",o+=2,s=!0;continue}}else if(o+5<i){let p=!0;for(let C=0;C<4;C++)if(!ea.isHexadecimal(e[o+2+C])){p=!1;break}if(p){n+="\\x{"+e.substring(o+2,o+6)+"}",o+=6,s=!0;continue}}}n+="u",o+=2,s=!0;continue;case"x":{let p=!1;if(o+2<i&&e[o+2]==="{"){let C=o+3,_=!1,v=!1;for(;C<i;){let x=e[C];if(x==="}"){v=!0;break}if(!ea.isHexadecimal(x))break;_=!0,C++}v&&_&&(p=!0)}else o+3<i&&ea.isHexadecimal(e[o+2])&&ea.isHexadecimal(e[o+3])&&(p=!0);p?(n+="\\x",o+=2):(n+="x",o+=2,s=!0);continue}case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"s":case"S":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":n+="\\"+l,o+=2;continue;default:{let p=e.codePointAt(o+1);if(p>=48&&p<=57||p>=65&&p<=90||p>=97&&p<=122){let C=Q.charCount(p);n+=e.substring(o+1,o+1+C),o+=C+1,s=!0}else{n+="\\";let C=Q.charCount(p);n+=e.substring(o+1,o+1+C),o+=C+1}continue}}}else if(l==="/"){n+="\\/",o+=1,s=!0;continue}else if(l==="["){if(!a&&e[o+1]==="]"){n+="[^\\x00-\\x{10FFFF}]",o+=2,s=!0;continue}if(!a&&e[o+1]==="^"&&e[o+2]==="]"){n+="[\\x00-\\x{10FFFF}]",o+=3,s=!0;continue}a=!0}else if(l==="]")a=!1;else if(!a&&l==="("&&o+2<i&&e[o+1]==="?"&&e[o+2]==="<"&&o+3<i&&!"=!>)".includes(e[o+3])){n+="(?P<",o+=3,s=!0;continue}let B=e.codePointAt(o),d=Q.charCount(B);n+=e.substring(o,o+d),o+=d}let c=s?n:e;return t.length>0?`(?${t})${c}`:c}},iD=(r,e)=>{let t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t},Ll=(Xe=class{static quote(e){return Q.quoteMeta(e)}static quoteReplacement(e,t=!1){return NI.quoteReplacement(e,t)}static translateRegExp(e){return x0.translate(e)}static compile(e,t=0){Q.checkPattern(e),Q.checkFlags(t);let n=e;(t&Xe.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Xe.DOTALL)!==0&&(n=`(?s)${n}`),(t&Xe.MULTILINE)!==0&&(n=`(?m)${n}`);let s=V.PERL;(t&Xe.DISABLE_UNICODE_GROUPS)!==0&&(s&=~V.UNICODE_GROUPS),(t&Xe.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND);let i=new Xe(e,t);return i.re2Input=L0.compileImpl(n,s,(t&Xe.LONGEST_MATCH)!==0),i}static matches(e,t){return Xe.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Xe(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return Q.isByteArray(e)&&(e=zs.utf8(e)),new NI(this,e)}test(e){return Q.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){let t=Q.isByteArray(e)?be.fromUTF8(e):be.fromUTF16(e);return this.re2Input.executeEngine(t,0,V.ANCHOR_BOTH,0)!==null}exec(e){let t=this.matcher(e);return t.find()?iD(t,e):null}split(e,t=0){let n=this.matcher(e),s=[],i=0,a=0;for(;n.find();){if(a===0&&n.end()===0){a=n.end();continue}if(t>0&&s.length===t-1)break;if(a===n.start()){if(t===0){i+=1,a=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.start())),a=n.end()}if(t===0&&a!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(a,n.inputLength()))}return(t!==0||s.length===0&&!(a===n.inputLength()&&a>0))&&s.push(n.substring(a,n.inputLength())),s}*matchAll(e){let t=this.matcher(e);for(;t.find();)yield iD(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}},H(Xe,"CASE_INSENSITIVE",Et.CASE_INSENSITIVE),H(Xe,"DOTALL",Et.DOTALL),H(Xe,"MULTILINE",Et.MULTILINE),H(Xe,"DISABLE_UNICODE_GROUPS",Et.DISABLE_UNICODE_GROUPS),H(Xe,"LONGEST_MATCH",Et.LONGEST_MATCH),H(Xe,"LOOKBEHINDS",Et.LOOKBEHINDS),Xe)});function DT(r){Ha=r}function ca(){return ns.logLevel}function tE(r){ns.setLogLevel(r)}function U(r,...e){if(ns.logLevel<=he.DEBUG){let t=e.map(nE);ns.debug(`Firestore (${Ha}): ${r}`,...t)}}function Je(r,...e){if(ns.logLevel<=he.ERROR){let t=e.map(nE);ns.error(`Firestore (${Ha}): ${r}`,...t)}}function gt(r,...e){if(ns.logLevel<=he.WARN){let t=e.map(nE);ns.warn(`Firestore (${Ha}): ${r}`,...t)}}function nE(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}function Y(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,TT(r,n,t)}function TT(r,e,t){let n=`FIRESTORE (${Ha}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw Je(n),new Error(n)}function K(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||TT(e,s,n)}function rE(r,e){r||Y(57014,e)}function X(r,e){return r}function k0(r){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}function ae(r,e){return r<e?-1:r>e?1:0}function zp(r,e){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++){let s=r.charAt(n),i=e.charAt(n);if(s!==i)return Vp(s)===Vp(i)?ae(s,i):Vp(s)?1:-1}return ae(r.length,e.length)}function Vp(r){let e=r.charCodeAt(0);return e>=V0&&e<=M0}function ga(r,e,t){return r.length===e.length&&r.every(((n,s)=>t(n,e[s])))}function AT(r){return r+"\0"}function ta(r){return r.hasNext()?r.getNext():void 0}function Zl(r){let e=0;for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Cs(r,e){for(let t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function vT(r,e){let t=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function bT(r){for(let e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function sE(r,e,t){if(!t)throw new G(O.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function uh(r,e,t,n){if(e===!0&&n===!0)throw new G(O.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function mD(r){if(!W.isDocumentKey(r))throw new G(O.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function ED(r){if(W.isDocumentKey(r))throw new G(O.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Zc(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function eu(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":Y(12329,{type:typeof r})}function me(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new G(O.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=eu(r);throw new G(O.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function iE(r,e){if(e<=0)throw new G(O.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}function rt(r,e){let t={typeString:r};return e&&(t.value=e),t}function tu(r,e){if(!Zc(r))throw new G(O.INVALID_ARGUMENT,"JSON must be an object");let t;for(let n in e)if(e[n]){let s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0;if(!(n in r)){t=`JSON missing required field: '${n}'`;break}let a=r[n];if(s&&typeof a!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new G(O.INVALID_ARGUMENT,t);return!0}function aE(){return typeof atob<"u"}function dr(r){if(K(!!r,39018),typeof r=="string"){let e=0,t=U0.exec(r);if(K(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:Oe(r.seconds),nanos:Oe(r.nanos)}}function Oe(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function fr(r){return typeof r=="string"?Me.fromBase64String(r):Me.fromUint8Array(r)}function qa(r){return(r?.mapValue?.fields||{})[ST]?.stringValue===RT}function nu(r){let e=r.mapValue.fields[PT];return qa(e)?nu(e):e}function Ca(r){let e=dr(r.mapValue.fields[NT].timestampValue);return new Te(e.seconds,e.nanos)}function OT(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new G(O.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new pr(r.options.projectId,e)}function ru(r){return r==null}function ma(r){return r===0&&1/r==-1/0}function FT(r){return typeof r=="number"&&Number.isInteger(r)&&!ma(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function H0(r){return typeof r=="string"}function it(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?qa(r)?4:xT(r)?9007199254740991:pi(r)?10:11:Y(28295,{value:r})}function cn(r,e,t){if(r===e)return!0;let n=it(r);if(n!==it(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return Ca(r).isEqual(Ca(e));case 3:return(function(i,a){if(typeof i.timestampValue=="string"&&typeof a.timestampValue=="string"&&i.timestampValue.length===a.timestampValue.length)return i.timestampValue===a.timestampValue;let o=dr(i.timestampValue),c=dr(a.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(r,e);case 5:return r.stringValue===e.stringValue;case 6:return(function(i,a){return fr(i.bytesValue).isEqual(fr(a.bytesValue))})(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return(function(i,a){return Oe(i.geoPointValue.latitude)===Oe(a.geoPointValue.latitude)&&Oe(i.geoPointValue.longitude)===Oe(a.geoPointValue.longitude)})(r,e);case 2:return(function(i,a,o){if("integerValue"in i&&"integerValue"in a)return Oe(i.integerValue)===Oe(a.integerValue);let c,l;if("doubleValue"in i&&"doubleValue"in a)c=Oe(i.doubleValue),l=Oe(a.doubleValue);else{if(!o?.i)return!1;c=Oe(i.integerValue??i.doubleValue),l=Oe(a.integerValue??a.doubleValue)}return c===l?!!o?.o||ma(c)===ma(l):!!(o===void 0||o.u)&&isNaN(c)&&isNaN(l)})(r,e,t);case 9:return ga(r.arrayValue.values||[],e.arrayValue.values||[],((s,i)=>cn(s,i,t)));case 10:case 11:return(function(i,a,o){let c=i.mapValue.fields||{},l=a.mapValue.fields||{};if(Zl(c)!==Zl(l))return!1;for(let B in c)if(c.hasOwnProperty(B)&&(l[B]===void 0||!cn(c[B],l[B],o)))return!1;return!0})(r,e,t);default:return Y(52216,{left:r})}}function wc(r,e){return(r.values||[]).find((t=>cn(t,e)))!==void 0}function At(r,e){if(r===e)return 0;let t=it(r),n=it(e);if(t!==n)return ae(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return ae(r.booleanValue,e.booleanValue);case 2:return(function(i,a){let o=Oe(i.integerValue||i.doubleValue),c=Oe(a.integerValue||a.doubleValue);return o<c?-1:o>c?1:o===c?0:isNaN(o)?isNaN(c)?0:-1:1})(r,e);case 3:return wD(r.timestampValue,e.timestampValue);case 4:return wD(Ca(r),Ca(e));case 5:return zp(r.stringValue,e.stringValue);case 6:return(function(i,a){let o=fr(i),c=fr(a);return o.compareTo(c)})(r.bytesValue,e.bytesValue);case 7:return(function(i,a){let o=i.split("/"),c=a.split("/");for(let l=0;l<o.length&&l<c.length;l++){let B=ae(o[l],c[l]);if(B!==0)return B}return ae(o.length,c.length)})(r.referenceValue,e.referenceValue);case 8:return(function(i,a){let o=ae(Oe(i.latitude),Oe(a.latitude));return o!==0?o:ae(Oe(i.longitude),Oe(a.longitude))})(r.geoPointValue,e.geoPointValue);case 9:return ID(r.arrayValue,e.arrayValue);case 10:return(function(i,a){let o=i.fields||{},c=a.fields||{},l=o[fi]?.arrayValue,B=c[fi]?.arrayValue,d=ae(l?.values?.length||0,B?.values?.length||0);return d!==0?d:ID(l,B)})(r.mapValue,e.mapValue);case 11:return(function(i,a){if(i===Zr.mapValue&&a===Zr.mapValue)return 0;if(i===Zr.mapValue)return 1;if(a===Zr.mapValue)return-1;let o=i.fields||{},c=Object.keys(o),l=a.fields||{},B=Object.keys(l);c.sort(),B.sort();for(let d=0;d<c.length&&d<B.length;++d){let p=zp(c[d],B[d]);if(p!==0)return p;let C=At(o[c[d]],l[B[d]]);if(C!==0)return C}return ae(c.length,B.length)})(r.mapValue,e.mapValue);default:throw Y(23264,{l:t})}}function wD(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return ae(r,e);let t=dr(r),n=dr(e),s=ae(t.seconds,n.seconds);return s!==0?s:ae(t.nanos,n.nanos)}function ID(r,e){let t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){let i=At(t[s],n[s]);if(i!==void 0&&i!==0)return i}return ae(t.length,n.length)}function Ea(r){return $p(r)}function $p(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){let n=dr(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return fr(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return W.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(let i of t.values||[])s?s=!1:n+=",",n+=$p(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){let n=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of n)i?i=!1:s+=",",s+=`${a}:${$p(t.fields[a])}`;return s+"}"})(r.mapValue):Y(61005,{value:r})}function ql(r){switch(it(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=nu(r);return e?16+ql(e):16;case 5:return 2*r.stringValue.length;case 6:return fr(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return(function(n){return(n.values||[]).reduce(((s,i)=>s+ql(i)),0)})(r.arrayValue);case 10:case 11:return(function(n){let s=0;return Cs(n.fields,((i,a)=>{s+=i.length+ql(a)})),s})(r.mapValue);default:throw Y(13486,{value:r})}}function ms(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Mn(r){return!!r&&"integerValue"in r}function si(r){return!!r&&"doubleValue"in r}function rs(r){return Mn(r)||si(r)}function ss(r){return!!r&&"arrayValue"in r}function Zt(r){return!!r&&"nullValue"in r}function Kt(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function ci(r){return!!r&&"mapValue"in r}function pi(r){return(r?.mapValue?.fields||{})[oE]?.stringValue===cE}function Yp(r){return(r?.mapValue?.fields||{})[fi]?.arrayValue}function hc(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let e={mapValue:{fields:{}}};return Cs(r.mapValue.fields,((t,n)=>e.mapValue.fields[t]=hc(n))),e}if(r.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=hc(r.arrayValue.values[t]);return e}return{...r}}function xT(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===LT}function q0(r){return"nullValue"in r?qn:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?ms(pr.empty(),W.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?pi(r)?kT:{mapValue:{}}:Y(35942,{value:r})}function j0(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?ms(pr.empty(),W.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?kT:"mapValue"in r?pi(r)?{mapValue:{}}:Zr:Y(61959,{value:r})}function DD(r,e){let t=At(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function TD(r,e){let t=At(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}function VT(r){let e=[];return Cs(r.fields,((t,n)=>{let s=new je([t]);if(ci(n)){let i=VT(n.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)})),new Xt(e)}function lh(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ma(e)?"-0":e}}function uE(r){return{integerValue:""+r}}function Bh(r,e,t){return FT(e)?uE(e):lh(r,e)}function K0(r,e,t){return r instanceof is?(function(s,i){let a={fields:{[ST]:{stringValue:RT},[NT]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&qa(i)&&(i=nu(i)),i&&(a.fields[PT]=i),{mapValue:a}})(t,e):r instanceof gr?GT(r,e):r instanceof Cr?UT(r,e):r instanceof mr?(function(s,i){let a=MT(s,i),o=tB(a)+tB(s.h);return Mn(a)&&Mn(s.h)?uE(o):lh(s.serializer,o)})(r,e):r instanceof gi?(function(s,i){return AD(s,i,Math.min)})(r,e):r instanceof Ci?(function(s,i){return AD(s,i,Math.max)})(r,e):void 0}function J0(r,e,t){return r instanceof gr?GT(r,e):r instanceof Cr?UT(r,e):t}function MT(r,e){return r instanceof mr?rs(e)?e:{integerValue:0}:null}function GT(r,e){let t=HT(e);for(let n of r.elements)t.some((s=>cn(s,n)))||t.push(n);return{arrayValue:{values:t}}}function UT(r,e){let t=HT(e);for(let n of r.elements)t=t.filter((s=>!cn(s,n)));return{arrayValue:{values:t}}}function AD(r,e,t){if(!rs(e))return r.h;let n=t(tB(e),tB(r.h));return Mn(e)&&Mn(r.h)?uE(n):lh(r.serializer,n)}function tB(r){return Oe(r.integerValue||r.doubleValue)}function HT(r){return ss(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}function z0(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof gr&&s instanceof gr||n instanceof Cr&&s instanceof Cr?ga(n.elements,s.elements,cn):n instanceof mr&&s instanceof mr||n instanceof gi&&s instanceof gi||n instanceof Ci&&s instanceof Ci?cn(n.h,s.h):n instanceof is&&s instanceof is})(r.transform,e.transform)}function jl(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}function qT(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Er(r.key,Ue.none()):new as(r.key,r.data,Ue.none());{let t=r.data,n=ft.empty(),s=new Ae(je.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?n.delete(i):n.set(i,a),s=s.add(i)}return new In(r.key,n,new Xt(s.toArray()),Ue.none())}}function W0(r,e,t){r instanceof as?(function(s,i,a){let o=s.value.clone(),c=bD(s.fieldTransforms,i,a.transformResults);o.setAll(c),i.convertToFoundDocument(a.version,o).setHasCommittedMutations()})(r,e,t):r instanceof In?(function(s,i,a){if(!jl(s.precondition,i))return void i.convertToUnknownDocument(a.version);let o=bD(s.fieldTransforms,i,a.transformResults),c=i.data;c.setAll(jT(s)),c.setAll(o),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function dc(r,e,t,n){return r instanceof as?(function(i,a,o,c){if(!jl(i.precondition,a))return o;let l=i.value.clone(),B=RD(i.fieldTransforms,c,a);return l.setAll(B),a.convertToFoundDocument(a.version,l).setHasLocalMutations(),null})(r,e,t,n):r instanceof In?(function(i,a,o,c){if(!jl(i.precondition,a))return o;let l=RD(i.fieldTransforms,c,a),B=a.data;return B.setAll(jT(i)),B.setAll(l),a.convertToFoundDocument(a.version,B).setHasLocalMutations(),o===null?null:o.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((d=>d.field)))})(r,e,t,n):(function(i,a,o){return jl(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):o})(r,e,t)}function Q0(r,e){let t=null;for(let n of r.fieldTransforms){let s=e.data.field(n.field),i=MT(n.transform,s||null);i!=null&&(t===null&&(t=ft.empty()),t.set(n.field,i))}return t||null}function vD(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&ga(n,s,((i,a)=>z0(i,a)))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}function jT(r){let e=new Map;return r.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let n=r.data.field(t);e.set(t,n)}})),e}function bD(r,e,t){let n=new Map;K(r.length===t.length,32656,{T:t.length,P:r.length});for(let s=0;s<t.length;s++){let i=r[s],a=i.transform,o=e.data.field(i.field);n.set(i.field,J0(a,o,t[s]))}return n}function RD(r,e,t){let n=new Map;for(let s of r){let i=s.transform,a=t.data.field(s.field);n.set(s.field,K0(i,a,e))}return n}function SD(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){let i=e[s],a=r.position[s];if(i.field.isKeyField()?n=W.comparator(W.fromName(a.referenceValue),t.key):n=At(a,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function PD(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!cn(r.position[t],e.position[t]))return!1;return!0}function wa(r){return r.op==="and"}function Zp(r){return r.op==="or"}function lE(r){return KT(r)&&wa(r)}function KT(r){for(let e of r.filters)if(e instanceof De)return!1;return!0}function eg(r){if(r instanceof de)return r.field.canonicalString()+r.op.toString()+Ea(r.value);if(lE(r))return r.filters.map((e=>eg(e))).join(",");{let e=r.filters.map((t=>eg(t))).join(",");return`${r.op}(${e})`}}function JT(r,e){return r instanceof de?(function(n,s){return s instanceof de&&n.op===s.op&&n.field.isEqual(s.field)&&cn(n.value,s.value)})(r,e):r instanceof De?(function(n,s){return s instanceof De&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce(((i,a,o)=>i&&JT(a,s.filters[o])),!0):!1})(r,e):void Y(19439)}function zT(r,e){let t=r.filters.concat(e);return De.create(t,r.op)}function WT(r){return r instanceof de?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ea(t.value)}`})(r):r instanceof De?(function(t){return t.op.toString()+" {"+t.getFilters().map(WT).join(" ,")+"}"})(r):"Filter"}function QT(r,e){return(e.arrayValue?.values||[]).map((t=>W.fromName(t.referenceValue)))}function $0(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}function og(r){return r.fields.find((e=>e.kind===2))}function Ys(r){return r.fields.filter((e=>e.kind!==2))}function $T(r,e){let t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=ne.fromTimestamp(n===1e9?new Te(t+1,0):new Te(t,n));return new un(s,W.empty(),e)}function YT(r){return new un(r.readTime,r.key,Ia)}function BE(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=W.comparator(r.documentKey,e.documentKey),t!==0?t:ae(r.largestBatchId,e.largestBatchId))}function ug(r,e=null,t=[],n=[],s=null,i=null,a=null){return new cg(r,e,t,n,s,i,a)}function sB(r){let e=X(r);if(e.R===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((n=>eg(n))).join(","),t+="|ob:",t+=e.orderBy.map((n=>(function(i){return i.field.canonicalString()+i.dir})(n))).join(","),ru(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((n=>Ea(n))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((n=>Ea(n))).join(",")),e.R=t}return e.R}function hE(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!$0(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!JT(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!PD(r.startAt,e.startAt)&&PD(r.endAt,e.endAt)}function cr(r){return!!r.isCorePipeline}function dE(r){return!!r.path&&W.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function iB(r,e){return r.filters.filter((t=>t instanceof de&&t.field.isEqual(e)))}function ND(r,e,t){let n=qn,s=!0;for(let i of iB(r,e)){let a=qn,o=!0;switch(i.op){case"<":case"<=":a=q0(i.value);break;case"==":case"in":case">=":a=i.value;break;case">":a=i.value,o=!1;break;case"!=":case"not-in":a=qn}DD({value:n,inclusive:s},{value:a,inclusive:o})<0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];DD({value:n,inclusive:s},{value:a,inclusive:t.inclusive})<0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function OD(r,e,t){let n=Zr,s=!0;for(let i of iB(r,e)){let a=Zr,o=!0;switch(i.op){case">=":case">":a=j0(i.value),o=!1;break;case"==":case"in":case"<=":a=i.value;break;case"<":a=i.value,o=!1;break;case"!=":case"not-in":a=Zr}TD({value:n,inclusive:s},{value:a,inclusive:o})>0&&(n=a,s=o)}if(t!==null){for(let i=0;i<r.orderBy.length;++i)if(r.orderBy[i].field.isEqual(e)){let a=t.position[i];TD({value:n,inclusive:s},{value:a,inclusive:t.inclusive})>0&&(n=a,s=t.inclusive);break}}return{value:n,inclusive:s}}function XT(r,e,t,n,s,i,a,o){return new Tn(r,e,t,n,s,i,a,o)}function Ri(r){return new Tn(r)}function FD(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function Y0(r){return W.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function hh(r){return r.collectionGroup!==null}function li(r){let e=X(r);if(e.A===null){e.A=[];let t=new Set;for(let i of e.explicitOrderBy)e.A.push(i),t.add(i.field.canonicalString());let n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let o=new Ae(je.comparator);return a.filters.forEach((c=>{c.getFlattenedFilters().forEach((l=>{l.isInequality()&&(o=o.add(l.field))}))})),o})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.A.push(new os(i,n))})),t.has(je.keyField().canonicalString())||e.A.push(new os(je.keyField(),n))}return e.A}function Ot(r){let e=X(r);return e.V||(e.V=X0(e,li(r))),e.V}function X0(r,e){if(r.limitType==="F")return ug(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map((s=>{let i=s.dir==="desc"?"asc":"desc";return new os(s.field,i)}));let t=r.endAt?new Dn(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Dn(r.startAt.position,r.startAt.inclusive):null;return ug(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function dh(r,e){let t=r.filters.concat([e]);return new Tn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function ZT(r,e){let t=r.explicitOrderBy.concat([e]);return new Tn(r.path,r.collectionGroup,t,r.filters.slice(),r.limit,r.limitType,r.startAt,r.endAt)}function Tc(r,e,t){return new Tn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function eA(r,e){return new Tn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),r.limit,r.limitType,e,r.endAt)}function tA(r,e){return new Tn(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),r.limit,r.limitType,r.startAt,e)}function nA(r,e){return hE(Ot(r),Ot(e))&&r.limitType===e.limitType}function fc(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map((s=>WT(s))).join(", ")}]`),ru(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map((s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s))).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map((s=>Ea(s))).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map((s=>Ea(s))).join(",")),`Target(${n})`})(Ot(r))}; limitType=${r.limitType})`}function fh(r,e){return e.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):W.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(let i of li(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(a,o,c){let l=SD(a,o,c);return a.inclusive?l<=0:l<0})(n.startAt,li(n),s)||n.endAt&&!(function(a,o,c){let l=SD(a,o,c);return a.inclusive?l>=0:l>0})(n.endAt,li(n),s))})(r,e)}function fE(r){return(e,t)=>{let n=!1;for(let s of li(r)){let i=Z0(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function Z0(r,e,t){let n=r.field.isKeyField()?W.comparator(e.key,t.key):(function(i,a,o){let c=a.data.field(i),l=o.data.field(i);return c!==null&&l!==null?At(c,l):Y(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return Y(19790,{direction:r.dir})}}function rA(r){switch(r){case O.OK:return Y(64938);case O.CANCELLED:case O.UNKNOWN:case O.DEADLINE_EXCEEDED:case O.RESOURCE_EXHAUSTED:case O.INTERNAL:case O.UNAVAILABLE:case O.UNAUTHENTICATED:return!1;case O.INVALID_ARGUMENT:case O.NOT_FOUND:case O.ALREADY_EXISTS:case O.PERMISSION_DENIED:case O.FAILED_PRECONDITION:case O.ABORTED:case O.OUT_OF_RANGE:case O.UNIMPLEMENTED:case O.DATA_LOSS:return!0;default:return Y(15467,{code:r})}}function sA(r){if(r===void 0)return Je("GRPC error has no .code"),O.UNKNOWN;switch(r){case Ze.OK:return O.OK;case Ze.CANCELLED:return O.CANCELLED;case Ze.UNKNOWN:return O.UNKNOWN;case Ze.DEADLINE_EXCEEDED:return O.DEADLINE_EXCEEDED;case Ze.RESOURCE_EXHAUSTED:return O.RESOURCE_EXHAUSTED;case Ze.INTERNAL:return O.INTERNAL;case Ze.UNAVAILABLE:return O.UNAVAILABLE;case Ze.UNAUTHENTICATED:return O.UNAUTHENTICATED;case Ze.INVALID_ARGUMENT:return O.INVALID_ARGUMENT;case Ze.NOT_FOUND:return O.NOT_FOUND;case Ze.ALREADY_EXISTS:return O.ALREADY_EXISTS;case Ze.PERMISSION_DENIED:return O.PERMISSION_DENIED;case Ze.FAILED_PRECONDITION:return O.FAILED_PRECONDITION;case Ze.ABORTED:return O.ABORTED;case Ze.OUT_OF_RANGE:return O.OUT_OF_RANGE;case Ze.UNIMPLEMENTED:return O.UNIMPLEMENTED;case Ze.DATA_LOSS:return O.DATA_LOSS;default:return Y(39323,{code:r})}}function nt(){return eO}function Zs(...r){let e=iA;for(let t of r)e=e.insert(t.key,t);return e}function aA(r){let e=iA;return r.forEach(((t,n)=>e=e.insert(t,n.overlayedDocument))),e}function an(){return pc()}function oA(){return pc()}function pc(){return new An((r=>r.toString()),((r,e)=>r.isEqual(e)))}function oe(...r){let e=nO;for(let t of r)e=e.add(t);return e}function pE(){return rO}function cA(){return new TextEncoder}function LD(r){let e=cA().encode(r),t=new Ep;return t.update(e),new Uint8Array(t.digest())}function xD(r){let e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new ar([t,n],0),new ar([s,i],0)]}function xl(){return new Fe(W.comparator)}function kD(){return new Fe(W.comparator)}function fg(r,e){return r.useProto3Json||ru(e)?e:{value:e}}function Bi(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function gE(r){let e=dr(r);return new Te(e.seconds,e.nanos)}function uA(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Kl(r,e){return Bi(r,e.toTimestamp())}function ze(r){return K(!!r,49232),ne.fromTimestamp(gE(r))}function CE(r,e){return pg(r,e).canonicalString()}function pg(r,e){let t=(function(s){return new ce(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function lA(r){let e=ce.fromString(r);return K(yA(e),10190,{key:e.toString()}),e}function Aa(r,e){return CE(r.databaseId,e.path)}function jn(r,e){let t=lA(e);if(t.get(1)!==r.databaseId.projectId)throw new G(O.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new G(O.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new W(dA(t))}function BA(r,e){return CE(r.databaseId,e)}function hA(r){let e=lA(r);return e.length===4?ce.emptyPath():dA(e)}function gg(r){return new ce(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function dA(r){return K(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function VD(r,e,t){return{name:Aa(r,e),fields:t.value.mapValue.fields}}function fA(r,e,t){let n=jn(r,e.name),s=ze(e.updateTime),i=e.createTime?ze(e.createTime):ne.min(),a=new ft({mapValue:{fields:e.fields}}),o=st.newFoundDocument(n,s,i,a);return t&&o.setHasCommittedMutations(),t?o.setHasCommittedMutations():o}function uO(r,e){return"found"in e?(function(n,s){K(!!s.found,43571),s.found.name,s.found.updateTime;let i=jn(n,s.found.name),a=ze(s.found.updateTime),o=s.found.createTime?ze(s.found.createTime):ne.min(),c=new ft({mapValue:{fields:s.found.fields}});return st.newFoundDocument(i,a,o,c)})(r,e):"missing"in e?(function(n,s){K(!!s.missing,3894),K(!!s.readTime,22933);let i=jn(n,s.missing),a=ze(s.readTime);return st.newNoDocument(i,a)})(r,e):Y(7234,{result:e})}function lO(r,e){let t;if("targetChange"in e){e.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:Y(39313,{state:l})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(l,B){return l.useProto3Json?(K(B===void 0||typeof B=="string",58123),Me.fromBase64String(B||"")):(K(B===void 0||B instanceof Buffer||B instanceof Uint8Array,16193),Me.fromUint8Array(B||new Uint8Array))})(r,e.targetChange.resumeToken),a=e.targetChange.cause,o=a&&(function(l){let B=l.code===void 0?O.UNKNOWN:sA(l.code);return new G(B,l.message||"")})(a);t=new oB(n,s,i,o||null)}else if("documentChange"in e){e.documentChange;let n=e.documentChange;n.document,n.document.name,n.document.updateTime;let s=jn(r,n.document.name),i=ze(n.document.updateTime),a=n.document.createTime?ze(n.document.createTime):ne.min(),o=new ft({mapValue:{fields:n.document.fields}}),c=st.newFoundDocument(s,i,a,o),l=n.targetIds||[],B=n.removedTargetIds||[];t=new fa(l,B,c.key,c)}else if("documentDelete"in e){e.documentDelete;let n=e.documentDelete;n.document;let s=jn(r,n.document),i=n.readTime?ze(n.readTime):ne.min(),a=st.newNoDocument(s,i),o=n.removedTargetIds||[];t=new fa([],o,a.key,a)}else if("documentRemove"in e){e.documentRemove;let n=e.documentRemove;n.document;let s=jn(r,n.document),i=n.removedTargetIds||[];t=new fa([],i,s,null)}else{if(!("filter"in e))return Y(11601,{we:e});{e.filter;let n=e.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,a=new lg(s,i),o=n.targetId;t=new aB(o,a)}}return t}function vc(r,e){let t;if(e instanceof as)t={update:VD(r,e.key,e.value)};else if(e instanceof Er)t={delete:Aa(r,e.key)};else if(e instanceof In)t={update:VD(r,e.key,e.data),updateMask:gO(e.fieldMask)};else{if(!(e instanceof Dc))return Y(16599,{be:e.type});t={verify:Aa(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((n=>(function(i,a){let o=a.transform;if(o instanceof is)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(o instanceof gr)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:o.elements}};if(o instanceof Cr)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:o.elements}};if(o instanceof mr)return{fieldPath:a.field.canonicalString(),increment:o.h};if(o instanceof gi)return{fieldPath:a.field.canonicalString(),minimum:o.h};if(o instanceof Ci)return{fieldPath:a.field.canonicalString(),maximum:o.h};throw Y(20930,{transform:a.transform})})(0,n)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Kl(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Y(27497)})(r,e.precondition)),t}function Cg(r,e){let t=e.currentDocument?(function(i){return i.updateTime!==void 0?Ue.updateTime(ze(i.updateTime)):i.exists!==void 0?Ue.exists(i.exists):Ue.none()})(e.currentDocument):Ue.none(),n=e.updateTransforms?e.updateTransforms.map((s=>(function(a,o){let c=null;if("setToServerValue"in o)K(o.setToServerValue==="REQUEST_TIME",16630,{proto:o}),c=new is;else if("appendMissingElements"in o){let B=o.appendMissingElements.values||[];c=new gr(B)}else if("removeAllFromArray"in o){let B=o.removeAllFromArray.values||[];c=new Cr(B)}else"increment"in o?c=new mr(a,o.increment):"minimum"in o?c=new gi(a,o.minimum):"maximum"in o?c=new Ci(a,o.maximum):Y(16584,{proto:o});let l=je.fromServerFormat(o.fieldPath);return new mi(l,c)})(r,s))):[];if(e.update){e.update.name;let s=jn(r,e.update.name),i=new ft({mapValue:{fields:e.update.fields}});if(e.updateMask){let a=(function(c){let l=c.fieldPaths||[];return new Xt(l.map((B=>je.fromServerFormat(B))))})(e.updateMask);return new In(s,i,a,t,n)}return new as(s,i,t,n)}if(e.delete){let s=jn(r,e.delete);return new Er(s,t)}if(e.verify){let s=jn(r,e.verify);return new Dc(s,t)}return Y(1463,{proto:e})}function BO(r,e){return r&&r.length>0?(K(e!==void 0,14353),r.map((t=>(function(s,i){let a=s.updateTime?ze(s.updateTime):ze(i);return a.isEqual(ne.min())&&(a=ze(i)),new Xp(a,s.transformResults||[])})(t,e)))):[]}function pA(r,e){return{documents:[BA(r,e.path)]}}function gA(r,e){let t={structuredQuery:{}},n=e.path,s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=BA(r,s);let i=(function(l){if(l.length!==0)return _A(De.create(l,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(l){if(l.length!==0)return l.map((B=>(function(p){return{field:la(p.field),direction:dO(p.dir)}})(B)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let o=fg(r,e.limit);return o!==null&&(t.structuredQuery.limit=o),e.startAt&&(t.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(e.endAt)),{Se:t,parent:s}}function CA(r){let e=hA(r.parent),t=r.structuredQuery,n=t.from?t.from.length:0,s=null;if(n>0){K(n===1,65062);let B=t.from[0];B.allDescendants?s=B.collectionId:e=e.child(B.collectionId)}let i=[];t.where&&(i=(function(d){let p=EA(d);return p instanceof De&&lE(p)?p.getFilters():[p]})(t.where));let a=[];t.orderBy&&(a=(function(d){return d.map((p=>(function(_){return new os(Ba(_.field),(function(x){switch(x){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(_.direction))})(p)))})(t.orderBy));let o=null;t.limit&&(o=(function(d){let p;return p=typeof d=="object"?d.value:d,ru(p)?null:p})(t.limit));let c=null;t.startAt&&(c=(function(d){let p=!!d.before,C=d.values||[];return new Dn(C,p)})(t.startAt));let l=null;return t.endAt&&(l=(function(d){let p=!d.before,C=d.values||[];return new Dn(C,p)})(t.endAt)),XT(e,s,a,i,o,"F",c,l)}function hO(r,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Y(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function mA(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map((t=>t._toProto(r)))}}}}function EA(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let n=Ba(t.unaryFilter.field);return de.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=Ba(t.unaryFilter.field);return de.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Ba(t.unaryFilter.field);return de.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Ba(t.unaryFilter.field);return de.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Y(61313);default:return Y(60726)}})(r):r.fieldFilter!==void 0?(function(t){return de.create(Ba(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Y(58110);default:return Y(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return De.create(t.compositeFilter.filters.map((n=>EA(n))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Y(1026)}})(t.compositeFilter.op))})(r):Y(30097,{filter:r})}function dO(r){return aO[r]}function fO(r){return oO[r]}function pO(r){return cO[r]}function la(r){return{fieldPath:r.canonicalString()}}function Ba(r){return je.fromServerFormat(r.fieldPath)}function _A(r){return r instanceof de?(function(t){if(t.op==="=="){if(Kt(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NAN"}};if(Zt(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Kt(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NOT_NAN"}};if(Zt(t.value))return{unaryFilter:{field:la(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:la(t.field),op:fO(t.op),value:t.value}}})(r):r instanceof De?(function(t){let n=t.getFilters().map((s=>_A(s)));return n.length===1?n[0]:{compositeFilter:{op:pO(t.op),filters:n}}})(r):Y(54877,{filter:r})}function gO(r){let e=[];return r.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function yA(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function wA(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function bc(r,e){let t={fields:{}};return e.forEach(((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)})),{mapValue:t}}function IA(r){return{stringValue:r}}function su(r){return new dg(r,!0)}function DA(){return new ln(Vn)}function TA(r){let e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}function wg(){return kl===null?kl=(function(){return 268435456+Math.round(2147483648*Math.random())})():kl++,"0x"+kl.toString(16)}function mO(r){return new pB(r)}function EO(r,e,t,n){return new bg(r,e,t,n)}function yO(r,e,t,n,s){return new Wp(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,TA(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}async function Es(r){if(r.code!==O.FAILED_PRECONDITION||r.message!==vA)throw r;U("LocalStore","Unexpectedly lost primary lease")}function bA(r){let e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function _s(r){return r.name==="IndexedDbTransactionError"}function ei(r){return new P(((e,t)=>{r.onsuccess=n=>{let s=n.target.result;e(s)},r.onerror=n=>{let s=mE(n.target.error);t(s)}}))}function mE(r){let e=cs.xn(Se());if(e>=12.2&&e<13){let t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){let n=new G("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return qD||(qD=!0,setTimeout((()=>{throw n}),0)),n}}return r}function KD([r,e],[t,n]){let s=ae(r,t);return s===0?ae(e,n):s}function RA(r,e){return new Ng(r,e)}function EE(r,e,t,n={}){r=me(r,iu);let s=Ns(e),i=r._getSettings(),a={...i,emulatorOptions:r._getEmulatorOptions()},o=`${e}:${t}`;s&&Ou(`https://${o}`),i.host!==SA&&i.host!==o&&gt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let c={...i,host:o,ssl:s,emulatorOptions:n};if(!nn(c,a)&&(r._setSettings(c),n.mockUserToken)){let l,B;if(typeof n.mockUserToken=="string")l=n.mockUserToken,B=tt.MOCK_USER;else{l=Gy(n.mockUserToken,r._app?.options.projectId);let d=n.mockUserToken.sub||n.mockUserToken.user_id;if(!d)throw new G(O.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");B=new tt(d)}r._authCredentials=new mg(new uB(l,B))}}function ph(r,e,...t){if(r=se(r),sE("collection","path",e),r instanceof iu){let n=ce.fromString(e,...t);return ED(n),new wn(r,null,n)}{if(!(r instanceof ye||r instanceof wn))throw new G(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ce.fromString(e,...t));return ED(n),new wn(r.firestore,null,n)}}function _E(r,e){if(r=me(r,iu),sE("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new G(O.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new Ct(r,null,(function(n){return new Tn(ce.emptyPath(),n)})(e))}function ja(r,e,...t){if(r=se(r),arguments.length===1&&(e=pa.newId()),sE("doc","path",e),r instanceof iu){let n=ce.fromString(e,...t);return mD(n),new ye(r,null,new W(n))}{if(!(r instanceof ye||r instanceof wn))throw new G(O.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(ce.fromString(e,...t));return mD(n),new ye(r.firestore,r instanceof wn?r.converter:null,new W(n))}}function gh(r,e){return r=se(r),e=se(e),(r instanceof ye||r instanceof wn)&&(e instanceof ye||e instanceof wn)&&r.firestore===e.firestore&&r.path===e.path&&r.converter===e.converter}function Ch(r,e){return r=se(r),e=se(e),r instanceof Ct&&e instanceof Ct&&r.firestore===e.firestore&&nA(r._query,e._query)&&r.converter===e.converter}function PA(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Y(40011,{dataSource:r})}}function ys(r){let e=r._freezeSettings(),t=su(r._databaseId);return new Fg(r._databaseId,!!e.ignoreUndefinedProperties,t)}function au(r,e,t,n,s,i={}){let a=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);wE("Data must be an object, but it was:",a,n);let o=OA(n,a),c,l;if(i.merge)c=new Xt(a.fieldMask),l=a.fieldTransforms;else if(i.mergeFields){let B=[];for(let d of i.mergeFields){let p=zn(e,d,t);if(!a.contains(p))throw new G(O.INVALID_ARGUMENT,`Field '${p}' is specified in your field mask but missing from your input data.`);xA(B,p)||B.push(p)}c=new Xt(B),l=a.fieldTransforms.filter((d=>c.covers(d.field)))}else c=null,l=a.fieldTransforms;return new Og(new ft(o),c,l)}function NA(r,e,t){return new wB({dataSource:3,targetDoc:e.settings.targetDoc,methodName:r._methodName,arrayElement:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}function mh(r,e,t,n){let s=r.createContext(1,e,t);wE("Data must be an object, but it was:",s,n);let i=[],a=ft.empty();Cs(n,((c,l)=>{let B=IE(e,c,t);l=se(l);let d=s.childContextForFieldPath(B);if(l instanceof Sc)i.push(B);else{let p=Jn(l,d);p!=null&&(i.push(B),a.set(B,p))}}));let o=new Xt(i);return new yB(a,o,s.fieldTransforms)}function Eh(r,e,t,n,s,i){let a=r.createContext(1,e,t),o=[zn(e,n,t)],c=[s];if(i.length%2!=0)throw new G(O.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let p=0;p<i.length;p+=2)o.push(zn(e,i[p])),c.push(i[p+1]);let l=[],B=ft.empty();for(let p=o.length-1;p>=0;--p)if(!xA(l,o[p])){let C=o[p],_=c[p];_=se(_);let v=a.childContextForFieldPath(C);if(_ instanceof Sc)l.push(C);else{let x=Jn(_,v);x!=null&&(l.push(C),B.set(C,x))}}let d=new Xt(l);return new yB(B,d,a.fieldTransforms)}function yE(r,e,t,n=!1){return Jn(t,r.createContext(n?4:3,e))}function Jn(r,e,t){if(LA(r=se(r)))return wE("Unsupported field value:",e,r),OA(r,e);if(r instanceof Kn)return(function(s,i){if(!PA(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let a=s._toFieldTransform(i);a&&i.fieldTransforms.push(a)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){let a=[],o=0;for(let c of s){let l=Jn(c,i.childContextForArray(o));l==null&&(l={nullValue:"NULL_VALUE"}),a.push(l),o++}return{arrayValue:{values:a}}})(r,e)}return(function(s,i,a){if((s=se(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Bh(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let o=Te.fromDate(s);return{timestampValue:Bi(i.serializer,o)}}if(s instanceof Te){let o=new Te(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Bi(i.serializer,o)}}if(FA(s)){let o=Te.fromInstant(s),c=new Te(o.seconds,1e3*Math.floor(o.nanoseconds/1e3));return{timestampValue:Bi(i.serializer,c)}}if(s instanceof yn)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof qt)return{bytesValue:uA(i.serializer,s._byteString)};if(s instanceof ye){let o=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(o))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:CE(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof en)return(function(c,l){let B=c instanceof en?c.toArray():c;return{mapValue:{fields:{[oE]:{stringValue:cE},[fi]:{arrayValue:{values:B.map((p=>{if(typeof p!="number")throw l.createError("VectorValues must only contain numeric values.");return lh(l.serializer,p)}))}}}}}})(s,i);if(wA(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${eu(s)}`)})(r,e)}function OA(r,e){let t={};return bT(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Cs(r,((n,s)=>{let i=Jn(s,e.childContextForField(n));i!=null&&(t[n]=i)})),{mapValue:{fields:t}}}function FA(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.t=="bigint"}function LA(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Te||r instanceof yn||r instanceof qt||r instanceof ye||r instanceof Kn||r instanceof en||FA(r)||wA(r))}function wE(r,e,t){if(!LA(t)||!Zc(t)){let n=eu(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function zn(r,e,t){if((e=se(e))instanceof ln)return e._internalPath;if(typeof e=="string")return IE(r,e);throw IB("Field path arguments must be of type string or ",r,!1,void 0,t)}function IE(r,e,t){if(e.search(DO)>=0)throw IB(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new ln(...e.split("."))._internalPath}catch{throw IB(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function IB(r,e,t,n,s){let i=n&&!n.isEmpty(),a=s!==void 0,o=`Function ${e}() called with invalid data`;t&&(o+=" (via `toFirestore()`)"),o+=". ";let c="";return(i||a)&&(c+=" (found",i&&(c+=` in field ${n}`),a&&(c+=` in document ${s}`),c+=")"),new G(O.INVALID_ARGUMENT,o+r+c)}function xA(r,e){return r.some((t=>t.isEqual(e)))}function kA(r){return typeof r._readUserData=="function"}function TO(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!Zc(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function DE(){return new Sc("deleteField")}function TE(){return new Lg("serverTimestamp")}function AE(...r){return new xg("arrayUnion",r)}function vE(...r){return new kg("arrayRemove",r)}function bE(r){return new Vg("increment",r)}function VA(r){return new en(r)}function z(r){let e;return r instanceof _r?r:(e=Zc(r)?vO(r):r instanceof Array?bO(r):MA(r,void 0),e)}function Gp(r){if(r instanceof _r)return r;if(r instanceof en)return Pc(r);if(Array.isArray(r))return Pc(VA(r));throw new Error("Unsupported value: "+typeof r)}function RE(r){return H0(r)?Jl(r):z(r)}function Jl(r){return AO(r,"field")}function AO(r,e){return new yr(typeof r=="string"?Vn===r?DA()._internalPath:zn("field",r):r._internalPath,e)}function Pc(r,e){return MA(r,"constant")}function MA(r,e){let t=new _i(r,e);return typeof r=="boolean"?new TB(t):t}function vO(r,e){let t=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];t.push(Pc(n)),t.push(z(s))}return new k("map",t,"map")}function bO(r){return(function(t,n){return new k("array",t.map((s=>z(s))),n)})(r,"array")}function RO(r){return new Nc(RE(r),"ascending","ascending")}function SO(r){return new Nc(RE(r),"descending","descending")}function ls(r,e){return kA(r)?r._readUserData(e):Array.isArray(r)?r.forEach((t=>t._readUserData(e))):r instanceof Map?r.forEach((t=>t._readUserData(e))):Object.values(r).forEach((t=>t._readUserData(e))),r}function lr(r){let e=r.stages[0];return e instanceof yi||e instanceof wi||e instanceof va||e instanceof ba?e._name:"unknown"}function ou(r){if(lr(r)==="collection")return r.stages[0].hr}function SE(r){if(lr(r)==="collection_group")return r.stages[0].collectionId}function GA(r){switch(lr(r)){case"collection":return ce.fromString(ou(r)).lastSegment();case"collection_group":return SE(r);default:return}}function SB(r){if(lr(r)==="documents")return r.stages[0].Tr}function gc(r){if(!r.yr())return r.value}function UA(r){return r instanceof us?r._expr:r}function ie(r){if((r=UA(r))instanceof yr)return new Kg(r);if(r instanceof _i)return new Jg(r);if(r instanceof ai)return new zg(r);if(r instanceof k){if(r.name==="add")return new Wg(r);if(r.name==="subtract")return new Qg(r);if(r.name==="multiply")return new $g(r);if(r.name==="divide")return new Yg(r);if(r.name==="mod")return new Xg(r);if(r.name==="and")return new Zg(r);if(r.name==="equal")return new hC(r);if(r.name==="not_equal")return new dC(r);if(r.name==="less_than")return new fC(r);if(r.name==="less_than_or_equal")return new pC(r);if(r.name==="greater_than")return new gC(r);if(r.name==="greater_than_or_equal")return new CC(r);if(r.name==="array_concat")return new mC(r);if(r.name==="array_reverse")return new EC(r);if(r.name==="array_contains")return new _C(r);if(r.name==="array_contains_all")return new yC(r);if(r.name==="array_contains_any")return new wC(r);if(r.name==="array_length")return new IC(r);if(r.name==="array_element")return new DC(r);if(r.name==="equal_any")return new PB(r);if(r.name==="not_equal_any")return new nC(r);if(r.name==="is_nan")return new rC(r);if(r.name==="is_not_nan")return new sC(r);if(r.name==="is_null")return new iC(r);if(r.name==="is_not_null")return new aC(r);if(r.name==="is_error")return new oC(r);if(r.name==="exists")return new cC(r);if(r.name==="not")return new Ra(r);if(r.name==="or")return new eC(r);if(r.name==="xor")return new tC(r);if(r.name==="conditional")return new uC(r);if(r.name==="maximum")return new lC(r);if(r.name==="minimum")return new BC(r);if(r.name==="reverse")return new TC(r);if(r.name==="replace_first")return new AC(r);if(r.name==="replace_all")return new vC(r);if(r.name==="char_length")return new bC(r);if(r.name==="byte_length")return new RC(r);if(r.name==="like")return new SC(r);if(r.name==="regex_contains")return new PC(r);if(r.name==="regex_match")return new NC(r);if(r.name==="string_contains")return new OC(r);if(r.name==="starts_with")return new FC(r);if(r.name==="ends_with")return new LC(r);if(r.name==="to_lower")return new xC(r);if(r.name==="to_upper")return new kC(r);if(r.name==="trim")return new VC(r);if(r.name==="string_concat")return new MC(r);if(r.name==="map_get")return new GC(r);if(r.name==="cosine_distance")return new UC(r);if(r.name==="dot_product")return new HC(r);if(r.name==="euclidean_distance")return new qC(r);if(r.name==="vector_length")return new jC(r);if(r.name==="unix_micros_to_timestamp")return new KC(r);if(r.name==="timestamp_to_unix_micros")return new WC(r);if(r.name==="unix_millis_to_timestamp")return new JC(r);if(r.name==="timestamp_to_unix_millis")return new QC(r);if(r.name==="unix_seconds_to_timestamp")return new zC(r);if(r.name==="timestamp_to_unix_seconds")return new $C(r);if(r.name==="timestamp_add")return new YC(r);if(r.name==="timestamp_subtract")return new XC(r)}throw new Error(`Unknown Expr : ${r}`)}function _t(r){return si(r)?Number(r.doubleValue):Number(r.integerValue)}function Qn(r){return BigInt(r.integerValue)}function wr(r,e){return it(r)!==it(e)?"TYPE_MISMATCH":Kt(r)||Kt(e)?"NOT_EQ":Zt(r)&&Zt(e)?"EQ":Zt(r)||Zt(e)?"NULL":ss(r)&&ss(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let a=0;a<(n.values?.length??0);a++){let o=n.values[a],c=s.values[a];switch(wr(o,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:Y(44609,{Dr:o,Cr:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):pi(r)&&pi(e)||ci(r)&&ci(e)?(function(n,s){let i=n.fields||{},a=s.fields||{};if(Zl(i)!==Zl(a))return"NOT_EQ";let o=!1;for(let c in i)if(i.hasOwnProperty(c)){if(a[c]===void 0)return"NOT_EQ";switch(wr(i[c],a[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":o=!0}}return o?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return cn(n,s,{u:!1,i:!0,o:!0})})(r,e)?"EQ":"NOT_EQ"}function PE(r){return r>=LO&&r<=xO}function HA(r){return r>=Fc&&r<=Lc}function xc(r,e){let t=BigInt(r);return!(t<Fc||t>Lc)&&!(e<0||e>=1e9)&&(t!==Fc||e===0)&&!(t===Lc&&e>999999999)}function qA(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function NE(r){return BigInt(r.seconds)*ts+BigInt(Math.trunc(r.nanoseconds/1e3))}function Mc(r){if((r=UA(r))instanceof yr)return`fld(${r.fieldName})`;if(r instanceof _i)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof ye?`ref(${t.path})`:t instanceof en?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof k)return`fn(${r.name},[${r.params.map(Mc).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.cr.map(Mc).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function kO(r){if(r instanceof AB)return`${r._name}(${Vl(r.fields)})`;if(r instanceof vB){let e=`${r._name}(${Vl(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Vl(r.groups)})`),e}if(r instanceof bB)return`${r._name}(${Vl(r.groups)})`;if(r instanceof yi)return`${r._name}(${r.hr})`;if(r instanceof wi)return`${r._name}(${r.collectionId})`;if(r instanceof va)return`${r._name}()`;if(r instanceof ba)return`${r._name}(${r.Tr.sort()})`;if(r instanceof Ii)return`${r._name}(${Mc(r.condition)})`;if(r instanceof Wn)return`${r._name}(${r.limit})`;if(r instanceof on)return`${r._name}(${(function(t){return t.map((n=>`${Mc(n.expr)}${n.direction}`)).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Vl(r){return`${Array.from(r.entries()).sort().map((([e,t])=>`${e}=${Mc(t)}`)).join(",")}`}function Br(r){return r.stages.map((e=>kO(e))).join("|")}function jA(r,e){return Br(r)===Br(e)}function qe(r){return r instanceof dt}function zD(r){return qe(r)?Br(r):fc(r)}function KA(r){return qe(r)?Br(r):(function(t){return`${sB(Ot(t))}|lt:${t.limitType}`})(r)}function _h(r,e){return r instanceof dt&&e instanceof dt?jA(r,e):!(r instanceof dt&&!(e instanceof dt)||!(r instanceof dt)&&e instanceof dt)&&nA(r,e)}function yh(r){return cr(r)?Br(r):sB(r)}function OE(r,e){return r instanceof dt&&e instanceof dt?jA(r,e):!(r instanceof dt&&!(e instanceof dt)||!(r instanceof dt)&&e instanceof dt)&&hE(r,e)}function VO(r,e){let t=(function(s){let i=!1,a=[];for(let o of s)if(o instanceof on)if(i=!0,o.orderings.some((c=>c.expr instanceof yr&&c.expr.fieldName===Vn)))a.push(o);else{let c=o.orderings.map((l=>l));c.push(Jl(Vn).ascending()),a.push(new on(c,{}))}else o instanceof Wn&&(i||(a.push(new on([Jl(Vn).ascending()],{})),i=!0)),a.push(o);return i||a.push(new on([Jl(Vn).ascending()],{})),a})(r.stages);if(r.userDataReader){let n=r.userDataReader.createContext(3,"toCorePipeline");t.forEach((s=>s._readUserData(n)))}return new dt(r.userDataReader.serializer,t,e)}function Dt(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=WD(e)),e=MO(r.get(t),e);return WD(e)}function MO(r,e){let t=e,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":t+="";break;case FB:t+="";break;default:t+=i}}return t}function WD(r){return r+FB+""}function Gn(r){let e=r.length;if(K(e>=2,64408,{path:r}),e===2)return K(r.charAt(0)===FB&&r.charAt(1)==="",56145,{path:r}),ce.emptyPath();let t=e-2,n=[],s="";for(let i=0;i<e;){let a=r.indexOf(FB,i);switch((a<0||a>t)&&Y(50515,{path:r}),r.charAt(a+1)){case"":let o=r.substring(i,a),c;s.length===0?c=o:(s+=o,c=s,s=""),n.push(c);break;case"":s+=r.substring(i,a),s+="\0";break;case"":s+=r.substring(i,a+1);break;default:Y(61167,{path:r})}i=a+2}return new ce(n)}function zl(r,e){return[r,Dt(e)]}function JA(r,e,t){return[r,Dt(e),t]}function nv(r,e,t){let n=r.store(_n),s=r.store(Sa),i=[],a=IDBKeyRange.only(t.batchId),o=0,c=n.Hn({range:a},((B,d,p)=>(o++,p.delete())));i.push(c.next((()=>{K(o===1,47070,{batchId:t.batchId})})));let l=[];for(let B of t.mutations){let d=JA(e,B.key.path,t.batchId);i.push(s.delete(d)),l.push(B.key)}return P.waitFor(i).next((()=>l))}function kB(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw Y(14731);e=r.noDocument}return JSON.stringify(e).length}function ut(r,e){let t=X(r);return cs.Cn(t.qr,e)}function BF(r,e){let t;if(e.document)t=fA(r.$r,e.document,!!e.hasCommittedMutations);else if(e.noDocument){let n=W.fromSegments(e.noDocument.path),s=vi(e.noDocument.readTime);t=st.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return Y(56709);{let n=W.fromSegments(e.unknownDocument.path),s=vi(e.unknownDocument.version);t=st.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime((function(s){let i=new Te(s[0],s[1]);return ne.fromTimestamp(i)})(e.readTime)),t}function YD(r,e){let t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:MB(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=(function(i,a){return{name:Aa(i,a.key),fields:a.data.value.mapValue.fields,updateTime:Bi(i,a.version.toTimestamp()),createTime:Bi(i,a.createTime.toTimestamp())}})(r.$r,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Ai(e.version)};else{if(!e.isUnknownDocument())return Y(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Ai(e.version)}}return n}function MB(r){let e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Ai(r){let e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function vi(r){let e=new Te(r.seconds,r.nanoseconds);return ne.fromTimestamp(e)}function ti(r,e){let t=(e.baseMutations||[]).map((i=>Cg(r.$r,i)));for(let i=0;i<e.mutations.length-1;++i){let a=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){let o=e.mutations[i+1];a.updateTransforms=o.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}let n=e.mutations.map((i=>Cg(r.$r,i))),s=Te.fromMillis(e.localWriteTimeMs);return new Gc(e.batchId,s,t,n)}function Bc(r,e){let t=vi(e.readTime),n=e.lastLimboFreeSnapshotVersion!==void 0?vi(e.lastLimboFreeSnapshotVersion):ne.min(),s;return s=(function(a){return a.structuredPipeline!==void 0})(e.query)?(function(a,o){let c=a.structuredPipeline;K((c?.pipeline?.stages??[]).length>0,1845);let l=c?.pipeline?.stages.map(hF);return new dt(o,l)})(e.query,r.$r):(function(a){return a.documents!==void 0})(e.query)?(function(a){let o=a.documents.length;return K(o===1,1966,{count:o}),Ot(Ri(hA(a.documents[0])))})(e.query):(function(a){return Ot(CA(a))})(e.query),new Ti(s,e.targetId,"TargetPurposeListen",e.lastListenSequenceNumber,t,n,Me.fromBase64String(e.resumeToken))}function rv(r,e){let t=Ai(e.snapshotVersion),n=Ai(e.lastLimboFreeSnapshotVersion),s;s=cr(e.target)?mA(r.$r,e.target):dE(e.target)?pA(r.$r,e.target):gA(r.$r,e.target).Se;let i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:yh(e.target),readTime:t,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function VE(r){let e=CA({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Tc(e,e.limit,"L"):e}function Ml(r,e){return new Kc(e.largestBatchId,Cg(r.$r,e.overlayMutation))}function XD(r,e){let t=e.path.lastSegment();return[r,Dt(e.path.popLast()),t]}function ZD(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Ai(n.readTime),documentKey:Dt(n.documentKey.path),largestBatchId:n.largestBatchId}}function hF(r){switch(r.name){case"collection":return new yi(r.args[0].referenceValue,{});case"collection_group":return new wi(r.args[1].stringValue,{});case"database":return new va({});case"documents":return new ba(r.args.map((e=>e.referenceValue)),{});case"where":return new Ii(rm(r.args[0]),{});case"limit":{let e=r.args[0].integerValue??r.args[0].doubleValue;return new Wn(typeof e=="number"?e:Number(e),{})}case"sort":return new on(r.args.map((e=>(function(n){let s=n.mapValue?.fields;return new Nc(rm(s.expression),s.direction?.stringValue,"orderingFromProto")})(e))),{});default:throw new Error(`Stage type: ${r.name} not supported.`)}}function rm(r){return r.fieldReferenceValue?new yr(zn("_exprFromProto",r.fieldReferenceValue),"_exprFromProto"):r.functionValue?(function(t){return new k(t.functionValue.name,t.functionValue.args?.map(rm)||[])})(r):_i._fromProto(r)}function sv(r,e,t){let n=zl(e,t.path),s=n[1],i=IDBKeyRange.lowerBound(n),a=!1;return ha(r).Hn({range:i,jn:!0},((o,c,l)=>{let[B,d,p]=o;B===e&&d===s&&(a=!0),l.done()})).next((()=>a))}function Wr(r){return ut(r,_n)}function ha(r){return ut(r,Sa)}function iv(r){return ut(r,Uc)}function eT(r){return ut(r,wh)}function tT(r){return ut(r,Ih)}function ra(r){return ut(r,Dh)}function dF(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function nT(r){let e=64-(function(n){let s=0;for(let i=0;i<8;++i){let a=dF(255&n[i]);if(s+=a,a!==8)break}return s})(r);return Math.ceil(e/8)}function Qr(r,e){let t=r.Ni-e.Ni;return t!==0?t:(t=rT(r.Bi,e.Bi),t!==0?t:(t=rT(r.Ui,e.Ui),t!==0?t:W.comparator(r.Li,e.Li)))}function rT(r,e){for(let t=0;t<r.length&&t<e.length;++t){let n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Ql(r){return fd()?(function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n})(r):r}function sT(r){return typeof r!="string"?r:(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(r)}function av(r){if(K(r instanceof de||r instanceof De,20012),r instanceof de){if(r instanceof rB){let t=r.value.arrayValue?.values?.map((n=>de.create(r.field,"==",n)))||[];return De.create(t,"or")}return r}let e=r.filters.map((t=>av(t)));return De.create(e,r.op)}function fF(r){if(r.getFilters().length===0)return[];let e=Bm(av(r));return K(ov(e),7391),um(e)||lm(e)?[e]:e.getFilters()}function um(r){return r instanceof de}function lm(r){return r instanceof De&&lE(r)}function ov(r){return um(r)||lm(r)||(function(t){if(t instanceof De&&Zp(t)){for(let n of t.getFilters())if(!um(n)&&!lm(n))return!1;return!0}return!1})(r)}function Bm(r){if(K(r instanceof de||r instanceof De,34018),r instanceof de)return r;if(r.filters.length===1)return Bm(r.filters[0]);let e=r.filters.map((n=>Bm(n))),t=De.create(e,r.op);return t=qB(t),ov(t)?t:(K(t instanceof De,64498),K(wa(t),40251),K(t.filters.length>1,57927),t.filters.reduce(((n,s)=>ME(n,s))))}function ME(r,e){let t;return K(r instanceof de||r instanceof De,38388),K(e instanceof de||e instanceof De,25473),t=r instanceof de?e instanceof de?(function(s,i){return De.create([s,i],"and")})(r,e):iT(r,e):e instanceof de?iT(e,r):(function(s,i){if(K(s.filters.length>0&&i.filters.length>0,48005),wa(s)&&wa(i))return zT(s,i.getFilters());let a=Zp(s)?s:i,o=Zp(s)?i:s,c=a.filters.map((l=>ME(l,o)));return De.create(c,"or")})(r,e),qB(t)}function iT(r,e){if(wa(e))return zT(e,r.getFilters());{let t=e.filters.map((n=>ME(r,n)));return De.create(t,"or")}}function qB(r){if(K(r instanceof de||r instanceof De,11850),r instanceof de)return r;let e=r.getFilters();if(e.length===1)return qB(e[0]);if(KT(r))return r;let t=e.map((s=>qB(s))),n=[];return t.forEach((s=>{s instanceof de?n.push(s):s instanceof De&&(s.op===r.op?n.push(...s.filters):n.push(s))})),n.length===1?n[0]:De.create(n,r.op)}function oT(r){return ut(r,qc)}function ia(r){return ut(r,mc)}function cc(r){return ut(r,LE)}function aa(r){return ut(r,Cc)}function cT(r){K(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){let s=r[n].indexState.offset;BE(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new un(e.readTime,e.documentKey,t)}function oa(r){return ut(r,Pa)}function uT(r){return ut(r,di)}function Xr(r){return ut(r,Na)}function Ul(r,e){return Xr(r).put((function(n,s){return{targetId:0,path:Dt(n.path),sequenceNumber:s}})(e,r.currentSequenceNumber))}function cv(r,e){let t=e;for(let n of r.stages)t=pF({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function Th(r,e){return cv(r,[e]).length>0}function uv(r,e){return qe(r)?Th(r,e):fh(r,e)}function pF(r,e,t){if(e instanceof yi)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()&&`/${o.key.getCollectionPath().canonicalString()}`===i.hr))})(0,e,t);if(e instanceof Ii)return(function(s,i,a){return a.filter((o=>{let c=gc(ie(i.condition).evaluate(s,o));return c!==void 0&&cn(c,jt)}))})(r,e,t);if(e instanceof wi)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()&&o.key.getCollectionPath().lastSegment()===i.collectionId))})(0,e,t);if(e instanceof va)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()))})(0,0,t);if(e instanceof ba)return(function(s,i,a){return a.filter((o=>o.isFoundDocument()&&i.Pr.has(o.key.path.toStringWithLeadingSlash())))})(0,e,t);if(e instanceof Wn)return(function(s,i,a){return a.slice(0,i.limit)})(0,e,t);if(e instanceof on)return(function(s,i,a){let o=i.orderings.map((c=>({Ms:ie(c.expr),direction:c.direction})));return[...a].sort(((c,l)=>{for(let{Ms:B,direction:d}of o){let p=gc(B.evaluate(s,c)),C=gc(B.evaluate(s,l)),_=At(p??qn,C??qn);if(_!==0)return d==="ascending"?_:-_}return 0}))})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function gm(r){let e=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof on)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(let s of e){let i=gc(ie(s.expr).evaluate({serializer:r.serializer},t)),a=gc(ie(s.expr).evaluate({serializer:r.serializer},n)),o=At(i||qn,a||qn);if(o!==0)return s.direction==="ascending"?o:-o}return 0}}function Up(r){for(let e=r.stages.length-1;e>=0;e--){let t=r.stages[e];if(t instanceof Wn)return{limit:t.limit}}}function lv(r){return new Cm(r)}function lT(r){return ut(r,Hc)}function $r(r){return ut(r,LB)}function uc(r){let e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function BT(r,e){let t=e.documentKey.path.toArray();return[r,MB(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function hT(r,e){let t=r.path.toArray(),n=e.path.toArray(),s=0;for(let i=0;i<t.length-2&&i<n.length-2;++i)if(s=ae(t[i],n[i]),s)return s;return s=ae(t.length,n.length),s||(s=ae(t[t.length-2],n[n.length-2]),s||ae(t[t.length-1],n[n.length-1]))}function dT(r){r.createObjectStore(Na,{keyPath:JO}).createIndex(FE,zO,{unique:!0}),r.createObjectStore(Pa,{keyPath:"targetId"}).createIndex(WA,KO,{unique:!0}),r.createObjectStore(di)}function lc(r){return ut(r,cu)}function Hl(r){return ut(r,Oa)}function GE(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}function gF(r,e){return W.comparator(r.key,e.key)}function hv(r,e,t,n){return new Nm(r,e,t,n)}async function dv(r,e){let t=X(r);return await t.persistence.runTransaction("Handle user change","readonly",(n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next((i=>(s=i,t.qo(e),t.mutationQueue.getAllMutationBatches(n)))).next((i=>{let a=[],o=[],c=oe();for(let l of s){a.push(l.batchId);for(let B of l.mutations)c=c.add(B.key)}for(let l of i){o.push(l.batchId);for(let B of l.mutations)c=c.add(B.key)}return t.localDocuments.getDocuments(n,c).next((l=>({$o:l,removedBatchIds:a,addedBatchIds:o})))}))}))}function mF(r,e){let t=X(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(n=>{let s=e.batch.keys(),i=t.ko.newChangeBuffer({trackRemovals:!0});return(function(o,c,l,B){let d=l.batch,p=d.keys(),C=P.resolve();return p.forEach((_=>{C=C.next((()=>B.getEntry(c,_))).next((v=>{let x=l.docVersions.get(_);K(x!==null,48541),v.version.compareTo(x)<0&&(d.applyToRemoteDocument(v,l),v.isValidDocument()&&(v.setReadTime(l.commitVersion),B.addEntry(v)))}))})),C.next((()=>o.mutationQueue.removeMutationBatch(c,d)))})(t,n,e,i).next((()=>i.apply(n))).next((()=>t.mutationQueue.performConsistencyCheck(n))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(o){let c=oe();for(let l=0;l<o.mutationResults.length;++l)o.mutationResults[l].transformResults.length>0&&(c=c.add(o.batch.mutations[l].key));return c})(e)))).next((()=>t.localDocuments.getDocuments(n,s)))}))}function fv(r){let e=X(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.V_.getLastRemoteSnapshotVersion(t)))}function EF(r,e){let t=X(r),n=e.snapshotVersion,s=t.Lo;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let a=t.ko.newChangeBuffer({trackRemovals:!0});s=t.Lo;let o=[];e.targetChanges.forEach(((B,d)=>{let p=s.get(d);if(!p)return;o.push(t.V_.removeMatchingKeys(i,B.removedDocuments,d).next((()=>t.V_.addMatchingKeys(i,B.addedDocuments,d))));let C=p.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?C=C.withResumeToken(Me.EMPTY_BYTE_STRING,ne.min()).withLastLimboFreeSnapshotVersion(ne.min()):B.resumeToken.approximateByteSize()>0&&(C=C.withResumeToken(B.resumeToken,n)),s=s.insert(d,C),(function(v,x,j){return v.resumeToken.approximateByteSize()===0||x.snapshotVersion.toMicroseconds()-v.snapshotVersion.toMicroseconds()>=CF?!0:j.addedDocuments.size+j.modifiedDocuments.size+j.removedDocuments.size>0})(p,C,B)&&o.push(t.V_.updateTargetData(i,C))}));let c=nt(),l=oe();if(e.documentUpdates.forEach((B=>{e.resolvedLimboDocuments.has(B)&&o.push(t.persistence.referenceDelegate.updateLimboDocument(i,B))})),o.push(pv(i,a,e.documentUpdates).next((B=>{c=B.Ko,l=B.Qo}))),!n.isEqual(ne.min())){let B=t.V_.getLastRemoteSnapshotVersion(i).next((d=>t.V_.setTargetsMetadata(i,i.currentSequenceNumber,n)));o.push(B)}return P.waitFor(o).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,c,l))).next((()=>c))})).then((i=>(t.Lo=s,i)))}function pv(r,e,t){let n=oe(),s=oe();return t.forEach((i=>n=n.add(i))),e.getEntries(r,n).next((i=>{let a=nt();return t.forEach(((o,c)=>{let l=i.get(o);c.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(o)),c.isNoDocument()&&c.version.isEqual(ne.min())?(e.removeEntry(o,c.readTime),a=a.insert(o,c)):!l.isValidDocument()||c.version.compareTo(l.version)>0||c.version.compareTo(l.version)===0&&l.hasPendingWrites?(e.addEntry(c),a=a.insert(o,c)):U(UE,"Ignoring outdated watch update for ",o,". Current version:",l.version," Watch version:",c.version)})),{Ko:a,Qo:s}}))}function _F(r,e){let t=X(r);return t.persistence.runTransaction("Get next mutation batch","readonly",(n=>(e===void 0&&(e=es),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e))))}function Fa(r,e){let t=X(r);return t.persistence.runTransaction("Allocate target","readwrite",(n=>{let s;return t.V_.getTargetData(n,e).next((i=>i?(s=i,P.resolve(s)):t.V_.allocateTargetId(n).next((a=>(s=new Ti(e,a,"TargetPurposeListen",n.currentSequenceNumber),t.V_.addTargetData(n,s).next((()=>s)))))))})).then((n=>{let s=t.Lo.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Lo=t.Lo.insert(n.targetId,n),t.Bo.set(e,n.targetId)),n}))}async function La(r,e,t){let n=X(r),s=n.Lo.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,(a=>n.persistence.referenceDelegate.removeTarget(a,s)))}catch(a){if(!_s(a))throw a;U(UE,`Failed to update sequence numbers for target ${e}: ${a}`)}n.Lo=n.Lo.remove(e),n.Bo.delete(s.target)}function QB(r,e,t){let n=X(r),s=ne.min(),i=oe();return n.persistence.runTransaction("Execute query","readwrite",(a=>(function(c,l,B){let d=X(c),p=d.Bo.get(B);return p!==void 0?P.resolve(d.Lo.get(p)):d.V_.getTargetData(l,B)})(n,a,qe(e)?e:Ot(e)).next((o=>{if(o)return s=o.lastLimboFreeSnapshotVersion,n.V_.getMatchingKeysForTargetId(a,o.targetId).next((c=>{i=c}))})).next((()=>n.No.getDocumentsMatchingQuery(a,e,t?s:ne.min(),t?i:oe()))).next((o=>(Cv(n,o),{documents:o,Wo:i})))))}function gv(r,e){let t=X(r),n=X(t.V_),s=t.Lo.get(e);return s?Promise.resolve(s.target??null):t.persistence.runTransaction("Get target data","readonly",(i=>n.ye(i,e).next((a=>a?.target??null))))}function Om(r,e){let t=X(r),n=t.Uo.get(e)||ne.min();return t.persistence.runTransaction("Get new document changes","readonly",(s=>t.ko.getAllFromCollectionGroup(s,e,$T(n,Ia),Number.MAX_SAFE_INTEGER))).then((s=>(Cv(t,s),s)))}function Cv(r,e){e.forEach(((t,n)=>{let s=n.key.getCollectionGroup(),i=r.Uo.get(s)||ne.min();n.readTime.compareTo(i)>0&&r.Uo.set(s,n.readTime)}))}async function yF(r,e,t,n){let s=X(r),i=oe(),a=nt();for(let l of t){let B=e.Go(l.metadata.name);l.document&&(i=i.add(B));let d=e.zo(l);d.setReadTime(e.jo(l.metadata.readTime)),a=a.insert(B,d)}let o=s.ko.newChangeBuffer({trackRemovals:!0}),c=await Fa(s,(function(B){return Ot(Ri(ce.fromString(`__bundle__/docs/${B}`)))})(n));return s.persistence.runTransaction("Apply bundle documents","readwrite",(l=>pv(l,o,a).next((B=>(o.apply(l),B))).next((B=>s.V_.removeMatchingKeysForTargetId(l,c.targetId).next((()=>s.V_.addMatchingKeys(l,i,c.targetId))).next((()=>s.localDocuments.getLocalViewOfDocuments(l,B.Ko,B.Qo))).next((()=>B.Ko))))))}async function wF(r,e,t=oe()){let n=await Fa(r,Ot(VE(e.bundledQuery))),s=X(r);return s.persistence.runTransaction("Save named query","readwrite",(i=>{let a=ze(e.readTime);if(n.snapshotVersion.compareTo(a)>=0)return s.f_.saveNamedQuery(i,e);let o=n.withResumeToken(Me.EMPTY_BYTE_STRING,a);return s.Lo=s.Lo.insert(o.targetId,o),s.V_.updateTargetData(i,o).next((()=>s.V_.removeMatchingKeysForTargetId(i,n.targetId))).next((()=>s.V_.addMatchingKeys(i,t,n.targetId))).next((()=>s.f_.saveNamedQuery(i,e)))}))}function fT(r,e=10240){let t=0;return{async read(){if(t<r.byteLength){let n={value:r.slice(t,t+e),done:!1};return t+=e,n}return{done:!0}},async cancel(){},releaseLock(){},closed:Promise.resolve()}}async function uu(r){if(ws(r))for(let e of r.Ea)await e(!0)}async function Ka(r){for(let e of r.Ea)await e(!1)}function km(r,e){return r.oa.get(e)||void 0}function Ah(r,e){let t=X(r),n=km(t,e.targetId);if(n!==void 0&&t._a.has(n))return;let s=(function(o,c){let l=km(o,c);l!==void 0&&o.aa.delete(l);let B=(function(p,C){return C%2!=0?p.ca.next():p.ua.next()})(o,c);return o.oa.set(c,B),o.aa.set(B,c),B})(t,e.targetId);U($n,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);let i=new Ti(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t._a.set(s,i),jE(t)?qE(t):za(t).Yt()&&HE(t,i)}function xa(r,e){let t=X(r),n=za(t),s=km(t,e);U($n,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t._a.delete(s),t.oa.delete(e),t.aa.delete(s),n.Yt()&&mv(t,s),t._a.size===0&&(n.Yt()?n.en():ws(t)&&t.Ta.set("Unknown"))}function HE(r,e){if(r.Pa.J(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ne.min())>0){let t=r.aa.get(e.targetId);if(t===void 0)return void U($n,"SDK target ID not found for remote ID: "+e.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}za(r).Pn(e)}function mv(r,e){r.Pa.J(e),za(r).In(e)}function qE(r){r.Pa=new hg({getRemoteKeysForTarget:e=>{let t=r.aa.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):oe()},ye:e=>r._a.get(e)||null,Ve:()=>r.datastore.serializer.databaseId}),za(r).start(),r.Ta.ea()}function jE(r){return ws(r)&&!za(r).Jt()&&r._a.size>0}function ws(r){return X(r).la.size===0}function Ev(r){r.Pa=void 0}async function IF(r){r.Ta.set("Online")}async function DF(r){r._a.forEach(((e,t)=>{HE(r,e)}))}async function TF(r,e){Ev(r),jE(r)?(r.Ta.ra(e),qE(r)):r.Ta.set("Unknown")}async function AF(r,e,t){if(r.Ta.set("Online"),e instanceof oB&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let o of i.targetIds){if(s._a.has(o)){let c=s.aa.get(o);c!==void 0&&(await s.remoteSyncer.rejectListen(c,a),s.oa.delete(c),s.aa.delete(o)),s._a.delete(o)}s.Pa.removeTarget(o)}})(r,e)}catch(n){U($n,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await $B(r,n)}else if(e instanceof fa?r.Pa._e(e):e instanceof aB?r.Pa.he(e):r.Pa.ue(e),!t.isEqual(ne.min()))try{let n=await fv(r.localStore);t.compareTo(n)>=0&&await(function(i,a){let o=i.Pa.fe(a);o.targetChanges.forEach(((l,B)=>{if(l.resumeToken.approximateByteSize()>0){let d=i._a.get(B);d&&i._a.set(B,d.withResumeToken(l.resumeToken,a))}})),o.targetMismatches.forEach(((l,B)=>{let d=i._a.get(l);if(!d)return;i._a.set(l,d.withResumeToken(Me.EMPTY_BYTE_STRING,d.snapshotVersion)),mv(i,l);let p=new Ti(d.target,l,B,d.sequenceNumber);HE(i,p)}));let c=(function(B,d){let p=new Map;d.targetChanges.forEach(((_,v)=>{let x=B.aa.get(v);x!==void 0&&p.set(x,_)}));let C=new Fe(ae);return d.targetMismatches.forEach(((_,v)=>{let x=B.aa.get(_);x!==void 0&&(C=C.insert(x,v))})),new Ta(d.snapshotVersion,p,C,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,o);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){U($n,"Failed to raise snapshot:",n),await $B(r,n)}}async function $B(r,e,t){if(!_s(e))throw e;r.la.add(1),await Ka(r),r.Ta.set("Offline"),t||(t=()=>fv(r.localStore)),r.asyncQueue.enqueueRetryable((async()=>{U($n,"Retrying IndexedDB access"),await t(),r.la.delete(1),await uu(r)}))}function _v(r,e){return e().catch((t=>$B(r,t,e)))}async function Ja(r){let e=X(r),t=fs(e),n=e.sa.length>0?e.sa[e.sa.length-1].batchId:es;for(;vF(e);)try{let s=await _F(e.localStore,n);if(s===null){e.sa.length===0&&t.en();break}n=s.batchId,bF(e,s)}catch(s){await $B(e,s)}yv(e)&&wv(e)}function vF(r){return ws(r)&&r.sa.length<10}function bF(r,e){r.sa.push(e);let t=fs(r);t.Yt()&&t.Rn&&t.An(e.mutations)}function yv(r){return ws(r)&&!fs(r).Jt()&&r.sa.length>0}function wv(r){fs(r).start()}async function RF(r){fs(r).fn()}async function SF(r){let e=fs(r);for(let t of r.sa)e.An(t.mutations)}async function PF(r,e,t){let n=r.sa.shift(),s=ZC.from(n,e,t);await _v(r,(()=>r.remoteSyncer.applySuccessfulWrite(s))),await Ja(r)}async function NF(r,e){e&&fs(r).Rn&&await(async function(n,s){if((function(a){return rA(a)&&a!==O.ABORTED})(s.code)){let i=n.sa.shift();fs(n).Xt(),await _v(n,(()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Ja(n)}})(r,e),yv(r)&&wv(r)}async function pT(r,e){let t=X(r);t.asyncQueue.verifyOperationInProgress(),U($n,"RemoteStore received new credentials");let n=ws(t);t.la.add(3),await Ka(t),n&&t.Ta.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.la.delete(3),await uu(t)}async function Vm(r,e){let t=X(r);e?(t.la.delete(2),await uu(t)):e||(t.la.add(2),await Ka(t),t.Ta.set("Unknown"))}function za(r){return r.Ia||(r.Ia=(function(t,n,s){let i=X(t);return i.pn(),new Tg(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{ct:IF.bind(null,r),Et:DF.bind(null,r),Tt:TF.bind(null,r),Tn:AF.bind(null,r)}),r.Ea.push((async e=>{e?(r.Ia.Xt(),jE(r)?qE(r):r.Ta.set("Unknown")):(await r.Ia.stop(),Ev(r))}))),r.Ia}function fs(r){return r.Ra||(r.Ra=(function(t,n,s){let i=X(t);return i.pn(),new Ag(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{ct:()=>Promise.resolve(),Et:RF.bind(null,r),Tt:NF.bind(null,r),Vn:SF.bind(null,r),dn:PF.bind(null,r)}),r.Ea.push((async e=>{e?(r.Ra.Xt(),await Ja(r)):(await r.Ra.stop(),r.sa.length>0&&(U($n,`Stopping write stream with ${r.sa.length} pending writes`),r.sa=[]))}))),r.Ra}function Wa(r,e){if(Je("AsyncQueue",`${e}: ${r}`),_s(r))return new G(O.UNAVAILABLE,`${e}: ${r}`);throw r}function gT(r,e){return`${Iv}_${r}_${e}`}function CT(r,e,t){let n=`${Dv}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}function Kp(r,e){return`${Tv}_${r}_${e}`}function Av(){return typeof window<"u"?window:null}function $l(){return typeof document<"u"?document:null}function mT(){return new An((r=>KA(r)),_h)}async function KE(r,e){let t=X(r),n=3,s=e.query,i=t.queries.get(s);i?!i.Su()&&e.vu()&&(n=2):(i=new jm,n=e.vu()?0:1);try{switch(n){case 0:i.wu=await t.onListen(s,!0);break;case 1:i.wu=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let o=Wa(a,`Initialization of query '${qe(e.query)?Br(e.query):fc(e.query)}' failed`);return void e.onError(o)}t.queries.set(s,i),i.bu.push(e),e.xu(t.onlineState),i.wu&&e.Cu(i.wu)&&zE(t)}async function JE(r,e){let t=X(r),n=e.query,s=3,i=t.queries.get(n);if(i){let a=i.bu.indexOf(e);a>=0&&(i.bu.splice(a,1),i.bu.length===0?s=e.vu()?0:1:!i.Su()&&e.vu()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function OF(r,e){let t=X(r),n=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let o of a.bu)o.Cu(s)&&(n=!0);a.wu=s}}n&&zE(t)}function FF(r,e,t){let n=X(r),s=n.queries.get(e);if(s)for(let i of s.bu)i.onError(t);n.queries.delete(e)}function zE(r){r.Du.forEach((e=>{e.next()}))}function vv(r){return{taskState:"Running",documentsLoaded:0,bytesLoaded:0,totalDocuments:r.totalDocuments,totalBytes:r.totalBytes}}async function LF(r,e,t=!0){let n=vh(r),s,i=n.Tc.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lc()):s=await bv(n,e,t,!0),s}async function xF(r,e){let t=vh(r);await bv(t,e,!0,!1)}async function bv(r,e,t,n){let s=await Fa(r.localStore,qe(e)?e:Ot(e)),i=s.targetId,a=r.sharedClientState.addLocalQueryTarget(i,t),o;return n&&(o=await WE(r,e,i,a==="current",s.resumeToken)),r.isPrimaryClient&&t&&Ah(r.remoteStore,s),o}async function WE(r,e,t,n,s){r.yc=(d,p,C)=>(async function(v,x,j,Z){let te=x.view.Xu(j);te.Oo&&(te=await QB(v.localStore,x.query,!1).then((({documents:T})=>x.view.Xu(T,te))));let fe=Z&&Z.targetChanges.get(x.targetId),Ee=Z&&Z.targetMismatches.get(x.targetId)!=null,Be=x.view.applyChanges(te,v.isPrimaryClient,fe,Ee);return Ym(v,x.targetId,Be.ac),Be.snapshot})(r,d,p,C);let i=await QB(r.localStore,e,!0),a=new sh(e,i.Wo),o=a.Xu(i.documents),c=Ac.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),l=a.applyChanges(o,r.isPrimaryClient,c);Ym(r,t,l.ac);let B=new Wm(e,t,a);return r.Tc.set(e,B),r.Pc.has(t)?r.Pc.get(t).push(e):r.Pc.set(t,[e]),l.snapshot}async function kF(r,e,t){let n=X(r),s=n.Tc.get(e),i=n.Pc.get(s.targetId);if(i.length>1)return n.Pc.set(s.targetId,i.filter((a=>!_h(a,e)))),void n.Tc.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await La(n.localStore,s.targetId,!1).then((()=>{n.sharedClientState.clearQueryState(s.targetId),t&&xa(n.remoteStore,s.targetId),Ma(n,s.targetId)})).catch(Es)):(Ma(n,s.targetId),await La(n.localStore,s.targetId,!0))}async function VF(r,e){let t=X(r),n=t.Tc.get(e),s=t.Pc.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),xa(t.remoteStore,n.targetId))}async function MF(r,e,t){let n=XE(r);try{let s=await(function(a,o){let c=X(a),l=Te.now(),B=o.reduce(((C,_)=>C.add(_.key)),oe()),d,p;return c.persistence.runTransaction("Locally write mutations","readwrite",(C=>{let _=nt(),v=oe();return c.ko.getEntries(C,B).next((x=>{_=x,_.forEach(((j,Z)=>{Z.isValidDocument()||(v=v.add(j))}))})).next((()=>c.localDocuments.getOverlayedDocuments(C,_))).next((x=>{d=x;let j=[];for(let Z of o){let te=Q0(Z,d.get(Z.key).overlayedDocument);te!=null&&j.push(new In(Z.key,te,VT(te.value.mapValue),Ue.exists(!0)))}return c.mutationQueue.addMutationBatch(C,l,j,o)})).next((x=>{p=x;let j=x.applyToLocalDocumentSet(d,v);return c.documentOverlayCache.saveOverlays(C,x.batchId,j)}))})).then((()=>({batchId:p.batchId,changes:aA(d)})))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(a,o,c){let l=a.dc[a.currentUser.toKey()];l||(l=new Fe(ae)),l=l.insert(o,c),a.dc[a.currentUser.toKey()]=l})(n,s.batchId,t),await Ir(n,s.changes),await Ja(n.remoteStore)}catch(s){let i=Wa(s,"Failed to persist write");t.reject(i)}}async function Rv(r,e){let t=X(r);try{let n=await EF(t.localStore,e);e.targetChanges.forEach(((s,i)=>{let a=t.Ac.get(i);a&&(K(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.Ec=!0:s.modifiedDocuments.size>0?K(a.Ec,14607):s.removedDocuments.size>0&&(K(a.Ec,42227),a.Ec=!1))})),await Ir(t,n,e)}catch(n){await Es(n)}}function ET(r,e,t){let n=X(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){let s=[];n.Tc.forEach(((i,a)=>{let o=a.view.xu(e);o.snapshot&&s.push(o.snapshot)})),(function(a,o){let c=X(a);c.onlineState=o;let l=!1;c.queries.forEach(((B,d)=>{for(let p of d.bu)p.xu(o)&&(l=!0)})),l&&zE(c)})(n.eventManager,e),s.length&&n.hc.Tn(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function GF(r,e,t){let n=X(r);n.sharedClientState.updateQueryState(e,"rejected",t);let s=n.Ac.get(e),i=s&&s.key;if(i){let a=new Fe(W.comparator);a=a.insert(i,st.newNoDocument(i,ne.min()));let o=oe().add(i),c=new Ta(ne.min(),new Map,new Fe(ae),a,nt(),o);await Rv(n,c),n.Rc=n.Rc.remove(i),n.Ac.delete(e),YE(n)}else await La(n.localStore,e,!1).then((()=>Ma(n,e,t))).catch(Es)}async function UF(r,e){let t=X(r),n=e.batch.batchId;try{let s=await mF(t.localStore,e);$E(t,n,null),QE(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Ir(t,s)}catch(s){await Es(s)}}async function HF(r,e,t){let n=X(r);try{let s=await(function(a,o){let c=X(a);return c.persistence.runTransaction("Reject batch","readwrite-primary",(l=>{let B;return c.mutationQueue.lookupMutationBatch(l,o).next((d=>(K(d!==null,37113),B=d.keys(),c.mutationQueue.removeMutationBatch(l,d)))).next((()=>c.mutationQueue.performConsistencyCheck(l))).next((()=>c.documentOverlayCache.removeOverlaysForBatchId(l,B,o))).next((()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,B))).next((()=>c.localDocuments.getDocuments(l,B)))}))})(n.localStore,e);$E(n,e,t),QE(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Ir(n,s)}catch(s){await Es(s)}}async function qF(r,e){let t=X(r);ws(t.remoteStore)||U(Is,"The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{let n=await(function(a){let o=X(a);return o.persistence.runTransaction("Get highest unacknowledged batch id","readonly",(c=>o.mutationQueue.getHighestUnacknowledgedBatchId(c)))})(t.localStore);if(n===es)return void e.resolve();let s=t.fc.get(n)||[];s.push(e),t.fc.set(n,s)}catch(n){let s=Wa(n,"Initialization of waitForPendingWrites() operation failed");e.reject(s)}}function QE(r,e){(r.fc.get(e)||[]).forEach((t=>{t.resolve()})),r.fc.delete(e)}function $E(r,e,t){let n=X(r),s=n.dc[n.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.dc[n.currentUser.toKey()]=s}}function Ma(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(let n of r.Pc.get(e))r.Tc.delete(n),t&&r.hc.wc(n,t);r.Pc.delete(e),r.isPrimaryClient&&r.Vc.e_(e).forEach((n=>{r.Vc.containsKey(n)||Sv(r,n)}))}function Sv(r,e){r.Ic.delete(e.path.canonicalString());let t=r.Rc.get(e);t!==null&&(xa(r.remoteStore,t),r.Rc=r.Rc.remove(e),r.Ac.delete(t),YE(r))}function Ym(r,e,t){for(let n of t)n instanceof nh?(r.Vc.addReference(n.key,e),jF(r,n)):n instanceof rh?(U(Is,"Document no longer in limbo: "+n.key),r.Vc.removeReference(n.key,e),r.Vc.containsKey(n.key)||Sv(r,n.key)):Y(19791,{bc:n})}function jF(r,e){let t=e.key,n=t.path.canonicalString();r.Rc.get(t)||r.Ic.has(n)||(U(Is,"New document in limbo: "+t),r.Ic.add(n),YE(r))}function YE(r){for(;r.Ic.size>0&&r.Rc.size<r.maxConcurrentLimboResolutions;){let e=r.Ic.values().next().value;r.Ic.delete(e);let t=new W(ce.fromString(e)),n=r.mc.next();r.Ac.set(n,new Qm(t)),r.Rc=r.Rc.insert(t,n),Ah(r.remoteStore,new Ti(Ot(Ri(t.path)),n,"TargetPurposeLimboResolution",It.wn))}}async function Ir(r,e,t){let n=X(r),s=[],i=[],a=[];n.Tc.isEmpty()||(n.Tc.forEach(((o,c)=>{a.push(n.yc(c,e,t).then((l=>{if((l||t)&&n.isPrimaryClient){let B=l?!l.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,B?"current":"not-current")}if(l){s.push(l);let B=Sm.mo(c.targetId,l);i.push(B)}})))})),await Promise.all(a),n.hc.Tn(s),await(async function(c,l){let B=X(c);try{await B.persistence.runTransaction("notifyLocalViewChanges","readwrite",(d=>P.forEach(l,(p=>P.forEach(p.Vo,(C=>B.persistence.referenceDelegate.addReference(d,p.targetId,C))).next((()=>P.forEach(p.fo,(C=>B.persistence.referenceDelegate.removeReference(d,p.targetId,C)))))))))}catch(d){if(!_s(d))throw d;U(UE,"Failed to update sequence numbers: "+d)}for(let d of l){let p=d.targetId;if(!d.fromCache){let C=B.Lo.get(p),_=C.snapshotVersion,v=C.withLastLimboFreeSnapshotVersion(_);B.Lo=B.Lo.insert(p,v)}}})(n.localStore,i))}async function KF(r,e){let t=X(r);if(!t.currentUser.isEqual(e)){U(Is,"User change. New user:",e.toKey());let n=await dv(t.localStore,e);t.currentUser=e,(function(i,a){i.fc.forEach((o=>{o.forEach((c=>{c.reject(new G(O.CANCELLED,a))}))})),i.fc.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Ir(t,n.$o)}}function JF(r,e){let t=X(r),n=t.Ac.get(e);if(n&&n.Ec)return oe().add(n.key);{let s=oe(),i=t.Pc.get(e);if(!i)return s;for(let a of i??[]){let o=t.Tc.get(a);s=s.unionWith(o.view.Zu)}return s}}async function zF(r,e){let t=X(r),n=await QB(t.localStore,e.query,!0),s=e.view.cc(n);return t.isPrimaryClient&&Ym(t,e.targetId,s.ac),s}async function WF(r,e){let t=X(r);return Om(t.localStore,e).then((n=>Ir(t,n)))}async function QF(r,e,t,n){let s=X(r),i=await(function(o,c){let l=X(o),B=X(l.mutationQueue);return l.persistence.runTransaction("Lookup mutation documents","readonly",(d=>B.Wr(d,c).next((p=>p?l.localDocuments.getDocuments(d,p):P.resolve(null)))))})(s.localStore,e);i!==null?(t==="pending"?await Ja(s.remoteStore):t==="acknowledged"||t==="rejected"?($E(s,e,n||null),QE(s,e),(function(o,c){X(X(o).mutationQueue).Hr(c)})(s.localStore,e)):Y(6720,"Unknown batchState",{Sc:t}),await Ir(s,i)):U(Is,"Cannot apply mutation batch with id: "+e)}async function $F(r,e){let t=X(r);if(vh(t),XE(t),e===!0&&t.gc!==!0){let n=t.sharedClientState.getAllActiveQueryTargets(),s=await _T(t,n.toArray());t.gc=!0,await Vm(t.remoteStore,!0);for(let i of s)Ah(t.remoteStore,i)}else if(e===!1&&t.gc!==!1){let n=[],s=Promise.resolve();t.Pc.forEach(((i,a)=>{t.sharedClientState.isLocalQueryTarget(a)?n.push(a):s=s.then((()=>(Ma(t,a),La(t.localStore,a,!0)))),xa(t.remoteStore,a)})),await s,await _T(t,n),(function(a){let o=X(a);o.Ac.forEach(((c,l)=>{xa(o.remoteStore,l)})),o.Vc.t_(),o.Ac=new Map,o.Rc=new Fe(W.comparator)})(t),t.gc=!1,await Vm(t.remoteStore,!1)}}async function _T(r,e,t){let n=X(r),s=[],i=[];for(let a of e){let o,c=n.Pc.get(a);if(c&&c.length!==0){o=await Fa(n.localStore,qe(c[0])?c[0]:Ot(c[0]));for(let l of c){let B=n.Tc.get(l),d=await zF(n,B);d.snapshot&&i.push(d.snapshot)}}else{let l=await gv(n.localStore,a);o=await Fa(n.localStore,l),await WE(n,Pv(l),a,!1,o.resumeToken)}s.push(o)}return n.hc.Tn(i),s}function Pv(r){return cr(r)?r:XT(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function YF(r){return(function(t){return X(X(t).persistence).Ro()})(X(r).localStore)}async function XF(r,e,t,n){let s=X(r);if(s.gc)return void U(Is,"Ignoring unexpected query state notification.");let i=s.Pc.get(e);if(i&&i.length>0)switch(t){case"current":case"not-current":{let a;if(qe(i[0]))switch(lr(i[0])){case"collection_group":case"collection":a=await Om(s.localStore,GA(i[0]));break;case"documents":a=await(function(l,B){let d=X(l),p=oe(...SB(B).map((C=>W.fromPath(C))));return d.persistence.runTransaction("Get documents for pipeline","readonly",(C=>d.ko.getEntries(C,p))).then((C=>C))})(s.localStore,i[0]);break;default:gt(""),a=Zs()}else a=await Om(s.localStore,(function(l){return l.collectionGroup||(l.path.length%2==1?l.path.lastSegment():l.path.get(l.path.length-2))})(i[0]));let o=Ta.createSynthesizedRemoteEventForCurrentChange(e,t==="current",Me.EMPTY_BYTE_STRING);await Ir(s,a,o);break}case"rejected":await La(s.localStore,e,!0),Ma(s,e,n);break;default:Y(64155,t)}}async function ZF(r,e,t){let n=vh(r);if(n.gc){for(let s of e){if(n.Pc.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){U(Is,"Adding an already active target "+s);continue}let i=await gv(n.localStore,s),a=await Fa(n.localStore,i);await WE(n,Pv(i),a.targetId,!1,a.resumeToken),Ah(n.remoteStore,a)}for(let s of t)n.Pc.has(s)&&await La(n.localStore,s,!1).then((()=>{xa(n.remoteStore,s),Ma(n,s)})).catch(Es)}}function vh(r){let e=X(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=Rv.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=JF.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=GF.bind(null,e),e.hc.Tn=OF.bind(null,e.eventManager),e.hc.wc=FF.bind(null,e.eventManager),e}function XE(r){let e=X(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=UF.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=HF.bind(null,e),e}function eL(r,e,t){let n=X(r);(async function(i,a,o){try{let c=await a.getMetadata();if(await(function(C,_){let v=X(C),x=ze(_.createTime);return v.persistence.runTransaction("hasNewerBundle","readonly",(j=>v.f_.getBundleMetadata(j,_.id))).then((j=>!!j&&j.createTime.compareTo(x)>=0))})(i.localStore,c))return await a.close(),o._completeWith((function(C){return{taskState:"Success",documentsLoaded:C.totalDocuments,bytesLoaded:C.totalBytes,totalDocuments:C.totalDocuments,totalBytes:C.totalBytes}})(c)),Promise.resolve(new Set);o._updateProgress(vv(c));let l=new zm(c,a.serializer),B=await a.pa();for(;B;){let p=await l.$u(B);p&&o._updateProgress(p),B=await a.pa()}let d=await l.Qu(i.localStore);return await Ir(i,d.Gu,void 0),await(function(C,_){let v=X(C);return v.persistence.runTransaction("Save bundle","readwrite",(x=>v.f_.saveBundleMetadata(x,_)))})(i.localStore,c),o._completeWith(d.progress),Promise.resolve(d.Wu)}catch(c){return gt(Is,`Loading bundle failed with ${c}`),o._failWith(c),Promise.resolve(new Set)}})(n,e,t).then((s=>{n.sharedClientState.notifyBundleLoaded(s)}))}async function Jp(r,e){r.asyncQueue.verifyOperationInProgress(),U(gs,"Initializing OfflineComponentProvider");let t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener((async s=>{n.isEqual(s)||(await dv(e.localStore,s),n=s)})),e.persistence.setDatabaseDeletedListener((()=>r.terminate())),r._offlineComponents=e}async function yT(r,e){r.asyncQueue.verifyOperationInProgress();let t=await ZE(r);U(gs,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener((n=>pT(e.remoteStore,n))),r.setAppCheckTokenChangeListener(((n,s)=>pT(e.remoteStore,s))),r._onlineComponents=e}async function ZE(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){U(gs,"Using user provided OfflineComponentProvider");try{await Jp(r,r._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===O.FAILED_PRECONDITION||s.code===O.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;gt("Error using user provided cache. Falling back to memory cache: "+t),await Jp(r,new ps)}}else U(gs,"Using default OfflineComponentProvider"),await Jp(r,new ih(void 0));return r._offlineComponents}async function bh(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(U(gs,"Using user provided OnlineComponentProvider"),await yT(r,r._uninitializedComponentsProvider._online)):(U(gs,"Using default OnlineComponentProvider"),await yT(r,new Yn))),r._onlineComponents}function Nv(r){return ZE(r).then((e=>e.persistence))}function e_(r){return ZE(r).then((e=>e.localStore))}function Ov(r){return bh(r).then((e=>e.remoteStore))}function t_(r){return bh(r).then((e=>e.syncEngine))}function tL(r){return bh(r).then((e=>e.datastore))}async function Ua(r){let e=await bh(r),t=e.eventManager;return t.onListen=LF.bind(null,e.syncEngine),t.onUnlisten=kF.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=xF.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=VF.bind(null,e.syncEngine),t}function nL(r){return r.asyncQueue.enqueue((async()=>{let e=await Nv(r),t=await Ov(r);return e.setNetworkEnabled(!0),(function(s){let i=X(s);return i.la.delete(0),uu(i)})(t)}))}function rL(r){return r.asyncQueue.enqueue((async()=>{let e=await Nv(r),t=await Ov(r);return e.setNetworkEnabled(!1),(async function(s){let i=X(s);i.la.add(0),await Ka(i),i.Ta.set("Offline")})(t)}))}function Fv(r,e,t,n){let s=new ka(n),i=new Yc(e,s,t);return r.asyncQueue.enqueueAndForget((async()=>KE(await Ua(r),i))),()=>{s.Va(),r.asyncQueue.enqueueAndForget((async()=>JE(await Ua(r),i)))}}function Lv(r,e){let t=new ct;return r.asyncQueue.enqueueAndForget((async()=>(async function(s,i,a){try{let o=await(function(l,B){let d=X(l);return d.persistence.runTransaction("read document","readonly",(p=>d.localDocuments.getDocument(p,B)))})(s,i);o.isFoundDocument()?a.resolve(o):o.isNoDocument()?a.resolve(null):a.reject(new G(O.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(o){let c=Wa(o,`Failed to get document '${i} from cache`);a.reject(c)}})(await e_(r),e,t))),t.promise}function n_(r,e,t={}){let n=new ct;return r.asyncQueue.enqueueAndForget((async()=>(function(i,a,o,c,l){let B=new ka({next:p=>{B.Va(),a.enqueueAndForget((()=>JE(i,d)));let C=p.docs.has(o);!C&&p.fromCache?l.reject(new G(O.UNAVAILABLE,"Failed to get document because the client is offline.")):C&&p.fromCache&&c&&c.source==="server"?l.reject(new G(O.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(p)},error:p=>l.reject(p)}),d=new Yc(Ri(o.path),B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return KE(i,d)})(await Ua(r),r.asyncQueue,e,t,n))),n.promise}function xv(r,e){let t=new ct;return r.asyncQueue.enqueueAndForget((async()=>(async function(s,i,a){try{let o=await QB(s,i,!0),c=new sh(i,o.Wo),l=c.Xu(o.documents),B=c.applyChanges(l,!1);a.resolve(B.snapshot)}catch(o){let c=Wa(o,`Failed to execute query '${i} against cache`);a.reject(c)}})(await e_(r),e,t))),t.promise}function r_(r,e,t={}){let n=new ct;return r.asyncQueue.enqueueAndForget((async()=>(function(i,a,o,c,l){let B=new ka({next:p=>{B.Va(),a.enqueueAndForget((()=>JE(i,d))),p.fromCache&&c.source==="server"?l.reject(new G(O.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(p)},error:p=>l.reject(p)}),d=new Yc(o instanceof jg?VO(o):o,B,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return KE(i,d)})(await Ua(r),r.asyncQueue,e,t,n))),n.promise}function kv(r,e){let t=new ct;return r.asyncQueue.enqueueAndForget((async()=>MF(await t_(r),e,t))),t.promise}function Vv(r,e){let t=new ka(e);return r.asyncQueue.enqueueAndForget((async()=>(function(s,i){X(s).Du.add(i),i.next()})(await Ua(r),t))),()=>{t.Va(),r.asyncQueue.enqueueAndForget((async()=>(function(s,i){X(s).Du.delete(i)})(await Ua(r),t)))}}function Mv(r,e,t){let n=new ct;return r.asyncQueue.enqueueAndForget((async()=>{let s=await tL(r);new Zm(r.asyncQueue,s,t,e,n).Lc()})),n.promise}function sL(r,e,t,n){let s=(function(a,o){let c;return c=typeof a=="string"?cA().encode(a):a,(function(B,d){return new Gm(B,d)})((function(B,d){if(B instanceof Uint8Array)return fT(B,d);if(B instanceof ArrayBuffer)return fT(new Uint8Array(B),d);if(B instanceof ReadableStream)return B.getReader();throw new Error("Source of `toByteStreamReader` has to be a ArrayBuffer or ReadableStream")})(c),o)})(t,su(e));r.asyncQueue.enqueueAndForget((async()=>{eL(await t_(r),s,n)}))}function iL(r,e){return r.asyncQueue.enqueue((async()=>(function(n,s){let i=X(n);return i.persistence.runTransaction("Get named query","readonly",(a=>i.f_.getNamedQuery(a,s)))})(await e_(r),e)))}function lu(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}function IT(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}function mt(r){if(r._terminated)throw new G(O.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Gv(r),r._firestoreClient}function Gv(r){let e=r._freezeSettings(),t=yO(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new eE(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}function i_(r,e){gt("enableIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");let t=r._freezeSettings();return Uv(r,Yn.provider,{build:n=>new Ga(n,t.cacheSizeBytes,e?.forceOwnership)}),Promise.resolve()}async function a_(r){gt("enableMultiTabIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");let e=r._freezeSettings();Uv(r,Yn.provider,{build:t=>new Xc(t,e.cacheSizeBytes)})}function Uv(r,e,t){if((r=me(r,Ge))._firestoreClient||r._terminated)throw new G(O.FAILED_PRECONDITION,"Firestore has already been started and persistence can no longer be enabled. You can only enable persistence before calling any other methods on a Firestore object.");if(r._componentsProvider||r._getSettings().localCache)throw new G(O.FAILED_PRECONDITION,"SDK cache is already specified.");r._componentsProvider={_online:e,_offline:t},Gv(r)}function o_(r){if(r._initialized&&!r._terminated)throw new G(O.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");let e=new ct;return r._queue.enqueueAndForgetEvenWhileRestricted((async()=>{try{await(async function(n){if(!cs.Ye())return Promise.resolve();let s=n+Bv;await cs.delete(s)})(GE(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}})),e.promise}function c_(r){return(function(t){let n=new ct;return t.asyncQueue.enqueueAndForget((async()=>qF(await t_(t),n))),n.promise})(mt(r=me(r,Ge)))}function u_(r){return nL(mt(r=me(r,Ge)))}function l_(r){return rL(mt(r=me(r,Ge)))}function B_(r,e){let t=mt(r=me(r,Ge)),n=new ch;return sL(t,r._databaseId,e,n),n}function h_(r,e){return iL(mt(r=me(r,Ge)),e).then((t=>t?new Ct(r,null,t.query):null))}function oL(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Y(61501,{type:r})}}function Rh(r,e){return r instanceof Tt&&e instanceof Tt?r._firestore===e._firestore&&r._key.isEqual(e._key)&&(r._document===null?e._document===null:r._document.isEqual(e._document))&&r._converter===e._converter:r instanceof Ft&&e instanceof Ft&&r._firestore===e._firestore&&Ch(r.query,e.query)&&r.metadata.isEqual(e.metadata)&&r._snapshot.isEqual(e._snapshot)}var Ha,ns,pa,V0,M0,Fe,da,Hn,Ae,Yl,O,G,Vn,Xl,ce,G0,je,Xt,W,_D,yD,Te,eB,Me,U0,RT,ST,PT,NT,Wp,Qp,pr,es,oE,LT,Zr,cE,fi,qn,jt,pt,kT,ft,_a,is,gr,Cr,Ic,mr,gi,Ci,mi,Xp,Ue,ya,as,In,Er,Dc,Dn,nB,de,De,tg,ng,rg,sg,rB,ig,ag,os,ne,st,Ia,Ei,ui,Da,un,cg,Tn,lg,Ze,Ce,An,eO,iA,tO,nO,rO,sO,iO,Bg,ii,Ta,Ac,fa,aB,oB,cB,ac,hg,aO,oO,cO,dg,qt,ln,Kn,yn,tt,ct,uB,lB,mg,BB,Eg,_g,hB,dB,yg,MD,fB,kl,Mp,CO,Ig,Dg,wt,oc,pB,Rc,GD,gB,Tg,Ag,vg,bg,_O,UD,HD,AA,Ht,It,vA,CB,P,Yt,mB,cs,Rg,hi,Sg,qD,jD,wO,Pg,EB,Ng,SA,JD,_B,iu,Ct,ye,wn,en,IO,Og,yB,wB,Fg,Sc,Lg,xg,kg,Vg,DO,vt,_r,$t,Mg,Gg,ai,yr,_i,k,us,DB,TB,Ug,Nc,Lt,AB,vB,bB,yi,wi,va,ba,Ii,Wn,RB,Hg,on,qg,jg,dt,b,Kg,Jg,zg,PO,NO,Di,Wg,Qg,$g,Yg,Xg,Zg,Ra,eC,tC,PB,nC,rC,sC,iC,aC,oC,cC,uC,lC,BC,Bs,hC,dC,fC,pC,gC,CC,mC,EC,_C,yC,wC,IC,DC,TC,AC,vC,bC,RC,hs,SC,PC,NC,OC,FC,LC,xC,kC,VC,MC,GC,Oc,UC,HC,qC,jC,Fc,Lc,NB,ts,OO,FO,LO,xO,kc,KC,JC,zC,Vc,WC,QC,$C,OB,YC,XC,Gc,ZC,FB,Xs,cu,na,Uc,GO,_n,QD,oi,$D,UO,Sa,LB,HO,Wl,qO,zA,jO,Hc,em,Pa,WA,KO,Na,JO,FE,zO,xB,di,qc,WO,Oa,QO,wh,$O,Ih,YO,LE,XO,tm,ZO,Cc,eF,QA,tF,mc,nF,$A,rF,Dh,sF,nm,iF,YA,aF,xE,oF,XA,cF,ZA,ev,kE,uF,tv,lF,jc,Kc,Ti,VB,GB,sm,UB,im,ur,sa,am,om,cm,ni,ri,HB,hm,Jc,aT,Gl,dm,ds,fm,pm,jB,Cm,mm,Em,KB,_m,ym,wm,zc,et,Im,Dm,Tm,Am,Wc,vm,JB,zB,bm,Yr,Hp,qp,jp,Bv,Rm,Sm,Pm,WB,UE,CF,Nm,Fm,Lm,$n,xm,ka,Mm,Gm,Ec,Um,Hm,Iv,Dv,Tv,kn,YB,_c,XB,qm,Qc,yc,ZB,$c,eh,Va,jm,Km,Jm,Yc,th,zm,nh,rh,sh,Is,Wm,Qm,$m,ps,ih,Ga,Xc,Yn,Xm,Zm,gs,eE,Qa,aL,bi,ah,wT,oh,ch,s_,Ge,Xn,Un,Tt,hr,Ft,d_=We(()=>{Ls();Bn();_p();Fs();Ap();CD();/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ha="12.19.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ns=new Rn("@firebase/firestore");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pa=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=k0(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}};V0=55296,M0=57343;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fe=class r{constructor(e,t){this.comparator=e,this.root=t||Hn.EMPTY}insert(e,t){return new r(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Hn.BLACK,null,null))}remove(e){return new r(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Hn.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,n)=>(e(t,n),!1)))}toString(){let e=[];return this.inorderTraversal(((t,n)=>(e.push(`${t}:${n}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new da(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new da(this.root,e,this.comparator,!1)}getReverseIterator(){return new da(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new da(this.root,e,this.comparator,!0)}},da=class{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Hn=class r{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new r(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this,i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Y(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Y(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw Y(27949);return e+(this.isRed()?0:1)}};Hn.EMPTY=null,Hn.RED=!0,Hn.BLACK=!1;Hn.EMPTY=new class{constructor(){this.size=0}get key(){throw Y(57766)}get value(){throw Y(16141)}get color(){throw Y(16727)}get left(){throw Y(29726)}get right(){throw Y(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new Hn(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ae=class r{constructor(e){this.comparator=e,this.data=new Fe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,n)=>(e(t),!1)))}forEachInRange(e,t){let n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Yl(this.data.getIterator())}getIteratorFrom(e){return new Yl(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((n=>{t=t.add(n)})),t}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new r(this.comparator);return t.data=e,t}},Yl=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */O={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},G=class extends Qe{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vn="__name__",Xl=class r{constructor(e,t,n){t===void 0?t=0:t>e.length&&Y(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&Y(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return r.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof r?e.forEach((n=>{t.push(n)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let n=Math.min(e.length,t.length);for(let s=0;s<n;s++){let i=r.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return ae(e.length,t.length)}static compareSegments(e,t){let n=r.isNumericId(e),s=r.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(e).compare(r.extractNumericId(t)):zp(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ar.fromString(e.substring(4,e.length-2))}},ce=class r extends Xl{construct(e,t,n){return new r(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let n of e){if(n.indexOf("//")>=0)throw new G(O.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter((s=>s.length>0)))}return new r(t)}static emptyPath(){return new r([])}},G0=/^[_a-zA-Z][_a-zA-Z0-9]*$/,je=class ua extends Xl{construct(e,t,n){return new ua(e,t,n)}static isValidIdentifier(e){return G0.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ua.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Vn}static keyField(){return new ua([Vn])}static fromServerFormat(e){let t=[],n="",s=0,i=()=>{if(n.length===0)throw new G(O.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""},a=!1;for(;s<e.length;){let o=e[s];if(o==="\\"){if(s+1===e.length)throw new G(O.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new G(O.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else o==="`"?(a=!a,s++):o!=="."||a?(n+=o,s++):(i(),s++)}if(i(),a)throw new G(O.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ua(t)}static emptyPath(){return new ua([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xt=class r{constructor(e){this.fields=e,e.sort(je.comparator)}static empty(){return new r([])}unionWith(e){let t=new Ae(je.comparator);for(let n of this.fields)t=t.add(n);for(let n of e)t=t.add(n);return new r(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ga(this.fields,e.fields,((t,n)=>t.isEqual(n)))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */W=class r{constructor(e){this.path=e}static fromPath(e){return new r(ce.fromString(e))}static fromName(e){return new r(ce.fromString(e).popFirst(5))}static empty(){return new r(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new r(new ce(e.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_D=-62135596800,yD=1e6,Te=class r{static now(){return r.fromMillis(Date.now())}static fromDate(e){return r.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*yD);return new r(t,n)}static fromInstant(e){if(!e||typeof e.t!="bigint")throw new G(O.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(e.t)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{let s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new r(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new G(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new G(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<_D)throw new G(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new G(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/yD}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new G(O.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ae(this.nanoseconds,e.nanoseconds):ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(tu(e,r._jsonSchema))return new r(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-_D;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Te._jsonSchemaVersion="firestore/timestamp/1.0",Te._jsonSchema={type:rt("string",Te._jsonSchemaVersion),seconds:rt("number"),nanoseconds:rt("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */eB=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Me=class r{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new eB("Invalid base64 string: "+i):i}})(e);return new r(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new r(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Me.EMPTY_BYTE_STRING=new Me("");U0=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */RT="server_timestamp",ST="__type__",PT="__previous_value__",NT="__local_write_time__";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Wp=class{constructor(e,t,n,s,i,a,o,c,l,B,d,p,C){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=o,this.longPollingOptions=c,this.useFetchStreams=l,this.isUsingEmulator=B,this.apiKey=d,this._customHeaders=p,this.grpcFlowControlWindow=C}},Qp="(default)",pr=class r{constructor(e,t){this.projectId=e,this.database=t||Qp}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Qp}isEqual(e){return e instanceof r&&e.projectId===this.projectId&&e.database===this.database}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */es=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */oE="__type__",LT="__max__",Zr={mapValue:{fields:{__type__:{stringValue:LT}}}},cE="__vector__",fi="value",qn={nullValue:"NULL_VALUE"},jt={booleanValue:!0},pt={booleanValue:!1};kT={mapValue:{fields:{[oE]:{stringValue:cE},[fi]:{arrayValue:{}}}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ft=class r{constructor(e){this.value=e}static empty(){return new r({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!ci(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=hc(t)}setAll(e){let t=je.emptyPath(),n={},s=[];e.forEach(((a,o)=>{if(!t.isImmediateParentOf(o)){let c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=o.popLast()}a?n[o.lastSegment()]=hc(a):s.push(o.lastSegment())}));let i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){let t=this.field(e.popLast());ci(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return cn(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];ci(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){Cs(t,((s,i)=>e[s]=i));for(let s of n)delete e[s]}clone(){return new r(hc(this.value))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_a=class{constructor(){this._=void 0}};is=class extends _a{},gr=class extends _a{constructor(e){super(),this.elements=e}};Cr=class extends _a{constructor(e){super(),this.elements=e}};Ic=class extends _a{constructor(e,t){super(),this.serializer=e,this.h=t}},mr=class extends Ic{},gi=class extends Ic{},Ci=class extends Ic{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */mi=class{constructor(e,t){this.field=e,this.transform=t}};Xp=class{constructor(e,t){this.version=e,this.transformResults=t}},Ue=class r{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new r}static exists(e){return new r(void 0,e)}static updateTime(e){return new r(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};ya=class{};as=class extends ya{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},In=class extends ya{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};Er=class extends ya{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Dc=class extends ya{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Dn=class{constructor(e,t){this.position=e,this.inclusive=t}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */nB=class{},de=class r extends nB{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new tg(e,t,n):t==="array-contains"?new sg(e,n):t==="in"?new rB(e,n):t==="not-in"?new ig(e,n):t==="array-contains-any"?new ag(e,n):new r(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new ng(e,n):new rg(e,n)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(At(t,this.value)):t!==null&&it(this.value)===it(t)&&this.matchesComparison(At(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Y(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},De=class r extends nB{constructor(e,t){super(),this.filters=e,this.op=t,this.I=null}static create(e,t){return new r(e,t)}matches(e){return wa(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.I!==null||(this.I=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.I}getFilters(){return Object.assign([],this.filters)}};tg=class extends de{constructor(e,t,n){super(e,t,n),this.key=W.fromName(n.referenceValue)}matches(e){let t=W.comparator(e.key,this.key);return this.matchesComparison(t)}},ng=class extends de{constructor(e,t){super(e,"in",t),this.keys=QT("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},rg=class extends de{constructor(e,t){super(e,"not-in",t),this.keys=QT("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};sg=class extends de{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return ss(t)&&wc(t.arrayValue,this.value)}},rB=class extends de{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&wc(this.value.arrayValue,t)}},ig=class extends de{constructor(e,t){super(e,"not-in",t)}matches(e){if(wc(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!wc(this.value.arrayValue,t)}},ag=class extends de{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!ss(t)||!t.arrayValue.values)&&t.arrayValue.values.some((n=>wc(this.value.arrayValue,n)))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */os=class{constructor(e,t="asc"){this.field=e,this.dir=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ne=class r{static fromTimestamp(e){return new r(e)}static min(){return new r(new Te(0,0))}static max(){return new r(new Te(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */st=class r{constructor(e,t,n,s,i,a,o){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=a,this.documentState=o}static newInvalidDocument(e){return new r(e,0,ne.min(),ne.min(),ne.min(),ft.empty(),0)}static newFoundDocument(e,t,n,s){return new r(e,1,t,ne.min(),n,s,0)}static newNoDocument(e,t){return new r(e,2,t,ne.min(),ne.min(),ft.empty(),0)}static newUnknownDocument(e,t){return new r(e,3,t,ne.min(),ne.min(),ft.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ne.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ft.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ft.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ne.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof r&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ia=-1,Ei=class{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}};Ei.UNKNOWN_ID=-1;ui=class{constructor(e,t){this.fieldPath=e,this.kind=t}},Da=class r{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new r(0,un.min())}};un=class r{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new r(ne.min(),W.empty(),Ia)}static max(){return new r(ne.max(),W.empty(),Ia)}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */cg=class{constructor(e,t=null,n=[],s=[],i=null,a=null,o=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=a,this.endAt=o,this.R=null}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Tn=class{constructor(e,t=null,n=[],s=[],i=null,a="F",o=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=a,this.startAt=o,this.endAt=c,this.A=null,this.V=null,this.m=null,this.startAt,this.endAt}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */lg=class{constructor(e,t){this.count=e,this.unchangedNames=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */(Ce=Ze||(Ze={}))[Ce.OK=0]="OK",Ce[Ce.CANCELLED=1]="CANCELLED",Ce[Ce.UNKNOWN=2]="UNKNOWN",Ce[Ce.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ce[Ce.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ce[Ce.NOT_FOUND=5]="NOT_FOUND",Ce[Ce.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ce[Ce.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ce[Ce.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ce[Ce.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ce[Ce.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ce[Ce.ABORTED=10]="ABORTED",Ce[Ce.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ce[Ce.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ce[Ce.INTERNAL=13]="INTERNAL",Ce[Ce.UNAVAILABLE=14]="UNAVAILABLE",Ce[Ce.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */An=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Cs(this.inner,((t,n)=>{for(let[s,i]of n)e(s,i)}))}isEmpty(){return bT(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */eO=new Fe(W.comparator);iA=new Fe(W.comparator);tO=new Fe(W.comparator),nO=new Ae(W.comparator);rO=new Ae(ae);/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sO=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */iO=new ar([4294967295,4294967295],0);Bg=class r{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new ii(`Invalid padding: ${t}`);if(n<0)throw new ii(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new ii(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new ii(`Invalid padding when bitmap length is 0: ${t}`);this.p=8*e.length-t,this.S=ar.fromNumber(this.p)}v(e,t,n){let s=e.add(t.multiply(ar.fromNumber(n)));return s.compare(iO)===1&&(s=new ar([s.getBits(0),s.getBits(1)],0)),s.modulo(this.S).toNumber()}D(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.p===0)return!1;let t=LD(e),[n,s]=xD(t);for(let i=0;i<this.hashCount;i++){let a=this.v(n,s,i);if(!this.D(a))return!1}return!0}static create(e,t,n){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new r(i,s,t);return n.forEach((o=>a.insert(o))),a}insert(e){if(this.p===0)return;let t=LD(e),[n,s]=xD(t);for(let i=0;i<this.hashCount;i++){let a=this.v(n,s,i);this.C(a)}}C(e){let t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}},ii=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ta=class r{constructor(e,t,n,s,i,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){let s=new Map;return s.set(e,Ac.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new r(ne.min(),s,new Fe(ae),nt(),nt(),oe())}},Ac=class r{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new r(n,t,oe(),oe(),oe())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */fa=class{constructor(e,t,n,s){this.F=e,this.removedTargetIds=t,this.key=n,this.O=s}},aB=class{constructor(e,t){this.targetId=e,this.M=t}},oB=class{constructor(e,t,n=Me.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}},cB=class{constructor(e){this.targetId=e,this.N=0,this.L=kD(),this.B=Me.EMPTY_BYTE_STRING,this.U=!1,this.k=!0}get current(){return this.U}get resumeToken(){return this.B}get q(){return this.N!==0}get $(){return this.k}K(e){e.approximateByteSize()>0&&(this.k=!0,this.B=e)}W(){let e=oe(),t=oe(),n=oe();return this.L.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:Y(38017,{changeType:i})}})),new Ac(this.B,this.U,e,t,n)}G(){this.k=!1,this.L=kD()}j(e,t){this.k=!0,this.L=this.L.insert(e,t)}H(e){this.k=!0,this.L=this.L.remove(e)}J(){this.N+=1}Y(){this.N-=1,K(this.N>=0,3241,{N:this.N,targetId:this.targetId})}Z(){this.k=!0,this.U=!0}},ac="WatchChangeAggregator",hg=class{constructor(e){this.X=e,this.ee=new Map,this.te=nt(),this.ne=xl(),this.re=nt(),this.ie=xl(),this.se=new Fe(ae)}_e(e){for(let t of e.F)e.O&&e.O.isFoundDocument()?this.oe(t,e.O):this.ae(t,e.key,e.O);for(let t of e.removedTargetIds)this.ae(t,e.key,e.O)}ue(e){this.forEachTarget(e,(t=>{let n=this.ee.get(t);if(n)switch(e.state){case 0:this.ce(t)&&n.K(e.resumeToken);break;case 1:n.Y(),n.q||n.G(),n.K(e.resumeToken);break;case 2:n.Y(),n.q||this.removeTarget(t);break;case 3:this.ce(t)&&(n.Z(),n.K(e.resumeToken));break;case 4:this.ce(t)&&(this.le(t),n.K(e.resumeToken));break;default:Y(56790,{state:e.state})}else U(ac,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ee.forEach(((n,s)=>{this.ce(s)&&t(s)}))}Ee(e){return cr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:dE(e)}he(e){let t=e.targetId,n=e.M.count,s=this.Te(t);if(s){let i=s.target;if(this.Ee(i))if(n===0){let a=new W(cr(i)?ce.fromString(i.getPipelineDocuments()[0]):i.path);this.ae(t,a,st.newNoDocument(a,ne.min()))}else K(n===1,20013,"Single document existence filter with count: "+n);else{let a=this.Pe(t);if(a!==n){let o=this.Ie(e),c=o?this.Re(o,e,a):1;if(c!==0){this.le(t);let l=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.se=this.se.insert(t,l)}sO?.Ae((function(B,d,p,C,_){let v={localCacheCount:B,existenceFilterCount:d.count,databaseId:p.database,projectId:p.projectId},x=d.unchangedNames;return x&&(v.bloomFilter={applied:_===0,hashCount:x?.hashCount??0,bitmapLength:x?.bits?.bitmap?.length??0,padding:x?.bits?.padding??0,mightContain:j=>C?.mightContain(j)??!1}),v})(a,e.M,this.X.Ve(),o,c))}}}}Ie(e){let t=e.M.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t,a,o;try{a=fr(n).toUint8Array()}catch(c){if(c instanceof eB)return gt("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{o=new Bg(a,s,i)}catch(c){return gt(c instanceof ii?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return o.p===0?null:o}Re(e,t,n){return t.M.count===n-this.de(e,t.targetId)?0:2}de(e,t){let n=this.X.getRemoteKeysForTarget(t),s=0;return n.forEach((i=>{let a=this.X.Ve(),o=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(o)||(this.ae(t,i,null),s++)})),s}fe(e){let t=new Map;this.ee.forEach(((i,a)=>{let o=this.Te(a);if(o){if(i.current&&this.Ee(o.target)){let c=cr(o.target)?ce.fromString(o.target.getPipelineDocuments()[0]):o.target.path,l=new W(c);this.me(l).has(a)||this.pe(a,l)||this.ae(a,l,st.newNoDocument(l,e))}i.$&&(t.set(a,i.W()),i.G())}}));let n=oe();this.ie.forEach(((i,a)=>{let o=!0;a.forEachWhile((c=>{let l=this.Te(c);return!l||l.purpose==="TargetPurposeLimboResolution"||(o=!1,!1)})),o&&(n=n.add(i))})),this.te.forEach(((i,a)=>a.setReadTime(e))),this.re.forEach(((i,a)=>a.setReadTime(e)));let s=new Ta(e,t,this.se,this.te,this.re,n);return this.te=nt(),this.ne=xl(),this.re=nt(),this.ie=xl(),this.se=new Fe(ae),s}oe(e,t){let n=this.ee.get(e);if(!n||!this.ce(e))return void U(ac,`addDocumentToTarget received document for unknown inactive target (${e})`);let s=this.pe(e,t.key)?2:0;n.j(t.key,s),cr(this.Te(e).target)&&this.Te(e).target.getPipelineFlavor()!=="exact"?this.re=this.re.insert(t.key,t):this.te=this.te.insert(t.key,t),this.ne=this.ne.insert(t.key,this.me(t.key).add(e)),this.ie=this.ie.insert(t.key,this.ge(t.key).add(e))}ae(e,t,n){let s=this.ee.get(e);s&&this.ce(e)?(this.pe(e,t)?s.j(t,1):s.H(t),this.ie=this.ie.insert(t,this.ge(t).delete(e)),this.ie=this.ie.insert(t,this.ge(t).add(e)),n&&(cr(this.Te(e).target)&&this.Te(e).target.getPipelineFlavor()!=="exact"?this.re=this.re.insert(t,n):this.te=this.te.insert(t,n))):U(ac,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ee.delete(e)}Pe(e){let t=this.ee.get(e);if(!t)return 0;let n=t.W();return this.X.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}J(e){let t=this.ee.get(e);t||(U(ac,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new cB(e),this.ee.set(e,t)),t.J()}ge(e){let t=this.ie.get(e);return t||(t=new Ae(ae),this.ie=this.ie.insert(e,t)),t}me(e){let t=this.ne.get(e);return t||(t=new Ae(ae),this.ne=this.ne.insert(e,t)),t}ce(e){let t=this.Te(e)!==null;return t||U(ac,"Detected inactive target",e),t}Te(e){let t=this.ee.get(e);return t===void 0||t.q?null:this.X.ye(e)}le(e){this.ee.set(e,new cB(e)),this.X.getRemoteKeysForTarget(e).forEach((t=>{this.ae(e,t,null)}))}pe(e,t){return this.X.getRemoteKeysForTarget(e).has(t)}};aO={asc:"ASCENDING",desc:"DESCENDING"},oO={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},cO={and:"AND",or:"OR"},dg=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */qt=class r{constructor(e){this._byteString=e}static fromBase64String(e){try{return new r(Me.fromBase64String(e))}catch(t){throw new G(O.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new r(Me.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:r._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(tu(e,r._jsonSchema))return r.fromBase64String(e.bytes)}};qt._jsonSchemaVersion="firestore/bytes/1.0",qt._jsonSchema={type:rt("string",qt._jsonSchemaVersion),bytes:rt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ln=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new G(O.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new je(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Kn=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */yn=class r{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new G(O.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new G(O.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ae(this._lat,e._lat)||ae(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(e){if(tu(e,r._jsonSchema))return new r(e.latitude,e.longitude)}};yn._jsonSchemaVersion="firestore/geoPoint/1.0",yn._jsonSchema={type:rt("string",yn._jsonSchemaVersion),latitude:rt("number"),longitude:rt("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */tt=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};tt.UNAUTHENTICATED=new tt(null),tt.GOOGLE_CREDENTIALS=new tt("google-credentials-uid"),tt.FIRST_PARTY=new tt("first-party-uid"),tt.MOCK_USER=new tt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ct=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */uB=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},lB=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(tt.UNAUTHENTICATED)))}shutdown(){}},mg=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},BB=class{constructor(e){this.De=e,this.currentUser=tt.UNAUTHENTICATED,this.xe=0,this.forceRefresh=!1,this.auth=null}start(e,t){K(this.Ce===void 0,42304);let n=this.xe,s=c=>this.xe!==n?(n=this.xe,t(c)):Promise.resolve(),i=new ct;this.Ce=()=>{this.xe++,this.currentUser=this.Fe(),i.resolve(),i=new ct,e.enqueueRetryable((()=>s(this.currentUser)))};let a=()=>{let c=i;e.enqueueRetryable((async()=>{await c.promise,await s(this.currentUser)}))},o=c=>{U("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Ce&&(this.auth.addAuthTokenListener(this.Ce),a())};this.De.onInit((c=>o(c))),setTimeout((()=>{if(!this.auth){let c=this.De.getImmediate({optional:!0});c?o(c):(U("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new ct)}}),0),a()}getToken(){let e=this.xe,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((n=>this.xe!==e?(U("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(K(typeof n.accessToken=="string",31837,{Oe:n}),new uB(n.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Ce&&this.auth.removeAuthTokenListener(this.Ce),this.Ce=void 0}Fe(){let e=this.auth&&this.auth.getUid();return K(e===null||typeof e=="string",2055,{Me:e}),new tt(e)}},Eg=class{constructor(e,t,n){this.Ne=e,this.Le=t,this.Be=n,this.type="FirstParty",this.user=tt.FIRST_PARTY,this.Ue=new Map}ke(){return this.Be?this.Be():null}get headers(){this.Ue.set("X-Goog-AuthUser",this.Ne);let e=this.ke();return e&&this.Ue.set("Authorization",e),this.Le&&this.Ue.set("X-Goog-Iam-Authorization-Token",this.Le),this.Ue}},_g=class{constructor(e,t,n){this.Ne=e,this.Le=t,this.Be=n}getToken(){return Promise.resolve(new Eg(this.Ne,this.Le,this.Be))}start(e,t){e.enqueueRetryable((()=>t(tt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},hB=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},dB=class{constructor(e,t){this.qe=t,this.forceRefresh=!1,this.appCheck=null,this.$e=null,this.Ke=null,Pe(e)&&e.settings.appCheckToken&&(this.Ke=e.settings.appCheckToken)}start(e,t){K(this.Ce===void 0,3512);let n=i=>{i.error!=null&&U("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let a=i.token!==this.$e;return this.$e=i.token,U("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.Ce=i=>{e.enqueueRetryable((()=>n(i)))};let s=i=>{U("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Ce&&this.appCheck.addTokenListener(this.Ce)};this.qe.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){let i=this.qe.getImmediate({optional:!0});i?s(i):U("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.Ke)return Promise.resolve(new hB(this.Ke));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(K(typeof t.token=="string",44558,{tokenResult:t}),this.$e=t.token,new hB(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Ce&&this.appCheck.removeTokenListener(this.Ce),this.Ce=void 0}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */yg=class{Qe(e){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */MD="ConnectivityMonitor",fB=class{constructor(){this.We=()=>this.Ge(),this.ze=()=>this.je(),this.He=[],this.Je()}Qe(e){this.He.push(e)}shutdown(){window.removeEventListener("online",this.We),window.removeEventListener("offline",this.ze)}Je(){window.addEventListener("online",this.We),window.addEventListener("offline",this.ze)}Ge(){U(MD,"Network connectivity changed: AVAILABLE");for(let e of this.He)e(0)}je(){U(MD,"Network connectivity changed: UNAVAILABLE");for(let e of this.He)e(1)}static Ye(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */kl=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Mp="RestConnection",CO={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},Ig=class{get Ze(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Xe=t+"://"+e.host,this.et=`projects/${n}/databases/${s}`,this.tt=this.databaseId.database===Qp?`project_id=${n}`:`project_id=${n}&database_id=${s}`}nt(e,t,n,s,i){let a=wg(),o=this.rt(e,t.toUriEncodedString());U(Mp,`Sending RPC '${e}' ${a}:`,o,n);let c={"google-cloud-resource-prefix":this.et,"x-goog-request-params":this.tt};this.it(c,s,i);let{host:l}=new URL(o),B=Ns(l);return this.st(e,o,c,n,B).then((d=>(U(Mp,`Received RPC '${e}' ${a}: `,d),d)),(d=>{throw gt(Mp,`RPC '${e}' ${a} failed with error: `,d,"url: ",o,"request:",n),d}))}_t(e,t,n,s,i,a){return this.nt(e,t,n,s,i)}it(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Ha})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((s,i)=>e[i]=s)),n&&n.headers.forEach(((s,i)=>e[i]=s)),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}rt(e,t){let n=CO[e],s=`${this.Xe}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Dg=class{constructor(e){this.ot=e.ot,this.ut=e.ut}ct(e){this.lt=e}Et(e){this.ht=e}Tt(e){this.Pt=e}onMessage(e){this.It=e}close(){this.ut()}send(e){this.ot(e)}Rt(){this.lt()}At(){this.ht()}Vt(e){this.Pt(e)}dt(e){this.It(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wt="WebChannelConnection",oc=(r,e,t)=>{r.listen(e,(n=>{try{t(n)}catch(s){setTimeout((()=>{throw s}),0)}}))},pB=class r extends Ig{constructor(e){super(e),this.ft=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static gt(){if(!r.yt){let e=Dp();oc(e,Ip.STAT_EVENT,(t=>{t.stat===Al.PROXY?U(wt,"STAT_EVENT: detected buffering proxy"):t.stat===Al.NOPROXY&&U(wt,"STAT_EVENT: detected no buffering proxy")})),r.yt=!0}}st(e,t,n,s,i){let a=wg();return new Promise(((o,c)=>{let l=new yp;l.setWithCredentials(!0),l.listenOnce(wp.COMPLETE,(()=>{try{switch(l.getLastErrorCode()){case ec.NO_ERROR:let d=l.getResponseJson();U(wt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(d)),o(d);break;case ec.TIMEOUT:U(wt,`RPC '${e}' ${a} timed out`),c(new G(O.DEADLINE_EXCEEDED,"Request time out"));break;case ec.HTTP_ERROR:let p=l.getStatus();if(U(wt,`RPC '${e}' ${a} failed with status:`,p,"response text:",l.getResponseText()),p>0){let C=l.getResponseJson();Array.isArray(C)&&(C=C[0]);let _=C?.error;if(_&&_.status&&_.message){let v=(function(j){let Z=j.toLowerCase().replace(/_/g,"-");return Object.values(O).indexOf(Z)>=0?Z:O.UNKNOWN})(_.status);c(new G(v,_.message))}else c(new G(O.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new G(O.UNAVAILABLE,"Connection failed."));break;default:Y(9055,{wt:e,streamId:a,bt:l.getLastErrorCode(),St:l.getLastError()})}}finally{U(wt,`RPC '${e}' ${a} completed.`)}}));let B=JSON.stringify(s);U(wt,`RPC '${e}' ${a} sending request:`,s),l.send(t,"POST",B,n,15)}))}vt(e,t,n){let s=wg(),i=[this.Xe,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),o={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(o.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(o.useFetchStreams=!0),this.it(o.initMessageHeaders,t,n),o.encodeInitMessageHeaders=!0;let l=i.join("");U(wt,`Creating RPC '${e}' stream ${s}: ${l}`,o);let B=a.createWebChannel(l,o);this.Dt(B);let d=!1,p=!1,C=new Dg({ot:_=>{p?U(wt,`Not sending because RPC '${e}' stream ${s} is closed:`,_):(d||(U(wt,`Opening RPC '${e}' stream ${s} transport.`),B.open(),d=!0),U(wt,`RPC '${e}' stream ${s} sending:`,_),B.send(_))},ut:()=>B.close()});return oc(B,Zi.EventType.OPEN,(()=>{p||(U(wt,`RPC '${e}' stream ${s} transport opened.`),C.Rt())})),oc(B,Zi.EventType.CLOSE,(()=>{p||(p=!0,U(wt,`RPC '${e}' stream ${s} transport closed`),C.Vt(),this.xt(B))})),oc(B,Zi.EventType.ERROR,(_=>{p||(p=!0,gt(wt,`RPC '${e}' stream ${s} transport errored. Name:`,_.name,"Message:",_.message),C.Vt(new G(O.UNAVAILABLE,"The operation could not be completed")))})),oc(B,Zi.EventType.MESSAGE,(_=>{if(!p){let v=_.data[0];K(!!v,16349);let x=v,j=x?.error||x[0]?.error;if(j){U(wt,`RPC '${e}' stream ${s} received error:`,j);let Z=j.status,te=(function(Be){let T=Ze[Be];if(T!==void 0)return sA(T)})(Z),fe=j.message;Z==="NOT_FOUND"&&fe.includes("database")&&fe.includes("does not exist")&&fe.includes(this.databaseId.database)&&gt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),te===void 0&&(te=O.INTERNAL,fe="Unknown error status: "+Z+" with message "+j.message),p=!0,C.Vt(new G(te,fe)),B.close()}else U(wt,`RPC '${e}' stream ${s} received:`,v),C.dt(v)}})),r.gt(),setTimeout((()=>{C.At()}),0),C}terminate(){this.ft.forEach((e=>e.close())),this.ft=[]}Dt(e){this.ft.push(e)}xt(e){this.ft=this.ft.filter((t=>t===e))}it(e,t,n){super.it(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Tp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pB.yt=!1;Rc=class{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Ct=e,this.timerId=t,this.Ft=n,this.Ot=s,this.Mt=i,this.Nt=0,this.Lt=null,this.Bt=Date.now(),this.reset()}reset(){this.Nt=0}Ut(){this.Nt=this.Mt}kt(e){this.cancel();let t=Math.floor(this.Nt+this.qt()),n=Math.max(0,Date.now()-this.Bt),s=Math.max(0,t-n);s>0&&U("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Nt} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Lt=this.Ct.enqueueAfterDelay(this.timerId,s,(()=>(this.Bt=Date.now(),e()))),this.Nt*=this.Ot,this.Nt<this.Ft&&(this.Nt=this.Ft),this.Nt>this.Mt&&(this.Nt=this.Mt)}$t(){this.Lt!==null&&(this.Lt.skipDelay(),this.Lt=null)}cancel(){this.Lt!==null&&(this.Lt.cancel(),this.Lt=null)}qt(){return(Math.random()-.5)*this.Nt}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */GD="PersistentStream",gB=class{constructor(e,t,n,s,i,a,o,c){this.Ct=e,this.Kt=n,this.Qt=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=o,this.listener=c,this.state=0,this.Wt=0,this.Gt=null,this.zt=null,this.stream=null,this.jt=0,this.Ht=new Rc(e,t)}Jt(){return this.state===1||this.state===5||this.Yt()}Yt(){return this.state===2||this.state===3}start(){this.jt=0,this.state!==4?this.auth():this.Zt()}async stop(){this.Jt()&&await this.close(0)}Xt(){this.state=0,this.Ht.reset()}en(){this.Yt()&&this.Gt===null&&(this.Gt=this.Ct.enqueueAfterDelay(this.Kt,6e4,(()=>this.tn())))}nn(e){this.rn(),this.stream.send(e)}async tn(){if(this.Yt())return this.close(0)}rn(){this.Gt&&(this.Gt.cancel(),this.Gt=null)}sn(){this.zt&&(this.zt.cancel(),this.zt=null)}async close(e,t){this.rn(),this.sn(),this.Ht.cancel(),this.Wt++,e!==4?this.Ht.reset():t&&t.code===O.RESOURCE_EXHAUSTED?(Je(t.toString()),Je("Using maximum backoff delay to prevent overloading the backend."),this.Ht.Ut()):t&&t.code===O.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this._n(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Tt(t)}_n(){}auth(){this.state=1;let e=this.an(this.Wt),t=this.Wt;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([n,s])=>{this.Wt===t&&this.un(n,s)}),(n=>{e((()=>{let s=new G(O.UNKNOWN,"Fetching auth token failed: "+n.message);return this.cn(s)}))}))}un(e,t){let n=this.an(this.Wt);this.stream=this.En(e,t),this.stream.ct((()=>{n((()=>this.listener.ct()))})),this.stream.Et((()=>{n((()=>(this.state=2,this.zt=this.Ct.enqueueAfterDelay(this.Qt,1e4,(()=>(this.Yt()&&(this.state=3),Promise.resolve()))),this.listener.Et())))})),this.stream.Tt((s=>{n((()=>this.cn(s)))})),this.stream.onMessage((s=>{n((()=>++this.jt==1?this.hn(s):this.onNext(s)))}))}Zt(){this.state=5,this.Ht.kt((async()=>{this.state=0,this.start()}))}cn(e){return U(GD,`close with error: ${e}`),this.stream=null,this.close(4,e)}an(e){return t=>{this.Ct.enqueueAndForget((()=>this.Wt===e?t():(U(GD,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Tg=class extends gB{constructor(e,t,n,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}En(e,t){return this.connection.vt("Listen",e,t)}hn(e){return this.onNext(e)}onNext(e){this.Ht.reset();let t=lO(this.serializer,e),n=(function(i){if(!("targetChange"in i))return ne.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?ne.min():a.readTime?ze(a.readTime):ne.min()})(e);return this.listener.Tn(t,n)}Pn(e){let t={};t.database=gg(this.serializer),t.addTarget=(function(i,a){let o,c=a.target;if(o=cr(c)?{pipelineQuery:mA(i,c)}:dE(c)?{documents:pA(i,c)}:{query:gA(i,c).Se},o.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){o.resumeToken=uA(i,a.resumeToken);let l=fg(i,a.expectedCount);l!==null&&(o.expectedCount=l)}else if(a.snapshotVersion.compareTo(ne.min())>0){o.readTime=Bi(i,a.snapshotVersion.toTimestamp());let l=fg(i,a.expectedCount);l!==null&&(o.expectedCount=l)}return o})(this.serializer,e);let n=hO(this.serializer,e);n&&(t.labels=n),this.nn(t)}In(e){let t={};t.database=gg(this.serializer),t.removeTarget=e,this.nn(t)}},Ag=class extends gB{constructor(e,t,n,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,a),this.serializer=i}get Rn(){return this.jt>0}start(){this.lastStreamToken=void 0,super.start()}_n(){this.Rn&&this.An([])}En(e,t){return this.connection.vt("Write",e,t)}hn(e){return K(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,K(!e.writeResults||e.writeResults.length===0,55816),this.listener.Vn()}onNext(e){K(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.Ht.reset();let t=BO(e.writeResults,e.commitTime),n=ze(e.commitTime);return this.listener.dn(n,t)}fn(){let e={};e.database=gg(this.serializer),this.nn(e)}An(e){let t={streamToken:this.lastStreamToken,writes:e.map((n=>vc(this.serializer,n)))};this.nn(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */vg=class{},bg=class extends vg{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.mn=!1}pn(){if(this.mn)throw new G(O.FAILED_PRECONDITION,"The client has already been terminated.")}nt(e,t,n,s){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.nt(e,pg(t,n),s,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new G(O.UNKNOWN,i.toString())}))}_t(e,t,n,s,i){return this.pn(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,o])=>this.connection._t(e,pg(t,n),s,a,o,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new G(O.UNKNOWN,a.toString())}))}terminate(){this.mn=!0,this.connection.terminate()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_O="ComponentProvider",UD=new Map;/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */HD={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},AA=41943040,Ht=class r{static withCacheSize(e){return new r(e,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}};Ht.DEFAULT_COLLECTION_PERCENTILE=10,Ht.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ht.DEFAULT=new Ht(AA,Ht.DEFAULT_COLLECTION_PERCENTILE,Ht.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ht.DISABLED=new Ht(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */It=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.gn(n),this.yn=n=>t.writeSequenceNumber(n))}gn(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.yn&&this.yn(e),e}};It.wn=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */vA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",CB=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */P=class r{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Y(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new r(((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof r?t:r.resolve(t)}catch(t){return r.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):r.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):r.reject(t)}static resolve(e){return new r(((t,n)=>{t(e)}))}static reject(e){return new r(((t,n)=>{n(e)}))}static waitFor(e){return new r(((t,n)=>{let s=0,i=0,a=!1;e.forEach((o=>{++s,o.next((()=>{++i,a&&i===s&&t()}),(c=>n(c)))})),a=!0,i===s&&t()}))}static or(e){let t=r.resolve(!1);for(let n of e)t=t.next((s=>s?r.resolve(s):n()));return t}static forEach(e,t){let n=[];return e.forEach(((s,i)=>{n.push(t.call(this,s,i))})),this.waitFor(n)}static mapArray(e,t){return new r(((n,s)=>{let i=e.length,a=new Array(i),o=0;for(let c=0;c<i;c++){let l=c;t(e[l]).next((B=>{a[l]=B,++o,o===i&&n(a)}),(B=>s(B)))}}))}static doWhile(e,t){return new r(((n,s)=>{let i=()=>{e()===!0?t().next((()=>{i()}),s):n()};i()}))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Yt="SimpleDb",mB=class r{static open(e,t,n,s){try{return new r(t,e.transaction(s,n))}catch(i){throw new hi(t,i)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.bn=new ct,this.transaction.oncomplete=()=>{this.bn.resolve()},this.transaction.onabort=()=>{t.error?this.bn.reject(new hi(e,t.error)):this.bn.resolve()},this.transaction.onerror=n=>{let s=mE(n.target.error);this.bn.reject(new hi(e,s))}}get Sn(){return this.bn.promise}abort(e){e&&this.bn.reject(e),this.aborted||(U(Yt,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}vn(){let e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){let t=this.transaction.objectStore(e);return new Sg(t)}},cs=class r{static delete(e){return U(Yt,"Removing database:",e),ei(_o().indexedDB.deleteDatabase(e)).toPromise()}static Ye(){if(!Pr())return!1;if(r.Dn())return!0;let e=Se(),t=r.xn(e),n=0<t&&t<10,s=bA(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||i)}static Dn(){return typeof process<"u"&&process.__PRIVATE_env?.__PRIVATE_USE_MOCK_PERSISTENCE==="YES"}static Cn(e,t){return e.store(t)}static xn(e){let t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.Fn=n,this.On=null,r.xn(Se())===12.2&&Je("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async Mn(e){return this.db||(U(Yt,"Opening database:",this.name),this.db=await new Promise(((t,n)=>{let s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{let a=i.target.result;t(a)},s.onblocked=()=>{n(new hi(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{let a=i.target.error;a.name==="VersionError"?n(new G(O.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):a.name==="InvalidStateError"?n(new G(O.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+a)):n(new hi(e,a))},s.onupgradeneeded=i=>{U(Yt,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);let a=i.target.result;this.Fn.Nn(a,s.transaction,i.oldVersion,this.version).next((()=>{U(Yt,"Database upgrade to version "+this.version+" complete")}))}}))),this.Ln&&(this.db.onversionchange=t=>this.Ln(t)),this.db}Bn(e){this.Ln=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){let i=t==="readonly",a=0;for(;;){++a;try{this.db=await this.Mn(e);let o=mB.open(this.db,e,i?"readonly":"readwrite",n),c=s(o).next((l=>(o.vn(),l))).catch((l=>(o.abort(l),P.reject(l)))).toPromise();return c.catch((()=>{})),await o.Sn,c}catch(o){let c=o,l=c.name!=="FirebaseError"&&a<3;if(U(Yt,"Transaction failed with error:",c.message,"Retrying:",l),this.close(),!l)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}};Rg=class{constructor(e){this.Un=e,this.kn=!1,this.qn=null}get isDone(){return this.kn}get $n(){return this.qn}set cursor(e){this.Un=e}done(){this.kn=!0}Kn(e){this.qn=e}delete(){return ei(this.Un.delete())}},hi=class extends G{constructor(e,t){super(O.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}};Sg=class{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(U(Yt,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(U(Yt,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),ei(n)}add(e){return U(Yt,"ADD",this.store.name,e,e),ei(this.store.add(e))}get(e){return ei(this.store.get(e)).next((t=>(t===void 0&&(t=null),U(Yt,"GET",this.store.name,e,t),t)))}delete(e){return U(Yt,"DELETE",this.store.name,e),ei(this.store.delete(e))}count(){return U(Yt,"COUNT",this.store.name),ei(this.store.count())}Qn(e,t){let n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){let i=s.getAll(n.range);return new P(((a,o)=>{i.onerror=c=>{o(c.target.error)},i.onsuccess=c=>{a(c.target.result)}}))}{let i=this.cursor(n),a=[];return this.Wn(i,((o,c)=>{a.push(c)})).next((()=>a))}}Gn(e,t){let n=this.store.getAll(e,t===null?void 0:t);return new P(((s,i)=>{n.onerror=a=>{i(a.target.error)},n.onsuccess=a=>{s(a.target.result)}}))}zn(e,t){U(Yt,"DELETE ALL",this.store.name);let n=this.options(e,t);n.jn=!1;let s=this.cursor(n);return this.Wn(s,((i,a,o)=>o.delete()))}Hn(e,t){let n;t?n=e:(n={},t=e);let s=this.cursor(n);return this.Wn(s,t)}Jn(e){let t=this.cursor({});return new P(((n,s)=>{t.onerror=i=>{let a=mE(i.target.error);s(a)},t.onsuccess=i=>{let a=i.target.result;a?e(a.primaryKey,a.value).next((o=>{o?a.continue():n()})):n()}}))}Wn(e,t){let n=[];return new P(((s,i)=>{e.onerror=a=>{i(a.target.error)},e.onsuccess=a=>{let o=a.target.result;if(!o)return void s();let c=new Rg(o),l=t(o.primaryKey,o.value,c);if(l instanceof P){let B=l.catch((d=>(c.done(),P.reject(d))));n.push(B)}c.isDone?s():c.$n===null?o.continue():o.continue(c.$n)}})).next((()=>P.waitFor(n)))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){let n=this.store.index(e.index);return e.jn?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}};qD=!1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jD="LruGarbageCollector",wO=1048576;Pg=class{constructor(e){this.Yn=e,this.buffer=new Ae(KD),this.Zn=0}Xn(){return++this.Zn}er(e){let t=[e,this.Xn()];if(this.buffer.size<this.Yn)this.buffer=this.buffer.add(t);else{let n=this.buffer.last();KD(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}},EB=class{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.tr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.nr(6e4)}stop(){this.tr&&(this.tr.cancel(),this.tr=null)}get started(){return this.tr!==null}nr(e){U(jD,`Garbage collection scheduled in ${e}ms`),this.tr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.tr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){_s(t)?U(jD,"Ignoring IndexedDB error during garbage collection: ",t):await Es(t)}await this.nr(3e5)}))}},Ng=class{constructor(e,t){this.rr=e,this.params=t}calculateTargetCount(e,t){return this.rr.ir(e).next((n=>Math.floor(t/100*n)))}nthSequenceNumber(e,t){if(t===0)return P.resolve(It.wn);let n=new Pg(t);return this.rr.forEachTarget(e,(s=>n.er(s.sequenceNumber))).next((()=>this.rr.sr(e,(s=>n.er(s))))).next((()=>n.maxValue))}removeTargets(e,t,n){return this.rr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.rr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(U("LruGarbageCollector","Garbage collection skipped; disabled"),P.resolve(HD)):this.getCacheSize(e).next((n=>n<this.params.cacheSizeCollectionThreshold?(U("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),HD):this._r(e,t)))}getCacheSize(e){return this.rr.getCacheSize(e)}_r(e,t){let n,s,i,a,o,c,l,B=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((d=>(d>this.params.maximumSequenceNumbersToCollect?(U("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,a=Date.now(),this.nthSequenceNumber(e,s)))).next((d=>(n=d,o=Date.now(),this.removeTargets(e,n,t)))).next((d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n)))).next((d=>(l=Date.now(),ca()<=he.DEBUG&&U("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-B}ms
	Determined least recently used ${s} in `+(o-a)+`ms
	Removed ${i} targets in `+(c-o)+`ms
	Removed ${d} documents in `+(l-c)+`ms
Total Duration: ${l-B}ms`),P.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d}))))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */SA="firestore.googleapis.com",JD=!0,_B=class{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new G(O.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=SA,this.ssl=JD}else this.host=e.host,this.ssl=e.ssl??JD;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=AA;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<wO)throw new G(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(uh("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=TA(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new G(O.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new G(O.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new G(O.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new G(O.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),a=Object.keys(s);if(i.length!==a.length)return!1;for(let o of i)if(n[o]!==s[o])return!1;return!0})(this._customHeaders,e._customHeaders)}},iu=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new _B({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new G(O.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new G(O.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new _B(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new lB;switch(n.type){case"firstParty":return new _g(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new G(O.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let n=UD.get(t);n&&(U(_O,"Removing Datastore"),UD.delete(t),n.terminate())})(this),Promise.resolve()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ct=class r{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new r(this.firestore,e,this._query)}},ye=class r{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new wn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new r(this.firestore,e,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(tu(t,r._jsonSchema))return new r(e,n||null,new W(ce.fromString(t.referencePath)))}};ye._jsonSchemaVersion="firestore/documentReference/1.0",ye._jsonSchema={type:rt("string",ye._jsonSchemaVersion),referencePath:rt("string")};wn=class r extends Ct{constructor(e,t,n){super(e,t,Ri(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new ye(this.firestore,null,new W(e))}withConverter(e){return new r(this.firestore,e,this._path)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */en=class r{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(tu(e,r._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new r(e.vectorValues);throw new G(O.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};en._jsonSchemaVersion="firestore/vectorValue/1.0",en._jsonSchema={type:rt("string",en._jsonSchemaVersion),vectorValues:rt("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */IO=/^__.*__$/,Og=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new In(e,this.data,this.fieldMask,t,this.fieldTransforms):new as(e,this.data,t,this.fieldTransforms)}},yB=class{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new In(e,this.data,this.fieldMask,t,this.fieldTransforms)}};wB=class r{constructor(e,t,n,s,i,a){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new r({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){let t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return IB(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(PA(this.dataSource)&&IO.test(e))throw this.createError('Document fields cannot begin and end with "__"')}},Fg=class{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||su(e)}createContext(e,t,n,s=!1){return new wB({dataSource:e,methodName:t,targetDoc:n,path:je.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};Sc=class r extends Kn{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof r}};Lg=class r extends Kn{_toFieldTransform(e){return new mi(e.path,new is)}isEqual(e){return e instanceof r}},xg=class r extends Kn{constructor(e,t){super(e),this.ar=t}_toFieldTransform(e){let t=NA(this,e,!0),n=this.ar.map((i=>Jn(i,t))),s=new gr(n);return new mi(e.path,s)}isEqual(e){return e instanceof r&&nn(this.ar,e.ar)}},kg=class r extends Kn{constructor(e,t){super(e),this.ar=t}_toFieldTransform(e){let t=NA(this,e,!0),n=this.ar.map((i=>Jn(i,t))),s=new Cr(n);return new mi(e.path,s)}isEqual(e){return e instanceof r&&nn(this.ar,e.ar)}},Vg=class r extends Kn{constructor(e,t){super(e),this.ur=t}_toFieldTransform(e){let t=new mr(e.serializer,Bh(e.serializer,this.ur));return new mi(e.path,t)}isEqual(e){return e instanceof r&&(this.ur===e.ur||Number.isNaN(this.ur)&&Number.isNaN(e.ur))}};DO=new RegExp("[~\\*/\\[\\]]");/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */vt=class r{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){let n=ft.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in e){let a=e[s],o;i.nestedOptions&&Zc(a)?o={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(t,a)}}:a&&(o=Jn(a,t)??void 0),o&&n.set(je.fromServerFormat(i.serverName),o)}}return n}getOptionsProto(e,t,n){let s=this._getKnownOptions(t,e);if(n){let i=new Map(vT(n,((a,o)=>[je.fromServerFormat(o),a!==void 0?Jn(a,e):null])));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_r=class{constructor(){this._protoValueType="ProtoValue"}add(e){return new k("add",[this,z(e)],"add")}asBoolean(){if(this instanceof us)return this;if(this instanceof _i)return new TB(this);if(this instanceof yr)return new Ug(this);if(this instanceof k)return new DB(this);throw new G("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new k("subtract",[this,z(e)],"subtract")}multiply(e){return new k("multiply",[this,z(e)],"multiply")}divide(e){return new k("divide",[this,z(e)],"divide")}mod(e){return new k("mod",[this,z(e)],"mod")}equal(e){return new k("equal",[this,z(e)],"equal").asBoolean()}notEqual(e){return new k("not_equal",[this,z(e)],"notEqual").asBoolean()}lessThan(e){return new k("less_than",[this,z(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new k("less_than_or_equal",[this,z(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new k("greater_than",[this,z(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new k("greater_than_or_equal",[this,z(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){let n=[e,...t].map((s=>z(s)));return new k("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new k("array_contains",[this,z(e)],"arrayContains").asBoolean()}arrayContainsAll(e){let t=Array.isArray(e)?new ai(e.map(z),"arrayContainsAll"):e;return new k("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){let t=Array.isArray(e)?new ai(e.map(z),"arrayContainsAny"):e;return new k("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new k("array_reverse",[this])}arrayLength(){return new k("array_length",[this],"arrayLength")}equalAny(e){let t=Array.isArray(e)?new ai(e.map(z),"equalAny"):e;return new k("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){let t=Array.isArray(e)?new ai(e.map(z),"notEqualAny"):e;return new k("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new k("exists",[this],"exists").asBoolean()}charLength(){return new k("char_length",[this],"charLength")}like(e){return new k("like",[this,z(e)],"like").asBoolean()}regexContains(e){return new k("regex_contains",[this,z(e)],"regexContains").asBoolean()}regexFind(e){return new k("regex_find",[this,z(e)],"regexFind")}regexFindAll(e){return new k("regex_find_all",[this,z(e)],"regexFindAll")}regexMatch(e){return new k("regex_match",[this,z(e)],"regexMatch").asBoolean()}stringContains(e){return new k("string_contains",[this,z(e)],"stringContains").asBoolean()}startsWith(e){return new k("starts_with",[this,z(e)],"startsWith").asBoolean()}endsWith(e){return new k("ends_with",[this,z(e)],"endsWith").asBoolean()}toLower(){return new k("to_lower",[this],"toLower")}toUpper(){return new k("to_upper",[this],"toUpper")}trim(e){let t=[this];return e&&t.push(z(e)),new k("trim",t,"trim")}ltrim(e){let t=[this];return e&&t.push(z(e)),new k("ltrim",t,"ltrim")}rtrim(e){let t=[this];return e&&t.push(z(e)),new k("rtrim",t,"rtrim")}type(){return new k("type",[this])}isType(e){return new k("is_type",[this,Pc(e)],"isType").asBoolean()}stringConcat(e,...t){let n=[e,...t].map(z);return new k("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new k("string_index_of",[this,z(e)],"stringIndexOf")}stringRepeat(e){return new k("string_repeat",[this,z(e)],"stringRepeat")}stringReplaceAll(e,t){return new k("string_replace_all",[this,z(e),z(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new k("string_replace_one",[this,z(e),z(t)],"stringReplaceOne")}concat(e,...t){let n=[e,...t].map(z);return new k("concat",[this,...n],"concat")}reverse(){return new k("reverse",[this],"reverse")}arrayFilter(e,t){return new k("array_filter",[this,z(e),t],"arrayFilter")}arrayTransform(e,t){return new k("array_transform",[this,z(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new k("array_transform",[this,z(e),z(t),n],"arrayTransformWithIndex")}arraySlice(e,t){let n=[this,z(e)];return t!==void 0&&n.push(z(t)),new k("array_slice",n,"arraySlice")}arrayFirst(){return new k("array_first",[this],"arrayFirst")}arrayFirstN(e){return new k("array_first_n",[this,z(e)],"arrayFirstN")}arrayLast(){return new k("array_last",[this],"arrayLast")}arrayLastN(e){return new k("array_last_n",[this,z(e)],"arrayLastN")}arrayMaximum(){return new k("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new k("maximum_n",[this,z(e)],"arrayMaximumN")}arrayMinimum(){return new k("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new k("minimum_n",[this,z(e)],"arrayMinimumN")}arrayIndexOf(e){return new k("array_index_of",[this,z(e),z("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new k("array_index_of",[this,z(e),z("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new k("array_index_of_all",[this,z(e)],"arrayIndexOfAll")}byteLength(){return new k("byte_length",[this],"byteLength")}ceil(){return new k("ceil",[this])}floor(){return new k("floor",[this])}abs(){return new k("abs",[this])}exp(){return new k("exp",[this])}mapGet(e){return new k("map_get",[this,Pc(e)],"mapGet")}mapSet(e,t,...n){let s=[this,z(e),z(t),...n.map(z)];return new k("map_set",s,"mapSet")}mapKeys(){return new k("map_keys",[this],"mapKeys")}mapValues(){return new k("map_values",[this],"mapValues")}mapEntries(){return new k("map_entries",[this],"mapEntries")}getField(e){return new k("get_field",[this,z(e)],"get_field")}count(){return $t._create("count",[this],"count")}sum(){return $t._create("sum",[this],"sum")}average(){return $t._create("average",[this],"average")}minimum(){return $t._create("minimum",[this],"minimum")}maximum(){return $t._create("maximum",[this],"maximum")}first(){return $t._create("first",[this],"first")}last(){return $t._create("last",[this],"last")}arrayAgg(){return $t._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return $t._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return $t._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){let n=[e,...t];return new k("maximum",[this,...n.map(z)],"logicalMaximum")}logicalMinimum(e,...t){let n=[e,...t];return new k("minimum",[this,...n.map(z)],"minimum")}vectorLength(){return new k("vector_length",[this],"vectorLength")}cosineDistance(e){return new k("cosine_distance",[this,Gp(e)],"cosineDistance")}dotProduct(e){return new k("dot_product",[this,Gp(e)],"dotProduct")}euclideanDistance(e){return new k("euclidean_distance",[this,Gp(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new k("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new k("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new k("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new k("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new k("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new k("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new k("timestamp_add",[this,z(e),z(t)],"timestampAdd")}timestampSubtract(e,t){return new k("timestamp_subtract",[this,z(e),z(t)],"timestampSubtract")}timestampDiff(e,t){return new k("timestamp_diff",[this,RE(e),z(t)],"timestampDiff")}timestampExtract(e,t){let n=[this,z(e)];return t&&n.push(z(t)),new k("timestamp_extract",n,"timestampExtract")}documentId(){return new k("document_id",[this],"documentId")}parent(){return new k("parent",[this],"parent")}substring(e,t){let n=z(e);return new k("substring",t===void 0?[this,n]:[this,n,z(t)],"substring")}arrayGet(e){return new k("array_get",[this,z(e)],"arrayGet")}isError(){return new k("is_error",[this],"isError").asBoolean()}ifError(e){let t=new k("if_error",[this,z(e)],"ifError");return e instanceof us?t.asBoolean():t}isAbsent(){return new k("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new k("map_remove",[this,z(e)],"mapRemove")}mapMerge(e,...t){let n=z(e),s=t.map(z);return new k("map_merge",[this,n,...s],"mapMerge")}pow(e){return new k("pow",[this,z(e)])}trunc(e){return e===void 0?new k("trunc",[this]):new k("trunc",[this,z(e)],"trunc")}round(e){return e===void 0?new k("round",[this]):new k("round",[this,z(e)],"round")}collectionId(){return new k("collection_id",[this])}length(){return new k("length",[this])}ln(){return new k("ln",[this])}sqrt(){return new k("sqrt",[this])}stringReverse(){return new k("string_reverse",[this])}ifAbsent(e){return new k("if_absent",[this,z(e)],"ifAbsent")}ifNull(e){return new k("if_null",[this,z(e)],"ifNull")}coalesce(e,...t){return new k("coalesce",[this,z(e),...t.map(z)],"coalesce")}join(e){return new k("join",[this,z(e)],"join")}log10(){return new k("log10",[this])}arraySum(){return new k("sum",[this])}split(e){return new k("split",[this,z(e)])}timestampTruncate(e,t){let n=[this,z(e)];return t&&n.push(z(t)),new k("timestamp_trunc",n)}ascending(){return RO(this)}descending(){return SO(this)}as(e){return new Gg(this,e,"as")}},$t=class r{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){let s=new r(e,t);return s._methodName=n,s}as(e){return new Mg(this,e,"as")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map((t=>t._toProto(e)))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach((t=>t._readUserData(e)))}},Mg=class{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}},Gg=class{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}},ai=class extends _r{constructor(e,t){super(),this.cr=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.cr.map((t=>t._toProto(e)))}}}_readUserData(e){this.cr.forEach((t=>t._readUserData(e)))}},yr=class extends _r{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new k("geo_distance",[this,z(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}};_i=class r extends _r{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){let t=new r(e,void 0);return t._protoValue=e,t}_toProto(e){return K(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,TO(this._protoValue)||(this._protoValue=Jn(this.value,e))}};k=class extends _r{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new vt({})}_toProto(e){let t={functionValue:{name:this.name,args:this.params.map((n=>n._toProto(e)))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach((t=>t._readUserData(e))),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}},us=class r extends _r{get _methodName(){return this._expr._methodName}countIf(){return $t._create("count_if",[this],"countIf")}not(){return new k("not",[this],"not").asBoolean()}conditional(e,t){return new k("conditional",[this,e,t],"conditional")}ifError(e){let t=z(e),n=new k("if_error",[this,t],"ifError");return t instanceof r?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}},DB=class extends us{constructor(e){super(),this._expr=e,this.expressionType="Function"}},TB=class extends us{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},Ug=class extends us{constructor(e){super(),this._expr=e,this.expressionType="Field"}};Nc=class{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:IA(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Lt=class{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}},AB=class extends Lt{get _name(){return"add_fields"}get _optionsUtil(){return new vt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[bc(e,this.fields)]}}_readUserData(e){super._readUserData(e),ls(this.fields,e)}},vB=class extends Lt{get _name(){return"aggregate"}get _optionsUtil(){return new vt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[bc(e,this.accumulators),bc(e,this.groups)]}}_readUserData(e){super._readUserData(e),ls(this.groups,e),ls(this.accumulators,e)}},bB=class extends Lt{get _name(){return"distinct"}get _optionsUtil(){return new vt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[bc(e,this.groups)]}}_readUserData(e){super._readUserData(e),ls(this.groups,e)}},yi=class extends Lt{get _name(){return"collection"}get _optionsUtil(){return new vt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.hr=e.startsWith("/")?e:"/"+e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.hr}]}}_readUserData(e){super._readUserData(e)}},wi=class extends Lt{get _name(){return"collection_group"}get _optionsUtil(){return new vt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}},va=class extends Lt{get _name(){return"database"}get _optionsUtil(){return new vt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}},ba=class extends Lt{get _name(){return"documents"}get _optionsUtil(){return new vt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new G(O.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=e.map((i=>i.startsWith("/")?i:"/"+i)),s=new Set(n);if(s.size!==n.length)throw new G(O.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.Tr=n,this.Pr=s}_toProto(e){return{...super._toProto(e),args:this.Tr.map((t=>({referenceValue:t})))}}_readUserData(e){super._readUserData(e)}},Ii=class extends Lt{get _name(){return"where"}get _optionsUtil(){return new vt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),ls(this.condition,e)}},Wn=class extends Lt{get _name(){return"limit"}get _optionsUtil(){return new vt({})}constructor(e,t){K(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[Bh(e,this.limit)]}}},RB=class extends Lt{get _name(){return"offset"}get _optionsUtil(){return new vt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[Bh(e,this.offset)]}}},Hg=class extends Lt{get _name(){return"select"}get _optionsUtil(){return new vt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[bc(e,this.selections)]}}_readUserData(e){super._readUserData(e),ls(this.selections,e)}},on=class extends Lt{get _name(){return"sort"}get _optionsUtil(){return new vt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map((t=>t._toProto(e)))}}_readUserData(e){super._readUserData(e),ls(this.orderings,e)}},qg=class r extends Lt{get _name(){return"replace_with"}get _optionsUtil(){return new vt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),IA(r.Ir)]}}_readUserData(e){super._readUserData(e),ls(this.map,e)}};qg.Ir="full_replace";/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jg=class r{constructor(e,t,n,s){this._db=e,this.userDataReader=t,this._userDataWriter=n,this.stages=s}Vr(e,t){let n=this.userDataReader.createContext(3,e);return kA(t)?t._readUserData(n):Array.isArray(t)?t.forEach((s=>s._readUserData(n))):t.forEach((s=>s._readUserData(n))),t}where(e){let t=this.stages.map((n=>n));return this.Vr("where",e),t.push(new Ii(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}limit(e){let t=this.stages.map((n=>n));return t.push(new Wn(e,{})),new r(this._db,this.userDataReader,this._userDataWriter,t)}sort(e,...t){let n=this.stages.map((s=>s));return"orderings"in e?n.push(new on(this.Vr("sort",e.orderings),{})):n.push(new on(this.Vr("sort",[e,...t]),{})),new r(this._db,this.userDataReader,this._userDataWriter,n)}dr(e){return{pipeline:{stages:this.stages.map((t=>t._toProto(e)))}}}};// Copyright 2024 Google LLC* @license
dt=class{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return ou(this)}getPipelineCollectionGroup(){return SE(this)}getPipelineCollectionId(){return GA(this)}getPipelineDocuments(){return SB(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach(((s,i)=>{s._name!==bB.name&&s._name!==vB.name||(n="keyless"),s._name===Hg.name&&n==="exact"&&(n="augmented"),s._name===AB.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")})),n})(this)}getPipelineSourceType(){return lr(this)}};b=class r{constructor(e,t){this.type=e,this.value=t}static mr(){return new r("ERROR",void 0)}static pr(){return new r("UNSET",void 0)}static gr(){return new r("NULL",qn)}static newValue(e){return Zt(e)?new r("NULL",qn):(function(n){return!!n&&"booleanValue"in n})(e)?new r("BOOLEAN",e):Mn(e)?new r("INT",e):si(e)?new r("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new r("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new r("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new r("BYTES",e):e.referenceValue?new r("REFERENCE",e):e.geoPointValue?new r("GEO_POINT",e):ss(e)?new r("ARRAY",e):pi(e)?new r("VECTOR",e):ci(e)?new r("MAP",e):new r("ERROR",void 0)}yr(){return this.type==="ERROR"||this.type==="UNSET"}wr(){return this.type==="NULL"}};Kg=class{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===Vn)return b.newValue({referenceValue:Aa(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return b.newValue({timestampValue:Kl(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return b.newValue({timestampValue:Kl(e.serializer,t.createTime)});let n=t.data.field(this.expr._fieldPath);return n?qa(n)?b.newValue((function(i,a){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Kl(i.serializer,ne.fromTimestamp(Ca(a)))};if(i.serverTimestampBehavior==="previous"){let o=nu(a);if(o)return o}return{nullValue:"NULL_VALUE"}})(e,n)):b.newValue(n):b.pr()}},Jg=class{constructor(e){this.expr=e}evaluate(e,t){return b.newValue(this.expr._getValue())}},zg=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.cr.map((s=>ie(s).evaluate(e,t)));return n.some((s=>s.yr()))?b.mr():b.newValue({arrayValue:{values:n.map((s=>s.value))}})}};PO=BigInt("0x7fffffffffffffff"),NO=-BigInt("0x8000000000000000"),Di=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length>=2,24778);let n=ie(this.expr.params[0]).evaluate(e,t),s=ie(this.expr.params[1]).evaluate(e,t),i=this.br(n,s);for(let a of this.expr.params.slice(2)){let o=ie(a).evaluate(e,t);i=this.br(i,o)}return i}br(e,t){if(e.yr()||t.yr())return b.mr();if(e.wr()||t.wr())return b.gr();let n=e.value,s=t.value;if(!si(n)&&!Mn(n)||!si(s)&&!Mn(s))return b.mr();if(si(n)||si(s)){let i=this.Sr(n,s);return i?b.newValue(i):b.mr()}if(Mn(n)&&Mn(s)){let i=this.vr(n,s);return i===void 0?b.mr():typeof i=="number"?b.newValue({doubleValue:i}):i<NO||i>PO?b.mr():b.newValue({integerValue:`${i}`})}return b.mr()}};Wg=class extends Di{vr(e,t){return Qn(e)+Qn(t)}Sr(e,t){return{doubleValue:_t(e)+_t(t)}}},Qg=class extends Di{constructor(e){super(e),this.expr=e}vr(e,t){return Qn(e)-Qn(t)}Sr(e,t){return{doubleValue:_t(e)-_t(t)}}},$g=class extends Di{constructor(e){super(e),this.expr=e}vr(e,t){return Qn(e)*Qn(t)}Sr(e,t){return{doubleValue:_t(e)*_t(t)}}},Yg=class extends Di{constructor(e){super(e),this.expr=e}vr(e,t){let n=Qn(t);if(n!==BigInt(0))return Qn(e)/n}Sr(e,t){let n=_t(t);return n===0?{doubleValue:ma(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:_t(e)/n}}},Xg=class extends Di{constructor(e){super(e),this.expr=e}vr(e,t){let n=Qn(t);if(n!==BigInt(0))return Qn(e)%n}Sr(e,t){let n=_t(t);if(n!==0)return{doubleValue:_t(e)%n}}},Zg=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(!a.value?.booleanValue)return b.newValue(pt);break;case"NULL":s=!0;break;default:n=!0}}return n?b.mr():s?b.gr():b.newValue(jt)}},Ra=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,9634);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return b.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return b.gr();default:return b.mr()}}},eC=class{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":if(a.value?.booleanValue)return b.newValue(jt);break;case"NULL":s=!0;break;default:n=!0}}return n?b.mr():s?b.gr():b.newValue(pt)}},tC=class r{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(let i of this.expr.params){let a=ie(i).evaluate(e,t);switch(a.type){case"BOOLEAN":n=r.xor(n,!!a.value?.booleanValue);break;case"NULL":s=!0;break;default:return b.mr()}}return s?b.gr():b.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}},PB=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===2,55094);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return b.mr()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.mr()}if(n)return b.gr();for(let a of i.value?.arrayValue?.values??[])switch(Zt(s.value)&&Zt(a)?"EQ":wr(s.value,a)){case"EQ":return b.newValue(jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Y(44608,{value:s.value,candidate:a})}return n?b.gr():b.newValue(pt)}},nC=class{constructor(e){this.expr=e}evaluate(e,t){return new Ra(new k("not",[new k("equal_any",this.expr.params)])).evaluate(e,t)}},rC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,23322);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return b.newValue(pt);case"DOUBLE":return b.newValue({booleanValue:isNaN(_t(n.value))});case"NULL":return b.gr();default:return b.mr()}}},sC=class{constructor(e){this.expr=e}evaluate(e,t){return K(this.expr.params.length===1,50406),new Ra(new k("not",[new k("is_nan",this.expr.params)])).evaluate(e,t)}},iC=class{constructor(e){this.expr=e}evaluate(e,t){switch(K(this.expr.params.length===1,23123),ie(this.expr.params[0]).evaluate(e,t).type){case"NULL":return b.newValue(jt);case"UNSET":case"ERROR":return b.mr();default:return b.newValue(pt)}}},aC=class{constructor(e){this.expr=e}evaluate(e,t){return K(this.expr.params.length===1,23167),new Ra(new k("not",[new k("is_null",this.expr.params)])).evaluate(e,t)}},oC=class{constructor(e){this.expr=e}evaluate(e,t){return K(this.expr.params.length===1,5228),ie(this.expr.params[0]).evaluate(e,t).type==="ERROR"?b.newValue(jt):b.newValue(pt)}},cC=class{constructor(e){this.expr=e}evaluate(e,t){switch(K(this.expr.params.length===1,6877),ie(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return b.mr();case"UNSET":return b.newValue(pt);default:return b.newValue(jt)}}},uC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===3,11706);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?ie(this.expr.params[1]).evaluate(e,t):ie(this.expr.params[2]).evaluate(e,t);case"NULL":return ie(this.expr.params[2]).evaluate(e,t);default:return b.mr()}}},lC=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map((i=>ie(i).evaluate(e,t))),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||At(i.value,s.value)>0?i:s}return s===void 0?b.gr():s}},BC=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map((i=>ie(i).evaluate(e,t))),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||At(i.value,s.value)<0?i:s}return s===void 0?b.gr():s}},Bs=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return b.mr()}let s=ie(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return b.mr()}return this.Fr(n,s)}},hC=class extends Bs{constructor(e){super(e),this.expr=e}Fr(e,t){if(e.wr()&&t.wr())return b.newValue(jt);if(e.wr()||t.wr()||Kt(e.value)||Kt(t.value)||it(e.value)!==it(t.value))return b.newValue(pt);switch(wr(e.value,t.value)){case"EQ":return b.newValue(jt);case"NOT_EQ":return b.newValue(pt);case"NULL":return b.gr();default:Y(44615,{left:e,right:t})}}},dC=class extends Bs{constructor(e){super(e),this.expr=e}Fr(e,t){switch(wr(e.value,t.value)){case"EQ":return b.newValue(pt);case"NOT_EQ":case"TYPE_MISMATCH":return b.newValue(jt);case"NULL":return b.gr();default:Y(44614,{left:e,right:t})}}},fC=class extends Bs{constructor(e){super(e),this.expr=e}Fr(e,t){return it(e.value)!==it(t.value)||Kt(e.value)||Kt(t.value)?b.newValue(pt):b.newValue({booleanValue:At(e.value,t.value)<0})}},pC=class extends Bs{constructor(e){super(e),this.expr=e}Fr(e,t){return it(e.value)!==it(t.value)||Kt(e.value)||Kt(t.value)?b.newValue(pt):wr(e.value,t.value)==="EQ"?b.newValue(jt):b.newValue({booleanValue:At(e.value,t.value)<0})}},gC=class extends Bs{constructor(e){super(e),this.expr=e}Fr(e,t){return it(e.value)!==it(t.value)||Kt(e.value)||Kt(t.value)?b.newValue(pt):b.newValue({booleanValue:At(e.value,t.value)>0})}},CC=class extends Bs{constructor(e){super(e),this.expr=e}Fr(e,t){return it(e.value)!==it(t.value)||Kt(e.value)||Kt(t.value)?b.newValue(pt):wr(e.value,t.value)==="EQ"?b.newValue(jt):b.newValue({booleanValue:At(e.value,t.value)>0})}},mC=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},EC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,216);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.gr();case"ARRAY":{let s=n.value.arrayValue?.values??[];return b.newValue({arrayValue:{values:[...s].reverse()}})}default:return b.mr()}}},_C=class{constructor(e){this.expr=e}evaluate(e,t){return K(this.expr.params.length===2,52884),new PB(new k("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}},yC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===2,1392);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.mr()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.mr()}if(n)return b.gr();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of a){let l=!1;n=!1;for(let B of o){switch(Zt(c)&&Zt(B)?"EQ":wr(c,B)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Y(44613,{value:B,search:c})}if(l)break}if(!l)return b.newValue(pt)}return b.newValue(jt)}},wC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===2,2680);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.mr()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return b.mr()}if(n)return b.gr();let a=i.value?.arrayValue?.values??[],o=s.value?.arrayValue?.values??[];for(let c of o)for(let l of a)switch(Zt(c)&&Zt(l)?"EQ":wr(c,l)){case"EQ":return b.newValue(jt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Y(60403,{value:c,search:l})}return n?b.gr():b.newValue(pt)}},IC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,38605);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.gr();case"ARRAY":return b.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return b.mr()}}},DC=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},TC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,1508);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.gr();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=Me.fromBase64String(s).toUint8Array();return i.reverse(),b.newValue({bytesValue:Me.fromUint8Array(i).toBase64()})}return b.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),a=Array.from(i,(o=>o.segment)).reverse();return b.newValue({stringValue:a.join("")})}default:return b.mr()}}},AC=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},vC=class{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}},bC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,19400);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return b.gr();case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let B=a.codePointAt(c+1);B!==void 0&&B>=56320&&B<=57343?(o+=1,c++):o+=1}else o+=1;else o+=1;else{if(!(l<=1114111))return;o+=1,c++}}return o})(n.value.stringValue);return s===void 0?b.mr():b.newValue({integerValue:s})}default:return b.mr()}}},RC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,8486);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?b.newValue({integerValue:Me.fromBase64String(s).toUint8Array().length}):b.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(a){let o=0;for(let c=0;c<a.length;c++){let l=a.codePointAt(c);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let B=a.codePointAt(c+1);if(B===void 0||!(B>=56320&&B<=57343))return;o+=4,c++}}else if(l<=127)o+=1;else if(l<=2047)o+=2;else if(l<=65535)o+=3;else{if(!(l<=1114111))return;o+=4,c++}}return o})(n.value?.stringValue);return s===void 0?b.mr():b.newValue({integerValue:s})}case"NULL":return b.gr();default:return b.mr()}}},hs=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return b.mr()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return b.mr()}return n?b.gr():this.Or(s.value?.stringValue,i.value?.stringValue)}},SC=class extends hs{Or(e,t){try{let n=(function(a){let o="";for(let c=0;c<a.length;c++){let l=a.charAt(c);switch(l){case"_":o+=".";break;case"%":o+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":o+="\\"+l;break;default:o+=l}}return"^"+o+"$"})(t),s=Ll.compile(n);return b.newValue({booleanValue:s.matches(e)})}catch(n){return gt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),b.mr()}}},PC=class extends hs{Or(e,t){try{let n=Ll.compile(t);return b.newValue({booleanValue:n.test(e)})}catch{return gt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),b.mr()}}},NC=class extends hs{Or(e,t){try{return b.newValue({booleanValue:Ll.compile(t).matches(e)})}catch{return gt(`Invalid regex pattern found in regex_match: ${t}, returning error`),b.mr()}}},OC=class extends hs{Or(e,t){return b.newValue({booleanValue:e.includes(t)})}},FC=class extends hs{Or(e,t){return b.newValue({booleanValue:e.startsWith(t)})}},LC=class extends hs{Or(e,t){return b.newValue({booleanValue:e.endsWith(t)})}},xC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,29079);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return b.gr();default:return b.mr()}}},kC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,60487);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return b.gr();default:return b.mr()}}},VC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,28544);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return b.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return b.gr();default:return b.mr()}}},MC=class{constructor(e){this.expr=e}evaluate(e,t){let n=this.expr.params.map((a=>ie(a).evaluate(e,t))),s="",i=!1;for(let a of n)switch(a.type){case"STRING":s+=a.value.stringValue;break;case"NULL":i=!0;break;default:return b.mr()}return i?b.gr():b.newValue({stringValue:s})}},GC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===2,4483);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return b.pr();case"MAP":break;default:return b.mr()}let s=ie(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return b.mr();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?b.pr():b.newValue(i)}},Oc=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.mr()}let i=ie(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return b.mr()}if(n)return b.gr();let a=Yp(s.value),o=Yp(i.value);if(a===void 0||o===void 0||a.values?.length!==o.values?.length)return b.mr();let c=this.Mr(a,o);return c===void 0||isNaN(c)?b.mr():b.newValue({doubleValue:c})}},UC=class extends Oc{Mr(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,a=0,o=0;for(let l=0;l<n.length;l++){if(!rs(n[l])||!rs(s[l]))return;let B=_t(n[l]),d=_t(s[l]);i+=B*d,a+=B*B,o+=d*d}let c=Math.sqrt(a)*Math.sqrt(o);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}},HC=class extends Oc{Mr(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!rs(n[a])||!rs(s[a]))return;i+=_t(n[a])*_t(s[a])}return i}},qC=class extends Oc{Mr(e,t){let n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let a=0;a<n.length;a++){if(!rs(n[a])||!rs(s[a]))return;let o=_t(n[a]),c=_t(s[a]);i+=Math.pow(o-c,2)}return Math.sqrt(i)}},jC=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,39044);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{let s=Yp(n.value);return b.newValue({integerValue:s?.values?.length??0})}case"NULL":return b.gr();default:return b.mr()}}},Fc=BigInt(-62135596800),Lc=BigInt(253402300799),NB=BigInt(1e3),ts=BigInt(1e6),OO=Fc*NB,FO=Lc*NB+BigInt(999),LO=Fc*ts,xO=Lc*ts+BigInt(999999);kc=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return b.gr();default:return b.mr()}}},KC=class extends kc{toTimestamp(e){if(!PE(e))return b.mr();let t=Number(e/ts),n=Number(e%ts*BigInt(1e3)),s=qA(t,n);return t=s.seconds,n=s.nanos,xc(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.mr()}},JC=class extends kc{toTimestamp(e){if(!(function(a){return a>=OO&&a<=FO})(e))return b.mr();let t=Number(e/NB),n=Number(e%NB*BigInt(1e6)),s=qA(t,n);return t=s.seconds,n=s.nanos,xc(t,n)?b.newValue({timestampValue:{seconds:t,nanos:n}}):b.mr()}},zC=class extends kc{toTimestamp(e){if(!HA(e))return b.mr();let t=Number(e);return b.newValue({timestampValue:{seconds:t,nanos:0}})}},Vc=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=ie(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return b.gr();default:return b.mr()}let s=gE(n.value.timestampValue);return xc(s.seconds,s.nanoseconds)?this.Nr(s):b.mr()}},WC=class extends Vc{Nr(e){let t=NE(e);return PE(t)?b.newValue({integerValue:`${t.toString()}`}):b.mr()}},QC=class extends Vc{Nr(e){let t=NE(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?b.newValue({integerValue:n.toString()}):b.newValue({integerValue:(n-BigInt(1)).toString()})}},$C=class extends Vc{Nr(e){let t=BigInt(e.seconds);return HA(t)?b.newValue({integerValue:t.toString()}):b.mr()}},OB=class{constructor(e){this.expr=e}evaluate(e,t){K(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=ie(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return b.mr()}let i=ie(this.expr.params[1]).evaluate(e,t),a;switch(i.type){case"STRING":if(a=(function(Z){switch(Z){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),a===void 0)return b.mr();break;case"NULL":n=!0;break;default:return b.mr()}let o=ie(this.expr.params[2]).evaluate(e,t);switch(o.type){case"INT":break;case"NULL":n=!0;break;default:return b.mr()}if(n)return b.gr();let c=BigInt(o.value.integerValue),l;try{switch(a){case"microsecond":l=c;break;case"millisecond":l=c*BigInt(1e3);break;case"second":l=c*BigInt(1e6);break;case"minute":l=c*BigInt(6e7);break;case"hour":l=c*BigInt(36e8);break;case"day":l=c*BigInt(864e8);break;default:return b.mr()}if(a!=="microsecond"&&c!==BigInt(0)&&l/c!==BigInt(this.Lr(a)))return b.mr()}catch(j){return gt(`Error during timestamp arithmetic: ${j}`),b.mr()}let B=gE(s.value.timestampValue);if(!xc(B.seconds,B.nanoseconds))return b.mr();let d=NE(B),p=this.Br(d,l);if(!PE(p))return b.mr();let C=Number(p/ts),_=p%ts,v=Number((_<0?_+ts:_)*BigInt(1e3)),x=_<0?C-1:C;return xc(x,v)?b.newValue({timestampValue:{seconds:x,nanos:v}}):b.mr()}Lr(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},YC=class extends OB{Br(e,t){return e+t}},XC=class extends OB{Br(e,t){return e-t}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Gc=class{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){let n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&W0(i,e,n[s])}}applyToLocalView(e,t){for(let n of this.baseMutations)n.key.isEqual(e.key)&&(t=dc(n,e,t,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(e.key)&&(t=dc(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let n=oA();return this.mutations.forEach((s=>{let i=e.get(s.key),a=i.overlayedDocument,o=this.applyToLocalView(a,i.mutatedFields);o=t.has(s.key)?null:o;let c=qT(a,o);c!==null&&n.set(s.key,c),a.isValidDocument()||a.convertToNoDocument(ne.min())})),n}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),oe())}isEqual(e){return this.batchId===e.batchId&&ga(this.mutations,e.mutations,((t,n)=>vD(t,n)))&&ga(this.baseMutations,e.baseMutations,((t,n)=>vD(t,n)))}},ZC=class r{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){K(e.mutations.length===n.length,58842,{Ur:e.mutations.length,kr:n.length});let s=(function(){return tO})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,n[a].version);return new r(e,t,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */FB="";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xs="remoteDocuments",cu="owner",na="owner",Uc="mutationQueues",GO="userId",_n="mutations",QD="batchId",oi="userMutationsIndex",$D=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */UO={},Sa="documentMutations",LB="remoteDocumentsV14",HO=["prefixPath","collectionGroup","readTime","documentId"],Wl="documentKeyIndex",qO=["prefixPath","collectionGroup","documentId"],zA="collectionGroupIndex",jO=["collectionGroup","readTime","prefixPath","documentId"],Hc="remoteDocumentGlobal",em="remoteDocumentGlobalKey",Pa="targets",WA="queryTargetsIndex",KO=["canonicalId","targetId"],Na="targetDocuments",JO=["targetId","path"],FE="documentTargetsIndex",zO=["path","targetId"],xB="targetGlobalKey",di="targetGlobal",qc="collectionParents",WO=["collectionId","parent"],Oa="clientMetadata",QO="clientId",wh="bundles",$O="bundleId",Ih="namedQueries",YO="name",LE="indexConfiguration",XO="indexId",tm="collectionGroupIndex",ZO="collectionGroup",Cc="indexState",eF=["indexId","uid"],QA="sequenceNumberIndex",tF=["uid","sequenceNumber"],mc="indexEntries",nF=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],$A="documentKeyIndex",rF=["indexId","uid","orderedDocumentKey"],Dh="documentOverlays",sF=["userId","collectionPath","documentId"],nm="collectionPathOverlayIndex",iF=["userId","collectionPath","largestBatchId"],YA="collectionGroupOverlayIndex",aF=["userId","collectionGroup","largestBatchId"],xE="globals",oF="name",XA=[Uc,_n,Sa,Xs,Pa,cu,di,Na,Oa,Hc,qc,wh,Ih],cF=[...XA,Dh],ZA=[Uc,_n,Sa,LB,Pa,cu,di,Na,Oa,Hc,qc,wh,Ih,Dh],ev=ZA,kE=[...ev,LE,Cc,mc],uF=kE,tv=[...kE,xE],lF=tv;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jc=class extends CB{constructor(e,t){super(),this.qr=e,this.currentSequenceNumber=t}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Kc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ti=class r{constructor(e,t,n,s,i=ne.min(),a=ne.min(),o=Me.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=o,this.expectedCount=c}withSequenceNumber(e){return new r(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */VB=class{constructor(e){this.$r=e}};GB=class r{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.Kr={}}static Qr(e,t,n,s){K(e.uid!=="",64387);let i=e.isAuthenticated()?e.uid:"";return new r(i,t,n,s)}checkEmpty(e){let t=!0,n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Wr(e).Hn({index:oi,range:n},((s,i,a)=>{t=!1,a.done()})).next((()=>t))}addMutationBatch(e,t,n,s){let i=ha(e),a=Wr(e);return a.add({}).next((o=>{K(typeof o=="number",49019);let c=new Gc(o,t,n,s),l=(function(C,_,v){let x=v.baseMutations.map((Z=>vc(C.$r,Z))),j=v.mutations.map((Z=>vc(C.$r,Z)));return{userId:_,batchId:v.batchId,localWriteTimeMs:v.localWriteTime.toMillis(),baseMutations:x,mutations:j}})(this.serializer,this.userId,c),B=[],d=new Ae(((p,C)=>ae(p.canonicalString(),C.canonicalString())));for(let p of s){let C=JA(this.userId,p.key.path,o);d=d.add(p.key.path.popLast()),B.push(a.put(l)),B.push(i.put(C,UO))}return d.forEach((p=>{B.push(this.indexManager.addToCollectionParentIndex(e,p))})),e.addOnCommittedListener((()=>{this.Kr[o]=c.keys()})),P.waitFor(B).next((()=>c))}))}lookupMutationBatch(e,t){return Wr(e).get(t).next((n=>n?(K(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),ti(this.serializer,n)):null))}Wr(e,t){return this.Kr[t]?P.resolve(this.Kr[t]):this.lookupMutationBatch(e,t).next((n=>{if(n){let s=n.keys();return this.Kr[t]=s,s}return null}))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]),i=null;return Wr(e).Hn({index:oi,range:s},((a,o,c)=>{o.userId===this.userId&&(K(o.batchId>=n,47524,{Gr:n}),i=ti(this.serializer,o)),c.done()})).next((()=>i))}getHighestUnacknowledgedBatchId(e){let t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]),n=es;return Wr(e).Hn({index:oi,range:t,reverse:!0},((s,i,a)=>{n=i.batchId,a.done()})).next((()=>n))}getAllMutationBatches(e){let t=IDBKeyRange.bound([this.userId,es],[this.userId,Number.POSITIVE_INFINITY]);return Wr(e).Qn(oi,t).next((n=>n.map((s=>ti(this.serializer,s)))))}getAllMutationBatchesAffectingDocumentKey(e,t){let n=zl(this.userId,t.path),s=IDBKeyRange.lowerBound(n),i=[];return ha(e).Hn({range:s},((a,o,c)=>{let[l,B,d]=a,p=Gn(B);if(l===this.userId&&t.path.isEqual(p))return Wr(e).get(d).next((C=>{if(!C)throw Y(61480,{zr:a,batchId:d});K(C.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:C.userId,batchId:d}),i.push(ti(this.serializer,C))}));c.done()})).next((()=>i))}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Ae(ae),s=[];return t.forEach((i=>{let a=zl(this.userId,i.path),o=IDBKeyRange.lowerBound(a),c=ha(e).Hn({range:o},((l,B,d)=>{let[p,C,_]=l,v=Gn(C);p===this.userId&&i.path.isEqual(v)?n=n.add(_):d.done()}));s.push(c)})),P.waitFor(s).next((()=>this.jr(e,n)))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=zl(this.userId,n),a=IDBKeyRange.lowerBound(i),o=new Ae(ae);return ha(e).Hn({range:a},((c,l,B)=>{let[d,p,C]=c,_=Gn(p);d===this.userId&&n.isPrefixOf(_)?_.length===s&&(o=o.add(C)):B.done()})).next((()=>this.jr(e,o)))}jr(e,t){let n=[],s=[];return t.forEach((i=>{s.push(Wr(e).get(i).next((a=>{if(a===null)throw Y(35274,{batchId:i});K(a.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:a.userId,batchId:i}),n.push(ti(this.serializer,a))})))})),P.waitFor(s).next((()=>n))}removeMutationBatch(e,t){return nv(e.qr,this.userId,t).next((n=>(e.addOnCommittedListener((()=>{this.Hr(t.batchId)})),P.forEach(n,(s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))))}Hr(e){delete this.Kr[e]}performConsistencyCheck(e){return this.checkEmpty(e).next((t=>{if(!t)return P.resolve();let n=IDBKeyRange.lowerBound((function(a){return[a]})(this.userId)),s=[];return ha(e).Hn({range:n},((i,a,o)=>{if(i[0]===this.userId){let c=Gn(i[1]);s.push(c)}else o.done()})).next((()=>{K(s.length===0,56720,{Jr:s.map((i=>i.canonicalString()))})}))}))}containsKey(e,t){return sv(e,this.userId,t)}Yr(e){return iv(e).get(this.userId).next((t=>t||{userId:this.userId,lastAcknowledgedBatchId:es,lastStreamToken:""}))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sm=class{getBundleMetadata(e,t){return eT(e).get(t).next((n=>{if(n)return(function(i){return{id:i.bundleId,createTime:vi(i.createTime),version:i.version}})(n)}))}saveBundleMetadata(e,t){return eT(e).put((function(s){return{bundleId:s.id,createTime:Ai(ze(s.createTime)),version:s.version}})(t))}getNamedQuery(e,t){return tT(e).get(t).next((n=>{if(n)return(function(i){return{name:i.name,query:VE(i.bundledQuery),readTime:vi(i.readTime)}})(n)}))}saveNamedQuery(e,t){return tT(e).put((function(s){return{name:s.name,readTime:Ai(ze(s.readTime)),bundledQuery:s.bundledQuery}})(t))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */UB=class r{constructor(e,t){this.serializer=e,this.userId=t}static Qr(e,t){let n=t.uid||"";return new r(e,n)}getOverlay(e,t){return ra(e).get(XD(this.userId,t)).next((n=>n?Ml(this.serializer,n):null))}getOverlays(e,t){let n=an();return P.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&n.set(s,i)})))).next((()=>n))}getAllOverlays(e,t){let n=an();return ra(e).Hn(((s,i)=>{let a=Ml(this.serializer,i);a.largestBatchId>t&&n.set(a.getKey(),a)})).next((()=>n))}saveOverlays(e,t,n){let s=[];return n.forEach(((i,a)=>{let o=new Kc(t,a);s.push(this.Zr(e,o))})),P.waitFor(s)}removeOverlaysForBatchId(e,t,n){let s=new Set;t.forEach((a=>s.add(Dt(a.getCollectionPath()))));let i=[];return s.forEach((a=>{let o=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,n+1],!1,!0);i.push(ra(e).zn(nm,o))})),P.waitFor(i)}getOverlaysForCollection(e,t,n){let s=an(),i=Dt(t),a=IDBKeyRange.bound([this.userId,i,n],[this.userId,i,Number.POSITIVE_INFINITY],!0);return ra(e).Qn(nm,a).next((o=>{for(let c of o){let l=Ml(this.serializer,c);s.set(l.getKey(),l)}return s}))}getOverlaysForCollectionGroup(e,t,n,s){let i=an(),a,o=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return ra(e).Hn({index:YA,range:o},((c,l,B)=>{let d=Ml(this.serializer,l);i.size()<s||d.largestBatchId===a?(i.set(d.getKey(),d),a=d.largestBatchId):B.done()})).next((()=>i))}Zr(e,t){return ra(e).put((function(s,i,a){let[o,c,l]=XD(i,a.mutation.key);return{userId:i,collectionPath:c,documentId:l,collectionGroup:a.mutation.key.getCollectionGroup(),largestBatchId:a.largestBatchId,overlayMutation:vc(s.$r,a.mutation)}})(this.serializer,this.userId,t))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */im=class{Xr(e){return ut(e,xE)}getSessionToken(e){return this.Xr(e).get("sessionToken").next((t=>{let n=t?.value;return n?Me.fromUint8Array(n):Me.EMPTY_BYTE_STRING}))}setSessionToken(e,t){return this.Xr(e).put({name:"sessionToken",value:t.toUint8Array()})}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ur=class{constructor(){}ei(e,t){this.ti(e,t),t.ni()}ti(e,t){if("nullValue"in e)this.ri(t,5);else if("booleanValue"in e)this.ri(t,10),t.ii(e.booleanValue?1:0);else if("integerValue"in e)this.ri(t,15),t.ii(Oe(e.integerValue));else if("doubleValue"in e){let n=Oe(e.doubleValue);isNaN(n)?this.ri(t,13):(this.ri(t,15),ma(n)?t.ii(0):t.ii(n))}else if("timestampValue"in e){let n=e.timestampValue;this.ri(t,20),typeof n=="string"&&(n=dr(n)),t.si(`${n.seconds||""}`),t.ii(n.nanos||0)}else if("stringValue"in e)this._i(e.stringValue,t),this.oi(t);else if("bytesValue"in e)this.ri(t,30),t.ai(fr(e.bytesValue)),this.oi(t);else if("referenceValue"in e)this.ui(e.referenceValue,t);else if("geoPointValue"in e){let n=e.geoPointValue;this.ri(t,45),t.ii(n.latitude||0),t.ii(n.longitude||0)}else"mapValue"in e?xT(e)?this.ri(t,Number.MAX_SAFE_INTEGER):pi(e)?this.ci(e.mapValue,t):(this.li(e.mapValue,t),this.oi(t)):"arrayValue"in e?(this.Ei(e.arrayValue,t),this.oi(t)):Y(19022,{hi:e})}_i(e,t){this.ri(t,25),this.Ti(e,t)}Ti(e,t){t.si(e)}li(e,t){let n=e.fields||{};this.ri(t,55);for(let s of Object.keys(n))this._i(s,t),this.ti(n[s],t)}ci(e,t){let n=e.fields||{};this.ri(t,53);let s=fi,i=n[s].arrayValue?.values?.length||0;this.ri(t,15),t.ii(Oe(i)),this._i(s,t),this.ti(n[s],t)}Ei(e,t){let n=e.values||[];this.ri(t,50);for(let s of n)this.ti(s,t)}ui(e,t){this.ri(t,37),W.fromName(e).path.forEach((n=>{this.ri(t,60),this.Ti(n,t)}))}ri(e,t){e.ii(t)}oi(e){e.ii(2)}};ur.Pi=new ur;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sa=255;am=class{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Ii(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.Ri(n.value),n=t.next();this.Ai()}Vi(e){let t=e[Symbol.iterator](),n=t.next();for(;!n.done;)this.di(n.value),n=t.next();this.fi()}mi(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.Ri(n);else if(n<2048)this.Ri(960|n>>>6),this.Ri(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Ri(480|n>>>12),this.Ri(128|63&n>>>6),this.Ri(128|63&n);else{let s=t.codePointAt(0);this.Ri(240|s>>>18),this.Ri(128|63&s>>>12),this.Ri(128|63&s>>>6),this.Ri(128|63&s)}}this.Ai()}pi(e){for(let t of e){let n=t.charCodeAt(0);if(n<128)this.di(n);else if(n<2048)this.di(960|n>>>6),this.di(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.di(480|n>>>12),this.di(128|63&n>>>6),this.di(128|63&n);else{let s=t.codePointAt(0);this.di(240|s>>>18),this.di(128|63&s>>>12),this.di(128|63&s>>>6),this.di(128|63&s)}}this.fi()}gi(e){let t=this.yi(e),n=nT(t);this.wi(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}bi(e){let t=this.yi(e),n=nT(t);this.wi(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}Si(){this.Di(sa),this.Di(255)}xi(){this.Ci(sa),this.Ci(255)}reset(){this.position=0}seed(e){this.wi(e.length),this.buffer.set(e,this.position),this.position+=e.length}Fi(){return this.buffer.slice(0,this.position)}yi(e){let t=(function(i){let a=new DataView(new ArrayBuffer(8));return a.setFloat64(0,i,!1),new Uint8Array(a.buffer)})(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}Ri(e){let t=255&e;t===0?(this.Di(0),this.Di(255)):t===sa?(this.Di(sa),this.Di(0)):this.Di(t)}di(e){let t=255&e;t===0?(this.Ci(0),this.Ci(255)):t===sa?(this.Ci(sa),this.Ci(0)):this.Ci(e)}Ai(){this.Di(0),this.Di(1)}fi(){this.Ci(0),this.Ci(1)}Di(e){this.wi(1),this.buffer[this.position++]=e}Ci(e){this.wi(1),this.buffer[this.position++]=~e}wi(e){let t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);let s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}},om=class{constructor(e){this.Oi=e}ai(e){this.Oi.Ii(e)}si(e){this.Oi.mi(e)}ii(e){this.Oi.gi(e)}ni(){this.Oi.Si()}},cm=class{constructor(e){this.Oi=e}ai(e){this.Oi.Vi(e)}si(e){this.Oi.pi(e)}ii(e){this.Oi.bi(e)}ni(){this.Oi.xi()}},ni=class{constructor(){this.Oi=new am,this.ascending=new om(this.Oi),this.descending=new cm(this.Oi)}seed(e){this.Oi.seed(e)}Mi(e){return e===0?this.ascending:this.descending}Fi(){return this.Oi.Fi()}reset(){this.Oi.reset()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ri=class r{constructor(e,t,n,s){this.Ni=e,this.Li=t,this.Bi=n,this.Ui=s}ki(){let e=this.Ui.length,t=e===0||this.Ui[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.Ui,0),t!==e?n.set([0],this.Ui.length):++n[n.length-1],new r(this.Ni,this.Li,this.Bi,n)}qi(e,t,n){return{indexId:this.Ni,uid:e,arrayValue:Ql(this.Bi),directionalValue:Ql(this.Ui),orderedDocumentKey:Ql(t),documentKey:n.path.toArray()}}$i(e,t,n){let s=this.qi(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}};HB=class{constructor(e){this.Ki=new Ae(((t,n)=>je.comparator(t.field,n.field))),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.Qi=e.orderBy,this.Wi=[];for(let t of e.filters){let n=t;n.isInequality()?this.Ki=this.Ki.add(n):this.Wi.push(n)}}get Gi(){return this.Ki.size>1}zi(e){if(K(e.collectionGroup===this.collectionId,49279),this.Gi)return!1;let t=og(e);if(t!==void 0&&!this.ji(t))return!1;let n=Ys(e),s=new Set,i=0,a=0;for(;i<n.length&&this.ji(n[i]);++i)s=s.add(n[i].fieldPath.canonicalString());if(i===n.length)return!0;if(this.Ki.size>0){let o=this.Ki.getIterator().getNext();if(!s.has(o.field.canonicalString())){let c=n[i];if(!this.Hi(o,c)||!this.Ji(this.Qi[a++],c))return!1}++i}for(;i<n.length;++i){let o=n[i];if(a>=this.Qi.length||!this.Ji(this.Qi[a++],o))return!1}return!0}Yi(){if(this.Gi)return null;let e=new Ae(je.comparator),t=[];for(let n of this.Wi)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new ui(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new ui(n.field,0))}for(let n of this.Qi)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new ui(n.field,n.dir==="asc"?0:1)));return new Ei(Ei.UNKNOWN_ID,this.collectionId,t,Da.empty())}ji(e){for(let t of this.Wi)if(this.Hi(t,e))return!0;return!1}Hi(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;let n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}Ji(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */hm=class{constructor(){this.Zi=new Jc}addToCollectionParentIndex(e,t){return this.Zi.add(t),P.resolve()}getCollectionParents(e,t){return P.resolve(this.Zi.getEntries(t))}addFieldIndex(e,t){return P.resolve()}deleteFieldIndex(e,t){return P.resolve()}deleteAllFieldIndexes(e){return P.resolve()}createTargetIndexes(e,t){return P.resolve()}getDocumentsMatchingTarget(e,t){return P.resolve(null)}getIndexType(e,t){return P.resolve(0)}getFieldIndexes(e,t){return P.resolve([])}getNextCollectionGroupToUpdate(e){return P.resolve(null)}getMinOffset(e,t){return P.resolve(un.min())}getMinOffsetFromCollectionGroup(e,t){return P.resolve(un.min())}updateCollectionGroup(e,t,n){return P.resolve()}updateIndexEntries(e,t){return P.resolve()}},Jc=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Ae(ce.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){let t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Ae(ce.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */aT="IndexedDbIndexManager",Gl=new Uint8Array(0),dm=class{constructor(e,t){this.databaseId=t,this.Xi=new Jc,this.es=new An((n=>sB(n)),((n,s)=>hE(n,s))),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.Xi.has(t)){let n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener((()=>{this.Xi.add(t)}));let i={collectionId:n,parent:Dt(s)};return oT(e).put(i)}return P.resolve()}getCollectionParents(e,t){let n=[],s=IDBKeyRange.bound([t,""],[AT(t),""],!1,!0);return oT(e).Qn(s).next((i=>{for(let a of i){if(a.collectionId!==t)break;n.push(Gn(a.parent))}return n}))}addFieldIndex(e,t){let n=cc(e),s=(function(o){return{indexId:o.indexId,collectionGroup:o.collectionGroup,fields:o.fields.map((c=>[c.fieldPath.canonicalString(),c.kind]))}})(t);delete s.indexId;let i=n.add(s);if(t.indexState){let a=aa(e);return i.next((o=>{a.put(ZD(o,this.uid,t.indexState.sequenceNumber,t.indexState.offset))}))}return i.next()}deleteFieldIndex(e,t){let n=cc(e),s=aa(e),i=ia(e);return n.delete(t.indexId).next((()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))).next((()=>i.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))))}deleteAllFieldIndexes(e){let t=cc(e),n=ia(e),s=aa(e);return t.zn().next((()=>n.zn())).next((()=>s.zn()))}createTargetIndexes(e,t){return P.forEach(this.ts(t),(n=>this.getIndexType(e,n).next((s=>{if(s===0||s===1){let i=new HB(n).Yi();if(i!=null)return this.addFieldIndex(e,i)}}))))}getDocumentsMatchingTarget(e,t){let n=ia(e),s=!0,i=new Map;return P.forEach(this.ts(t),(a=>this.ns(e,a).next((o=>{s&&(s=!!o),i.set(a,o)})))).next((()=>{if(s){let a=oe(),o=[];return P.forEach(i,((c,l)=>{U(aT,`Using index ${(function(te){return`id=${te.indexId}|cg=${te.collectionGroup}|f=${te.fields.map((fe=>`${fe.fieldPath}:${fe.kind}`)).join(",")}`})(c)} to execute ${sB(t)}`);let B=(function(te,fe){let Ee=og(fe);if(Ee===void 0)return null;for(let Be of iB(te,Ee.fieldPath))switch(Be.op){case"array-contains-any":return Be.value.arrayValue.values||[];case"array-contains":return[Be.value]}return null})(l,c),d=(function(te,fe){let Ee=new Map;for(let Be of Ys(fe))for(let T of iB(te,Be.fieldPath))switch(T.op){case"==":case"in":Ee.set(Be.fieldPath.canonicalString(),T.value);break;case"not-in":case"!=":return Ee.set(Be.fieldPath.canonicalString(),T.value),Array.from(Ee.values())}return null})(l,c),p=(function(te,fe){let Ee=[],Be=!0;for(let T of Ys(fe)){let y=T.kind===0?ND(te,T.fieldPath,te.startAt):OD(te,T.fieldPath,te.startAt);Ee.push(y.value),Be&&(Be=y.inclusive)}return new Dn(Ee,Be)})(l,c),C=(function(te,fe){let Ee=[],Be=!0;for(let T of Ys(fe)){let y=T.kind===0?OD(te,T.fieldPath,te.endAt):ND(te,T.fieldPath,te.endAt);Ee.push(y.value),Be&&(Be=y.inclusive)}return new Dn(Ee,Be)})(l,c),_=this.rs(c,l,p),v=this.rs(c,l,C),x=this.ss(c,l,d),j=this._s(c.indexId,B,_,p.inclusive,v,C.inclusive,x);return P.forEach(j,(Z=>n.Gn(Z,t.limit).next((te=>{te.forEach((fe=>{let Ee=W.fromSegments(fe.documentKey);a.has(Ee)||(a=a.add(Ee),o.push(Ee))}))}))))})).next((()=>o))}return P.resolve(null)}))}ts(e){let t=this.es.get(e);return t||(e.filters.length===0?t=[e]:t=fF(De.create(e.filters,"and")).map((n=>ug(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt))),this.es.set(e,t),t)}_s(e,t,n,s,i,a,o){let c=(t!=null?t.length:1)*Math.max(n.length,i.length),l=c/(t!=null?t.length:1),B=[];for(let d=0;d<c;++d){let p=t?this.us(t[d/l]):Gl,C=this.cs(e,p,n[d%l],s),_=this.ls(e,p,i[d%l],a),v=o.map((x=>this.cs(e,p,x,!0)));B.push(...this.createRange(C,_,v))}return B}cs(e,t,n,s){let i=new ri(e,W.empty(),t,n);return s?i:i.ki()}ls(e,t,n,s){let i=new ri(e,W.empty(),t,n);return s?i.ki():i}ns(e,t){let n=new HB(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next((i=>{let a=null;for(let o of i)n.zi(o)&&(!a||o.fields.length>a.fields.length)&&(a=o);return a}))}getIndexType(e,t){let n=2,s=this.ts(t);return P.forEach(s,(i=>this.ns(e,i).next((a=>{a?n!==0&&a.fields.length<(function(c){let l=new Ae(je.comparator),B=!1;for(let d of c.filters)for(let p of d.getFlattenedFilters())p.field.isKeyField()||(p.op==="array-contains"||p.op==="array-contains-any"?B=!0:l=l.add(p.field));for(let d of c.orderBy)d.field.isKeyField()||(l=l.add(d.field));return l.size+(B?1:0)})(i)&&(n=1):n=0})))).next((()=>(function(a){return a.limit!==null})(t)&&s.length>1&&n===2?1:n))}Es(e,t){let n=new ni;for(let s of Ys(e)){let i=t.data.field(s.fieldPath);if(i==null)return null;let a=n.Mi(s.kind);ur.Pi.ei(i,a)}return n.Fi()}us(e){let t=new ni;return ur.Pi.ei(e,t.Mi(0)),t.Fi()}hs(e,t){let n=new ni;return ur.Pi.ei(ms(this.databaseId,t),n.Mi((function(i){let a=Ys(i);return a.length===0?0:a[a.length-1].kind})(e))),n.Fi()}ss(e,t,n){if(n===null)return[];let s=[];s.push(new ni);let i=0;for(let a of Ys(e)){let o=n[i++];for(let c of s)if(this.Ts(t,a.fieldPath)&&ss(o))s=this.Ps(s,a,o);else{let l=c.Mi(a.kind);ur.Pi.ei(o,l)}}return this.Is(s)}rs(e,t,n){return this.ss(e,t,n.position)}Is(e){let t=[];for(let n=0;n<e.length;++n)t[n]=e[n].Fi();return t}Ps(e,t,n){let s=[...e],i=[];for(let a of n.arrayValue.values||[])for(let o of s){let c=new ni;c.seed(o.Fi()),ur.Pi.ei(a,c.Mi(t.kind)),i.push(c)}return i}Ts(e,t){return!!e.filters.find((n=>n instanceof de&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in")))}getFieldIndexes(e,t){let n=cc(e),s=aa(e);return(t?n.Qn(tm,IDBKeyRange.bound(t,t)):n.Qn()).next((i=>{let a=[];return P.forEach(i,(o=>s.get([o.indexId,this.uid]).next((c=>{a.push((function(B,d){let p=d?new Da(d.sequenceNumber,new un(vi(d.readTime),new W(Gn(d.documentKey)),d.largestBatchId)):Da.empty(),C=B.fields.map((([_,v])=>new ui(je.fromServerFormat(_),v)));return new Ei(B.indexId,B.collectionGroup,C,p)})(o,c))})))).next((()=>a))}))}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next((t=>t.length===0?null:(t.sort(((n,s)=>{let i=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ae(n.collectionGroup,s.collectionGroup)})),t[0].collectionGroup)))}updateCollectionGroup(e,t,n){let s=cc(e),i=aa(e);return this.Rs(e).next((a=>s.Qn(tm,IDBKeyRange.bound(t,t)).next((o=>P.forEach(o,(c=>i.put(ZD(c.indexId,this.uid,a,n))))))))}updateIndexEntries(e,t){let n=new Map;return P.forEach(t,((s,i)=>{let a=n.get(s.collectionGroup);return(a?P.resolve(a):this.getFieldIndexes(e,s.collectionGroup)).next((o=>(n.set(s.collectionGroup,o),P.forEach(o,(c=>this.As(e,s,c).next((l=>{let B=this.Vs(i,c);return l.isEqual(B)?P.resolve():this.ds(e,i,c,l,B)})))))))}))}fs(e,t,n,s){return ia(e).put(s.qi(this.uid,this.hs(n,t.key),t.key))}ps(e,t,n,s){return ia(e).delete(s.$i(this.uid,this.hs(n,t.key),t.key))}As(e,t,n){let s=ia(e),i=new Ae(Qr);return s.Hn({index:$A,range:IDBKeyRange.only([n.indexId,this.uid,Ql(this.hs(n,t))])},((a,o)=>{i=i.add(new ri(n.indexId,t,sT(o.arrayValue),sT(o.directionalValue)))})).next((()=>i))}Vs(e,t){let n=new Ae(Qr),s=this.Es(t,e);if(s==null)return n;let i=og(t);if(i!=null){let a=e.data.field(i.fieldPath);if(ss(a))for(let o of a.arrayValue.values||[])n=n.add(new ri(t.indexId,e.key,this.us(o),s))}else n=n.add(new ri(t.indexId,e.key,Gl,s));return n}ds(e,t,n,s,i){U(aT,"Updating index entries for document '%s'",t.key);let a=[];return(function(c,l,B,d,p){let C=c.getIterator(),_=l.getIterator(),v=ta(C),x=ta(_);for(;v||x;){let j=!1,Z=!1;if(v&&x){let te=B(v,x);te<0?Z=!0:te>0&&(j=!0)}else v!=null?Z=!0:j=!0;j?(d(x),x=ta(_)):Z?(p(v),v=ta(C)):(v=ta(C),x=ta(_))}})(s,i,Qr,(o=>{a.push(this.fs(e,t,n,o))}),(o=>{a.push(this.ps(e,t,n,o))})),P.waitFor(a)}Rs(e){let t=1;return aa(e).Hn({index:QA,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},((n,s,i)=>{i.done(),t=s.sequenceNumber+1})).next((()=>t))}createRange(e,t,n){n=n.sort(((a,o)=>Qr(a,o))).filter(((a,o,c)=>!o||Qr(a,c[o-1])!==0));let s=[];s.push(e);for(let a of n){let o=Qr(a,e),c=Qr(a,t);if(o===0)s[0]=e.ki();else if(o>0&&c<0)s.push(a),s.push(a.ki());else if(c>0)break}s.push(t);let i=[];for(let a=0;a<s.length;a+=2){if(this.gs(s[a],s[a+1]))return[];let o=s[a].$i(this.uid,Gl,W.empty()),c=s[a+1].$i(this.uid,Gl,W.empty());i.push(IDBKeyRange.bound(o,c))}return i}gs(e,t){return Qr(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(cT)}getMinOffset(e,t){return P.mapArray(this.ts(t),(n=>this.ns(e,n).next((s=>s||Y(44426))))).next(cT)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ds=class r{constructor(e){this.ys=e}next(){return this.ys+=2,this.ys}static ws(){return new r(0)}static bs(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */fm=class{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.Ss(e).next((t=>{let n=new ds(t.highestTargetId);return t.highestTargetId=n.next(),this.vs(e,t).next((()=>t.highestTargetId))}))}getLastRemoteSnapshotVersion(e){return this.Ss(e).next((t=>ne.fromTimestamp(new Te(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds))))}getHighestSequenceNumber(e){return this.Ss(e).next((t=>t.highestListenSequenceNumber))}setTargetsMetadata(e,t,n){return this.Ss(e).next((s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.vs(e,s))))}addTargetData(e,t){return this.Ds(e,t).next((()=>this.Ss(e).next((n=>(n.targetCount+=1,this.xs(t,n),this.vs(e,n))))))}updateTargetData(e,t){return this.Ds(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next((()=>oa(e).delete(t.targetId))).next((()=>this.Ss(e))).next((n=>(K(n.targetCount>0,8065),n.targetCount-=1,this.vs(e,n))))}removeTargets(e,t,n){let s=0,i=[];return oa(e).Hn(((a,o)=>{let c=Bc(this.serializer,o);c.sequenceNumber<=t&&n.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))})).next((()=>P.waitFor(i))).next((()=>s))}forEachTarget(e,t){return oa(e).Hn(((n,s)=>{let i=Bc(this.serializer,s);t(i)}))}Ss(e){return uT(e).get(xB).next((t=>(K(t!==null,2888),t)))}vs(e,t){return uT(e).put(xB,t)}Ds(e,t){return oa(e).put(rv(this.serializer,t))}xs(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.Ss(e).next((t=>t.targetCount))}getTargetData(e,t){let n=yh(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]),i=null;return oa(e).Hn({range:s,index:WA},((a,o,c)=>{let l=Bc(this.serializer,o);OE(t,l.target)&&(i=l,c.done())})).next((()=>i))}addMatchingKeys(e,t,n){let s=[],i=Xr(e);return t.forEach((a=>{let o=Dt(a.path);s.push(i.put({targetId:n,path:o})),s.push(this.referenceDelegate.addReference(e,n,a))})),P.waitFor(s)}removeMatchingKeys(e,t,n){let s=Xr(e);return P.forEach(t,(i=>{let a=Dt(i.path);return P.waitFor([s.delete([n,a]),this.referenceDelegate.removeReference(e,n,i)])}))}removeMatchingKeysForTargetId(e,t){let n=Xr(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){let n=IDBKeyRange.bound([t],[t+1],!1,!0),s=Xr(e),i=oe();return s.Hn({range:n,jn:!0},((a,o,c)=>{let l=Gn(a[1]),B=new W(l);i=i.add(B)})).next((()=>i))}containsKey(e,t){let n=Dt(t.path),s=IDBKeyRange.bound([n],[AT(n)],!1,!0),i=0;return Xr(e).Hn({index:FE,jn:!0,range:s},(([a,o],c,l)=>{a!==0&&(i++,l.done())})).next((()=>i>0))}ye(e,t){return oa(e).get(t).next((n=>n?Bc(this.serializer,n):null))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pm=class{constructor(e,t){this.db=e,this.garbageCollector=RA(this,t)}ir(e){let t=this.Cs(e);return this.db.getTargetCache().getTargetCount(e).next((n=>t.next((s=>n+s))))}Cs(e){let t=0;return this.sr(e,(n=>{t++})).next((()=>t))}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}sr(e,t){return this.Fs(e,((n,s)=>t(s)))}addReference(e,t,n){return Ul(e,n)}removeReference(e,t,n){return Ul(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Ul(e,t)}Os(e,t){return(function(s,i){let a=!1;return iv(s).Jn((o=>sv(s,o,i).next((c=>(c&&(a=!0),P.resolve(!c)))))).next((()=>a))})(e,t)}removeOrphanedDocuments(e,t){let n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[],i=0;return this.Fs(e,((a,o)=>{if(o<=t){let c=this.Os(e,a).next((l=>{if(!l)return i++,n.getEntry(e,a).next((()=>(n.removeEntry(a,ne.min()),Xr(e).delete((function(d){return[0,Dt(d.path)]})(a)))))}));s.push(c)}})).next((()=>P.waitFor(s))).next((()=>n.apply(e))).next((()=>i))}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Ul(e,t)}Fs(e,t){let n=Xr(e),s,i=It.wn;return n.Hn({index:FE},(([a,o],{path:c,sequenceNumber:l})=>{a===0?(i!==It.wn&&t(new W(Gn(s)),i),i=l,s=c):i=It.wn})).next((()=>{i!==It.wn&&t(new W(Gn(s)),i)}))}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}};// Copyright 2024 Google LLC* @license
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jB=class{constructor(){this.changes=new An((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,st.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let n=this.changes.get(t);return n!==void 0?P.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Cm=class{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return $r(e).put(n)}removeEntry(e,t,n){return $r(e).delete((function(i,a){let o=i.path.toArray();return[o.slice(0,o.length-2),o[o.length-2],MB(a),o[o.length-1]]})(t,n))}updateMetadata(e,t){return this.getMetadata(e).next((n=>(n.byteSize+=t,this.Ns(e,n))))}getEntry(e,t){let n=st.newInvalidDocument(t);return $r(e).Hn({index:Wl,range:IDBKeyRange.only(uc(t))},((s,i)=>{n=this.Ls(t,i)})).next((()=>n))}Bs(e,t){let n={size:0,document:st.newInvalidDocument(t)};return $r(e).Hn({index:Wl,range:IDBKeyRange.only(uc(t))},((s,i)=>{n={document:this.Ls(t,i),size:kB(i)}})).next((()=>n))}getEntries(e,t){let n=nt();return this.Us(e,t,((s,i)=>{let a=this.Ls(s,i);n=n.insert(s,a)})).next((()=>n))}getAllEntries(e){let t=nt();return $r(e).Hn(((n,s)=>{let i=this.Ls(W.fromSegments(s.prefixPath.concat(s.collectionGroup,s.documentId)),s);t=t.insert(i.key,i)})).next((()=>t))}ks(e,t){let n=nt(),s=new Fe(W.comparator);return this.Us(e,t,((i,a)=>{let o=this.Ls(i,a);n=n.insert(i,o),s=s.insert(i,kB(a))})).next((()=>({documents:n,qs:s})))}Us(e,t,n){if(t.isEmpty())return P.resolve();let s=new Ae(hT);t.forEach((c=>s=s.add(c)));let i=IDBKeyRange.bound(uc(s.first()),uc(s.last())),a=s.getIterator(),o=a.getNext();return $r(e).Hn({index:Wl,range:i},((c,l,B)=>{let d=W.fromSegments([...l.prefixPath,l.collectionGroup,l.documentId]);for(;o&&hT(o,d)<0;)n(o,null),o=a.getNext();o&&o.isEqual(d)&&(n(o,l),o=a.hasNext()?a.getNext():null),o?B.Kn(uc(o)):B.done()})).next((()=>{for(;o;)n(o,null),o=a.hasNext()?a.getNext():null}))}getDocumentsMatchingQuery(e,t,n,s,i){let a=qe(t)?ce.fromString(ou(t)):t.path,o=[a.popLast().toArray(),a.lastSegment(),MB(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],c=[a.popLast().toArray(),a.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return $r(e).Qn(IDBKeyRange.bound(o,c,!0)).next((l=>{i?.incrementDocumentReadCount(l.length);let B=nt();for(let d of l){let p=this.Ls(W.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);p.isFoundDocument()&&(uv(t,p)||s.has(p.key))&&(B=B.insert(p.key,p))}return B}))}getAllFromCollectionGroup(e,t,n,s){let i=nt(),a=BT(t,n),o=BT(t,un.max());return $r(e).Hn({index:zA,range:IDBKeyRange.bound(a,o,!0)},((c,l,B)=>{let d=this.Ls(W.fromSegments(l.prefixPath.concat(l.collectionGroup,l.documentId)),l);i=i.insert(d.key,d),i.size===s&&B.done()})).next((()=>i))}newChangeBuffer(e){return new mm(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next((t=>t.byteSize))}getMetadata(e){return lT(e).get(em).next((t=>(K(!!t,20021),t)))}Ns(e,t){return lT(e).put(em,t)}Ls(e,t){if(t){let n=BF(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(ne.min())))return n}return st.newInvalidDocument(e)}};mm=class extends jB{constructor(e,t){super(),this.$s=e,this.trackRemovals=t,this.Ks=new An((n=>n.toString()),((n,s)=>n.isEqual(s)))}applyChanges(e){let t=[],n=0,s=new Ae(((i,a)=>ae(i.canonicalString(),a.canonicalString())));return this.changes.forEach(((i,a)=>{let o=this.Ks.get(i);if(t.push(this.$s.removeEntry(e,i,o.readTime)),a.isValidDocument()){let c=YD(this.$s.serializer,a);s=s.add(i.path.popLast());let l=kB(c);n+=l-o.size,t.push(this.$s.addEntry(e,i,c))}else if(n-=o.size,this.trackRemovals){let c=YD(this.$s.serializer,a.convertToNoDocument(ne.min()));t.push(this.$s.addEntry(e,i,c))}})),s.forEach((i=>{t.push(this.$s.indexManager.addToCollectionParentIndex(e,i))})),t.push(this.$s.updateMetadata(e,n)),P.waitFor(t)}getFromCache(e,t){return this.$s.Bs(e,t).next((n=>(this.Ks.set(t,{size:n.size,readTime:n.document.readTime}),n.document)))}getAllFromCache(e,t){return this.$s.ks(e,t).next((({documents:n,qs:s})=>(s.forEach(((i,a)=>{this.Ks.set(i,{size:a,readTime:n.get(i).readTime})})),n)))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Em=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */KB=class{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(n=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(n!==null&&dc(n.mutation,s,Xt.empty(),Te.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((n=>this.getLocalViewOfDocuments(e,n,oe()).next((()=>n))))}getLocalViewOfDocuments(e,t,n=oe()){let s=an();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,n).next((i=>{let a=Zs();return i.forEach(((o,c)=>{a=a.insert(o,c.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let n=an();return this.populateOverlays(e,n,t).next((()=>this.computeViews(e,t,n,oe())))}populateOverlays(e,t,n){let s=[];return n.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((a,o)=>{t.set(a,o)}))}))}computeViews(e,t,n,s){let i=nt(),a=pc(),o=(function(){return pc()})();return t.forEach(((c,l)=>{let B=n.get(l.key);s.has(l.key)&&(B===void 0||B.mutation instanceof In)?i=i.insert(l.key,l):B!==void 0?(a.set(l.key,B.mutation.getFieldMask()),dc(B.mutation,l,B.mutation.getFieldMask(),Te.now())):a.set(l.key,Xt.empty())})),this.recalculateAndSaveOverlays(e,i).next((c=>(c.forEach(((l,B)=>a.set(l,B))),t.forEach(((l,B)=>o.set(l,new Em(B,a.get(l)??null)))),o)))}recalculateAndSaveOverlays(e,t){let n=pc(),s=new Fe(((a,o)=>a-o)),i=oe();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let o of a)o.keys().forEach((c=>{let l=t.get(c);if(l===null)return;let B=n.get(c)||Xt.empty();B=o.applyToLocalView(l,B),n.set(c,B);let d=(s.get(o.batchId)||oe()).add(c);s=s.insert(o.batchId,d)}))})).next((()=>{let a=[],o=s.getReverseIterator();for(;o.hasNext();){let c=o.getNext(),l=c.key,B=c.value,d=oA();B.forEach((p=>{if(!i.has(p)){let C=qT(t.get(p),n.get(p));C!==null&&d.set(p,C),i=i.add(p)}})),a.push(this.documentOverlayCache.saveOverlays(e,l,d))}return P.waitFor(a)})).next((()=>n))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((n=>this.recalculateAndSaveOverlays(e,n)))}getDocumentsMatchingQuery(e,t,n,s){return qe(t)?this.getDocumentsMatchingPipeline(e,t,n,s):Y0(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):hh(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next((i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):P.resolve(an()),o=Ia,c=i;return a.next((l=>P.forEach(l,((B,d)=>(o<d.largestBatchId&&(o=d.largestBatchId),i.get(B)?P.resolve():this.remoteDocumentCache.getEntry(e,B).next((p=>{c=c.insert(B,p)}))))).next((()=>this.populateOverlays(e,l,i))).next((()=>this.computeViews(e,c,l,oe()))).next((B=>({batchId:o,changes:aA(B)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new W(t)).next((n=>{let s=Zs();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){let i=t.collectionGroup,a=Zs();return this.indexManager.getCollectionParents(e,i).next((o=>P.forEach(o,(c=>{let l=(function(d,p){return new Tn(p,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,l,n,s).next((B=>{B.forEach(((d,p)=>{a=a.insert(d,p)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s)))).next((a=>this.retrieveMatchingLocalDocuments(i,a,(o=>fh(t,o)))))}getDocumentsMatchingPipeline(e,t,n,s){if(lr(t)==="collection_group"){let i=SE(t),a=Zs();return this.indexManager.getCollectionParents(e,i).next((o=>P.forEach(o,(c=>{let l=(function(d,p){let C=d.stages.map((_=>_ instanceof wi?new yi(p.canonicalString(),{}):_));return new dt(d.serializer,C)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,l,n,s).next((B=>{B.forEach(((d,p)=>{a=a.insert(d,p)}))}))})).next((()=>a))))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next((a=>{switch(i=a,lr(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let o=oe();for(let c of SB(t))o=o.add(W.fromPath(c));return this.remoteDocumentCache.getEntries(e,o);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new G("invalid-argument",`Invalid pipeline source to execute offline: ${Br(t)}`)}})).next((a=>this.retrieveMatchingLocalDocuments(i,a,(o=>Th(t,o)))))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach(((i,a)=>{let o=a.getKey();t.get(o)===null&&(t=t.insert(o,st.newInvalidDocument(o)))}));let s=Zs();return t.forEach(((i,a)=>{let o=e.get(i);o!==void 0&&dc(o.mutation,a,Xt.empty(),Te.now()),n(a)&&(s=s.insert(i,a))})),s}getOverlaysForPipeline(e,t,n){switch(lr(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,ce.fromString(ou(t)),n);case"collection_group":throw new G("invalid-argument",`Unexpected collection group pipeline: ${Br(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,SB(t).map((s=>W.fromPath(s))));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new G("invalid-argument",`Failed to get overlays for pipeline: ${Br(t)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_m=class{constructor(e){this.serializer=e,this.Qs=new Map,this.Ws=new Map}getBundleMetadata(e,t){return P.resolve(this.Qs.get(t))}saveBundleMetadata(e,t){return this.Qs.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:ze(s.createTime)}})(t)),P.resolve()}getNamedQuery(e,t){return P.resolve(this.Ws.get(t))}saveNamedQuery(e,t){return this.Ws.set(t.name,(function(s){return{name:s.name,query:VE(s.bundledQuery),readTime:ze(s.readTime)}})(t)),P.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ym=class{constructor(){this.overlays=new Fe(W.comparator),this.Gs=new Map}getOverlay(e,t){return P.resolve(this.overlays.get(t))}getOverlays(e,t){let n=an();return P.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&n.set(s,i)})))).next((()=>n))}getAllOverlays(e,t){let n=an();return this.overlays.forEach(((s,i)=>{i.largestBatchId>t&&n.set(s,i)})),P.resolve(n)}saveOverlays(e,t,n){return n.forEach(((s,i)=>{this.Zr(e,t,i)})),P.resolve()}removeOverlaysForBatchId(e,t,n){let s=this.Gs.get(n);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.Gs.delete(n)),P.resolve()}getOverlaysForCollection(e,t,n){let s=an(),i=t.length+1,a=new W(t.child("")),o=this.overlays.getIteratorFrom(a);for(;o.hasNext();){let c=o.getNext().value,l=c.getKey();if(!t.isPrefixOf(l.path))break;l.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return P.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new Fe(((l,B)=>l-B)),a=this.overlays.getIterator();for(;a.hasNext();){let l=a.getNext().value;if(l.getKey().getCollectionGroup()===t&&l.largestBatchId>n){let B=i.get(l.largestBatchId);B===null&&(B=an(),i=i.insert(l.largestBatchId,B)),B.set(l.getKey(),l)}}let o=an(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach(((l,B)=>o.set(l,B))),!(o.size()>=s)););return P.resolve(o)}Zr(e,t,n){let s=this.overlays.get(n.key);if(s!==null){let a=this.Gs.get(s.largestBatchId).delete(n.key);this.Gs.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(n.key,new Kc(t,n));let i=this.Gs.get(t);i===void 0&&(i=oe(),this.Gs.set(t,i)),this.Gs.set(t,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wm=class{constructor(){this.sessionToken=Me.EMPTY_BYTE_STRING}getSessionToken(e){return P.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,P.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zc=class{constructor(){this.zs=new Ae(et.js),this.Hs=new Ae(et.Js)}isEmpty(){return this.zs.isEmpty()}addReference(e,t){let n=new et(e,t);this.zs=this.zs.add(n),this.Hs=this.Hs.add(n)}Ys(e,t){e.forEach((n=>this.addReference(n,t)))}removeReference(e,t){this.Zs(new et(e,t))}Xs(e,t){e.forEach((n=>this.removeReference(n,t)))}e_(e){let t=new W(new ce([])),n=new et(t,e),s=new et(t,e+1),i=[];return this.Hs.forEachInRange([n,s],(a=>{this.Zs(a),i.push(a.key)})),i}t_(){this.zs.forEach((e=>this.Zs(e)))}Zs(e){this.zs=this.zs.delete(e),this.Hs=this.Hs.delete(e)}n_(e){let t=new W(new ce([])),n=new et(t,e),s=new et(t,e+1),i=oe();return this.Hs.forEachInRange([n,s],(a=>{i=i.add(a.key)})),i}containsKey(e){let t=new et(e,0),n=this.zs.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}},et=class{constructor(e,t){this.key=e,this.r_=t}static js(e,t){return W.comparator(e.key,t.key)||ae(e.r_,t.r_)}static Js(e,t){return ae(e.r_,t.r_)||W.comparator(e.key,t.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Im=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Gr=1,this.i_=new Ae(et.js)}checkEmpty(e){return P.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){let i=this.Gr;this.Gr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Gc(i,t,n,s);this.mutationQueue.push(a);for(let o of s)this.i_=this.i_.add(new et(o.key,i)),this.indexManager.addToCollectionParentIndex(e,o.key.path.popLast());return P.resolve(a)}lookupMutationBatch(e,t){return P.resolve(this.s_(t))}getNextMutationBatchAfterBatchId(e,t){let n=t+1,s=this.__(n),i=s<0?0:s;return P.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return P.resolve(this.mutationQueue.length===0?es:this.Gr-1)}getAllMutationBatches(e){return P.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let n=new et(t,0),s=new et(t,Number.POSITIVE_INFINITY),i=[];return this.i_.forEachInRange([n,s],(a=>{let o=this.s_(a.r_);i.push(o)})),P.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Ae(ae);return t.forEach((s=>{let i=new et(s,0),a=new et(s,Number.POSITIVE_INFINITY);this.i_.forEachInRange([i,a],(o=>{n=n.add(o.r_)}))})),P.resolve(this.o_(n))}getAllMutationBatchesAffectingQuery(e,t){let n=t.path,s=n.length+1,i=n;W.isDocumentKey(i)||(i=i.child(""));let a=new et(new W(i),0),o=new Ae(ae);return this.i_.forEachWhile((c=>{let l=c.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(o=o.add(c.r_)),!0)}),a),P.resolve(this.o_(o))}o_(e){let t=[];return e.forEach((n=>{let s=this.s_(n);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){K(this.a_(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.i_;return P.forEach(t.mutations,(s=>{let i=new et(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.i_=n}))}Hr(e){}containsKey(e,t){let n=new et(t,0),s=this.i_.firstAfterOrEqual(n);return P.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,P.resolve()}a_(e,t){return this.__(e)}__(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}s_(e){let t=this.__(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Dm=class{constructor(e){this.u_=e,this.docs=(function(){return new Fe(W.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let n=t.key,s=this.docs.get(n),i=s?s.size:0,a=this.u_(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let n=this.docs.get(t);return P.resolve(n?n.document.mutableCopy():st.newInvalidDocument(t))}getEntries(e,t){let n=nt();return t.forEach((s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():st.newInvalidDocument(s))})),P.resolve(n)}getAllEntries(e){let t=nt();return this.docs.forEach(((n,s)=>{t=t.insert(n,s.document)})),P.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,a;qe(t)?(i=ce.fromString(ou(t)),a=B=>Th(t,B)):(i=t.path,a=B=>fh(t,B));let o=nt(),c=new W(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:B,value:{document:d}}=l.getNext();if(!i.isPrefixOf(B.path))break;B.path.length>i.length+1||BE(YT(d),n)<=0||(s.has(d.key)||a(d))&&(o=o.insert(d.key,d.mutableCopy()))}return P.resolve(o)}getAllFromCollectionGroup(e,t,n,s){Y(9500)}c_(e,t){return P.forEach(this.docs,(n=>t(n)))}newChangeBuffer(e){return new Tm(this)}getSize(e){return P.resolve(this.size)}},Tm=class extends jB{constructor(e){super(),this.$s=e}applyChanges(e){let t=[];return this.changes.forEach(((n,s)=>{s.isValidDocument()?t.push(this.$s.addEntry(e,s)):this.$s.removeEntry(n)})),P.waitFor(t)}getFromCache(e,t){return this.$s.getEntry(e,t)}getAllFromCache(e,t){return this.$s.getEntries(e,t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Am=class{constructor(e){this.persistence=e,this.l_=new An((t=>yh(t)),OE),this.lastRemoteSnapshotVersion=ne.min(),this.highestTargetId=0,this.E_=0,this.h_=new zc,this.targetCount=0,this.T_=ds.ws()}forEachTarget(e,t){return this.l_.forEach(((n,s)=>t(s))),P.resolve()}getLastRemoteSnapshotVersion(e){return P.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return P.resolve(this.E_)}allocateTargetId(e){return this.highestTargetId=this.T_.next(),P.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.E_&&(this.E_=t),P.resolve()}Ds(e){this.l_.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this.T_=new ds(t),this.highestTargetId=t),e.sequenceNumber>this.E_&&(this.E_=e.sequenceNumber)}addTargetData(e,t){return this.Ds(t),this.targetCount+=1,P.resolve()}updateTargetData(e,t){return this.Ds(t),P.resolve()}removeTargetData(e,t){return this.l_.delete(t.target),this.h_.e_(t.targetId),this.targetCount-=1,P.resolve()}removeTargets(e,t,n){let s=0,i=[];return this.l_.forEach(((a,o)=>{o.sequenceNumber<=t&&n.get(o.targetId)===null&&(this.l_.delete(a),i.push(this.removeMatchingKeysForTargetId(e,o.targetId)),s++)})),P.waitFor(i).next((()=>s))}getTargetCount(e){return P.resolve(this.targetCount)}getTargetData(e,t){let n=this.l_.get(t)||null;return P.resolve(n)}addMatchingKeys(e,t,n){return this.h_.Ys(t,n),P.resolve()}removeMatchingKeys(e,t,n){this.h_.Xs(t,n);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((a=>{i.push(s.markPotentiallyOrphaned(e,a))})),P.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.h_.e_(t),P.resolve()}getMatchingKeysForTargetId(e,t){let n=this.h_.n_(t);return P.resolve(n)}containsKey(e,t){return P.resolve(this.h_.containsKey(t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Wc=class{constructor(e,t){this.P_={},this.overlays={},this.I_=new It(0),this.R_=!1,this.R_=!0,this.A_=new wm,this.referenceDelegate=e(this),this.V_=new Am(this),this.indexManager=new hm,this.remoteDocumentCache=(function(s){return new Dm(s)})((n=>this.referenceDelegate.d_(n))),this.serializer=new VB(t),this.f_=new _m(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.R_=!1,Promise.resolve()}get started(){return this.R_}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new ym,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.P_[e.toKey()];return n||(n=new Im(t,this.referenceDelegate),this.P_[e.toKey()]=n),n}getGlobalsCache(){return this.A_}getTargetCache(){return this.V_}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.f_}runTransaction(e,t,n){U("MemoryPersistence","Starting transaction:",e);let s=new vm(this.I_.next());return this.referenceDelegate.m_(),n(s).next((i=>this.referenceDelegate.p_(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}g_(e,t){return P.or(Object.values(this.P_).map((n=>()=>n.containsKey(e,t))))}},vm=class extends CB{constructor(e){super(),this.currentSequenceNumber=e}},JB=class r{constructor(e){this.persistence=e,this.y_=new zc,this.w_=null}static b_(e){return new r(e)}get S_(){if(this.w_)return this.w_;throw Y(60996)}addReference(e,t,n){return this.y_.addReference(n,t),this.S_.delete(n.toString()),P.resolve()}removeReference(e,t,n){return this.y_.removeReference(n,t),this.S_.add(n.toString()),P.resolve()}markPotentiallyOrphaned(e,t){return this.S_.add(t.toString()),P.resolve()}removeTarget(e,t){this.y_.e_(t.targetId).forEach((s=>this.S_.add(s.toString())));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.S_.add(i.toString())))})).next((()=>n.removeTargetData(e,t)))}m_(){this.w_=new Set}p_(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return P.forEach(this.S_,(n=>{let s=W.fromPath(n);return this.v_(e,s).next((i=>{i||t.removeEntry(s,ne.min())}))})).next((()=>(this.w_=null,t.apply(e))))}updateLimboDocument(e,t){return this.v_(e,t).next((n=>{n?this.S_.delete(t.toString()):this.S_.add(t.toString())}))}d_(e){return 0}v_(e,t){return P.or([()=>P.resolve(this.y_.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.g_(e,t)])}},zB=class r{constructor(e,t){this.persistence=e,this.D_=new An((n=>Dt(n.path)),((n,s)=>n.isEqual(s))),this.garbageCollector=RA(this,t)}static b_(e,t){return new r(e,t)}m_(){}p_(e){return P.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}ir(e){let t=this.Cs(e);return this.persistence.getTargetCache().getTargetCount(e).next((n=>t.next((s=>n+s))))}Cs(e){let t=0;return this.sr(e,(n=>{t++})).next((()=>t))}sr(e,t){return P.forEach(this.D_,((n,s)=>this.Os(e,n,s).next((i=>i?P.resolve():t(s)))))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.c_(e,(a=>this.Os(e,a,t).next((o=>{o||(n++,i.removeEntry(a,ne.min()))})))).next((()=>i.apply(e))).next((()=>n))}markPotentiallyOrphaned(e,t){return this.D_.set(t,e.currentSequenceNumber),P.resolve()}removeTarget(e,t){let n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.D_.set(n,e.currentSequenceNumber),P.resolve()}removeReference(e,t,n){return this.D_.set(n,e.currentSequenceNumber),P.resolve()}updateLimboDocument(e,t){return this.D_.set(t,e.currentSequenceNumber),P.resolve()}d_(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=ql(e.data.value)),t}Os(e,t,n){return P.or([()=>this.persistence.g_(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.D_.get(t);return P.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bm=class{constructor(e){this.serializer=e}Nn(e,t,n,s){let i=new mB("createOrUpgrade",t);n<1&&s>=1&&((function(c){c.createObjectStore(cu)})(e),(function(c){c.createObjectStore(Uc,{keyPath:GO}),c.createObjectStore(_n,{keyPath:QD,autoIncrement:!0}).createIndex(oi,$D,{unique:!0}),c.createObjectStore(Sa)})(e),dT(e),(function(c){c.createObjectStore(Xs)})(e));let a=P.resolve();return n<3&&s>=3&&(n!==0&&((function(c){c.deleteObjectStore(Na),c.deleteObjectStore(Pa),c.deleteObjectStore(di)})(e),dT(e)),a=a.next((()=>(function(c){let l=c.store(di),B={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ne.min().toTimestamp(),targetCount:0};return l.put(xB,B)})(i)))),n<4&&s>=4&&(n!==0&&(a=a.next((()=>(function(c,l){return l.store(_n).Qn().next((d=>{c.deleteObjectStore(_n),c.createObjectStore(_n,{keyPath:QD,autoIncrement:!0}).createIndex(oi,$D,{unique:!0});let p=l.store(_n),C=d.map((_=>p.put(_)));return P.waitFor(C)}))})(e,i)))),a=a.next((()=>{(function(c){c.createObjectStore(Oa,{keyPath:QO})})(e)}))),n<5&&s>=5&&(a=a.next((()=>this.x_(i)))),n<6&&s>=6&&(a=a.next((()=>((function(c){c.createObjectStore(Hc)})(e),this.C_(i))))),n<7&&s>=7&&(a=a.next((()=>this.F_(i)))),n<8&&s>=8&&(a=a.next((()=>this.O_(e,i)))),n<9&&s>=9&&(a=a.next((()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)}))),n<10&&s>=10&&(a=a.next((()=>this.M_(i)))),n<11&&s>=11&&(a=a.next((()=>{(function(c){c.createObjectStore(wh,{keyPath:$O})})(e),(function(c){c.createObjectStore(Ih,{keyPath:YO})})(e)}))),n<12&&s>=12&&(a=a.next((()=>{(function(c){let l=c.createObjectStore(Dh,{keyPath:sF});l.createIndex(nm,iF,{unique:!1}),l.createIndex(YA,aF,{unique:!1})})(e)}))),n<13&&s>=13&&(a=a.next((()=>(function(c){let l=c.createObjectStore(LB,{keyPath:HO});l.createIndex(Wl,qO),l.createIndex(zA,jO)})(e))).next((()=>this.N_(e,i))).next((()=>e.deleteObjectStore(Xs)))),n<14&&s>=14&&(a=a.next((()=>this.L_(e,i)))),n<15&&s>=15&&(a=a.next((()=>(function(c){c.createObjectStore(LE,{keyPath:XO,autoIncrement:!0}).createIndex(tm,ZO,{unique:!1}),c.createObjectStore(Cc,{keyPath:eF}).createIndex(QA,tF,{unique:!1}),c.createObjectStore(mc,{keyPath:nF}).createIndex($A,rF,{unique:!1})})(e)))),n<16&&s>=16&&(a=a.next((()=>{t.objectStore(Cc).clear()})).next((()=>{t.objectStore(mc).clear()}))),n<17&&s>=17&&(a=a.next((()=>{(function(c){c.createObjectStore(xE,{keyPath:oF})})(e)}))),n<18&&s>=18&&fd()&&(a=a.next((()=>{t.objectStore(Cc).clear()})).next((()=>{t.objectStore(mc).clear()}))),a}C_(e){let t=0;return e.store(Xs).Hn(((n,s)=>{t+=kB(s)})).next((()=>{let n={byteSize:t};return e.store(Hc).put(em,n)}))}x_(e){let t=e.store(Uc),n=e.store(_n);return t.Qn().next((s=>P.forEach(s,(i=>{let a=IDBKeyRange.bound([i.userId,es],[i.userId,i.lastAcknowledgedBatchId]);return n.Qn(oi,a).next((o=>P.forEach(o,(c=>{K(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});let l=ti(this.serializer,c);return nv(e,i.userId,l).next((()=>{}))}))))}))))}F_(e){let t=e.store(Na),n=e.store(Xs);return e.store(di).get(xB).next((s=>{let i=[];return n.Hn(((a,o)=>{let c=new ce(a),l=(function(d){return[0,Dt(d)]})(c);i.push(t.get(l).next((B=>B?P.resolve():(d=>t.put({targetId:0,path:Dt(d),sequenceNumber:s.highestListenSequenceNumber}))(c))))})).next((()=>P.waitFor(i)))}))}O_(e,t){e.createObjectStore(qc,{keyPath:WO});let n=t.store(qc),s=new Jc,i=a=>{if(s.add(a)){let o=a.lastSegment(),c=a.popLast();return n.put({collectionId:o,parent:Dt(c)})}};return t.store(Xs).Hn({jn:!0},((a,o)=>{let c=new ce(a);return i(c.popLast())})).next((()=>t.store(Sa).Hn({jn:!0},(([a,o,c],l)=>{let B=Gn(o);return i(B.popLast())}))))}M_(e){let t=e.store(Pa);return t.Hn(((n,s)=>{let i=Bc(this.serializer,s),a=rv(this.serializer,i);return t.put(a)}))}N_(e,t){let n=t.store(Xs),s=[];return n.Hn(((i,a)=>{let o=t.store(LB),c=(function(d){return d.document?new W(ce.fromString(d.document.name).popFirst(5)):d.noDocument?W.fromSegments(d.noDocument.path):d.unknownDocument?W.fromSegments(d.unknownDocument.path):Y(36783)})(a).path.toArray(),l={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:a.readTime||[0,0],unknownDocument:a.unknownDocument,noDocument:a.noDocument,document:a.document,hasCommittedMutations:!!a.hasCommittedMutations};s.push(o.put(l))})).next((()=>P.waitFor(s)))}L_(e,t){let n=t.store(_n),s=lv(this.serializer),i=new Wc(JB.b_,this.serializer.$r);return n.Qn().next((a=>{let o=new Map;return a.forEach((c=>{let l=o.get(c.userId)??oe();ti(this.serializer,c).keys().forEach((B=>l=l.add(B))),o.set(c.userId,l)})),P.forEach(o,((c,l)=>{let B=new tt(l),d=UB.Qr(this.serializer,B),p=i.getIndexManager(B),C=GB.Qr(B,this.serializer,p,i.referenceDelegate);return new KB(s,C,d,p).recalculateAndSaveOverlaysForDocumentKeys(new jc(t,It.wn),c).next()}))}))}};Yr="IndexedDbPersistence",Hp=18e5,qp=5e3,jp="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",Bv="main",Rm=class r{constructor(e,t,n,s,i,a,o,c,l,B,d=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Ct=i,this.window=a,this.document=o,this.B_=l,this.U_=B,this.k_=d,this.I_=null,this.R_=!1,this.isPrimary=!1,this.networkEnabled=!0,this.q_=null,this.inForeground=!1,this.K_=null,this.Q_=null,this.W_=Number.NEGATIVE_INFINITY,this.G_=p=>Promise.resolve(),!r.Ye())throw new G(O.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new pm(this,s),this.z_=t+Bv,this.serializer=new VB(c),this.j_=new cs(this.z_,this.k_,new bm(this.serializer)),this.A_=new im,this.V_=new fm(this.referenceDelegate,this.serializer),this.remoteDocumentCache=lv(this.serializer),this.f_=new sm,this.window&&this.window.localStorage?this.H_=this.window.localStorage:(this.H_=null,B===!1&&Je(Yr,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.J_().then((()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new G(O.FAILED_PRECONDITION,jp);return this.Y_(),this.Z_(),this.X_(),this.runTransaction("getHighestListenSequenceNumber","readonly",(e=>this.V_.getHighestSequenceNumber(e)))})).then((e=>{this.I_=new It(e,this.B_)})).then((()=>{this.R_=!0})).catch((e=>(this.j_&&this.j_.close(),Promise.reject(e))))}eo(e){return this.G_=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.j_.Bn((async t=>{t.newVersion===null&&await e()}))}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Ct.enqueueAndForget((async()=>{this.started&&await this.J_()})))}J_(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",(e=>Hl(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next((()=>{if(this.isPrimary)return this.no(e).next((t=>{t||(this.isPrimary=!1,this.Ct.enqueueRetryable((()=>this.G_(!1))))}))})).next((()=>this.ro(e))).next((t=>this.isPrimary&&!t?this.io(e).next((()=>!1)):!!t&&this.so(e).next((()=>!0)))))).catch((e=>{if(_s(e))return U(Yr,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return U(Yr,"Releasing owner lease after error during lease refresh",e),!1})).then((e=>{this.isPrimary!==e&&this.Ct.enqueueRetryable((()=>this.G_(e))),this.isPrimary=e}))}no(e){return lc(e).get(na).next((t=>P.resolve(this._o(t))))}oo(e){return Hl(e).delete(this.clientId)}async ao(){if(this.isPrimary&&!this.uo(this.W_,Hp)){this.W_=Date.now();let e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",(t=>{let n=ut(t,Oa);return n.Qn().next((s=>{let i=this.co(s,Hp),a=s.filter((o=>i.indexOf(o)===-1));return P.forEach(a,(o=>n.delete(o.clientId))).next((()=>a))}))})).catch((()=>[]));if(this.H_)for(let t of e)this.H_.removeItem(this.lo(t.clientId))}}X_(){this.Q_=this.Ct.enqueueAfterDelay("client_metadata_refresh",4e3,(()=>this.J_().then((()=>this.ao())).then((()=>this.X_()))))}_o(e){return!!e&&e.ownerId===this.clientId}ro(e){return this.U_?P.resolve(!0):lc(e).get(na).next((t=>{if(t!==null&&this.uo(t.leaseTimestampMs,qp)&&!this.Eo(t.ownerId)){if(this._o(t)&&this.networkEnabled)return!0;if(!this._o(t)){if(!t.allowTabSynchronization)throw new G(O.FAILED_PRECONDITION,jp);return!1}}return!(!this.networkEnabled||!this.inForeground)||Hl(e).Qn().next((n=>this.co(n,qp).find((s=>{if(this.clientId!==s.clientId){let i=!this.networkEnabled&&s.networkEnabled,a=!this.inForeground&&s.inForeground,o=this.networkEnabled===s.networkEnabled;if(i||a&&o)return!0}return!1}))===void 0))})).next((t=>(this.isPrimary!==t&&U(Yr,`Client ${t?"is":"is not"} eligible for a primary lease.`),t)))}async shutdown(){this.R_=!1,this.ho(),this.Q_&&(this.Q_.cancel(),this.Q_=null),this.To(),this.Po(),await this.j_.runTransaction("shutdown","readwrite",[cu,Oa],(e=>{let t=new jc(e,It.wn);return this.io(t).next((()=>this.oo(t)))})),this.j_.close(),this.Io()}co(e,t){return e.filter((n=>this.uo(n.updateTimeMs,t)&&!this.Eo(n.clientId)))}Ro(){return this.runTransaction("getActiveClients","readonly",(e=>Hl(e).Qn().next((t=>this.co(t,Hp).map((n=>n.clientId))))))}get started(){return this.R_}getGlobalsCache(){return this.A_}getMutationQueue(e,t){return GB.Qr(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.V_}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new dm(e,this.serializer.$r.databaseId)}getDocumentOverlayCache(e){return UB.Qr(this.serializer,e)}getBundleCache(){return this.f_}runTransaction(e,t,n){U(Yr,"Starting transaction:",e);let s=t==="readonly"?"readonly":"readwrite",i=(function(c){return c===18?lF:c===17?tv:c===16?uF:c===15?kE:c===14?ev:c===13?ZA:c===12?cF:c===11?XA:void Y(60245)})(this.k_),a;return this.j_.runTransaction(e,s,i,(o=>(a=new jc(o,this.I_?this.I_.next():It.wn),t==="readwrite-primary"?this.no(a).next((c=>!!c||this.ro(a))).next((c=>{if(!c)throw Je(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Ct.enqueueRetryable((()=>this.G_(!1))),new G(O.FAILED_PRECONDITION,vA);return n(a)})).next((c=>this.so(a).next((()=>c)))):this.Ao(a).next((()=>n(a)))))).then((o=>(a.raiseOnCommittedEvent(),o)))}Ao(e){return lc(e).get(na).next((t=>{if(t!==null&&this.uo(t.leaseTimestampMs,qp)&&!this.Eo(t.ownerId)&&!this._o(t)&&!(this.U_||this.allowTabSynchronization&&t.allowTabSynchronization))throw new G(O.FAILED_PRECONDITION,jp)}))}so(e){let t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return lc(e).put(na,t)}static Ye(){return cs.Ye()}io(e){let t=lc(e);return t.get(na).next((n=>this._o(n)?(U(Yr,"Releasing primary lease."),t.delete(na)):P.resolve()))}uo(e,t){let n=Date.now();return!(e<n-t)&&(!(e>n)||(Je(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Y_(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.K_=()=>{this.Ct.enqueueAndForget((()=>(this.inForeground=this.document.visibilityState==="visible",this.J_())))},this.document.addEventListener("visibilitychange",this.K_),this.inForeground=this.document.visibilityState==="visible")}To(){this.K_&&(this.document.removeEventListener("visibilitychange",this.K_),this.K_=null)}Z_(){typeof this.window?.addEventListener=="function"&&(this.q_=()=>{this.ho();let e=/(?:Version|Mobile)\/1[456]/;dd()&&(navigator.appVersion.match(e)||navigator.userAgent.match(e))&&this.Ct.enterRestrictedMode(!0),this.Ct.enqueueAndForget((()=>this.shutdown()))},this.window.addEventListener("pagehide",this.q_))}Po(){this.q_&&(this.window.removeEventListener("pagehide",this.q_),this.q_=null)}Eo(e){try{let t=this.H_?.getItem(this.lo(e))!==null;return U(Yr,`Client '${e}' ${t?"is":"is not"} zombied in LocalStorage`),t}catch(t){return Je(Yr,"Failed to get zombied client id.",t),!1}}ho(){if(this.H_)try{this.H_.setItem(this.lo(this.clientId),String(Date.now()))}catch(e){Je("Failed to set zombie client id.",e)}}Io(){if(this.H_)try{this.H_.removeItem(this.lo(this.clientId))}catch{}}lo(e){return`firestore_zombie_${this.persistenceKey}_${e}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Sm=class r{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Vo=n,this.fo=s}static mo(e,t){let n=oe(),s=oe();for(let i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(e,t.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Pm=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */WB=class{constructor(){this.po=!1,this.yo=!1,this.wo=100,this.bo=(function(){return dd()?8:bA(Se())>0?6:4})()}initialize(e,t){this.So=e,this.indexManager=t,this.po=!0}getDocumentsMatchingQuery(e,t,n,s){let i={result:null};return this.vo(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.Do(e,t,s,n).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;let a=new Pm;return this.xo(e,t,a).next((o=>{if(i.result=o,this.yo)return this.Co(e,t,a,o.size)}))})).next((()=>i.result))}Co(e,t,n,s){return qe(t)?P.resolve():n.documentReadCount<this.wo?(ca()<=he.DEBUG&&U("QueryEngine","SDK will not create cache indexes for query:",fc(t),"since it only creates cache indexes for collection contains","more than or equal to",this.wo,"documents"),P.resolve()):(ca()<=he.DEBUG&&U("QueryEngine","Query:",fc(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.bo*s?(ca()<=he.DEBUG&&U("QueryEngine","The SDK decides to create cache indexes for query:",fc(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ot(t))):P.resolve())}vo(e,t){if(qe(t))return P.resolve(null);let n=t;if(FD(n))return P.resolve(null);let s=Ot(n);return this.indexManager.getIndexType(e,s).next((i=>i===0?null:(n.limit!==null&&i===1&&(n=Tc(n,null,"F"),s=Ot(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next((a=>{let o=oe(...a);return this.So.getDocuments(e,o).next((c=>this.indexManager.getMinOffset(e,s).next((l=>{let B=this.Fo(n,c);return this.Oo(n,B,o,l.readTime)?this.vo(e,Tc(n,null,"F")):this.Mo(e,B,n,l)}))))})))))}Do(e,t,n,s){return(qe(t)?(function(a){for(let o of a.stages){if(o instanceof Wn||o instanceof RB)return!1;if(o instanceof Ii){if(o.condition instanceof DB&&o.condition._expr.name==="exists"&&o.condition._expr.params[0]instanceof yr&&o.condition._expr.params[0].fieldName===Vn)continue;return!1}}return!0})(t):FD(t))||s.isEqual(ne.min())?P.resolve(null):this.So.getDocuments(e,n).next((i=>{let a=this.Fo(t,i);return this.Oo(t,a,n,s)?P.resolve(null):(ca()<=he.DEBUG&&U("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),zD(t)),this.Mo(e,a,t,$T(s,Ia)).next((o=>o)))}))}Fo(e,t){let n,s;return qe(e)?(n=new Ae(gF),s=i=>Th(e,i)):(n=new Ae(fE(e)),s=i=>fh(e,i)),t.forEach(((i,a)=>{s(a)&&(n=n.add(a))})),n}Oo(e,t,n,s){if(qe(e))return(function(o){return o.stages.some((c=>c instanceof Wn||c instanceof RB))})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}xo(e,t,n){return ca()<=he.DEBUG&&U("QueryEngine","Using full collection scan to execute query:",zD(t)),this.So.getDocumentsMatchingQuery(e,t,un.min(),n)}Mo(e,t,n,s){return this.So.getDocumentsMatchingQuery(e,n,s).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */UE="LocalStore",CF=3e8,Nm=class{constructor(e,t,n,s){this.persistence=e,this.No=t,this.serializer=s,this.Lo=new Fe(ae),this.Bo=new An((i=>yh(i)),OE),this.Uo=new Map,this.ko=e.getRemoteDocumentCache(),this.V_=e.getTargetCache(),this.f_=e.getBundleCache(),this.qo(n)}qo(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new KB(this.ko,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.ko.setIndexManager(this.indexManager),this.No.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Lo)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fm=class{constructor(e,t){this.Ho=e,this.byteLength=t}Jo(){return"metadata"in this.Ho}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Lm=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Yo=0,this.Zo=null,this.Xo=!0}ea(){this.Yo===0&&(this.ta("Unknown"),this.Zo=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.Zo=null,this.na("Backend didn't respond within 10 seconds."),this.ta("Offline"),Promise.resolve()))))}ra(e){this.state==="Online"?this.ta("Unknown"):(this.Yo++,this.Yo>=1&&(this.ia(),this.na(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ta("Offline")))}set(e){this.ia(),this.Yo=0,e==="Online"&&(this.Xo=!1),this.ta(e)}ta(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}na(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Xo?(Je(t),this.Xo=!1):U("OnlineStateTracker",t)}ia(){this.Zo!==null&&(this.Zo.cancel(),this.Zo=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */$n="RemoteStore",xm=class{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.sa=[],this._a=new Map,this.oa=new Map,this.aa=new Map,this.ua=new ds(1e3),this.ca=new ds(1001),this.la=new Set,this.Ea=[],this.ha=i,this.ha.Qe((a=>{n.enqueueAndForget((async()=>{ws(this)&&(U($n,"Restarting streams for network reachability change."),await(async function(c){let l=X(c);l.la.add(4),await Ka(l),l.Ta.set("Unknown"),l.la.delete(4),await uu(l)})(this))}))})),this.Ta=new Lm(n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ka=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Aa(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Aa(this.observer.error,e):Je("Uncaught Error in snapshot listener:",e.toString()))}Va(){this.muted=!0}Aa(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Mm=class r{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new ct,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){let a=Date.now()+n,o=new r(e,t,a,s,i);return o.start(n),o}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new G(O.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Gm=class{constructor(e,t){this.da=e,this.serializer=t,this.metadata=new ct,this.buffer=new Uint8Array,this.fa=(function(){return new TextDecoder("utf-8")})(),this.ma().then((n=>{n&&n.Jo()?this.metadata.resolve(n.Ho.metadata):this.metadata.reject(new Error(`The first element of the bundle is not a metadata, it is
             ${JSON.stringify(n?.Ho)}`))}),(n=>this.metadata.reject(n)))}close(){return this.da.cancel()}async getMetadata(){return this.metadata.promise}async pa(){return await this.getMetadata(),this.ma()}async ma(){let e=await this.ga();if(e===null)return null;let t=this.fa.decode(e),n=Number(t);isNaN(n)&&this.ya(`length string (${t}) is not valid number`);let s=await this.wa(n);return new Fm(JSON.parse(s),e.length+n)}ba(){return this.buffer.findIndex((e=>e===123))}async ga(){for(;this.ba()<0&&!await this.Sa(););if(this.buffer.length===0)return null;let e=this.ba();e<0&&this.ya("Reached the end of bundle when a length string is expected.");let t=this.buffer.slice(0,e);return this.buffer=this.buffer.slice(e),t}async wa(e){for(;this.buffer.length<e;)await this.Sa()&&this.ya("Reached the end of bundle when more is expected.");let t=this.fa.decode(this.buffer.slice(0,e));return this.buffer=this.buffer.slice(e),t}ya(e){throw this.da.cancel(),new Error(`Invalid bundle format: ${e}`)}async Sa(){let e=await this.da.read();if(!e.done){let t=new Uint8Array(this.buffer.length+e.value.length);t.set(this.buffer),t.set(e.value,this.buffer.length),this.buffer=t}return e.done}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ec="IndexBackfiller",Um=class{constructor(e,t){this.asyncQueue=e,this.Da=t,this.task=null}start(){this.xa(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}xa(e){U(Ec,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,(async()=>{this.task=null;try{let t=await this.Da.Ca();U(Ec,`Documents written: ${t}`)}catch(t){_s(t)?U(Ec,"Ignoring IndexedDB error during index backfill: ",t):await Es(t)}await this.xa(6e4)}))}},Hm=class{constructor(e,t){this.localStore=e,this.persistence=t}async Ca(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",(t=>this.Fa(t,e)))}Fa(e,t){let n=new Set,s=t,i=!0;return P.doWhile((()=>i===!0&&s>0),(()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next((a=>{if(a!==null&&!n.has(a))return U(Ec,`Processing collection: ${a}`),this.Oa(e,a,s).next((o=>{s-=o,n.add(a)}));i=!1})))).next((()=>t-s))}Oa(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next((s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next((i=>{let a=i.changes;return this.localStore.indexManager.updateIndexEntries(e,a).next((()=>this.Ma(s,i))).next((o=>(U(Ec,`Updating offset: ${o}`),this.localStore.indexManager.updateCollectionGroup(e,t,o)))).next((()=>a.size))}))))}Ma(e,t){let n=e;return t.changes.forEach(((s,i)=>{let a=YT(i);BE(a,n)>0&&(n=a)})),new un(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Iv="firestore_clients";Dv="firestore_mutations";Tv="firestore_targets";/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */kn="SharedClientState",YB=class r{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static Na(e,t,n){let s=JSON.parse(n),i,a=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return a&&s.error&&(a=typeof s.error.message=="string"&&typeof s.error.code=="string",a&&(i=new G(s.error.code,s.error.message))),a?new r(e,t,s.state,i):(Je(kn,`Failed to parse mutation state for ID '${t}': ${n}`),null)}La(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},_c=class r{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Na(e,t){let n=JSON.parse(t),s,i=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return i&&n.error&&(i=typeof n.error.message=="string"&&typeof n.error.code=="string",i&&(s=new G(n.error.code,n.error.message))),i?new r(e,n.state,s):(Je(kn,`Failed to parse target state for ID '${e}': ${t}`),null)}La(){let e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}},XB=class r{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Na(e,t){let n=JSON.parse(t),s=typeof n=="object"&&n.activeTargetIds instanceof Array,i=pE();for(let a=0;s&&a<n.activeTargetIds.length;++a)s=FT(n.activeTargetIds[a]),i=i.add(n.activeTargetIds[a]);return s?new r(e,i):(Je(kn,`Failed to parse client data for instance '${e}': ${t}`),null)}},qm=class r{constructor(e,t){this.clientId=e,this.onlineState=t}static Na(e){let t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new r(t.clientId,t.onlineState):(Je(kn,`Failed to parse online state: ${e}`),null)}},Qc=class{constructor(){this.activeTargetIds=pE()}Ba(e){this.activeTargetIds=this.activeTargetIds.add(e)}Ua(e){this.activeTargetIds=this.activeTargetIds.delete(e)}La(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}},yc=class{constructor(e,t,n,s,i){this.window=e,this.Ct=t,this.persistenceKey=n,this.ka=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.qa=this.$a.bind(this),this.Ka=new Fe(ae),this.started=!1,this.Qa=[];let a=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.Wa=gT(this.persistenceKey,this.ka),this.Ga=(function(c){return`firestore_sequence_number_${c}`})(this.persistenceKey),this.Ka=this.Ka.insert(this.ka,new Qc),this.za=new RegExp(`^${Iv}_${a}_([^_]*)$`),this.ja=new RegExp(`^${Dv}_${a}_(\\d+)(?:_(.*))?$`),this.Ha=new RegExp(`^${Tv}_${a}_(\\d+)$`),this.Ja=(function(c){return`firestore_online_state_${c}`})(this.persistenceKey),this.Ya=(function(c){return`firestore_bundle_loaded_v2_${c}`})(this.persistenceKey),this.window.addEventListener("storage",this.qa)}static Ye(e){return!(!e||!e.localStorage)}async start(){let e=await this.syncEngine.Ro();for(let n of e){if(n===this.ka)continue;let s=this.getItem(gT(this.persistenceKey,n));if(s){let i=XB.Na(n,s);i&&(this.Ka=this.Ka.insert(i.clientId,i))}}this.Za();let t=this.storage.getItem(this.Ja);if(t){let n=this.Xa(t);n&&this.eu(n)}for(let n of this.Qa)this.$a(n);this.Qa=[],this.window.addEventListener("pagehide",(()=>this.shutdown())),this.started=!0}writeSequenceNumber(e){this.setItem(this.Ga,JSON.stringify(e))}getAllActiveQueryTargets(){return this.tu(this.Ka)}isActiveQueryTarget(e){let t=!1;return this.Ka.forEach(((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)})),t}addPendingMutation(e){this.nu(e,"pending")}updateMutationState(e,t,n){this.nu(e,t,n),this.ru(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){let s=this.storage.getItem(Kp(this.persistenceKey,e));if(s){let i=_c.Na(e,s);i&&(n=i.state)}}return t&&this.iu.Ba(e),this.Za(),n}removeLocalQueryTarget(e){this.iu.Ua(e),this.Za()}isLocalQueryTarget(e){return this.iu.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Kp(this.persistenceKey,e))}updateQueryState(e,t,n){this.su(e,t,n)}handleUserChange(e,t,n){t.forEach((s=>{this.ru(s)})),this.currentUser=e,n.forEach((s=>{this.addPendingMutation(s)}))}setOnlineState(e){this._u(e)}notifyBundleLoaded(e){this.ou(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.qa),this.removeItem(this.Wa),this.started=!1)}getItem(e){let t=this.storage.getItem(e);return U(kn,"READ",e,t),t}setItem(e,t){U(kn,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){U(kn,"REMOVE",e),this.storage.removeItem(e)}$a(e){let t=e;if(t.storageArea===this.storage){if(U(kn,"EVENT",t.key,t.newValue),t.key===this.Wa)return void Je("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Ct.enqueueRetryable((async()=>{if(this.started){if(t.key!==null){if(this.za.test(t.key)){if(t.newValue==null){let n=this.au(t.key);return this.uu(n,null)}{let n=this.cu(t.key,t.newValue);if(n)return this.uu(n.clientId,n)}}else if(this.ja.test(t.key)){if(t.newValue!==null){let n=this.lu(t.key,t.newValue);if(n)return this.Eu(n)}}else if(this.Ha.test(t.key)){if(t.newValue!==null){let n=this.hu(t.key,t.newValue);if(n)return this.Tu(n)}}else if(t.key===this.Ja){if(t.newValue!==null){let n=this.Xa(t.newValue);if(n)return this.eu(n)}}else if(t.key===this.Ga){let n=(function(i){let a=It.wn;if(i!=null)try{let o=JSON.parse(i);K(typeof o=="number",30636,{Pu:i}),a=o}catch(o){Je(kn,"Failed to read sequence number from WebStorage",o)}return a})(t.newValue);n!==It.wn&&this.sequenceNumberHandler(n)}else if(t.key===this.Ya){let n=this.Iu(t.newValue);await Promise.all(n.map((s=>this.syncEngine.Ru(s))))}}}else this.Qa.push(t)}))}}get iu(){return this.Ka.get(this.ka)}Za(){this.setItem(this.Wa,this.iu.La())}nu(e,t,n){let s=new YB(this.currentUser,e,t,n),i=CT(this.persistenceKey,this.currentUser,e);this.setItem(i,s.La())}ru(e){let t=CT(this.persistenceKey,this.currentUser,e);this.removeItem(t)}_u(e){let t={clientId:this.ka,onlineState:e};this.storage.setItem(this.Ja,JSON.stringify(t))}su(e,t,n){let s=Kp(this.persistenceKey,e),i=new _c(e,t,n);this.setItem(s,i.La())}ou(e){let t=JSON.stringify(Array.from(e));this.setItem(this.Ya,t)}au(e){let t=this.za.exec(e);return t?t[1]:null}cu(e,t){let n=this.au(e);return XB.Na(n,t)}lu(e,t){let n=this.ja.exec(e),s=Number(n[1]),i=n[2]!==void 0?n[2]:null;return YB.Na(new tt(i),s,t)}hu(e,t){let n=this.Ha.exec(e),s=Number(n[1]);return _c.Na(s,t)}Xa(e){return qm.Na(e)}Iu(e){return JSON.parse(e)}async Eu(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Au(e.batchId,e.state,e.error);U(kn,`Ignoring mutation for non-active user ${e.user.uid}`)}Tu(e){return this.syncEngine.Vu(e.targetId,e.state,e.error)}uu(e,t){let n=t?this.Ka.insert(e,t):this.Ka.remove(e),s=this.tu(this.Ka),i=this.tu(n),a=[],o=[];return i.forEach((c=>{s.has(c)||a.push(c)})),s.forEach((c=>{i.has(c)||o.push(c)})),this.syncEngine.du(a,o).then((()=>{this.Ka=n}))}eu(e){this.Ka.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}tu(e){let t=pE();return e.forEach(((n,s)=>{t=t.unionWith(s.activeTargetIds)})),t}},ZB=class{constructor(){this.fu=new Qc,this.mu={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.fu.Ba(e),this.mu[e]||"not-current"}updateQueryState(e,t,n){this.mu[e]=t}removeLocalQueryTarget(e){this.fu.Ua(e)}isLocalQueryTarget(e){return this.fu.activeTargetIds.has(e)}clearQueryState(e){delete this.mu[e]}getAllActiveQueryTargets(){return this.fu.activeTargetIds}isActiveQueryTarget(e){return this.fu.activeTargetIds.has(e)}start(){return this.fu=new Qc,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */$c=class r{static emptySet(e){return new r(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||W.comparator(t.key,n.key):(t,n)=>W.comparator(t.key,n.key),this.keyedMap=Zs(),this.sortedSet=new Fe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,n)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof r)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let n=new r;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */eh=class{constructor(){this.pu=new Fe(W.comparator)}track(e){let t=e.doc.key,n=this.pu.get(t);n?e.type!==0&&n.type===3?this.pu=this.pu.insert(t,e):e.type===3&&n.type!==1?this.pu=this.pu.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.pu=this.pu.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.pu=this.pu.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.pu=this.pu.remove(t):e.type===1&&n.type===2?this.pu=this.pu.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.pu=this.pu.insert(t,{type:2,doc:e.doc}):Y(63341,{we:e,gu:n}):this.pu=this.pu.insert(t,e)}yu(){let e=[];return this.pu.inorderTraversal(((t,n)=>{e.push(n)})),e}},Va=class r{constructor(e,t,n,s,i,a,o,c,l){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=o,this.excludesMetadataChanges=c,this.hasCachedResults=l}static fromInitialDocuments(e,t,n,s,i){let a=[];return t.forEach((o=>{a.push({type:0,doc:o})})),new r(e,t,$c.emptySet(t),a,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&_h(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jm=class{constructor(){this.wu=void 0,this.bu=[]}Su(){return this.bu.some((e=>e.vu()))}},Km=class{constructor(){this.queries=mT(),this.onlineState="Unknown",this.Du=new Set}terminate(){(function(t,n){let s=X(t),i=s.queries;s.queries=mT(),i.forEach(((a,o)=>{for(let c of o.bu)c.onError(n)}))})(this,new G(O.ABORTED,"Firestore shutting down"))}};(function(r){r.Default="default",r.Cache="cache"})(Jm||(Jm={}));Yc=class{constructor(e,t,n){this.query=e,this.Fu=t,this.Ou=!1,this.Mu=null,this.onlineState="Unknown",this.options=n||{}}Cu(e){if(!this.options.includeMetadataChanges){let n=[];for(let s of e.docChanges)s.type!==3&&n.push(s);e=new Va(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Ou?this.Nu(e)&&(this.Fu.next(e),t=!0):this.Lu(e,this.onlineState)&&(this.Bu(e),t=!0),this.Mu=e,t}onError(e){this.Fu.error(e)}xu(e){this.onlineState=e;let t=!1;return this.Mu&&!this.Ou&&this.Lu(this.Mu,e)&&(this.Bu(this.Mu),t=!0),t}Lu(e,t){if(!e.fromCache||!this.vu())return!0;let n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Nu(e){if(e.docChanges.length>0)return!0;let t=this.Mu&&this.Mu.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}Bu(e){e=Va.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Ou=!0,this.Fu.next(e)}vu(){return this.options.source!==Jm.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */th=class{constructor(e){this.serializer=e}Go(e){return jn(this.serializer,e)}zo(e){return e.metadata.exists?fA(this.serializer,e.document,!1):st.newNoDocument(this.Go(e.metadata.name),this.jo(e.metadata.readTime))}jo(e){return ze(e)}},zm=class{constructor(e,t){this.Uu=e,this.serializer=t,this.ku=[],this.qu=[],this.collectionGroups=new Set,this.progress=vv(e)}get queries(){return this.ku}get documents(){return this.qu}$u(e){this.progress.bytesLoaded+=e.byteLength;let t=this.progress.documentsLoaded;if(e.Ho.namedQuery)this.ku.push(e.Ho.namedQuery);else if(e.Ho.documentMetadata){this.qu.push({metadata:e.Ho.documentMetadata}),e.Ho.documentMetadata.exists||++t;let n=ce.fromString(e.Ho.documentMetadata.name);this.collectionGroups.add(n.get(n.length-2))}else e.Ho.document&&(this.qu[this.qu.length-1].document=e.Ho.document,++t);return t!==this.progress.documentsLoaded?(this.progress.documentsLoaded=t,{...this.progress}):null}Ku(e){let t=new Map,n=new th(this.serializer);for(let s of e)if(s.metadata.queries){let i=n.Go(s.metadata.name);for(let a of s.metadata.queries){let o=(t.get(a)||oe()).add(i);t.set(a,o)}}return t}async Qu(e){let t=await yF(e,new th(this.serializer),this.qu,this.Uu.id),n=this.Ku(this.documents);for(let s of this.ku)await wF(e,s,n.get(s.name));return this.progress.taskState="Success",{progress:this.progress,Wu:this.collectionGroups,Gu:t}}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */nh=class{constructor(e){this.key=e}},rh=class{constructor(e){this.key=e}},sh=class{constructor(e,t){this.query=e,this.zu=t,this.ju=null,this.hasCachedResults=!1,this.current=!1,this.Hu=oe(),this.mutatedKeys=oe(),this.Ju=qe(e)?gm(e):fE(e),this.Yu=new $c(this.Ju)}get Zu(){return this.zu}Xu(e,t){let n=t?t.ec:new eh,s=t?t.Yu:this.Yu,i=t?t.mutatedKeys:this.mutatedKeys,a=s,o=!1,[c,l]=this.tc(this.query,s);e.inorderTraversal(((d,p)=>{let C=s.get(d),_=uv(this.query,p)?p:null,v=!!C&&this.mutatedKeys.has(C.key),x=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations),j=!1;C&&_?C.data.isEqual(_.data)?v!==x&&(n.track({type:3,doc:_}),j=!0):this.nc(C,_)||(n.track({type:2,doc:_}),j=!0,(c&&this.Ju(_,c)>0||l&&this.Ju(_,l)<0)&&(o=!0)):!C&&_?(n.track({type:0,doc:_}),j=!0):C&&!_&&(n.track({type:1,doc:C}),j=!0,(c||l)&&(o=!0)),j&&(_?(a=a.add(_),i=x?i.add(d):i.delete(d)):(a=a.delete(d),i=i.delete(d)))}));let B=this.rc(this.query);if(B)if(qe(this.query)){let d=[];a.forEach((_=>d.push(_)));let p=cv(this.query,d),C=new $c(gm(this.query));for(let _ of p)C=C.add(_);a.forEach((_=>{C.has(_.key)||(i=i.delete(_.key),n.track({type:1,doc:_}))})),a=C}else{let d=this.sc(this.query);for(;a.size>B;){let p=d==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),n.track({type:1,doc:p})}}return{Yu:a,ec:n,Oo:o,mutatedKeys:i}}rc(e){return qe(e)?Up(e)?.limit:e.limit||void 0}sc(e){if(qe(e)){let t=Up(e);return t&&t.limit<0?"L":"F"}return e.limitType}tc(e,t){if(qe(e)){let n=Up(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.rc(this.query)?t.last():null,e.limitType==="L"&&t.size===this.rc(this.query)?t.first():null]}nc(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){let i=this.Yu;this.Yu=e.Yu,this.mutatedKeys=e.mutatedKeys;let a=e.ec.yu();a.sort(((B,d)=>(function(C,_){let v=x=>{switch(x){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Y(20277,{we:x})}};return v(C)-v(_)})(B.type,d.type)||this.Ju(B.doc,d.doc))),this._c(n),s=s??!1;let o=t&&!s?this.oc():[],c=this.Hu.size===0&&this.current&&!s?1:0,l=c!==this.ju;return this.ju=c,a.length!==0||l?{snapshot:new Va(this.query,e.Yu,i,a,e.mutatedKeys,c===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),ac:o}:{ac:o}}xu(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Yu:this.Yu,ec:new eh,mutatedKeys:this.mutatedKeys,Oo:!1},!1)):{ac:[]}}uc(e){return!this.zu.has(e)&&!!this.Yu.has(e)&&!this.Yu.get(e).hasLocalMutations}_c(e){e&&(e.addedDocuments.forEach((t=>this.zu=this.zu.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.zu=this.zu.delete(t))),this.current=e.current)}oc(){if(!this.current)return[];let e=this.Hu;this.Hu=oe(),this.Yu.forEach((n=>{this.uc(n.key)&&(this.Hu=this.Hu.add(n.key))}));let t=[];return e.forEach((n=>{this.Hu.has(n)||t.push(new rh(n))})),this.Hu.forEach((n=>{e.has(n)||t.push(new nh(n))})),t}cc(e){this.zu=e.Wo,this.Hu=oe();let t=this.Xu(e.documents);return this.applyChanges(t,!0)}lc(){return Va.fromInitialDocuments(this.query,this.Yu,this.mutatedKeys,this.ju===0,this.hasCachedResults)}},Is="SyncEngine",Wm=class{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}},Qm=class{constructor(e){this.key=e,this.Ec=!1}},$m=class{constructor(e,t,n,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.hc={},this.Tc=new An((o=>KA(o)),_h),this.Pc=new Map,this.Ic=new Set,this.Rc=new Fe(W.comparator),this.Ac=new Map,this.Vc=new zc,this.dc={},this.fc=new Map,this.mc=ds.bs(),this.onlineState="Unknown",this.gc=void 0}get isPrimaryClient(){return this.gc===!0}};ps=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=su(e.databaseInfo.databaseId),this.sharedClientState=this.vc(e),this.persistence=this.Dc(e),await this.persistence.start(),this.localStore=this.xc(e),this.gcScheduler=this.Cc(e,this.localStore),this.indexBackfillerScheduler=this.Fc(e,this.localStore)}Cc(e,t){return null}Fc(e,t){return null}xc(e){return hv(this.persistence,new WB,e.initialUser,this.serializer)}Dc(e){return new Wc(JB.b_,this.serializer)}vc(e){return new ZB}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};ps.provider={build:()=>new ps};ih=class extends ps{constructor(e){super(),this.cacheSizeBytes=e}Cc(e,t){K(this.persistence.referenceDelegate instanceof zB,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new EB(n,e.asyncQueue,t)}Dc(e){let t=this.cacheSizeBytes!==void 0?Ht.withCacheSize(this.cacheSizeBytes):Ht.DEFAULT;return new Wc((n=>zB.b_(n,t)),this.serializer)}},Ga=class extends ps{constructor(e,t,n){super(),this.Oc=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.Oc.initialize(this,e),await XE(this.Oc.syncEngine),await Ja(this.Oc.remoteStore),await this.persistence.eo((()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve())))}xc(e){return hv(this.persistence,new WB,e.initialUser,this.serializer)}Cc(e,t){let n=this.persistence.referenceDelegate.garbageCollector;return new EB(n,e.asyncQueue,t)}Fc(e,t){let n=new Hm(t,this.persistence);return new Um(e.asyncQueue,n)}Dc(e){let t=GE(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?Ht.withCacheSize(this.cacheSizeBytes):Ht.DEFAULT;return new Rm(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,Av(),$l(),this.serializer,this.sharedClientState,!!this.forceOwnership)}vc(e){return new ZB}},Xc=class extends Ga{constructor(e,t){super(e,t,!1),this.Oc=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);let t=this.Oc.syncEngine;this.sharedClientState instanceof yc&&(this.sharedClientState.syncEngine={Au:QF.bind(null,t),Vu:XF.bind(null,t),du:ZF.bind(null,t),Ro:YF.bind(null,t),Ru:WF.bind(null,t)},await this.sharedClientState.start()),await this.persistence.eo((async n=>{await $F(this.Oc.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())}))}vc(e){let t=Av();if(!yc.Ye(t))throw new G(O.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");let n=GE(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new yc(t,e.asyncQueue,n,e.clientId,e.initialUser)}},Yn=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>ET(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=KF.bind(null,this.syncEngine),await Vm(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Km})()}createDatastore(e){let t=su(e.databaseInfo.databaseId),n=mO(e.databaseInfo);return EO(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,a,o){return new xm(n,s,i,a,o)})(this.localStore,this.datastore,e.asyncQueue,(t=>ET(this.syncEngine,t,0)),(function(){return fB.Ye()?new fB:new yg})())}createSyncEngine(e,t){return(function(s,i,a,o,c,l,B){let d=new $m(s,i,a,o,c,l);return B&&(d.gc=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){let n=X(t);U($n,"RemoteStore shutting down."),n.la.add(5),await Ka(n),n.ha.shutdown(),n.Ta.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};Yn.provider={build:()=>new Yn};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xm=class{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new G(O.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;let t=await(async function(s,i){let a=X(s),o={documents:i.map((d=>Aa(a.serializer,d)))},c=await a._t("BatchGetDocuments",a.serializer.databaseId,ce.emptyPath(),o,i.length),l=new Map;c.forEach((d=>{let p=uO(a.serializer,d);l.set(p.key.toString(),p)}));let B=[];return i.forEach((d=>{let p=l.get(d.toString());K(!!p,55234,{key:d}),B.push(p)})),B})(this.datastore,e);return t.forEach((n=>this.recordVersion(n))),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Er(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;let e=this.readVersions;this.mutations.forEach((t=>{e.delete(t.key.toString())})),e.forEach(((t,n)=>{let s=W.fromPath(n);this.mutations.push(new Dc(s,this.precondition(s)))})),await(async function(n,s){let i=X(n),a={writes:s.map((o=>vc(i.serializer,o)))};await i.nt("Commit",i.serializer.databaseId,ce.emptyPath(),a)})(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw Y(50498,{Mc:e.constructor.name});t=ne.min()}let n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new G(O.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){let t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ne.min())?Ue.exists(!1):Ue.updateTime(t):Ue.none()}preconditionForUpdate(e){let t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ne.min()))throw new G(O.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Ue.updateTime(t)}return Ue.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Zm=class{constructor(e,t,n,s,i){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=i,this.Nc=n.maxAttempts,this.Ht=new Rc(this.asyncQueue,"transaction_retry")}Lc(){this.Nc-=1,this.Bc()}Bc(){this.Ht.kt((async()=>{let e=new Xm(this.datastore),t=this.Uc(e);t&&t.then((n=>{this.asyncQueue.enqueueAndForget((()=>e.commit().then((()=>{this.deferred.resolve(n)})).catch((s=>{this.kc(s)}))))})).catch((n=>{this.kc(n)}))}))}Uc(e){try{let t=this.updateFunction(e);return!ru(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}kc(e){this.Nc>0&&this.qc(e)?(this.Nc-=1,this.asyncQueue.enqueueAndForget((()=>(this.Bc(),Promise.resolve())))):this.deferred.reject(e)}qc(e){if(e?.name==="FirebaseError"){let t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!rA(t)}return!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */gs="FirestoreClient",eE=class{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=tt.UNAUTHENTICATED,this.clientId=pa.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,(async a=>{U(gs,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(n,(a=>(U(gs,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new ct;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let n=Wa(t,"Failed to shutdown persistence");e.reject(n)}})),e.promise}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Qa=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ye(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new aL(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){let t=this._document.data.field(zn("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},aL=class extends Qa{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bi=class{convertValue(e,t="none"){switch(it(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Oe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(fr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Y(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let n={};return Cs(e,((s,i)=>{n[s]=this.convertValue(i,t)})),n}convertVectorValue(e){let t=e.fields?.[fi].arrayValue?.values?.map((n=>Oe(n.doubleValue)));return new en(t)}convertGeoPoint(e){return new yn(Oe(e.latitude),Oe(e.longitude))}convertArray(e,t){return(e.values||[]).map((n=>this.convertValue(n,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let n=nu(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Ca(e));default:return null}}convertTimestamp(e){let t=dr(e);return new Te(t.seconds,t.nanos)}convertDocumentKey(e,t){let n=ce.fromString(e);K(yA(n),9688,{name:e});let s=new pr(n.get(1),n.get(3)),i=new W(n.popFirst(5));return s.isEqual(t)||Je(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ah=class extends bi{constructor(e){super(),this.firestore=e}convertBytes(e){return new qt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ye(this.firestore,null,t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wT="AsyncQueue",oh=class{constructor(e=Promise.resolve()){this.$c=[],this.Kc=!1,this.Qc=[],this.Wc=null,this.Gc=!1,this.zc=!1,this.jc=[],this.Ht=new Rc(this,"async_queue_retry"),this.Hc=()=>{let n=$l();n&&U(wT,"Visibility state changed to "+n.visibilityState),this.Ht.$t()},this.Jc=e;let t=$l();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Hc)}get isShuttingDown(){return this.Kc}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.Yc(),this.Zc(e)}enterRestrictedMode(e){if(!this.Kc){this.Kc=!0,this.zc=e||!1;let t=$l();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Hc)}}enqueue(e){if(this.Yc(),this.Kc)return new Promise((()=>{}));let t=new ct;return this.Zc((()=>this.Kc&&this.zc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.$c.push(e),this.Xc())))}async Xc(){if(this.$c.length!==0){try{await this.$c[0](),this.$c.shift(),this.Ht.reset()}catch(e){if(!_s(e))throw e;U(wT,"Operation failed with retryable error: "+e)}this.$c.length>0&&this.Ht.kt((()=>this.Xc()))}}Zc(e){let t=this.Jc.then((()=>(this.Gc=!0,e().catch((n=>{throw this.Wc=n,this.Gc=!1,Je("INTERNAL UNHANDLED ERROR: ",IT(n)),n})).then((n=>(this.Gc=!1,n))))));return this.Jc=t,t}enqueueAfterDelay(e,t,n){this.Yc(),this.jc.indexOf(e)>-1&&(t=0);let s=Mm.createAndSchedule(this,e,t,n,(i=>this.el(i)));return this.Qc.push(s),s}Yc(){this.Wc&&Y(47125,{tl:IT(this.Wc)})}verifyOperationInProgress(){}async nl(){let e;do e=this.Jc,await e;while(e!==this.Jc)}rl(e){for(let t of this.Qc)if(t.timerId===e)return!0;return!1}il(e){return this.nl().then((()=>{this.Qc.sort(((t,n)=>t.targetTimeMs-n.targetTimeMs));for(let t of this.Qc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.nl()}))}sl(e){this.jc.push(e)}el(e){let t=this.Qc.indexOf(e);this.Qc.splice(t,1)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ch=class{constructor(){this._progressObserver={},this._taskCompletionResolver=new ct,this._lastProgress={taskState:"Running",totalBytes:0,totalDocuments:0,bytesLoaded:0,documentsLoaded:0}}onProgress(e,t,n){this._progressObserver={next:e,error:t,complete:n}}catch(e){return this._taskCompletionResolver.promise.catch(e)}then(e,t){return this._taskCompletionResolver.promise.then(e,t)}_completeWith(e){this._updateProgress(e),this._progressObserver.complete&&this._progressObserver.complete(),this._taskCompletionResolver.resolve(e)}_failWith(e){this._lastProgress.taskState="Error",this._progressObserver.next&&this._progressObserver.next(this._lastProgress),this._progressObserver.error&&this._progressObserver.error(e),this._taskCompletionResolver.reject(e)}_updateProgress(e){this._lastProgress=e,this._progressObserver.next&&this._progressObserver.next(e)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */s_=-1,Ge=class extends iu{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new oh,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new oh(e),this._firestoreClient=void 0,await e}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xn=class extends bi{constructor(e){super(),this.firestore=e}convertBytes(e){return new qt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new ye(this.firestore,null,t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Un=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Tt=class r extends Qa{constructor(e,t,n,s,i,a){super(e,t,n,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new hr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let n=this._document.data.field(zn("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new G(O.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=r._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Tt._jsonSchemaVersion="firestore/documentSnapshot/1.0",Tt._jsonSchema={type:rt("string",Tt._jsonSchemaVersion),bundleSource:rt("string","DocumentSnapshot"),bundleName:rt("string"),bundle:rt("string")};hr=class extends Tt{data(e={}){return super.data(e)}},Ft=class r{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Un(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((n=>{e.call(t,new hr(this._firestore,this._userDataWriter,n.key,n,new Un(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new G(O.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map((o=>{qe(s._snapshot.query)?gm(s._snapshot.query):fE(s.query._query);let c=new hr(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Un(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter);return o.doc,{type:"added",doc:c,oldIndex:-1,newIndex:a++}}))}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((o=>i||o.type!==3)).map((o=>{let c=new hr(s._firestore,s._userDataWriter,o.doc.key,o.doc,new Un(s._snapshot.mutatedKeys.has(o.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,B=-1;return o.type!==0&&(l=a.indexOf(o.doc.key),a=a.delete(o.doc.key)),o.type!==1&&(a=a.add(o.doc),B=a.indexOf(o.doc.key)),{type:oL(o.type),doc:c,oldIndex:l,newIndex:B}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new G(O.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=r._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=pa.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],n=[],s=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ft._jsonSchemaVersion="firestore/querySnapshot/1.0",Ft._jsonSchema={type:rt("string",Ft._jsonSchemaVersion),bundleSource:rt("string","QuerySnapshot"),bundleName:rt("string"),bundle:rt("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */});function Jv(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new G(O.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}function Dr(r,e,...t){let n=[];e instanceof Bu&&n.push(e),n=n.concat(t),(function(i){let a=i.filter((c=>c instanceof f_)).length,o=i.filter((c=>c instanceof Sh)).length;if(a>1||a>0&&o>0)throw new G(O.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(n);for(let s of n)r=s._apply(r);return r}function zv(r,e,t){let n=e,s=zn("where",r);return Sh._create(s,n,t)}function Wv(r,e="asc"){let t=e,n=zn("orderBy",r);return p_._create(n,t)}function Qv(r){return iE("limit",r),Ph._create("limit",r,"F")}function $v(r){return iE("limitToLast",r),Ph._create("limitToLast",r,"L")}function Yv(...r){return Nh._create("startAt",r,!0)}function Xv(...r){return Nh._create("startAfter",r,!1)}function Zv(...r){return Oh._create("endBefore",r,!1)}function eb(...r){return Oh._create("endAt",r,!0)}function tb(r,e,t,n){if(t[0]=se(t[0]),t[0]instanceof Qa)return(function(i,a,o,c,l){if(!c)throw new G(O.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${o}().`);let B=[];for(let d of li(i))if(d.field.isKeyField())B.push(ms(a,c.key));else{let p=c.data.field(d.field);if(qa(p))throw new G(O.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+d.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(p===null){let C=d.field.canonicalString();throw new G(O.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${C}' (used as the orderBy) does not exist.`)}B.push(p)}return new Dn(B,l)})(r._query,r.firestore._databaseId,e,t[0]._document,n);{let s=ys(r.firestore);return(function(a,o,c,l,B,d){let p=a.explicitOrderBy;if(B.length>p.length)throw new G(O.INVALID_ARGUMENT,`Too many arguments provided to ${l}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);let C=[];for(let _=0;_<B.length;_++){let v=B[_];if(p[_].field.isKeyField()){if(typeof v!="string")throw new G(O.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${l}(), but got a ${typeof v}`);if(!hh(a)&&v.indexOf("/")!==-1)throw new G(O.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${l}() must be a plain document ID, but '${v}' contains a slash.`);let x=a.path.child(ce.fromString(v));if(!W.isDocumentKey(x))throw new G(O.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${l}() must result in a valid document path, but '${x}' is not because it contains an odd number of segments.`);let j=new W(x);C.push(ms(o,j))}else{let x=yE(c,l,v);C.push(x)}}return new Dn(C,d)})(r._query,r.firestore._databaseId,s,e,t,n)}}function Hv(r,e,t){if(typeof(t=se(t))=="string"){if(t==="")throw new G(O.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!hh(e)&&t.indexOf("/")!==-1)throw new G(O.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let n=e.path.child(ce.fromString(t));if(!W.isDocumentKey(n))throw new G(O.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return ms(r,new W(n))}if(t instanceof ye)return ms(r,t._key);throw new G(O.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${eu(t)}.`)}function qv(r,e){if(!Array.isArray(r)||r.length===0)throw new G(O.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function nb(r,e){let t=(function(s,i){for(let a of s)for(let o of a.getFlattenedFilters())if(i.indexOf(o.op)>=0)return o.op;return null})(r.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new G(O.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new G(O.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}function g_(r){return(function(t,n){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}function rb(r){return new C_(r)}function cL(r){return new m_(r?.forceOwnership)}function sb(){return new E_}function Ds(r,e){if((r=se(r)).firestore!==e)throw new G(O.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}function ib(r,e,t){r=me(r,Ge);let n={...uL,...t};(function(a){if(a.maxAttempts<1)throw new G(O.INVALID_ARGUMENT,"Max attempts must be at least 1")})(n);let s=mt(r);return Mv(s,(i=>e(new __(r,i))),n)}function ab(r){r=me(r,ye);let e=me(r.firestore,Ge),t=mt(e);return n_(t,r._key).then((n=>D_(e,r,n)))}function ob(r){r=me(r,ye);let e=me(r.firestore,Ge),t=mt(e),n=new Xn(e);return Lv(t,r._key).then((s=>new Tt(e,n,r._key,s,new Un(s!==null&&s.hasLocalMutations,!0),r.converter)))}function cb(r){r=me(r,ye);let e=me(r.firestore,Ge),t=mt(e);return n_(t,r._key,{source:"server"}).then((n=>D_(e,r,n)))}function ub(r){r=me(r,Ct);let e=me(r.firestore,Ge),t=mt(e),n=new Xn(e);return Jv(r._query),r_(t,r._query).then((s=>new Ft(e,n,r,s)))}function lb(r){r=me(r,Ct);let e=me(r.firestore,Ge),t=mt(e),n=new Xn(e);return xv(t,r._query).then((s=>new Ft(e,n,r,s)))}function Bb(r){r=me(r,Ct);let e=me(r.firestore,Ge),t=mt(e),n=new Xn(e);return r_(t,r._query,{source:"server"}).then((s=>new Ft(e,n,r,s)))}function y_(r,e,t){r=me(r,ye);let n=me(r.firestore,Ge),s=lu(r.converter,e,t),i=ys(n);return $a(n,[au(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,Ue.none())])}function w_(r,e,t,...n){r=me(r,ye);let s=me(r.firestore,Ge),i=ys(s),a;return a=typeof(e=se(e))=="string"||e instanceof ln?Eh(i,"updateDoc",r._key,e,t,n):mh(i,"updateDoc",r._key,e),$a(s,[a.toMutation(r._key,Ue.exists(!0))])}function hb(r){return $a(me(r.firestore,Ge),[new Er(r._key,Ue.none())])}function db(r,e){let t=me(r.firestore,Ge),n=ja(r),s=lu(r.converter,e),i=ys(r.firestore);return $a(t,[au(i,"addDoc",n._key,s,r.converter!==null,{}).toMutation(n._key,Ue.exists(!1))]).then((()=>n))}function I_(r,...e){r=se(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||g_(e[n])||(t=e[n++]);let s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(g_(e[n])){let l=e[n];e[n]=l.next?.bind(l),e[n+1]=l.error?.bind(l),e[n+2]=l.complete?.bind(l)}let i,a,o;if(r instanceof ye)a=me(r.firestore,Ge),o=Ri(r._key.path),i={next:l=>{e[n]&&e[n](D_(a,r,l))},error:e[n+1],complete:e[n+2]};else{let l=me(r,Ct);a=me(l.firestore,Ge),o=l._query;let B=new Xn(a);i={next:d=>{e[n]&&e[n](new Ft(a,B,l,d))},error:e[n+1],complete:e[n+2]},Jv(r._query)}let c=mt(a);return Fv(c,o,s,i)}function fb(r,e){r=me(r,Ge);let t=mt(r),n=g_(e)?e:{next:e};return Vv(t,n)}function $a(r,e){let t=mt(r);return kv(t,e)}function D_(r,e,t){let n=t.docs.get(e._key),s=new Xn(r);return new Tt(r,s,e._key,n,new Un(t.hasPendingWrites,t.fromCache),e.converter)}var Bu,Si,Sh,f_,p_,Ph,Nh,Oh,C_,m_,E_,uL,Fh,lL,__,jv,Kv,T_=We(()=>{Ls();Or();d_();d_();Bn();_p();Fs();Ap();/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Bu=class{},Si=class extends Bu{};Sh=class r extends Si{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=this._parse(e);return nb(e._query,t),new Ct(e.firestore,e.converter,dh(e._query,t))}_parse(e){let t=ys(e.firestore);return(function(i,a,o,c,l,B,d){let p;if(l.isKeyField()){if(B==="array-contains"||B==="array-contains-any")throw new G(O.INVALID_ARGUMENT,`Invalid Query. You can't perform '${B}' queries on documentId().`);if(B==="in"||B==="not-in"){qv(d,B);let _=[];for(let v of d)_.push(Hv(c,i,v));p={arrayValue:{values:_}}}else p=Hv(c,i,d)}else B!=="in"&&B!=="not-in"&&B!=="array-contains-any"||qv(d,B),p=yE(o,a,d,B==="in"||B==="not-in");return de.create(l,B,p)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};f_=class r extends Bu{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new r(e,t)}_parse(e){let t=this._queryConstraints.map((n=>n._parse(e))).filter((n=>n.getFilters().length>0));return t.length===1?t[0]:De.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,o=i.getFlattenedFilters();for(let c of o)nb(a,c),a=dh(a,c)})(e._query,t),new Ct(e.firestore,e.converter,dh(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}},p_=class r extends Si{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new r(e,t)}_apply(e){let t=(function(s,i,a){if(s.startAt!==null)throw new G(O.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new G(O.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new os(i,a)})(e._query,this._field,this._direction);return new Ct(e.firestore,e.converter,ZT(e._query,t))}};Ph=class r extends Si{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){return new Ct(e.firestore,e.converter,Tc(e._query,this._limit,this._limitType))}};Nh=class r extends Si{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=tb(e,this.type,this._docOrFields,this._inclusive);return new Ct(e.firestore,e.converter,eA(e._query,t))}};Oh=class r extends Si{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new r(e,t,n)}_apply(e){let t=tb(e,this.type,this._docOrFields,this._inclusive);return new Ct(e.firestore,e.converter,tA(e._query,t))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */C_=class{constructor(e){let t;this.kind="persistent",e?.tabManager?(e.tabManager._initialize(e),t=e.tabManager):(t=cL(void 0),t._initialize(e)),this._onlineComponentProvider=t._onlineComponentProvider,this._offlineComponentProvider=t._offlineComponentProvider}toJSON(){return{kind:this.kind}}};m_=class{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Yn.provider,this._offlineComponentProvider={build:t=>new Ga(t,e?.cacheSizeBytes,this.forceOwnership)}}},E_=class{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Yn.provider,this._offlineComponentProvider={build:t=>new Xc(t,e?.cacheSizeBytes)}}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */uL={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fh=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=ys(e)}set(e,t,n){this._verifyNotCommitted();let s=Ds(e,this._firestore),i=lu(s.converter,t,n),a=au(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(a.toMutation(s._key,Ue.none())),this}update(e,t,n,...s){this._verifyNotCommitted();let i=Ds(e,this._firestore),a;return a=typeof(t=se(t))=="string"||t instanceof ln?Eh(this._dataReader,"WriteBatch.update",i._key,t,n,s):mh(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,Ue.exists(!0))),this}delete(e){this._verifyNotCommitted();let t=Ds(e,this._firestore);return this._mutations=this._mutations.concat(new Er(t._key,Ue.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new G(O.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */lL=class{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=ys(e)}get(e){let t=Ds(e,this._firestore),n=new ah(this._firestore);return this._transaction.lookup([t._key]).then((s=>{if(!s||s.length!==1)return Y(24041);let i=s[0];if(i.isFoundDocument())return new Qa(this._firestore,n,i.key,i,t.converter);if(i.isNoDocument())return new Qa(this._firestore,n,t._key,null,t.converter);throw Y(18433,{doc:i})}))}set(e,t,n){let s=Ds(e,this._firestore),i=lu(s.converter,t,n),a=au(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,n);return this._transaction.set(s._key,a),this}update(e,t,n,...s){let i=Ds(e,this._firestore),a;return a=typeof(t=se(t))=="string"||t instanceof ln?Eh(this._dataReader,"Transaction.update",i._key,t,n,s):mh(this._dataReader,"Transaction.update",i._key,t),this._transaction.update(i._key,a),this}delete(e){let t=Ds(e,this._firestore);return this._transaction.delete(t._key),this}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */__=class extends lL{constructor(e,t){super(e,t),this._firestore=e}get(e){let t=Ds(e,this._firestore),n=new Xn(this._firestore);return super.get(e).then((s=>new Tt(this._firestore,n,t._key,s._document,new Un(!1,!1),t.converter)))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */jv="@firebase/firestore",Kv="4.17.2";(function(e,t=!0){DT(dn),hn(new Bt("firestore",((n,{instanceIdentifier:s,options:i})=>{let a=n.getProvider("app").getImmediate(),o=new Ge(new BB(n.getProvider("auth-internal")),new dB(a,n.getProvider("app-check-internal")),OT(a,s),a);return i={useFetchStreams:t,...i},o._setSettings(i),o}),"PUBLIC").setMultipleInstances(!0)),St(jv,Kv,e),St(jv,Kv,"esm2020")})()});function P_(r,e){if(e===void 0)return{merge:!1};if(e.mergeFields!==void 0&&e.merge!==void 0)throw new G("invalid-argument",`Invalid options passed to function ${r}(): You cannot specify both "merge" and "mergeFields".`);return e}function pb(){if(typeof Uint8Array>"u")throw new G("unimplemented","Uint8Arrays are not available in this environment.")}function gb(){if(!aE())throw new G("unimplemented","Blobs are unavailable in Firestore in this environment.")}function A_(r){return dL(r,["next","error","complete"])}function dL(r,e){if(typeof r!="object"||r===null)return!1;let t=r;for(let n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function fL(r){tE(r)}function xt(r,e,t){return r.message=r.message.replace(e,t),r}function Cb(r){for(let e of r)if(typeof e=="object"&&!A_(e))return e;return{}}function mb(r,e){let t;return A_(r[0])?t=r[0]:A_(r[1])?t=r[1]:typeof r[0]=="function"?t={next:r[0],error:r[1],complete:r[2]}:t={next:r[1],error:r[2],complete:r[3]},{next:n=>{t.next&&t.next(e(n))},error:t.error?.bind(t),complete:t.complete?.bind(t)}}function Pi(r){return me(r,ye)}function gL(r,e){r.INTERNAL.registerComponent(new Bt("firestore-compat",t=>{let n=t.getProvider("app-compat").getImmediate(),s=t.getProvider("firestore").getImmediate();return e(n,s)},"PUBLIC").setServiceProps({...pL}))}function CL(r){gL(r,(e,t)=>new xh(e,t,new v_)),r.registerVersion(BL,hL)}var BL,hL,Lh,v_,xh,Ya,kh,Vh,Xa,Zn,Ni,Oi,Fi,b_,hu,Za,R_,S_,pL,Eb=We(()=>{Uu();T_();Bn();Or();BL="@firebase/firestore-compat",hL="0.4.14";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Lh=class r{constructor(e){this._delegate=e}static fromBase64String(e){return gb(),new r(qt.fromBase64String(e))}static fromUint8Array(e){return pb(),new r(qt.fromUint8Array(e))}toBase64(){return gb(),this._delegate.toBase64()}toUint8Array(){return pb(),this._delegate.toUint8Array()}isEqual(e){return this._delegate.isEqual(e._delegate)}toString(){return"Blob(base64: "+this.toBase64()+")"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */v_=class{enableIndexedDbPersistence(e,t){return i_(e._delegate,{forceOwnership:t})}enableMultiTabIndexedDbPersistence(e){return a_(e._delegate)}clearIndexedDbPersistence(e){return o_(e._delegate)}},xh=class{constructor(e,t,n){this._delegate=t,this._persistenceProvider=n,this.INTERNAL={delete:()=>this.terminate()},e instanceof pr||(this._appCompat=e)}get _databaseId(){return this._delegate._databaseId}settings(e){let t=this._delegate._getSettings();!e.merge&&t.host!==e.host&&gt("You are overriding the original host. If you did not intend to override your settings, use {merge: true}."),e.merge&&(e={...t,...e},delete e.merge),this._delegate._setSettings(e)}useEmulator(e,t,n={}){EE(this._delegate,e,t,n)}enableNetwork(){return u_(this._delegate)}disableNetwork(){return l_(this._delegate)}enablePersistence(e){let t=!1,n=!1;return e&&(t=!!e.synchronizeTabs,n=!!e.experimentalForceOwningTab,uh("synchronizeTabs",t,"experimentalForceOwningTab",n)),t?this._persistenceProvider.enableMultiTabIndexedDbPersistence(this):this._persistenceProvider.enableIndexedDbPersistence(this,n)}clearPersistence(){return this._persistenceProvider.clearIndexedDbPersistence(this)}terminate(){return this._appCompat&&(this._appCompat._removeServiceInstance("firestore-compat"),this._appCompat._removeServiceInstance("firestore")),this._delegate._delete()}waitForPendingWrites(){return c_(this._delegate)}onSnapshotsInSync(e){return fb(this._delegate,e)}get app(){if(!this._appCompat)throw new G("failed-precondition","Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._appCompat}collection(e){try{return new Za(this,ph(this._delegate,e))}catch(t){throw xt(t,"collection()","Firestore.collection()")}}doc(e){try{return new Zn(this,ja(this._delegate,e))}catch(t){throw xt(t,"doc()","Firestore.doc()")}}collectionGroup(e){try{return new Fi(this,_E(this._delegate,e))}catch(t){throw xt(t,"collectionGroup()","Firestore.collectionGroup()")}}runTransaction(e){return ib(this._delegate,t=>e(new kh(this,t)))}batch(){return mt(this._delegate),new Vh(new Fh(this._delegate,e=>$a(this._delegate,e)))}loadBundle(e){return B_(this._delegate,e)}namedQuery(e){return h_(this._delegate,e).then(t=>t?new Fi(this,t):null)}},Ya=class extends bi{constructor(e){super(),this.firestore=e}convertBytes(e){return new Lh(new qt(e))}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return Zn.forKey(t,this.firestore,null)}};kh=class{constructor(e,t){this._firestore=e,this._delegate=t,this._userDataWriter=new Ya(e)}get(e){let t=Pi(e);return this._delegate.get(t).then(n=>new Ni(this._firestore,new Tt(this._firestore._delegate,this._userDataWriter,n._key,n._document,n.metadata,t.converter)))}set(e,t,n){let s=Pi(e);return n?(P_("Transaction.set",n),this._delegate.set(s,t,n)):this._delegate.set(s,t),this}update(e,t,n,...s){let i=Pi(e);return arguments.length===2?this._delegate.update(i,t):this._delegate.update(i,t,n,...s),this}delete(e){let t=Pi(e);return this._delegate.delete(t),this}},Vh=class{constructor(e){this._delegate=e}set(e,t,n){let s=Pi(e);return n?(P_("WriteBatch.set",n),this._delegate.set(s,t,n)):this._delegate.set(s,t),this}update(e,t,n,...s){let i=Pi(e);return arguments.length===2?this._delegate.update(i,t):this._delegate.update(i,t,n,...s),this}delete(e){let t=Pi(e);return this._delegate.delete(t),this}commit(){return this._delegate.commit()}},Xa=class r{constructor(e,t,n){this._firestore=e,this._userDataWriter=t,this._delegate=n}fromFirestore(e,t){let n=new hr(this._firestore._delegate,this._userDataWriter,e._key,e._document,e.metadata,null);return this._delegate.fromFirestore(new Oi(this._firestore,n),t??{})}toFirestore(e,t){return t?this._delegate.toFirestore(e,t):this._delegate.toFirestore(e)}static getInstance(e,t){let n=r.INSTANCES,s=n.get(e);s||(s=new WeakMap,n.set(e,s));let i=s.get(t);return i||(i=new r(e,new Ya(e),t),s.set(t,i)),i}};Xa.INSTANCES=new WeakMap;Zn=class r{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new Ya(e)}static forPath(e,t,n){if(e.length%2!==0)throw new G("invalid-argument",`Invalid document reference. Document references must have an even number of segments, but ${e.canonicalString()} has ${e.length}`);return new r(t,new ye(t._delegate,n,new W(e)))}static forKey(e,t,n){return new r(t,new ye(t._delegate,n,e))}get id(){return this._delegate.id}get parent(){return new Za(this.firestore,this._delegate.parent)}get path(){return this._delegate.path}collection(e){try{return new Za(this.firestore,ph(this._delegate,e))}catch(t){throw xt(t,"collection()","DocumentReference.collection()")}}isEqual(e){return e=se(e),e instanceof ye?gh(this._delegate,e):!1}set(e,t){t=P_("DocumentReference.set",t);try{return t?y_(this._delegate,e,t):y_(this._delegate,e)}catch(n){throw xt(n,"setDoc()","DocumentReference.set()")}}update(e,t,...n){try{return arguments.length===1?w_(this._delegate,e):w_(this._delegate,e,t,...n)}catch(s){throw xt(s,"updateDoc()","DocumentReference.update()")}}delete(){return hb(this._delegate)}onSnapshot(...e){let t=Cb(e),n=mb(e,s=>new Ni(this.firestore,new Tt(this.firestore._delegate,this._userDataWriter,s._key,s._document,s.metadata,this._delegate.converter)));return I_(this._delegate,t,n)}get(e){let t;return e?.source==="cache"?t=ob(this._delegate):e?.source==="server"?t=cb(this._delegate):t=ab(this._delegate),t.then(n=>new Ni(this.firestore,new Tt(this.firestore._delegate,this._userDataWriter,n._key,n._document,n.metadata,this._delegate.converter)))}withConverter(e){return new r(this.firestore,e?this._delegate.withConverter(Xa.getInstance(this.firestore,e)):this._delegate.withConverter(null))}};Ni=class{constructor(e,t){this._firestore=e,this._delegate=t}get ref(){return new Zn(this._firestore,this._delegate.ref)}get id(){return this._delegate.id}get metadata(){return this._delegate.metadata}get exists(){return this._delegate.exists()}data(e){return this._delegate.data(e)}get(e,t){return this._delegate.get(e,t)}isEqual(e){return Rh(this._delegate,e._delegate)}},Oi=class extends Ni{data(e){let t=this._delegate.data(e);return this._delegate._converter||rE(t!==void 0,"Document in a QueryDocumentSnapshot should exist"),t}},Fi=class r{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new Ya(e)}where(e,t,n){try{return new r(this.firestore,Dr(this._delegate,zv(e,t,n)))}catch(s){throw xt(s,/(orderBy|where)\(\)/,"Query.$1()")}}orderBy(e,t){try{return new r(this.firestore,Dr(this._delegate,Wv(e,t)))}catch(n){throw xt(n,/(orderBy|where)\(\)/,"Query.$1()")}}limit(e){try{return new r(this.firestore,Dr(this._delegate,Qv(e)))}catch(t){throw xt(t,"limit()","Query.limit()")}}limitToLast(e){try{return new r(this.firestore,Dr(this._delegate,$v(e)))}catch(t){throw xt(t,"limitToLast()","Query.limitToLast()")}}startAt(...e){try{return new r(this.firestore,Dr(this._delegate,Yv(...e)))}catch(t){throw xt(t,"startAt()","Query.startAt()")}}startAfter(...e){try{return new r(this.firestore,Dr(this._delegate,Xv(...e)))}catch(t){throw xt(t,"startAfter()","Query.startAfter()")}}endBefore(...e){try{return new r(this.firestore,Dr(this._delegate,Zv(...e)))}catch(t){throw xt(t,"endBefore()","Query.endBefore()")}}endAt(...e){try{return new r(this.firestore,Dr(this._delegate,eb(...e)))}catch(t){throw xt(t,"endAt()","Query.endAt()")}}isEqual(e){return Ch(this._delegate,e._delegate)}get(e){let t;return e?.source==="cache"?t=lb(this._delegate):e?.source==="server"?t=Bb(this._delegate):t=ub(this._delegate),t.then(n=>new hu(this.firestore,new Ft(this.firestore._delegate,this._userDataWriter,this._delegate,n._snapshot)))}onSnapshot(...e){let t=Cb(e),n=mb(e,s=>new hu(this.firestore,new Ft(this.firestore._delegate,this._userDataWriter,this._delegate,s._snapshot)));return I_(this._delegate,t,n)}withConverter(e){return new r(this.firestore,e?this._delegate.withConverter(Xa.getInstance(this.firestore,e)):this._delegate.withConverter(null))}},b_=class{constructor(e,t){this._firestore=e,this._delegate=t}get type(){return this._delegate.type}get doc(){return new Oi(this._firestore,this._delegate.doc)}get oldIndex(){return this._delegate.oldIndex}get newIndex(){return this._delegate.newIndex}},hu=class{constructor(e,t){this._firestore=e,this._delegate=t}get query(){return new Fi(this._firestore,this._delegate.query)}get metadata(){return this._delegate.metadata}get size(){return this._delegate.size}get empty(){return this._delegate.empty}get docs(){return this._delegate.docs.map(e=>new Oi(this._firestore,e))}docChanges(e){return this._delegate.docChanges(e).map(t=>new b_(this._firestore,t))}forEach(e,t){this._delegate.forEach(n=>{e.call(t,new Oi(this._firestore,n))})}isEqual(e){return Rh(this._delegate,e._delegate)}},Za=class r extends Fi{constructor(e,t){super(e,t),this.firestore=e,this._delegate=t}get id(){return this._delegate.id}get path(){return this._delegate.path}get parent(){let e=this._delegate.parent;return e?new Zn(this.firestore,e):null}doc(e){try{return e===void 0?new Zn(this.firestore,ja(this._delegate)):new Zn(this.firestore,ja(this._delegate,e))}catch(t){throw xt(t,"doc()","CollectionReference.doc()")}}add(e){return db(this._delegate,e).then(t=>new Zn(this.firestore,t))}isEqual(e){return gh(this._delegate,e._delegate)}withConverter(e){return new r(this.firestore,e?this._delegate.withConverter(Xa.getInstance(this.firestore,e)):this._delegate.withConverter(null))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */R_=class r{constructor(...e){this._delegate=new ln(...e)}static documentId(){return new r(je.keyField().canonicalString())}isEqual(e){return e=se(e),e instanceof ln?this._delegate._internalPath.isEqual(e._internalPath):!1}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */S_=class r{static serverTimestamp(){let e=TE();return e._methodName="FieldValue.serverTimestamp",new r(e)}static delete(){let e=DE();return e._methodName="FieldValue.delete",new r(e)}static arrayUnion(...e){let t=AE(...e);return t._methodName="FieldValue.arrayUnion",new r(t)}static arrayRemove(...e){let t=vE(...e);return t._methodName="FieldValue.arrayRemove",new r(t)}static increment(e){let t=bE(e);return t._methodName="FieldValue.increment",new r(t)}constructor(e){this._delegate=e}isEqual(e){return this._delegate.isEqual(e._delegate)}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */pL={Firestore:xh,GeoPoint:yn,Timestamp:Te,Blob:Lh,Transaction:kh,WriteBatch:Vh,DocumentReference:Zn,DocumentSnapshot:Ni,Query:Fi,QueryDocumentSnapshot:Oi,QuerySnapshot:hu,CollectionReference:Za,FieldPath:R_,FieldValue:S_,setLogLevel:fL,CACHE_SIZE_UNLIMITED:s_};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */CL(Lr)});var _b=We(()=>{Eb()});var yb=We(()=>{T_()});var mL=tR(()=>{Uu();bI();_b();yb();window.catalogoFirebase={firebase:Lr,configureFirestore(r){r.settings({merge:!0,cacheSizeBytes:void 0,experimentalAutoDetectLongPolling:!0,localCache:rb({tabManager:sb()})})}}});mL();})();

(()=>{var Le=()=>{};var je=function(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},rn=function(e){let t=[],n=0,r=0;for(;n<e.length;){let i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[n++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[n++],s=e[n++],a=e[n++],c=((i&7)<<18|(o&63)<<12|(s&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{let o=e[n++],s=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|s&63)}}return t.join("")},Ue={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<e.length;i+=3){let o=e[i],s=i+1<e.length,a=s?e[i+1]:0,c=i+2<e.length,u=c?e[i+2]:0,f=o>>2,M=(o&3)<<4|a>>4,U=(a&15)<<2|u>>6,V=u&63;c||(V=64,s||(U=64)),r.push(n[f],n[M],n[U],n[V])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(je(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):rn(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<e.length;){let o=n[e.charAt(i++)],a=i<e.length?n[e.charAt(i)]:0;++i;let u=i<e.length?n[e.charAt(i)]:64;++i;let M=i<e.length?n[e.charAt(i)]:64;if(++i,o==null||a==null||u==null||M==null)throw new te;let U=o<<2|a>>4;if(r.push(U),u!==64){let V=a<<4&240|u>>2;if(r.push(V),M!==64){let nn=u<<6&192|M;r.push(nn)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},te=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},on=function(e){let t=je(e);return Ue.encodeByteArray(t,!0)},ne=function(e){return on(e).replace(/\./g,"")},Ve=function(e){try{return Ue.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function sn(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var an=()=>sn().__FIREBASE_DEFAULTS__,cn=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let e=process.env.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},fn=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,un=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,$e=new Set;function ee(e){$e.has(e)||($e.add(e),console.warn(`[@firebase/util] ${e}`))}function dn(e){if(typeof e!="string")return!1;let t=un.exec(e);if(!t)return!1;let n=Number(t[1]);return n>=1&&n<=65535}function ln(e){var n;if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if("forceEnvironment"in t&&(ee("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){let r=typeof location!="undefined"&&location?location.hostname:(n=document.location)==null?void 0:n.hostname;if(!r||!fn.test(r))ee(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${r||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts;else if(!t.emulatorHosts||typeof t.emulatorHosts!="object"||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(let i of Object.keys(t.emulatorHosts)){let o=t.emulatorHosts[i];dn(o)||(ee(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(o)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[i])}Object.keys(t.emulatorHosts).length===0&&delete t.emulatorHosts}}return Object.keys(t).length>0?t:void 0}var hn=()=>{if(typeof document=="undefined")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=e&&Ve(e[1]);return t?ln(JSON.parse(t)):void 0},pn=()=>{try{return Le()||an()||cn()||hn()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}};var re=()=>{var e;return(e=pn())==null?void 0:e.config};var W=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}};function K(){try{return typeof indexedDB=="object"}catch{return!1}}function z(){return new Promise((e,t)=>{try{let n=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var o;t(((o=i.error)==null?void 0:o.message)||"")}}catch(n){t(n)}})}function We(){return!(typeof navigator=="undefined"||!navigator.cookieEnabled)}var gn="FirebaseError",w=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=gn,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,y.prototype.create)}},y=class{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){let r=n[0]||{},i=`${this.service}/${t}`,o=this.errors[t],s=o?bn(o,r):"Error",a=`${this.serviceName}: ${s} (${i}).`;return new w(i,a,r)}};function bn(e,t){try{let n=0,r="";for(;n<e.length;){let i=e.indexOf("{$",n);if(i===-1){r+=e.substring(n);break}let o=e.indexOf("}",i+2);if(o===-1){r+=e.substring(n);break}let s=e.substring(i+2,o),a=t[s];r+=e.substring(n,i)+(a!=null?String(a):`<${s}?>`),n=o+1}return r}catch{return e}}function q(e,t){if(e===t)return!0;let n=Object.keys(e),r=Object.keys(t);for(let i of n){if(!r.includes(i))return!1;let o=e[i],s=t[i];if(He(o)&&He(s)){if(!q(o,s))return!1}else if(o!==s)return!1}for(let i of r)if(!n.includes(i))return!1;return!0}function He(e){return e!==null&&typeof e=="object"}var co=14400*1e3;function B(e){return e&&e._delegate?e._delegate:e}var h=class{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var v="[DEFAULT]";var ie=class{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){let r=new W;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){var i;let n=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),r=(i=t==null?void 0:t.optional)!=null?i:!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(o){if(r)return null;throw o}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(wn(t))try{this.getOrInitializeService({instanceIdentifier:v})}catch{}for(let[n,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(n);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(t=v){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=v){return this.instances.has(t)}getOptions(t=v){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(let[o,s]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(o);r===a&&s.resolve(i)}return i}onInit(t,n){var s;let r=this.normalizeInstanceIdentifier(n),i=(s=this.onInitCallbacks.get(r))!=null?s:new Set;i.add(t),this.onInitCallbacks.set(r,i);let o=this.instances.get(r);return o&&t(o,r),()=>{i.delete(t)}}invokeOnInitCallbacks(t,n){let r=this.onInitCallbacks.get(n);if(r)for(let i of r)try{i(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:mn(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=v){return this.component?this.component.multipleInstances?t:v:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function mn(e){return e===v?void 0:e}function wn(e){return e.instantiationMode==="EAGER"}var G=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let n=new ie(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}};var Ke;(function(e){e.LAZY="LAZY",e.EAGER="EAGER",e.EXPLICIT="EXPLICIT"})(Ke||(Ke={}));var ze;(function(e){e.PUBLIC="PUBLIC",e.PRIVATE="PRIVATE",e.VERSION="VERSION"})(ze||(ze={}));var yn=[],l;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(l||(l={}));var _n={debug:l.DEBUG,verbose:l.VERBOSE,info:l.INFO,warn:l.WARN,error:l.ERROR,silent:l.SILENT},En=l.INFO,In={[l.DEBUG]:"log",[l.VERBOSE]:"log",[l.INFO]:"info",[l.WARN]:"warn",[l.ERROR]:"error"},Sn=(e,t,...n)=>{if(t<e.logLevel)return;let r=new Date().toISOString(),i=In[t];if(i)console[i](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)},J=class{constructor(t){this.name=t,this._logLevel=En,this._logHandler=Sn,this._userLogHandler=null,yn.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in l))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?_n[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,l.DEBUG,...t),this._logHandler(this,l.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,l.VERBOSE,...t),this._logHandler(this,l.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,l.INFO,...t),this._logHandler(this,l.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,l.WARN,...t),this._logHandler(this,l.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,l.ERROR,...t),this._logHandler(this,l.ERROR,...t)}};var vn=(e,t)=>t.some(n=>e instanceof n),qe,Ge;function An(){return qe||(qe=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Tn(){return Ge||(Ge=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Je=new WeakMap,se=new WeakMap,Ye=new WeakMap,oe=new WeakMap,ce=new WeakMap;function Cn(e){let t=new Promise((n,r)=>{let i=()=>{e.removeEventListener("success",o),e.removeEventListener("error",s)},o=()=>{n(p(e.result)),i()},s=()=>{r(e.error),i()};e.addEventListener("success",o),e.addEventListener("error",s)});return t.then(n=>{n instanceof IDBCursor&&Je.set(n,e)}).catch(()=>{}),ce.set(t,e),t}function Dn(e){if(se.has(e))return;let t=new Promise((n,r)=>{let i=()=>{e.removeEventListener("complete",o),e.removeEventListener("error",s),e.removeEventListener("abort",s)},o=()=>{n(),i()},s=()=>{r(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",o),e.addEventListener("error",s),e.addEventListener("abort",s)});se.set(e,t)}var ae={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return se.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Ye.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return p(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Xe(e){ae=e(ae)}function kn(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){let r=e.call(Y(this),t,...n);return Ye.set(r,t.sort?t.sort():[t]),p(r)}:Tn().includes(e)?function(...t){return e.apply(Y(this),t),p(Je.get(this))}:function(...t){return p(e.apply(Y(this),t))}}function On(e){return typeof e=="function"?kn(e):(e instanceof IDBTransaction&&Dn(e),vn(e,An())?new Proxy(e,ae):e)}function p(e){if(e instanceof IDBRequest)return Cn(e);if(oe.has(e))return oe.get(e);let t=On(e);return t!==e&&(oe.set(e,t),ce.set(t,e)),t}var Y=e=>ce.get(e);function A(e,t,{blocked:n,upgrade:r,blocking:i,terminated:o}={}){let s=indexedDB.open(e,t),a=p(s);return r&&s.addEventListener("upgradeneeded",c=>{r(p(s.result),c.oldVersion,c.newVersion,p(s.transaction),c)}),n&&s.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{o&&c.addEventListener("close",()=>o()),i&&c.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}function P(e,{blocked:t}={}){let n=indexedDB.deleteDatabase(e);return t&&n.addEventListener("blocked",r=>t(r.oldVersion,r)),p(n).then(()=>{})}var Rn=["get","getKey","getAll","getAllKeys","count"],Nn=["put","add","delete","clear"],fe=new Map;function Qe(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(fe.get(t))return fe.get(t);let n=t.replace(/FromIndex$/,""),r=t!==n,i=Nn.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||Rn.includes(n)))return;let o=async function(s,...a){let c=this.transaction(s,i?"readwrite":"readonly"),u=c.store;return r&&(u=u.index(a.shift())),(await Promise.all([u[n](...a),i&&c.done]))[0]};return fe.set(t,o),o}Xe(e=>({...e,get:(t,n,r)=>Qe(t,n)||e.get(t,n,r),has:(t,n)=>!!Qe(t,n)||e.has(t,n)}));var de=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(xn(n)){let r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}};function xn(e){let t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}var le="@firebase/app",Ze="0.16.8";var E=new J("@firebase/app"),Mn="@firebase/app-compat",Bn="@firebase/analytics-compat",Pn="@firebase/analytics",Fn="@firebase/app-check-compat",Ln="@firebase/app-check",$n="@firebase/auth",Hn="@firebase/auth-compat",jn="@firebase/crashlytics",Un="@firebase/database",Vn="@firebase/data-connect",Wn="@firebase/database-compat",Kn="@firebase/functions",zn="@firebase/functions-compat",qn="@firebase/installations",Gn="@firebase/installations-compat",Jn="@firebase/messaging",Yn="@firebase/messaging-compat",Xn="@firebase/performance",Qn="@firebase/performance-compat",Zn="@firebase/remote-config",er="@firebase/remote-config-compat",tr="@firebase/storage",nr="@firebase/storage-compat",rr="@firebase/firestore",ir="@firebase/ai",or="@firebase/firestore-compat",sr="firebase";var he="[DEFAULT]",ar={[le]:"fire-core",[Mn]:"fire-core-compat",[Pn]:"fire-analytics",[Bn]:"fire-analytics-compat",[Ln]:"fire-app-check",[Fn]:"fire-app-check-compat",[$n]:"fire-auth",[Hn]:"fire-auth-compat",[jn]:"fire-cls",[Un]:"fire-rtdb",[Vn]:"fire-data-connect",[Wn]:"fire-rtdb-compat",[Kn]:"fire-fn",[zn]:"fire-fn-compat",[qn]:"fire-iid",[Gn]:"fire-iid-compat",[Jn]:"fire-fcm",[Yn]:"fire-fcm-compat",[Xn]:"fire-perf",[Qn]:"fire-perf-compat",[Zn]:"fire-rc",[er]:"fire-rc-compat",[tr]:"fire-gcs",[nr]:"fire-gcs-compat",[rr]:"fire-fst",[or]:"fire-fst-compat",[ir]:"fire-vertex","fire-js":"fire-js",[sr]:"fire-js-all"};var X=new Map,cr=new Map,pe=new Map;function et(e,t){try{e.container.addComponent(t)}catch(n){E.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function I(e){let t=e.name;if(pe.has(t))return E.debug(`There were multiple attempts to register component ${t}.`),!1;pe.set(t,e);for(let n of X.values())et(n,e);for(let n of cr.values())et(n,e);return!0}function L(e,t){let n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}var fr={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},_=new y("app","Firebase",fr);var ge=class{constructor(t,n,r){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new h("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw _.create("app-deleted",{appName:this._name})}};function we(e,t={}){let n=e;typeof t!="object"&&(t={name:t});let r={name:he,automaticDataCollectionEnabled:!0,...t},i=r.name;if(typeof i!="string"||!i)throw _.create("bad-app-name",{appName:String(i)});if(n||(n=re()),!n)throw _.create("no-options");let o=X.get(i);if(o)if(q(n,o.options)){if(q(r,o.config))return o;throw _.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(r)})}else throw _.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(n)});let s=new G(i);for(let c of pe.values())s.addComponent(c);let a=new ge(n,r,s);return X.set(i,a),a}function ye(e=he){let t=X.get(e);if(!t&&e===he&&re())return we();if(!t)throw _.create("no-app",{appName:e});return t}function g(e,t,n){var s;let r=(s=ar[e])!=null?s:e;n&&(r+=`-${n}`);let i=r.match(/\s|\//),o=t.match(/\s|\//);if(i||o){let a=[`Unable to register library "${r}" with version "${t}":`];i&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${t}" contains illegal characters (whitespace or "/")`),E.warn(a.join(" "));return}I(new h(`${r}-version`,()=>({library:r,version:t}),"VERSION"))}var ur="firebase-heartbeat-database",dr=1,F="firebase-heartbeat-store",ue=null;function it(){return ue||(ue=A(ur,dr,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(F)}catch(n){console.warn(n)}}}}).catch(e=>{throw _.create("idb-open",{originalErrorMessage:e.message})})),ue}async function lr(e){try{let n=(await it()).transaction(F),r=await n.objectStore(F).get(ot(e));return await n.done,r}catch(t){if(t instanceof w)E.warn(t.message);else{let n=_.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});E.warn(n.message)}}}async function tt(e,t){try{let r=(await it()).transaction(F,"readwrite");await r.objectStore(F).put(t,ot(e)),await r.done}catch(n){if(n instanceof w)E.warn(n.message);else{let r=_.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});E.warn(r.message)}}}function ot(e){return`${e.name}!${e.options.appId}`}var hr=1024,pr=30,be=class{constructor(t){this.container=t,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new me(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,n;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=nt();if(((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(s=>s.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats.length>pr){let s=br(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){E.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let n=nt(),{heartbeatsToSend:r,unsentEntries:i}=gr(this._heartbeatsCache.heartbeats),o=ne(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(n){return E.warn(n),""}}};function nt(){return new Date().toISOString().substring(0,10)}function gr(e,t=hr){let n=[],r=e.slice();for(let i of e){let o=n.find(s=>s.agent===i.agent);if(o){if(o.dates.push(i.date),rt(n)>t){o.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),rt(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}var me=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return K()?z().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await lr(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var r;if(await this._canUseIndexedDBPromise){let i=await this.read();return tt(this.app,{lastSentHeartbeatDate:(r=t.lastSentHeartbeatDate)!=null?r:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var r;if(await this._canUseIndexedDBPromise){let i=await this.read();return tt(this.app,{lastSentHeartbeatDate:(r=t.lastSentHeartbeatDate)!=null?r:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}};function rt(e){return ne(JSON.stringify({version:2,heartbeats:e})).length}function br(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let r=1;r<e.length;r++)e[r].date<n&&(n=e[r].date,t=r);return t}function mr(e){I(new h("platform-logger",t=>new de(t),"PRIVATE")),I(new h("heartbeat",t=>new be(t),"PRIVATE")),g(le,Ze,e),g(le,Ze,"esm2020"),g("fire-js","")}mr("");var wr="firebase",yr="13.5.1";g(wr,yr,"app");var ct="@firebase/installations",Se="0.6.25";var ft=1e4,ut=`w:${Se}`,dt="FIS_v2",_r="https://firebaseinstallations.googleapis.com/v1",Er=3600*1e3,Ir="installations",Sr="Installations";var vr={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},C=new y(Ir,Sr,vr);function lt(e){return e instanceof w&&e.code.includes("request-failed")}function ht({projectId:e}){return`${_r}/projects/${e}/installations`}function pt(e){return{token:e.token,requestStatus:2,expiresIn:Tr(e.expiresIn),creationTime:Date.now()}}async function gt(e,t){let r=(await t.json()).error;return C.create("request-failed",{requestName:e,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function bt({apiKey:e}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e})}function Ar(e,{refreshToken:t}){let n=bt(e);return n.append("Authorization",Cr(t)),n}async function mt(e){let t=await e();return t.status>=500&&t.status<600?e():t}function Tr(e){return Number(e.replace("s","000"))}function Cr(e){return`${dt} ${e}`}async function Dr({appConfig:e,heartbeatServiceProvider:t},{fid:n}){let r=ht(e),i=bt(e),o=t.getImmediate({optional:!0});if(o){let u=await o.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}let s={fid:n,authVersion:dt,appId:e.appId,sdkVersion:ut},a={method:"POST",headers:i,body:JSON.stringify(s)},c=await mt(()=>fetch(r,a));if(c.ok){let u=await c.json();return{fid:u.fid||n,registrationStatus:2,refreshToken:u.refreshToken,authToken:pt(u.authToken)}}else throw await gt("Create Installation",c)}function wt(e){return new Promise(t=>{setTimeout(t,e)})}function kr(e){return btoa(String.fromCharCode(...e)).replace(/\+/g,"-").replace(/\//g,"_")}var Or=/^[cdef][\w-]{21}$/,Ie="";function Rr(){try{let e=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(e),e[0]=112+e[0]%16;let n=Nr(e);return Or.test(n)?n:Ie}catch{return Ie}}function Nr(e){return kr(e).substr(0,22)}function O(e){return`${e.appName}!${e.appId}`}var k=new Map;function yt(e,t){let n=O(e);_t(n,t),Br(n,t)}function xr(e,t){Et();let n=O(e),r=k.get(n);r||(r=new Set,k.set(n,r)),r.add(t)}function Mr(e,t){let n=O(e),r=k.get(n);r&&(r.delete(t),r.size===0&&k.delete(n),It())}function _t(e,t){let n=k.get(e);if(n)for(let r of n)r(t)}function Br(e,t){let n=Et();n&&n.postMessage({key:e,fid:t}),It()}var T=null;function Et(){return!T&&"BroadcastChannel"in self&&(T=new BroadcastChannel("[Firebase] FID Change"),T.onmessage=e=>{_t(e.data.key,e.data.fid)}),T}function It(){k.size===0&&T&&(T.close(),T=null)}var Pr="firebase-installations-database",Fr=1,D="firebase-installations-store",_e=null;function ve(){return _e||(_e=A(Pr,Fr,{upgrade:(e,t)=>{t===0&&e.createObjectStore(D)}})),_e}async function Q(e,t){let n=O(e),i=(await ve()).transaction(D,"readwrite"),o=i.objectStore(D),s=await o.get(n);return await o.put(t,n),await i.done,(!s||s.fid!==t.fid)&&yt(e,t.fid),t}async function St(e){let t=O(e),r=(await ve()).transaction(D,"readwrite");await r.objectStore(D).delete(t),await r.done}async function Z(e,t){let n=O(e),i=(await ve()).transaction(D,"readwrite"),o=i.objectStore(D),s=await o.get(n),a=t(s);return a===void 0?await o.delete(n):await o.put(a,n),await i.done,a&&(!s||s.fid!==a.fid)&&yt(e,a.fid),a}async function Ae(e){let t,n=await Z(e.appConfig,r=>{let i=Lr(r),o=$r(e,i);return t=o.registrationPromise,o.installationEntry});return n.fid===Ie?{installationEntry:await t}:{installationEntry:n,registrationPromise:t}}function Lr(e){let t=e||{fid:Rr(),registrationStatus:0};return vt(t)}function $r(e,t){if(t.registrationStatus===0){if(!navigator.onLine){let i=Promise.reject(C.create("app-offline"));return{installationEntry:t,registrationPromise:i}}let n={fid:t.fid,registrationStatus:1,registrationTime:Date.now()},r=Hr(e,n);return{installationEntry:n,registrationPromise:r}}else return t.registrationStatus===1?{installationEntry:t,registrationPromise:jr(e)}:{installationEntry:t}}async function Hr(e,t){try{let n=await Dr(e,t);return Q(e.appConfig,n)}catch(n){throw lt(n)&&n.customData.serverCode===409?await St(e.appConfig):await Q(e.appConfig,{fid:t.fid,registrationStatus:0}),n}}async function jr(e){let t=await st(e.appConfig);for(;t.registrationStatus===1;)await wt(100),t=await st(e.appConfig);if(t.registrationStatus===0){let{installationEntry:n,registrationPromise:r}=await Ae(e);return r||n}return t}function st(e){return Z(e,t=>{if(!t)throw C.create("installation-not-found");return vt(t)})}function vt(e){return Ur(e)?{fid:e.fid,registrationStatus:0}:e}function Ur(e){return e.registrationStatus===1&&e.registrationTime+ft<Date.now()}async function Vr({appConfig:e,heartbeatServiceProvider:t},n){let r=Wr(e,n),i=Ar(e,n),o=t.getImmediate({optional:!0});if(o){let u=await o.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}let s={installation:{sdkVersion:ut,appId:e.appId}},a={method:"POST",headers:i,body:JSON.stringify(s)},c=await mt(()=>fetch(r,a));if(c.ok){let u=await c.json();return pt(u)}else throw await gt("Generate Auth Token",c)}function Wr(e,{fid:t}){return`${ht(e)}/${t}/authTokens:generate`}async function Te(e,t=!1){let n,r=await Z(e.appConfig,o=>{if(!At(o))throw C.create("not-registered");let s=o.authToken;if(!t&&qr(s))return o;if(s.requestStatus===1)return n=Kr(e,t),o;{if(!navigator.onLine)throw C.create("app-offline");let a=Jr(o);return n=zr(e,a),a}});return n?await n:r.authToken}async function Kr(e,t){let n=await at(e.appConfig);for(;n.authToken.requestStatus===1;)await wt(100),n=await at(e.appConfig);let r=n.authToken;return r.requestStatus===0?Te(e,t):r}function at(e){return Z(e,t=>{if(!At(t))throw C.create("not-registered");let n=t.authToken;return Yr(n)?{...t,authToken:{requestStatus:0}}:t})}async function zr(e,t){try{let n=await Vr(e,t),r={...t,authToken:n};return await Q(e.appConfig,r),n}catch(n){if(lt(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await St(e.appConfig);else{let r={...t,authToken:{requestStatus:0}};await Q(e.appConfig,r)}throw n}}function At(e){return e!==void 0&&e.registrationStatus===2}function qr(e){return e.requestStatus===2&&!Gr(e)}function Gr(e){let t=Date.now();return t<e.creationTime||e.creationTime+e.expiresIn<t+Er}function Jr(e){let t={requestStatus:1,requestTime:Date.now()};return{...e,authToken:t}}function Yr(e){return e.requestStatus===1&&e.requestTime+ft<Date.now()}async function Xr(e){let t=e,{installationEntry:n,registrationPromise:r}=await Ae(t);return r?r.catch(console.error):Te(t).catch(console.error),n.fid}async function Qr(e,t=!1){let n=e;return await Zr(n),(await Te(n,t)).token}async function Zr(e){let{registrationPromise:t}=await Ae(e);t&&await t}function Tt(e,t){let{appConfig:n}=e;return xr(n,t),()=>{Mr(n,t)}}function ei(e){if(!e||!e.options)throw Ee("App Configuration");if(!e.name)throw Ee("App Name");let t=["projectId","apiKey","appId"];for(let n of t)if(!e.options[n])throw Ee(n);return{appName:e.name,projectId:e.options.projectId,apiKey:e.options.apiKey,appId:e.options.appId}}function Ee(e){return C.create("missing-app-config-values",{valueName:e})}var Ct="installations",ti="installations-internal",ni=e=>{let t=e.getProvider("app").getImmediate(),n=ei(t),r=L(t,"heartbeat");return{app:t,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},ri=e=>{let t=e.getProvider("app").getImmediate(),n=L(t,Ct).getImmediate();return{getId:()=>Xr(n),getToken:i=>Qr(n,i)}};function ii(){I(new h(Ct,ni,"PUBLIC")),I(new h(ti,ri,"PRIVATE"))}ii();g(ct,Se);g(ct,Se,"esm2020");var oi="/firebase-messaging-sw.js",si="/firebase-cloud-messaging-push-scope",Ht="BDOU99-h67HcA6JeFXHbSNMu7e2yNNu3RzoMj8TM4W88jITfq7ZmPvIM1Iv-4_l2LxQcYwhqby2xGpWwzjfAnG4",ai="https://fcmregistrations.googleapis.com/v1",jt="google.c.a.c_id",ci="google.c.a.c_l",fi="google.c.a.ts",ui="google.c.a.e",Dt=1e4,kt;(function(e){e[e.DATA_MESSAGE=1]="DATA_MESSAGE",e[e.DISPLAY_NOTIFICATION=3]="DISPLAY_NOTIFICATION"})(kt||(kt={}));var R;(function(e){e.PUSH_RECEIVED="push-received",e.NOTIFICATION_CLICKED="notification-clicked",e.FID_REGISTERED="fid-registered"})(R||(R={}));function b(e){let t=new Uint8Array(e);return btoa(String.fromCharCode(...t)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_")}function Ut(e){let t="=".repeat((4-e.length%4)%4),n=(e+t).replace(/\-/g,"+").replace(/_/g,"/"),r=atob(n),i=new Uint8Array(r.length);for(let o=0;o<r.length;++o)i[o]=r.charCodeAt(o);return i}var Ce="fcm_token_details_db",di=5,Ot="fcm_token_object_Store";async function li(e){if("databases"in indexedDB&&!(await indexedDB.databases()).map(o=>o.name).includes(Ce))return null;let t=null;return(await A(Ce,di,{upgrade:async(r,i,o,s)=>{var u;if(i<2||!r.objectStoreNames.contains(Ot))return;let a=s.objectStore(Ot),c=await a.index("fcmSenderId").get(e);if(await a.clear(),!!c){if(i===2){let f=c;if(!f.auth||!f.p256dh||!f.endpoint)return;t={token:f.fcmToken,createTime:(u=f.createTime)!=null?u:Date.now(),subscriptionOptions:{auth:f.auth,p256dh:f.p256dh,endpoint:f.endpoint,swScope:f.swScope,vapidKey:typeof f.vapidKey=="string"?f.vapidKey:b(f.vapidKey)}}}else if(i===3){let f=c;t={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:b(f.auth),p256dh:b(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:b(f.vapidKey)}}}else if(i===4){let f=c;t={token:f.fcmToken,createTime:f.createTime,subscriptionOptions:{auth:b(f.auth),p256dh:b(f.p256dh),endpoint:f.endpoint,swScope:f.swScope,vapidKey:b(f.vapidKey)}}}}}})).close(),await P(Ce),await P("fcm_vapid_details_db"),await P("undefined"),hi(t)?t:null}function hi(e){if(!e||!e.subscriptionOptions)return!1;let{subscriptionOptions:t}=e;return typeof e.createTime=="number"&&e.createTime>0&&typeof e.token=="string"&&e.token.length>0&&typeof t.auth=="string"&&t.auth.length>0&&typeof t.p256dh=="string"&&t.p256dh.length>0&&typeof t.endpoint=="string"&&t.endpoint.length>0&&typeof t.swScope=="string"&&t.swScope.length>0&&typeof t.vapidKey=="string"&&t.vapidKey.length>0}var pi={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"only-available-in-window":"This method is available in a Window context.","only-available-in-sw":"This method is available in a service worker context.","permission-default":"The notification permission was not granted and dismissed instead.","permission-blocked":"The notification permission was not granted and blocked instead.","unsupported-browser":"This browser doesn't support the API's required to use the Firebase SDK.","indexed-db-unsupported":"This browser doesn't support indexedDb.open() (ex. Safari iFrame, Firefox Private Browsing, etc)","failed-service-worker-registration":"We are unable to register the default service worker. {$browserErrorMessage}","token-subscribe-failed":"A problem occurred while subscribing the user to FCM: {$errorInfo}","token-subscribe-no-token":"FCM returned no token when subscribing the user to push.","fid-registration-failed":"A problem occurred while creating an FCM registration via FID: {$errorInfo}","fid-unregister-failed":"A problem occurred while unregistering the FCM registration via FID: {$errorInfo}","fid-registration-idb-schema-unavailable":"Unable to read or persist FID registration metadata because the messaging IndexedDB schema is unavailable (for example, the database could not be upgraded to the latest version).","token-unsubscribe-failed":"A problem occurred while unsubscribing the user from FCM: {$errorInfo}","token-update-failed":"A problem occurred while updating the user from FCM: {$errorInfo}","token-update-no-token":"FCM returned no token when updating the user to push.","use-sw-after-get-token":"The useServiceWorker() method may only be called once and must be called before calling getToken() to ensure your service worker is used.","invalid-sw-registration":"The input to useServiceWorker() must be a ServiceWorkerRegistration.","invalid-bg-handler":"The input to setBackgroundMessageHandler() must be a function.","invalid-vapid-key":"The public VAPID key must be a string.","use-vapid-key-after-get-token":"The usePublicVapidKey() method may only be called once and must be called before calling getToken() to ensure your VAPID key is used.","invalid-on-registered-handler":"No onRegistered callback handler was provided or registered. Implement onRegistered() before register()."},d=new y("messaging","Messaging",pi);var Rt="firebase-messaging-database",Nt=2,S="firebase-messaging-store",m="firebase-messaging-fid-registration-store",gi={openDB:A,deleteDB:P},xt=gi,$=null;function bi(e,t,n){switch(t){case 0:if(e.createObjectStore(S),n===1)break;case 1:n===2&&e.createObjectStore(m)}}function Mt(e){return{upgrade:(t,n)=>{bi(t,n,e)},blocked:()=>{},blocking:(t,n,r)=>{var i;$=null,(i=r.target)==null||i.close()},terminated:()=>{$=null}}}function N(){return $||($=xt.openDB(Rt,Nt,Mt(2)).catch(()=>xt.openDB(Rt,Nt-1,Mt(1)))),$}function Vt(e,t){return e.objectStoreNames.contains(t)}function Re(e){if(!Vt(e,m))throw d.create("fid-registration-idb-schema-unavailable")}async function Wt(e){let t=x(e),r=await(await N()).transaction(S).objectStore(S).get(t);if(r)return r;{let i=await li(e.appConfig.senderId);if(i)return await Ne(e,i),i}}async function Ne(e,t){let n=x(e),r=await N(),i=[S],o=Vt(r,m);o&&i.push(m);let s=r.transaction(i,"readwrite");return await s.objectStore(S).put(t,n),o&&await s.objectStore(m).delete(n),await s.done,t}async function mi(e){let t=x(e),r=(await N()).transaction(S,"readwrite");await r.objectStore(S).delete(t),await r.done}async function xe(e){let t=x(e),n=await N();return Re(n),await n.transaction(m).objectStore(m).get(t)}async function wi(e,t){let n=x(e),r=await N();Re(r);let i=r.transaction([S,m],"readwrite");return await i.objectStore(m).put(t,n),await i.objectStore(S).delete(n),await i.done,t}async function yi(e){let t=x(e),n=await N();Re(n);let r=n.transaction(m,"readwrite");await r.objectStore(m).delete(t),await r.done}function x({appConfig:e}){return e.appId}var Bt="@firebase/messaging",ke="0.13.4";var _i=3,Ei=1e3;async function Ii(e,t){let n=await j(e),r=Me(t,e.appConfig.appName,!1),i={method:"POST",headers:n,body:JSON.stringify(r)},o;try{o=await(await fetch(H(e.appConfig),i)).json()}catch(s){throw d.create("token-subscribe-failed",{errorInfo:s==null?void 0:s.toString()})}if(o.error){let s=o.error.message;throw d.create("token-subscribe-failed",{errorInfo:s})}if(!o.token)throw d.create("token-subscribe-no-token");return o.token}async function Si(e,t){var c,u;let n=await j(e),r=Me(t,e.appConfig.appName,!0),i={method:"POST",headers:n,body:JSON.stringify(r)},o;try{o=await Di(()=>fetch(H(e.appConfig),i),_i,Ei)}catch(f){throw d.create("fid-registration-failed",{errorInfo:f==null?void 0:f.toString()})}if(o.ok)return{responseFid:await Ai(o)};let s;try{s=await o.json()}catch{throw d.create("fid-registration-failed",{errorInfo:o.statusText})}let a=(u=(c=s.error)==null?void 0:c.message)!=null?u:o.statusText;throw d.create("fid-registration-failed",{errorInfo:a})}async function vi(e,t){var o,s;let r={method:"DELETE",headers:await j(e)},i;try{i=await fetch(`${H(e.appConfig)}/${t}`,r)}catch(a){throw d.create("fid-unregister-failed",{errorInfo:a==null?void 0:a.toString()})}if(!i.ok)try{throw(s=(o=(await i.json()).error)==null?void 0:o.message)!=null?s:i.statusText}catch(a){throw d.create("fid-unregister-failed",{errorInfo:typeof a=="string"&&a||i.statusText||(a==null?void 0:a.toString())})}}async function Ai(e){let t=await e.text();if(!t.trim())throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is empty"});let n;try{n=JSON.parse(t)}catch{throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response body is not valid JSON"})}let r=n.name;if(typeof r!="string"||r.length===0)throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response did not include a non-empty name"});return Ti(r)}var Pt="/registrations/";function Ti(e){let t=e.indexOf(Pt);if(t!==-1){let n=e.slice(t+Pt.length);if(n.length>0)return n}throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration succeeded but response name is not a valid registration resource name"})}async function Ci(e,t){let n=await j(e),r=Me(t.subscriptionOptions,e.appConfig.appName,!1),i={method:"PATCH",headers:n,body:JSON.stringify(r)},o;try{o=await(await fetch(`${H(e.appConfig)}/${t.token}`,i)).json()}catch(s){throw d.create("token-update-failed",{errorInfo:s==null?void 0:s.toString()})}if(o.error){let s=o.error.message;throw d.create("token-update-failed",{errorInfo:s})}if(!o.token)throw d.create("token-update-no-token");return o.token}async function Kt(e,t){let r={method:"DELETE",headers:await j(e)};try{let o=await(await fetch(`${H(e.appConfig)}/${t}`,r)).json();if(o.error){let s=o.error.message;throw d.create("token-unsubscribe-failed",{errorInfo:s})}}catch(i){throw d.create("token-unsubscribe-failed",{errorInfo:i==null?void 0:i.toString()})}}async function Di(e,t,n){let r;for(let i=0;i<t;i++)try{return await e()}catch(o){if(r=o,i<t-1){let s=n*Math.pow(2,i);await new Promise(a=>setTimeout(a,s))}}throw r}function H({projectId:e}){return`${ai}/projects/${e}/registrations`}async function j({appConfig:e,installations:t}){let n=await t.getToken();return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":e.apiKey,"x-goog-firebase-installations-auth":`FIS ${n}`})}function ki(e,t){var n,r;try{if(/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(e))return new URL(e).host}catch{}try{if(typeof self!="undefined"&&((n=self.location)!=null&&n.href))return new URL(e,self.location.origin).host}catch{}return typeof self!="undefined"&&((r=self.location)!=null&&r.host)?self.location.host:t}function Me({p256dh:e,auth:t,endpoint:n,vapidKey:r,swScope:i},o,s){let a={web:{origin:ki(i,o),endpoint:n,auth:t,p256dh:e}};return s&&(a.fcm_sdk_version=ke),r!==Ht&&(a.web.applicationPubKey=r),a}var Oi=10080*60*1e3;async function Ri(e){let t=await Pi(e.swRegistration,e.vapidKey),n={vapidKey:e.vapidKey,swScope:e.swRegistration.scope,endpoint:t.endpoint,auth:b(t.getKey("auth")),p256dh:b(t.getKey("p256dh"))},r=await Wt(e.firebaseDependencies);if(r){if(Fi(r.subscriptionOptions,n))return Date.now()>=r.createTime+Oi?Bi(e,{token:r.token,createTime:Date.now(),subscriptionOptions:n}):r.token;try{await Kt(e.firebaseDependencies,r.token)}catch(i){console.warn(i)}return Ft(e.firebaseDependencies,n)}else return Ft(e.firebaseDependencies,n)}async function Ni(e,t){await Kt(e.firebaseDependencies,t.token),await mi(e.firebaseDependencies),await zt(e.firebaseDependencies)}async function xi(e){let t=await xe(e.firebaseDependencies).catch(()=>{}),n=t==null?void 0:t.fid;n&&await vi(e.firebaseDependencies,n),await zt(e.firebaseDependencies),n&&$i(e,n)}async function Mi(e){let t=await Wt(e.firebaseDependencies);t?await Ni(e,t):await xi(e);let n=await e.swRegistration.pushManager.getSubscription();return n?n.unsubscribe():!0}async function Bi(e,t){try{let n=await Ci(e.firebaseDependencies,t),r={...t,token:n,createTime:Date.now()};return await Ne(e.firebaseDependencies,r),n}catch(n){throw n}}async function Ft(e,t){let r={token:await Ii(e,t),createTime:Date.now(),subscriptionOptions:t};return await Ne(e,r),r.token}async function Pi(e,t){let n=await e.pushManager.getSubscription();return n||e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Ut(t)})}function Fi(e,t){let n=t.vapidKey===e.vapidKey,r=t.endpoint===e.endpoint,i=t.auth===e.auth,o=t.p256dh===e.p256dh;return n&&r&&i&&o}async function zt(e){try{await yi(e)}catch{}}function Li(e,t){let n=e.onRegisteredHandler;n&&(typeof n=="function"?n(t):n.next(t))}function $i(e,t){let n=e.onUnregisteredHandler;n&&(typeof n=="function"?n(t):n.next(t))}async function qt(e){try{e.swRegistration=await navigator.serviceWorker.register(oi,{scope:si}),e.swRegistration.update().catch(()=>{}),await Hi(e.swRegistration)}catch(t){throw d.create("failed-service-worker-registration",{browserErrorMessage:t==null?void 0:t.message})}}async function Hi(e){return new Promise((t,n)=>{let r=setTimeout(()=>n(new Error(`Service worker not registered after ${Dt} ms`)),Dt),i=e.installing||e.waiting;e.active?(clearTimeout(r),t()):i?i.onstatechange=o=>{var s;((s=o.target)==null?void 0:s.state)==="activated"&&(i.onstatechange=null,clearTimeout(r),t())}:(clearTimeout(r),n(new Error("No incoming service worker found.")))})}async function Gt(e,t){if(!t&&!e.swRegistration&&await qt(e),!(!t&&e.swRegistration)){if(!(t instanceof ServiceWorkerRegistration))throw d.create("invalid-sw-registration");e.swRegistration=t}}async function Jt(e,t){t?e.vapidKey=t:e.vapidKey||(e.vapidKey=Ht)}var Lt=3;async function ji(e,t){let n=await Ui(e.swRegistration,e.vapidKey),r={vapidKey:e.vapidKey,swScope:e.swRegistration.scope,endpoint:n.endpoint,auth:b(n.getKey("auth")),p256dh:b(n.getKey("p256dh"))},i=e.firebaseDependencies.installations;for(let o=0;o<Lt;o++){let{responseFid:s}=await Si(e.firebaseDependencies,r);if(s===t)return;o<Lt-1&&await i.getToken(!0)}throw d.create("fid-registration-failed",{errorInfo:"CreateRegistration response FID does not match Firebase Installation ID"})}async function Ui(e,t){let n=await e.pushManager.getSubscription();return n||e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Ut(t)})}var Vi=10080*60*1e3;async function Yt(e,t){if(!navigator)throw d.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw d.create("permission-blocked");if(!e.onRegisteredHandler)throw d.create("invalid-on-registered-handler");await Jt(e,t==null?void 0:t.vapidKey),await Gt(e,t==null?void 0:t.serviceWorkerRegistration);let n=e._registerNotifyChain.catch(()=>{});return e._registerNotifyChain=n.then(async()=>{let r=await e.firebaseDependencies.installations.getId(),i=await xe(e.firebaseDependencies),o=Date.now();if((!i||i.fid!==r||o>=i.lastRegisterTime+Vi)&&(await ji(e,r),await wi(e.firebaseDependencies,{fid:r,lastRegisterTime:o,vapidKey:e.vapidKey})),!e.onRegisteredHandler)throw d.create("invalid-on-registered-handler");Li(e,r)}),e._registerNotifyChain}function Wi(e,t){return Tt(t,()=>{(async()=>!e.onRegisteredHandler||!await xe(e.firebaseDependencies)||await Yt(e).catch(()=>{}))()})}function $t(e){let t={from:e.from,collapseKey:e.collapse_key,messageId:e.fcmMessageId};return Ki(t,e),zi(t,e),qi(t,e),t}function Ki(e,t){if(!t.notification)return;e.notification={};let n=t.notification.title;n&&(e.notification.title=n);let r=t.notification.body;r&&(e.notification.body=r);let i=t.notification.image;i&&(e.notification.image=i);let o=t.notification.icon;o&&(e.notification.icon=o)}function zi(e,t){t.data&&(e.data=t.data)}function qi(e,t){var i,o,s,a,c;if(!t.fcmOptions&&!((i=t.notification)!=null&&i.click_action))return;e.fcmOptions={};let n=(a=(o=t.fcmOptions)==null?void 0:o.link)!=null?a:(s=t.notification)==null?void 0:s.click_action;n&&(e.fcmOptions.link=n);let r=(c=t.fcmOptions)==null?void 0:c.analytics_label;r&&(e.fcmOptions.analyticsLabel=r)}function Gi(e){return typeof e=="object"&&!!e&&jt in e}function Ji(e){if(!e||!e.options)throw De("App Configuration Object");if(!e.name)throw De("App Name");let t=["projectId","apiKey","appId","messagingSenderId"],{options:n}=e;for(let r of t)if(!n[r])throw De(r);return{appName:e.name,projectId:n.projectId,apiKey:n.apiKey,appId:n.appId,senderId:n.messagingSenderId}}function De(e){return d.create("missing-app-config-values",{valueName:e})}var Oe=class{constructor(t,n,r){this.deliveryMetricsExportedToBigQueryEnabled=!1,this.onBackgroundMessageHandler=null,this.onMessageHandler=null,this.onRegisteredHandler=null,this.onUnregisteredHandler=null,this._registerNotifyChain=Promise.resolve(),this._fidChangeUnsubscribe=null,this.logEvents=[],this.logQueue={state:"stopped"};let i=Ji(t);this.firebaseDependencies={app:t,appConfig:i,installations:n,analyticsProvider:r}}_delete(){return this._fidChangeUnsubscribe&&(this._fidChangeUnsubscribe(),this._fidChangeUnsubscribe=null),this.logQueue.state==="scheduled"&&clearTimeout(this.logQueue.timerId),this.logQueue={state:"stopped"},Promise.resolve()}};async function Xt(e,t){if(!navigator)throw d.create("only-available-in-window");if(Notification.permission==="default"&&await Notification.requestPermission(),Notification.permission!=="granted")throw d.create("permission-blocked");return await Jt(e,t==null?void 0:t.vapidKey),await Gt(e,t==null?void 0:t.serviceWorkerRegistration),Ri(e)}async function Yi(e,t,n){let r=Xi(t);(await e.firebaseDependencies.analyticsProvider.get()).logEvent(r,{message_id:n[jt],message_name:n[ci],message_time:n[fi],message_device_time:Math.floor(Date.now()/1e3)})}function Xi(e){switch(e){case R.NOTIFICATION_CLICKED:return"notification_open";case R.PUSH_RECEIVED:return"notification_foreground";default:throw new Error}}async function Qi(e,t){let n=t.data;if(!n.isFirebaseMessaging)return;if(e.onMessageHandler&&n.messageType===R.PUSH_RECEIVED&&(typeof e.onMessageHandler=="function"?e.onMessageHandler($t(n)):e.onMessageHandler.next($t(n))),e.onRegisteredHandler&&n.messageType===R.FID_REGISTERED){let i=n.fid;typeof e.onRegisteredHandler=="function"?e.onRegisteredHandler(i):e.onRegisteredHandler.next(i)}let r=n.data;Gi(r)&&r[ui]==="1"&&await Yi(e,n.messageType,r)}var Zi=e=>{let t=new Oe(e.getProvider("app").getImmediate(),e.getProvider("installations-internal").getImmediate(),e.getProvider("analytics-internal"));return navigator.serviceWorker.addEventListener("message",n=>Qi(t,n)),t._fidChangeUnsubscribe=Wi(t,e.getProvider("installations").getImmediate()),t},eo=e=>{let t=e.getProvider("messaging").getImmediate();return{getToken:r=>Xt(t,r),register:r=>Yt(t,r)}};function to(){I(new h("messaging",Zi,"PUBLIC")),I(new h("messaging-internal",eo,"PRIVATE")),g(Bt,ke),g(Bt,ke,"esm2020")}async function Be(){try{await z()}catch{return!1}return typeof window!="undefined"&&K()&&We()&&"serviceWorker"in navigator&&"PushManager"in window&&"Notification"in window&&"fetch"in window&&ServiceWorkerRegistration.prototype.hasOwnProperty("showNotification")&&PushSubscription.prototype.hasOwnProperty("getKey")}async function no(e){if(!navigator)throw d.create("only-available-in-window");return e.swRegistration||await qt(e),Mi(e)}function ro(e,t){if(!navigator)throw d.create("only-available-in-window");return e.onMessageHandler=t,()=>{e.onMessageHandler=null}}function Qt(e=ye()){return Be().then(t=>{if(!t)throw d.create("unsupported-browser")},t=>{throw d.create("indexed-db-unsupported")}),L(B(e),"messaging").getImmediate()}async function Zt(e,t){return e=B(e),Xt(e,t)}function en(e){return e=B(e),no(e)}function tn(e,t){return e=B(e),ro(e,t)}to();var io={apiKey:"AIzaSyBVxfrKE-rIAYefTgsm4HQlsyyyKzYKLdc",authDomain:"tolkeekspert-2d9d6.firebaseapp.com",projectId:"tolkeekspert-2d9d6",storageBucket:"tolkeekspert-2d9d6.firebasestorage.app",messagingSenderId:"445396142492",appId:"1:445396142492:web:9a3c6928193e61fd0c6059"},oo="BK-Rygs2J5u52eBpsij6nIKwBhnK8WwyeFbXzYdflBVnMTMQjhF3vHt_C1gsTix83cwD5RqLRwzfwHWpxs47U7g",Pe=null;async function Fe(){return Pe||(Pe=Qt(we(io))),Pe}window.TKFCM={stotte:()=>Be(),token:async e=>Zt(await Fe(),{vapidKey:oo,serviceWorkerRegistration:e}),slett:async()=>{try{return await en(await Fe())}catch{return!1}},forgrunn:async e=>tn(await Fe(),e)};})();
/*! Bundled license information:

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
@firebase/messaging/dist/esm/index.esm.js:
@firebase/messaging/dist/esm/index.esm.js:
  (**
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
   *)

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
  (**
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
   *)

@firebase/util/dist/index.esm.js:
  (**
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
   *)
  (**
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
   *)

@firebase/util/dist/index.esm.js:
@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
  (**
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
   *)

@firebase/util/dist/index.esm.js:
firebase/app/dist/esm/index.esm.js:
  (**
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
   *)

@firebase/util/dist/index.esm.js:
  (**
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
   *)
  (**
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
   *)

@firebase/util/dist/index.esm.js:
  (**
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
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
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
   *)
  (**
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
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/installations/dist/esm/index.esm.js:
@firebase/installations/dist/esm/index.esm.js:
  (**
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
   *)
  (**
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
   *)

@firebase/messaging/dist/esm/index.esm.js:
  (**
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
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except
   * in compliance with the License. You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software distributed under the License
   * is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express
   * or implied. See the License for the specific language governing permissions and limitations under
   * the License.
   *)
  (**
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
   *)
  (**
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
   *)
  (**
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
   *)

@firebase/messaging/dist/esm/index.esm.js:
@firebase/messaging/dist/esm/index.esm.js:
  (**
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
   *)
*/

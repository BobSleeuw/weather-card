var L=globalThis,z=L.ShadowRoot&&(L.ShadyCSS===void 0||L.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,W=Symbol(),X=new WeakMap,C=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==W)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(z&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=X.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&X.set(e,t))}return t}toString(){return this.cssText}},tt=n=>new C(typeof n=="string"?n:n+"",void 0,W),F=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new C(e,n,W)},et=(n,t)=>{if(z)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=L.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},I=z?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return tt(e)})(n):n;var{is:vt,defineProperty:wt,getOwnPropertyDescriptor:At,getOwnPropertyNames:Et,getOwnPropertySymbols:St,getPrototypeOf:xt}=Object,y=globalThis,st=y.trustedTypes,Ct=st?st.emptyScript:"",Nt=y.reactiveElementPolyfillSupport,N=(n,t)=>n,B={toAttribute(n,t){switch(t){case Boolean:n=n?Ct:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},nt=(n,t)=>!vt(n,t),it={attribute:!0,type:String,converter:B,reflect:!1,useDefault:!1,hasChanged:nt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),y.litPropertyMetadata??(y.litPropertyMetadata=new WeakMap);var g=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=it){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&wt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:r}=At(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:i,set(o){let l=i?.call(this);r?.call(this,o),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??it}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;let t=xt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){let e=this.properties,s=[...Et(e),...St(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(I(i))}else t!==void 0&&e.push(I(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return et(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:B).toAttribute(e,s.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:B;this._$Em=i;let l=o.fromAttribute(e,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(t!==void 0){let o=this.constructor;if(i===!1&&(r=this[t]),s??(s=o.getPropertyOptions(t)),!((s.hasChanged??nt)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:o}=r,l=this[i];o!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};g.elementStyles=[],g.shadowRootOptions={mode:"open"},g[N("elementProperties")]=new Map,g[N("finalized")]=new Map,Nt?.({ReactiveElement:g}),(y.reactiveElementVersions??(y.reactiveElementVersions=[])).push("2.1.2");var P=globalThis,rt=n=>n,D=P.trustedTypes,ot=D?D.createPolicy("lit-html",{createHTML:n=>n}):void 0,ut="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,pt="?"+$,Ut=`<${pt}>`,A=document,T=()=>A.createComment(""),k=n=>n===null||typeof n!="object"&&typeof n!="function",Y=Array.isArray,Pt=n=>Y(n)||typeof n?.[Symbol.iterator]=="function",j=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,at=/-->/g,ct=/>/g,v=RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ht=/'/g,lt=/"/g,ft=/^(?:script|style|textarea|title)$/i,Z=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),u=Z(1),Bt=Z(2),jt=Z(3),E=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),dt=new WeakMap,w=A.createTreeWalker(A,129);function mt(n,t){if(!Y(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ot!==void 0?ot.createHTML(t):t}var Tt=(n,t)=>{let e=n.length-1,s=[],i,r=t===2?"<svg>":t===3?"<math>":"",o=U;for(let l=0;l<e;l++){let a=n[l],c,d,h=-1,f=0;for(;f<a.length&&(o.lastIndex=f,d=o.exec(a),d!==null);)f=o.lastIndex,o===U?d[1]==="!--"?o=at:d[1]!==void 0?o=ct:d[2]!==void 0?(ft.test(d[2])&&(i=RegExp("</"+d[2],"g")),o=v):d[3]!==void 0&&(o=v):o===v?d[0]===">"?(o=i??U,h=-1):d[1]===void 0?h=-2:(h=o.lastIndex-d[2].length,c=d[1],o=d[3]===void 0?v:d[3]==='"'?lt:ht):o===lt||o===ht?o=v:o===at||o===ct?o=U:(o=v,i=void 0);let m=o===v&&n[l+1].startsWith("/>")?" ":"";r+=o===U?a+Ut:h>=0?(s.push(c),a.slice(0,h)+ut+a.slice(h)+$+m):a+$+(h===-2?l:m)}return[mt(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},R=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0,l=t.length-1,a=this.parts,[c,d]=Tt(t,e);if(this.el=n.createElement(c,s),w.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=w.nextNode())!==null&&a.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(ut)){let f=d[o++],m=i.getAttribute(h).split($),M=/([.?@])?(.*)/.exec(f);a.push({type:1,index:r,name:M[2],strings:m,ctor:M[1]==="."?V:M[1]==="?"?q:M[1]==="@"?J:x}),i.removeAttribute(h)}else h.startsWith($)&&(a.push({type:6,index:r}),i.removeAttribute(h));if(ft.test(i.tagName)){let h=i.textContent.split($),f=h.length-1;if(f>0){i.textContent=D?D.emptyScript:"";for(let m=0;m<f;m++)i.append(h[m],T()),w.nextNode(),a.push({type:2,index:++r});i.append(h[f],T())}}}else if(i.nodeType===8)if(i.data===pt)a.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf($,h+1))!==-1;)a.push({type:7,index:r}),h+=$.length-1}r++}}static createElement(t,e){let s=A.createElement("template");return s.innerHTML=t,s}};function S(n,t,e=n,s){if(t===E)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,r=k(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=i:e._$Cl=i),i!==void 0&&(t=S(n,i._$AS(n,t.values),i,s)),t}var K=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??A).importNode(e,!0);w.currentNode=i;let r=w.nextNode(),o=0,l=0,a=s[0];for(;a!==void 0;){if(o===a.index){let c;a.type===2?c=new H(r,r.nextSibling,this,t):a.type===1?c=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(c=new G(r,this,t)),this._$AV.push(c),a=s[++l]}o!==a?.index&&(r=w.nextNode(),o++)}return w.currentNode=A,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},H=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=S(this,t,e),k(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==E&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Pt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&k(this._$AH)?this._$AA.nextSibling.data=t:this.T(A.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=R.createElement(mt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let r=new K(i,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=dt.get(t.strings);return e===void 0&&dt.set(t.strings,e=new R(t)),e}k(t){Y(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let r of t)i===e.length?e.push(s=new n(this.O(T()),this.O(T()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=rt(t).nextSibling;rt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},x=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=p}_$AI(t,e=this,s,i){let r=this.strings,o=!1;if(r===void 0)t=S(this,t,e,0),o=!k(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else{let l=t,a,c;for(t=r[0],a=0;a<r.length-1;a++)c=S(this,l[s+a],e,a),c===E&&(c=this._$AH[a]),o||(o=!k(c)||c!==this._$AH[a]),c===p?t=p:t!==p&&(t+=(c??"")+r[a+1]),this._$AH[a]=c}o&&!i&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},V=class extends x{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},q=class extends x{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},J=class extends x{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=S(this,t,e,0)??p)===E)return;let s=this._$AH,i=t===p&&s!==p||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==p&&(s===p||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},G=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t)}};var kt=P.litHtmlPolyfillSupport;kt?.(R,H),(P.litHtmlVersions??(P.litHtmlVersions=[])).push("3.3.3");var _t=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let r=e?.renderBefore??null;s._$litPart$=i=new H(t.insertBefore(T(),r),r,void 0,e??{})}return i._$AI(n),i};var O=globalThis,b=class extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=_t(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return E}};b._$litElement$=!0,b.finalized=!0,O.litElementHydrateSupport?.({LitElement:b});var Rt=O.litElementPolyfillSupport;Rt?.({LitElement:b});(O.litElementVersions??(O.litElementVersions=[])).push("4.2.2");var Ht=new URL("icons/",import.meta.url).href,bt={clear:"day","clear-night":"night",cloudy:"cloudy",fog:"cloudy",hail:"rainy-7",lightning:"thunder","lightning-rainy":"thunder",partlycloudy:"cloudy-day-3",pouring:"rainy-6",rainy:"rainy-5",snowy:"snowy-6","snowy-rainy":"rainy-7",sunny:"day",windy:"cloudy","windy-variant":"cloudy-day-3",exceptional:"thunder"},Ot={...bt,clear:"night",sunny:"night",partlycloudy:"cloudy-night-3","windy-variant":"cloudy-night-3"},Mt="cloudy",Lt=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],gt={daily:1,hourly:2,twice_daily:4},yt=["daily","hourly","twice_daily"];window.customCards=window.customCards||[];window.customCards.push({type:"weather-card",name:"Weather Card",description:"A custom weather card with animated icons.",preview:!0,documentationURL:"https://github.com/BobSleeuw/weather-card"});var zt=(n,t,e,s)=>{s=s||{},e=e??{};let i=new Event(t,{bubbles:s.bubbles===void 0?!0:s.bubbles,cancelable:!!s.cancelable,composed:s.composed===void 0?!0:s.composed});return i.detail=e,n.dispatchEvent(i),i},_=n=>n==null||n==="",Q=class extends b{static get properties(){return{_config:{state:!0},_forecastEvent:{state:!0},hass:{attribute:!1}}}static getConfigForm(){let t={entity:"Weather entity",name:"Name",current:"Show current weather",details:"Show details",forecast:"Show forecast",forecast_type:"Forecast type",number_of_forecasts:"Number of forecasts",hide_precipitation:"Hide precipitation",icons:"Custom icon folder URL"};return{schema:[{name:"entity",required:!0,selector:{entity:{domain:"weather"}}},{name:"name",selector:{text:{}}},{name:"current",default:!0,selector:{boolean:{}}},{name:"details",default:!0,selector:{boolean:{}}},{name:"forecast",default:!0,selector:{boolean:{}}},{name:"forecast_type",default:"daily",selector:{select:{mode:"dropdown",options:[{value:"daily",label:"Daily"},{value:"hourly",label:"Hourly"},{value:"twice_daily",label:"Twice daily"}]}}},{name:"number_of_forecasts",default:5,selector:{number:{min:1,max:12,mode:"box"}}},{name:"hide_precipitation",selector:{boolean:{}}},{name:"icons",selector:{text:{}}}],computeLabel:e=>t[e.name]||e.name}}static getStubConfig(t,e,s){let i=(e||[]).find(r=>r.split(".")[0]==="weather");return i||(i=(s||[]).find(r=>r.split(".")[0]==="weather")),{entity:i}}setConfig(t){if(!t||!t.entity)throw new Error("Please define a weather entity");let e={...t};e.forecast_type||(e.forecast_type=e.hourly_forecast?"hourly":"daily"),yt.includes(e.forecast_type)||(e.forecast_type="daily"),this._config=e}_resolveForecastType(){if(!this._config||!this.hass)return;let t=this.hass.states[this._config.entity];if(!t)return;let e=t.attributes.supported_features;if(typeof e!="number")return this._config.forecast_type;let s=this._config.forecast_type;return e&gt[s]?s:yt.find(i=>e&gt[i])}_unsubscribeForecastEvents(){let t=this._subscribed;this._subscribed=void 0,this._subscribedKey=void 0,t&&t.then(e=>e()).catch(()=>{})}_subscribeForecastEvents(){if(!this.isConnected||!this.hass||!this._config||this._config.forecast===!1){this._unsubscribeForecastEvents();return}let t=this._resolveForecastType(),e=t?`${this._config.entity}|${t}`:void 0;if(e===this._subscribedKey||(this._unsubscribeForecastEvents(),this._forecastEvent=void 0,!e))return;this._subscribedKey=e;let s=this.hass.connection.subscribeMessage(i=>{this._subscribedKey===e&&(this._forecastEvent=i)},{type:"weather/subscribe_forecast",forecast_type:t,entity_id:this._config.entity});this._subscribed=s,s.catch(i=>{console.warn("weather-card: forecast subscription failed",i),this._subscribed===s&&(this._subscribed=void 0,this._subscribedKey=void 0)})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._subscribeForecastEvents()}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribeForecastEvents()}shouldUpdate(t){if(t.has("_config")||t.has("_forecastEvent"))return!0;if(!t.has("hass"))return!1;let e=t.get("hass");if(!e||!this._config)return!0;let s=this._config.entity;return e.states[s]!==this.hass.states[s]||e.states["sun.sun"]!==this.hass.states["sun.sun"]||e.config!==this.hass.config||e.locale!==this.hass.locale||e.language!==this.hass.language}updated(){this._subscribeForecastEvents()}render(){if(!this._config||!this.hass)return u``;this.numberElements=0;let t=this.hass.locale?.language||this.hass.language,e=this.hass.states[this._config.entity];return e?u`
      <ha-card @click=${this._handleClick}>
        ${this._config.current!==!1?this.renderCurrent(e):""}
        ${this._config.details!==!1?this.renderDetails(e,t):""}
        ${this._config.forecast!==!1?this.renderForecast(this._currentForecast(e),t):""}
      </ha-card>
    `:u`
        <ha-card>
          <div class="not-found">
            Entity not available: ${this._config.entity}
          </div>
        </ha-card>
      `}_currentForecast(t){return this._forecastEvent&&this._forecastEvent.forecast?this._forecastEvent:{forecast:t.attributes.forecast,type:this._config.forecast_type}}_timeOptions(){let t=this.hass.locale?.time_format,e={hour:"2-digit",minute:"2-digit"};return t==="12"?e.hour12=!0:t==="24"&&(e.hour12=!1),e}renderCurrent(t){this.numberElements++;let e=t.attributes.temperature,s=this.getUnit("temperature",t),i=this.getWeatherIcon(String(t.state).toLowerCase(),this.hass.states["sun.sun"]);return u`
      <div class="current ${this.numberElements>1?"spacer":""}">
        <span
          class="icon bigger"
          style="background: none, url('${i}') no-repeat; background-size: contain;"
          >${t.state}</span
        >
        <span class="title">${this._config.name||this._conditionLabel(t)}</span>
        ${_(e)?"":u`<span class="temp-wrap">
              <span class="temp"
                >${s==="\xB0F"?Math.round(e):e}</span
              ><span class="tempc">${s}</span>
            </span>`}
      </div>
    `}_conditionLabel(t){let e=String(t.state);if(typeof this.hass.formatEntityState=="function"){let o=this.hass.formatEntityState(t);if(o)return o}let s=`component.weather.entity_component._.state.${e}`,i=this.hass.localize&&this.hass.localize(s);if(i)return i;let r=e.replace(/[-_]/g," ");return r.charAt(0).toUpperCase()+r.slice(1)}renderDetails(t,e){let s=t.attributes,i=this.hass.states["sun.sun"],r=this._timeOptions(),o=f=>{let m=new Date(f);return isNaN(m)?"":m.toLocaleTimeString(e,r)},l=i&&o(i.attributes.next_rising),a=i&&o(i.attributes.next_setting),c=s.wind_bearing,d="";typeof c=="string"&&isNaN(Number(c))?d=c:!_(c)&&!isNaN(Number(c))&&(d=Lt[Math.floor((Number(c)+11.25)%360/22.5)]),this.numberElements++;let h=(f,m)=>u`
      <li>
        <ha-icon icon=${f}></ha-icon>
        ${m}
      </li>
    `;return u`
      <ul class="variations ${this.numberElements>1?"spacer":""}">
        ${_(s.humidity)?"":h("mdi:water-percent",u`${s.humidity}<span class="unit"> % </span>`)}
        ${_(s.wind_speed)?"":h("mdi:weather-windy",u`${d} ${s.wind_speed}<span class="unit">
                  ${this.getUnit("wind_speed",t)}
                </span>`)}
        ${_(s.pressure)?"":h("mdi:gauge",u`${s.pressure}<span class="unit">
                  ${this.getUnit("pressure",t)}
                </span>`)}
        ${_(s.visibility)?"":h("mdi:weather-fog",u`${s.visibility}<span class="unit">
                  ${this.getUnit("visibility",t)}
                </span>`)}
        ${l?h("mdi:weather-sunset-up",l):""}
        ${a?h("mdi:weather-sunset-down",a):""}
      </ul>
    `}renderForecast(t,e){if(!t||!Array.isArray(t.forecast)||t.forecast.length===0)return u``;this.numberElements++;let s=this.hass.states[this._config.entity],i=this._timeOptions(),r=Number(this._config.number_of_forecasts)||5,o=this.getUnit("temperature",s),l=this.getUnit("precipitation",s),a=this._config.hide_precipitation;return u`
      <div class="forecast clear ${this.numberElements>1?"spacer":""}">
        ${t.forecast.slice(0,r).map(c=>{let d=new Date(c.datetime),f=!isNaN(d)?t.type==="hourly"?d.toLocaleTimeString(e,i):d.toLocaleDateString(e,{weekday:"short"}):"",m=c.is_daytime===!1;return u`
            <div class="day">
              <div class="dayname">${f}</div>
              <i
                class="icon"
                style="background: none, url('${this.getWeatherIcon(String(c.condition||"").toLowerCase(),m?{state:"below_horizon"}:void 0)}') no-repeat; background-size: contain"
              ></i>
              ${_(c.temperature)?"":u`<div class="highTemp">
                    ${c.temperature}${o}
                  </div>`}
              ${_(c.templow)?"":u`<div class="lowTemp">${c.templow}${o}</div>`}
              ${!a&&!_(c.precipitation)?u`<div class="precipitation">
                    ${Math.round(c.precipitation*10)/10} ${l}
                  </div>`:""}
              ${!a&&!_(c.precipitation_probability)?u`<div class="precipitation_probability">
                    ${Math.round(c.precipitation_probability)} %
                  </div>`:""}
            </div>
          `})}
      </div>
    `}getWeatherIcon(t,e){let s=this._config.icons||Ht;s.endsWith("/")||(s+="/");let r=e&&e.state==="below_horizon"?Ot:bt;return`${s}${r[t]||Mt}.svg`}getUnit(t,e){let s=e&&e.attributes||{},i=this.hass.config&&this.hass.config.unit_system||{},r=i.length==="km";switch(t){case"temperature":return s.temperature_unit||i.temperature||"";case"wind_speed":return s.wind_speed_unit||(r?"km/h":"mph");case"pressure":return s.pressure_unit||(r?"hPa":"inHg");case"visibility":return s.visibility_unit||i.length||"";case"precipitation":return s.precipitation_unit||(r?"mm":"in");default:return i[t]||""}}_handleClick(){zt(this,"hass-more-info",{entityId:this._config.entity})}getCardSize(){return 3}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}static get styles(){return F`
      ha-card {
        cursor: pointer;
        margin: auto;
        overflow: hidden;
        padding: 1.3em 1em;
        position: relative;
        box-sizing: border-box;
      }

      .not-found {
        background-color: var(--warning-color);
        padding: 8px;
      }

      .spacer {
        padding-top: 1em;
      }

      .clear {
        clear: both;
      }

      .current {
        display: flex;
        align-items: center;
        gap: 0.5em;
        min-height: 5em;
        padding: 0.5em 0;
      }

      .icon.bigger {
        flex: 0 0 auto;
        width: 6em;
        height: 6em;
        margin: -0.5em 0;
      }

      .title {
        flex: 1 1 auto;
        min-width: 0;
        font-weight: 300;
        font-size: 2.2em;
        color: var(--primary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .temp-wrap {
        flex: 0 0 auto;
        margin-left: auto;
        display: flex;
        align-items: flex-start;
        color: var(--primary-text-color);
      }

      .temp {
        font-weight: 300;
        font-size: 3.5em;
        line-height: 1;
      }

      .tempc {
        font-weight: 300;
        font-size: 1.4em;
        margin-left: 0.2em;
      }

      @media (max-width: 460px) {
        .title {
          font-size: 1.6em;
        }
        .temp {
          font-size: 2.6em;
        }
        .tempc {
          font-size: 1em;
        }
      }

      .variations {
        display: flex;
        flex-flow: row wrap;
        justify-content: space-between;
        font-weight: 300;
        color: var(--primary-text-color);
        list-style: none;
        padding: 0 1em;
        margin: 0;
      }

      .variations ha-icon {
        --mdc-icon-size: 22px;
        height: 22px;
        margin-right: 5px;
        color: var(--state-icon-color, var(--secondary-text-color));
      }

      .variations li {
        flex-basis: auto;
        width: 50%;
        line-height: 1.8;
      }

      .variations li:nth-child(2n) {
        text-align: right;
      }

      .variations li:nth-child(2n) ha-icon {
        margin-right: 0;
        margin-left: 8px;
        float: right;
      }

      .unit {
        font-size: 0.8em;
      }

      .forecast {
        width: 100%;
        margin: 0 auto;
        display: flex;
      }

      .day {
        flex: 1;
        display: block;
        text-align: center;
        color: var(--primary-text-color);
        border-right: 0.1em solid var(--divider-color, #d9d9d9);
        line-height: 2;
        box-sizing: border-box;
      }

      .dayname {
        text-transform: uppercase;
      }

      .forecast .day:nth-last-child(1) {
        border-right: none;
      }

      .highTemp {
        font-weight: bold;
      }

      .lowTemp {
        color: var(--secondary-text-color);
      }

      .precipitation,
      .precipitation_probability {
        color: var(--primary-text-color);
        font-weight: 300;
      }

      .icon {
        width: 50px;
        height: 50px;
        margin-right: 5px;
        display: inline-block;
        vertical-align: middle;
        background-size: contain;
        background-position: center center;
        background-repeat: no-repeat;
        text-indent: -9999px;
        overflow: hidden;
      }
    `}},$t="1.6.1";customElements.get("weather-card")?console.warn("weather-card: an element named 'weather-card' is already registered by another resource (probably an old copy). Remove duplicate weather-card resources so v"+$t+" can load."):(customElements.define("weather-card",Q),console.info("%c WEATHER-CARD %c v"+$t+" ","color:white;background:#03a9f4;font-weight:bold","color:#03a9f4;background:white;font-weight:bold"));
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/

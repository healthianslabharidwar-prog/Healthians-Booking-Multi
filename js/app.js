// Website logic: package tabs, test search, discounts and WhatsApp/UPI booking message
var xtra={};
var cats=["Full Body","Senior Citizen","Fever","Heart","Diabetes","Cancer Screening","Vitamins","Gym","Allergy","Pregnancy"],cur="Full Body",picked={};
function upiLink(a){a=Number(a);return "upi://pay?pa="+UPI_ID+"&pn="+encodeURIComponent(UPI_NAME)+(isFinite(a)&&a>0?"&am="+a:"")+"&cu=INR"}
function pkv(p){if(!p.p)return {o:0,m:0,t:""};if(p.m)return {o:p.p,m:p.m,t:p.o||""};return {o:Math.round(p.p*(100-PKG_DISCOUNT)/100),m:p.p,t:PKG_DISCOUNT+"% OFF"}}
function tv(r){var m=r[2];if(r[1]===2)return {o:Math.round(m*(100-PKG_DISCOUNT)/100),m:m,t:PKG_DISCOUNT+"% OFF"};if(m>=TEST_DISCOUNT_MIN)return {o:Math.round(m*(100-TEST_DISCOUNT)/100),m:m,t:TEST_DISCOUNT+"% OFF"};return {o:m,m:m,t:""}}
function ptxt(q){return q.t?"<s>"+money(q.m)+"</s> "+money(q.o)+" ("+q.t+")":money(q.o)}
function esc(x){return String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function money(n){return "\u20B9"+n.toLocaleString("en-IN")}
function v(id){return document.getElementById(id).value.trim()}
function drawTabs(){var t=document.getElementById("tabs");t.innerHTML="";cats.forEach(function(c){var b=document.createElement("button");b.type="button";b.textContent=c;if(c===cur)b.className="on";b.onclick=function(){cur=c;drawTabs();drawPk()};t.appendChild(b)})}
function drawPk(){var h="";PK.filter(function(p){return p.c===cur}).forEach(function(p){var v0=pkv(p);
h+='<div class="pk'+(picked[p.id]?" on":"")+'"><h3>'+esc(p.n)+'</h3>'+(p.k?'<div class="meta">'+p.k+'</div>':"")+'<div class="pr"><b>'+(v0.o?money(v0.o):"Price on request")+'</b>'+(v0.o&&v0.m>v0.o?'<s>'+money(v0.m)+'</s>':"")+(v0.t?'<em>'+v0.t+'</em>':"")+'</div>'+
(p.x?'<div class="info">'+p.x.map(function(y){return "<span>"+y+"</span>"}).join("")+'</div>':"")+
'<details><summary>View tests included</summary><ul>'+p.i.map(function(y){return "<li>"+esc(y)+"</li>"}).join("")+'</ul></details><button type="button" class="add" data-id="'+p.id+'">'+(picked[p.id]?"Added \u2013 tap to remove":"Add to booking")+'</button></div>'});
document.getElementById("pkgs").innerHTML=h}
document.getElementById("pkgs").onclick=function(e){var b=e.target.closest(".add");if(!b)return;var id=b.getAttribute("data-id");picked[id]=!picked[id];
b.closest(".pk").classList.toggle("on",!!picked[id]);b.textContent=picked[id]?"Added \u2013 tap to remove":"Add to booking";render()};
var TL=[["CBC (Complete Blood Count)","General blood health check",600],["Thyroid Profile (T3, T4 & TSH)","Thyroid function",650],["Blood Glucose Fasting","Diabetes screening",300],["HbA1c","Average blood sugar of 3 months",650],["Lipid Profile","Cholesterol and heart health",650],["Liver Function Test (LFT)","Liver health",650],["Kidney Function Test (KFT)","Kidney health",900],["Vitamin D Total (25-Hydroxy)","Bone health and fatigue",830],["Vitamin B12","Nerve health and weakness",830]];
var box=document.getElementById("tests");
TL.forEach(function(x){var l=document.createElement("label");l.className="t";
l.innerHTML='<input type="checkbox" value="'+esc(x[0])+'" data-p="'+x[2]+'"><span><b>'+esc(x[0])+'</b><small>'+x[1]+' \u00B7 '+ptxt(tv([0,0,x[2]]))+'</small></span>';
l.firstChild.addEventListener("change",function(e){l.classList.toggle("on",e.target.checked);render()});box.appendChild(l)});
function items(){var a=[];
PK.forEach(function(p){if(picked[p.id]){var q=pkv(p);a.push({l:q.o?p.n+" ("+money(q.o)+")":p.n+" (price on request)",p:q.o,m:q.m,pr:!!q.o})}});
[].slice.call(document.querySelectorAll("#tests input:checked")).forEach(function(i){var q=tv([0,0,+i.getAttribute("data-p")]);a.push({l:i.value+" ("+money(q.o)+")",p:q.o,m:q.m,pr:true})});
Object.keys(xtra).forEach(function(k){var r=DB[k],q=tv(r);a.push({l:r[0]+" ("+money(q.o)+")",p:q.o,m:q.m,pr:true,x:k})});
if(v("other"))a.push({l:v("other")+" (price to be confirmed)",p:0,pr:false});
return a}
function chosen(){return items().map(function(x){return x.l})}
function tot(){return items().reduce(function(t,x){return t+x.p},0)}
function render(){var s=document.getElementById("sel"),a=items(),T=a.reduce(function(t,x){return t+x.p},0),M=a.reduce(function(t,x){return t+(x.m||x.p)},0);
if(!a.length){s.textContent="Nothing selected yet. Choose a package above, or search and add tests below."}
else{s.innerHTML=a.map(function(x){return '<div class="ln"><span>'+esc(x.l)+'</span>'+(x.x?'<button type="button" class="rm" data-x="'+x.x+'" aria-label="Remove">\u00D7</button>':"")+'</div>'}).join("")+(M>T?'<div class="ln"><span>Total MRP</span><span>'+money(M)+'</span></div><div class="ln"><span>Discount</span><span>\u2212'+money(M-T)+'</span></div>':"")+(T?'<div class="tot"><span>Total</span><span>'+money(T)+'</span></div>':"")}
document.getElementById("send").textContent=a.length?"Send Booking on WhatsApp ("+a.length+")":"Send Booking on WhatsApp";
if(v("q"))search()}
document.getElementById("sel").onclick=function(e){var b=e.target.closest(".rm");if(!b)return;delete xtra[b.getAttribute("data-x")];render()};
var TY=["Test","Profile","Package"];
var NM=DB.map(function(r){return r[0].toLowerCase()});
function search(){var q=v("q").toLowerCase().replace(/\s+/g," "),r=document.getElementById("res");
if(q.length<2){r.innerHTML="";return}
var tk=q.split(" "),o=[];
for(var i=0;i<NM.length;i++){var n=NM[i],sc=0,ok=true;
for(var j=0;j<tk.length;j++){var ix=n.indexOf(tk[j]);if(ix<0){ok=false;break}sc+=ix;if(ix>0&&!/[^a-z0-9]/.test(n.charAt(ix-1)))sc+=40}
if(ok)o.push([sc+(n.indexOf(q)===0?-100:0)+n.length/1000,i])}
o.sort(function(a,b){return a[0]-b[0]});var cnt=o.length;o=o.slice(0,8);
if(!cnt){r.innerHTML='<div class="sub" style="margin:6px 0">No test found. Please type it in the box below the list.</div>';return}
r.innerHTML=o.map(function(m){var k=m[1],d=DB[k];return '<div class="rs"><span><b>'+esc(d[0])+'</b><small>'+TY[d[1]]+' \u00B7 '+ptxt(tv(d))+'</small></span><button type="button" data-i="'+k+'" class="'+(xtra[k]?"in":"")+'">'+(xtra[k]?"Remove":"Add")+'</button></div>'}).join("")+(cnt>8?'<div class="sub" style="margin:8px 0 0;font-size:.8rem">Showing 8 of '+cnt+' matches. Type more letters to narrow down.</div>':"")}
document.getElementById("res").onclick=function(e){var b=e.target.closest("button");if(!b)return;var k=b.getAttribute("data-i");if(xtra[k])delete xtra[k];else xtra[k]=1;render()};
document.getElementById("q").oninput=search;
document.getElementById("other").oninput=render;
var mode="Home Collection";
var btns=document.querySelectorAll("#mode button");
btns.forEach(function(b){b.onclick=function(){btns.forEach(function(o){o.classList.remove("on")});b.classList.add("on");mode=b.getAttribute("data-v");document.getElementById("addrWrap").style.display=mode==="Home Collection"?"block":"none"}});
var d=document.getElementById("date");
var t=new Date();t.setMinutes(t.getMinutes()-t.getTimezoneOffset());
var today=t.toISOString().slice(0,10);d.min=today;d.value=today;
function bad(m,id){document.getElementById("err").textContent=m;var el=document.getElementById(id);if(el){el.scrollIntoView({behavior:"smooth",block:"center"});if(id!=="packages"){try{el.focus({preventScroll:true})}catch(x){}}}}
document.getElementById("send").onclick=function(){
var sel=chosen(),em=v("email");
if(!sel.length)return bad("Please select a package or at least one test","packages");
if(!v("name"))return bad("Please enter your name","name");
if(!/^[6-9][0-9]{9}$/.test(v("mob")))return bad("Please enter a valid 10-digit mobile number","mob");
if(em&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return bad("Please enter a valid email address","email");
if(mode==="Home Collection"){
if(!v("addr"))return bad("Please enter your address","addr");
if(!/^[1-9][0-9]{5}$/.test(v("pin")))return bad("Please enter a valid 6-digit pin code","pin")}
if(v("pref")==="Email"&&!em)return bad("Please enter your email to be contacted by email","email");
document.getElementById("err").textContent="";
var T=tot(),unp=items().some(function(x){return !x.pr}),sv=items().reduce(function(t,x){return t+((x.m||x.p)-x.p)},0);
var m="Hello, I would like to book a test.\n\nSelected: "+sel.join(", ")+"\n"+
(sv>0?"Total MRP: \u20B9"+(T+sv)+"\nDiscount: \u20B9"+sv+"\n":"")+"Total Booking Amount: "+(T>0?"\u20B9"+T:"To be confirmed")+"\n"+(T>0&&unp?"(Amount covers priced items only; the rest will be confirmed.)\n":"")+
"Name: "+v("name")+"\nMobile: "+v("mob")+"\nEmail: "+(em||"-")+"\nAge: "+(v("age")||"-")+"\nGender: "+v("gen")+"\n"+
"Contact via: "+v("pref")+"\nSample: "+mode+"\n"+
(mode==="Home Collection"?"Address: "+v("addr")+(v("lm")?", Landmark: "+v("lm"):"")+", Haridwar - "+v("pin")+"\n":"")+
"Date: "+d.value+"\nTime: "+v("slot")+"\n\nPay via UPI: "+upiLink(T)+"\nUPI ID: "+UPI_ID;
window.open("https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(m),"_blank")};
document.getElementById("offerNote").textContent="Offers: "+PKG_DISCOUNT+"% off on packages and "+TEST_DISCOUNT+"% off on individual tests priced \u20B9"+TEST_DISCOUNT_MIN+" and above (packages with their own offer keep it).";
drawTabs();drawPk();render();

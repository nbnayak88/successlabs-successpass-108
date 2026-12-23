function certificate(d,id,url){
const [name,role,start,end]=d
const date=s=>new Date(s+'T00:00:00Z').toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'})
view.innerHTML='<article><strong>SuccessLabs Academy</strong><h1>Certificate of Internship</h1><p>This certifies that</p><h2></h2>successfully completed the internship as<p><strong id="role"></strong></p><p id="dates"></p><footer><div><strong>Dr. Niladri Bihari Nayak</strong><small>Founder & Enterprise Architect</small></div><div>✓ Academy verified<small id="serial"></small></div><a id="verify"><div id="qr"></div>Scan to verify</a></footer></article><div id="actions"><button id="pdf">Print / Save PDF</button><a class="btn" id="linkedin">Add to LinkedIn</a><a class="btn" id="post">LinkedIn post</a><a class="btn" id="wa">WhatsApp</a><button id="share">Share / Copy link</button><small>Anyone with this link can view the credential. For PDF, choose landscape and disable browser headers.</small></div>'
view.querySelector('h2').textContent=name
$('role').textContent=role
$('dates').textContent=date(start)+' – '+date(end)
$('serial').textContent=id
$('verify').href=url
$('pdf').onclick=()=>print()
$('linkedin').href='https://www.linkedin.com/profile/add?'+new URLSearchParams({startTask:'CERTIFICATION_NAME',name:role+' – Internship Completion',organizationName:'SuccessLabs Academy',certUrl:url,certId:id})
$('post').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url)
$('wa').href='https://wa.me/?text='+encodeURIComponent('My SuccessLabs Academy internship credential '+url)
$('share').onclick=async()=>{try{if(navigator.share)return await navigator.share({url});await navigator.clipboard.writeText(url);$('share').textContent='Link copied'}catch(e){if(e.name!=='AbortError')prompt('Copy this link',url)}}
try{new QRCode($('qr'),{text:url,width:154,height:154,correctLevel:QRCode.CorrectLevel.M})}catch{$('verify').textContent='Verify online • QR unavailable';$('pdf').disabled=true}
}
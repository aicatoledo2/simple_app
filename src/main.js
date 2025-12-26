import './styles.css';
// Banner dismissal: hide if previously dismissed and persist dismissal
const _banner = document.getElementById('siteBanner');
const _bannerClose = document.getElementById('bannerClose');
if(_banner){
  try{
    if(localStorage.getItem('bannerDismissed') === '1') _banner.style.display = 'none';
  }catch(e){}
  if(_bannerClose){
    _bannerClose.addEventListener('click', ()=>{
      _banner.style.display = 'none';
      try{ localStorage.setItem('bannerDismissed','1') }catch(e){}
    })
  }
}

(function(){
  const form = document.getElementById('bookingForm');
  const message = document.getElementById('message');
  const bookingsEl = document.getElementById('bookings');

  function loadBookings(){
    try{ return JSON.parse(localStorage.getItem('bookings')||'[]') }catch(e){return []}
  }
  function saveBookings(b){ localStorage.setItem('bookings', JSON.stringify(b)) }
  function escapeHTML(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }

  function render(){
    const b = loadBookings();
    if(!b.length){ bookingsEl.innerHTML = '<li>No bookings yet.</li>'; return }
    bookingsEl.innerHTML = b.map((bk,i)=>{
      return `<li>
        <strong>${escapeHTML(bk.name)}</strong> — ${escapeHTML(bk.date)} ${escapeHTML(bk.time)} (${escapeHTML(bk.size)})
        <div class="note">${escapeHTML(bk.notes)}</div>
        <button data-i="${i}" class="cancel">Cancel</button>
      </li>`
    }).join('')
  }

  function showMessage(txt,type='success'){ message.textContent = txt; message.className = 'message '+type; setTimeout(()=>{ message.textContent=''; message.className='message' },3000) }

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const booking = {
      name: form.querySelector('#name').value.trim(),
      email: form.querySelector('#email').value.trim(),
      phone: form.querySelector('#phone').value.trim(),
      date: form.querySelector('#date').value,
      time: form.querySelector('#time').value,
      size: form.querySelector('#size').value,
      notes: form.querySelector('#notes').value.trim(),
      created: new Date().toISOString()
    }
    if(!booking.name || !booking.email || !booking.date || !booking.time){ showMessage('Please fill required fields','error'); return }
    const b = loadBookings(); b.push(booking); saveBookings(b); render(); form.reset(); showMessage('Booking confirmed!')
  })

  bookingsEl.addEventListener('click', e=>{
    if(e.target.matches('.cancel')){
      const i = Number(e.target.dataset.i); const b = loadBookings(); if(!isNaN(i)){ b.splice(i,1); saveBookings(b); render(); showMessage('Booking cancelled') }
    }
  })

  render();
})();

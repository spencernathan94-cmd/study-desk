const key='math1160.plan.2026-12-15.'
const warn=()=>document.getElementById('status').textContent='Storage unavailable. Keep this tab open to keep your checkmarks.'
document.querySelectorAll('article').forEach((day,d)=>{
  const boxes=[...day.querySelectorAll('input')]
  const update=()=>day.querySelector('header span').textContent=boxes.filter(box=>box.checked).length+' of '+boxes.length+' done'
  boxes.forEach((box,i)=>{
    const id=key+d+'.'+i
    try {box.checked=localStorage.getItem(id)==='1'} catch {warn()}
    box.addEventListener('change',()=>{
      try {localStorage.setItem(id,box.checked?'1':'0')} catch {warn()}
      update()
    })
  })
  update()
})
document.getElementById('print').addEventListener('click',()=>window.print())

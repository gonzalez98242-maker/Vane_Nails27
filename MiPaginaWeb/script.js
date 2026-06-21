// Inject CSS for buttons
const css = `
button{
	margin-top: 40px;
	padding: 15px 40px;
	border: none;
	border-radius: 30px;
	background: cyan;
	cursor: pointer;
	transition: .5s;
}

button:hover{
	transform: scale(1.1);
	box-shadow:
		0 0 20px cyan,
		0 0 50px cyan,
		0 0 90px cyan;
}
`;

const style = document.createElement('style');
style.type = 'text/css';
style.appendChild(document.createTextNode(css));
document.head.appendChild(style);

// Calendar logic
(function(){
	const occupied = [
		// sample occupied dates (YYYY-MM-DD)
		'2026-06-22', '2026-06-25', '2026-06-28', '2026-07-02'
	];

	const calendarEl = document.getElementById('calendar');
	if(!calendarEl) return;

	let today = new Date();
	let currentMonth = today.getMonth();
	let currentYear = today.getFullYear();

	function render(){
		calendarEl.innerHTML = '';

		const header = document.createElement('div'); header.className = 'cal-header';
		const monthLabel = document.createElement('div'); monthLabel.className='cal-month';
		monthLabel.textContent = today.toLocaleString('es-ES',{month:'long', year:'numeric'}).replace(/^[^\s]+\s/,'');
		// Better label using month/year
		monthLabel.textContent = new Date(currentYear, currentMonth, 1).toLocaleString('es-ES',{month:'long', year:'numeric'});

		const nav = document.createElement('div'); nav.className='cal-nav';
		const prev = document.createElement('button'); prev.textContent='◀';
		const next = document.createElement('button'); next.textContent='▶';
		const todayBtn = document.createElement('button'); todayBtn.textContent='Hoy';
		nav.appendChild(prev); nav.appendChild(todayBtn); nav.appendChild(next);

		header.appendChild(monthLabel); header.appendChild(nav);
		calendarEl.appendChild(header);

		const weekdays = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
		const wkRow = document.createElement('div'); wkRow.className='cal-grid';
		weekdays.forEach(w=>{ const d=document.createElement('div'); d.className='cal-weekday'; d.textContent=w; wkRow.appendChild(d); });
		calendarEl.appendChild(wkRow);

		const grid = document.createElement('div'); grid.className='cal-grid';

		const firstDay = new Date(currentYear, currentMonth, 1);
		// JS: getDay 0=Sun..6=Sat; we want Monday first
		let startIndex = firstDay.getDay(); // 0..6
		startIndex = (startIndex + 6) % 7; // convert so Monday=0

		const daysInMonth = new Date(currentYear, currentMonth+1, 0).getDate();

		// fill blanks
		for(let i=0;i<startIndex;i++){ const blank = document.createElement('div'); blank.className='cal-day'; blank.innerHTML=''; grid.appendChild(blank); }

		for(let d=1; d<=daysInMonth; d++){
			const dateStr = new Date(currentYear, currentMonth, d).toISOString().slice(0,10);
			const day = document.createElement('div'); day.className='cal-day';
			const span = document.createElement('span'); span.textContent=d; day.appendChild(span);

			const isToday = (new Date().toISOString().slice(0,10) === dateStr);
			if(isToday) day.classList.add('hoy');

			if(occupied.includes(dateStr)){
				day.classList.add('ocupado');
				day.title = 'Ocupado';
			} else {
				day.classList.add('disponible');
				day.title = 'Disponible - haz click para agendar';
				day.addEventListener('click', ()=>{
					// Formatear fecha a DD/MM/YYYY
					const d = new Date(dateStr);
					const dd = String(d.getDate()).padStart(2,'0');
					const mm = String(d.getMonth()+1).padStart(2,'0');
					const yyyy = d.getFullYear();
					const formatted = `${dd}/${mm}/${yyyy}`;
					const text = encodeURIComponent(`Tiene el día ${formatted} disponible. Quisiera agendar, por favor confirme.`);
					// Abrir WhatsApp directamente con mensaje prellenado
					window.open(`https://wa.me/573102121007?text=${text}`,'_blank');
				});
			}

			grid.appendChild(day);
		}

		calendarEl.appendChild(grid);

		prev.onclick = ()=>{ currentMonth--; if(currentMonth<0){ currentMonth=11; currentYear--; } render(); };
		next.onclick = ()=>{ currentMonth++; if(currentMonth>11){ currentMonth=0; currentYear++; } render(); };
		todayBtn.onclick = ()=>{ const t=new Date(); currentMonth=t.getMonth(); currentYear=t.getFullYear(); render(); };
	}

	render();
})();